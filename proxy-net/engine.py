#!/usr/bin/env python3
"""
android-player — per-instance network isolation & proxy routing engine.

Creates, per instance:
  * a dedicated network namespace (ap-<instance_id>)
  * a veth pair (pl-h-<id> in host, pl-i-<id> in the namespace)
  * host-side NAT (nftables masquerade) so the namespace reaches upstream
  * inside the namespace: a TUN device bound to tun2socks (or the bundled
    python fallback tunnel) which forwards every tunneled packet to the
    SOCKS5/HTTP proxy from InstanceConfig
  * an nftables kill-switch inside the namespace: everything dropped except
    loopback, the TUN device, and the explicit path to the proxy
  * forced remote DNS (/etc/netns/ap-<id>/resolv.conf pointing at a remote
    resolver, reachable only through the tunnel)
  * IPv6 fully disabled (sysctl + nftables drop ip6) — no IPv6 leaks

Gate: when the proxy dies, the kill-switch drops 100% of egress — no
direct IP, DNS or IPv6 leak is possible.

Subcommands:
  create   <id> <config.json>   build namespace + routing + start tunnel
  destroy  <id>                 tear everything down
  start    <id> (re)start tunnel in existing namespace
  stop     <id>                 stop tunnel, keep namespace
  status   <id>                 namespace, tunnel pid, routes, rules
  list                                 list instances
  exec     <id> <cmd...>        run a command inside the namespace
  tester   <port>               start the leak-test HTTP server (see tester/)

All ip/nft/sysctl operations run via sudo (passwordless sudo assumed).
"""

import json
import os
import shlex
import socket
import subprocess
import sys
import time

BASE = os.path.dirname(os.path.abspath(__file__))
STATES = os.path.join(BASE, "states")
CONFIGS = os.path.join(BASE, "config")
TUN2SOCKS = os.path.join(BASE, "backends", "tun2socks-linux-arm64")
TUNNEL_FALLBACK = os.path.join(BASE, "tunnel.py")
ETC_NETNS = "/etc/netns"

NS_PREFIX = "ap-"
VETH_HOST = "pl-h-"
VETH_NS = "pl-i-"
TUN_DEV = "tun0"
VETH_SUBNET = "10.100"   # 10.100.<idx>.0/30 : host .1, namespace .2
TUN_SUBNET = "10.200"    # 10.200.<idx>.1/24 inside the namespace
REMOTE_DNS = "1.1.1.1"

PROXY_TYPES = {"none", "http", "https", "socks4", "socks5", "socks5-password"}
MODES = {"phone", "tablet", "windowed", "fullscreen", "headless"}


def log(msg):
    print(f"[proxy-net] {msg}", flush=True)


def err(msg):
    print(f"[proxy-net] ERROR: {msg}", file=sys.stderr, flush=True)


def sudo_run(cmd, check=True, timeout=60):
    """Run a command as root via sudo, capturing output."""
    full = ["sudo"] + cmd
    return subprocess.run(full, capture_output=True, text=True, timeout=timeout)


def ns_cmd(ns, cmd, check=True, timeout=60):
    return sudo_run(["ip", "netns", "exec", ns] + cmd, check=check, timeout=timeout)


def nft_ns(ns, *args, check=True):
    return ns_cmd(ns, ["nft"] + list(args), check=check)


def ensure_dirs():
    os.makedirs(STATES, exist_ok=True)
    os.makedirs(CONFIGS, exist_ok=True)


def state_path(iid):
    return os.path.join(STATES, f"{iid}.json")


def alloc_path():
    return os.path.join(STATES, "allocations.json")


def load_allocations():
    try:
        with open(alloc_path()) as f:
            return json.load(f)
    except FileNotFoundError:
        return {}


def save_allocations(alloc):
    with open(alloc_path(), "w") as f:
        json.dump(alloc, f, indent=2)


def free_index(alloc):
    used = set(alloc.values())
    idx = 1
    while idx in used:
        idx += 1
    return idx


def validate_config(cfg):
    """Lightweight contract validation mirroring schemas/instance-config.json."""
    errors = []
    if "mode" not in cfg or cfg["mode"] not in MODES:
        errors.append("mode (phone|tablet|windowed|fullscreen|headless) required")
    if not cfg.get("profile_id") or not isinstance(cfg["profile_id"], str):
        errors.append("profile_id required")
    if len(str(cfg.get("profile_id", ""))) > 64:
        errors.append("profile_id too long")
    proxy = cfg.get("proxy")
    if proxy:
        ptype = proxy.get("type")
        if ptype not in PROXY_TYPES:
            errors.append(f"proxy.type must be one of {sorted(PROXY_TYPES)}")
        if ptype != "none":
            if not proxy.get("host"):
                errors.append("proxy.host required when type != none")
            port = proxy.get("port")
            if not isinstance(port, int) or not (1 <= port <= 65535):
                errors.append("proxy.port must be 1..65535")
        dm = proxy.get("dns_mode", "system")
        if dm not in ("system", "proxy", "custom"):
            errors.append("proxy.dns_mode must be system/proxy/custom")
    return errors


def proxy_url(proxy):
    """Map config proxy -> tun2socks --proxy URL."""
    ptype = proxy["type"]
    auth = ""
    if proxy.get("username"):
        auth = f"{proxy['username']}:{proxy.get('password', '')}@"
    scheme = {"socks5": "socks5", "socks5-password": "socks5",
              "socks4": "socks4", "http": "http", "https": "https"}[ptype]
    return f"{scheme}://{auth}{proxy['host']}:{proxy['port']}"


def host_uplink():
    """Detect the host interface carrying the default route."""
    r = sudo_run(["ip", "-json", "route", "get", "1.1.1.1"], check=False)
    if r.returncode == 0:
        try:
            obj = json.loads(r.stdout)[0]
            if obj.get("dev"):
                return obj["dev"]
        except (ValueError, KeyError, IndexError):
            pass
    r = sudo_run(["ip", "route"], check=False)
    for line in r.stdout.splitlines():
        if line.startswith("default "):
            parts = line.split()
            if "dev" in parts:
                return parts[parts.index("dev") + 1]
    err("could not detect host uplink interface")
    sys.exit(1)


def namespace(iid):
    return f"{NS_PREFIX}{iid}"


def veth_names(iid):
    return f"{VETH_HOST}{iid}", f"{VETH_NS}{iid}"


def instance_ips(idx):
    return f"{VETH_SUBNET}.{idx}.1", f"{VETH_SUBNET}.{idx}.2", f"{TUN_SUBNET}.{idx}.1"


def create(iid, cfg_path):
    ensure_dirs()
    with open(cfg_path) as f:
        cfg = json.load(f)
    errors = validate_config(cfg)
    if errors:
        for e in errors:
            err(e)
        sys.exit(1)

    ns = namespace(iid)
    if os.path.exists(state_path(iid)):
        err(f"instance {iid} already exists")
        sys.exit(1)

    alloc = load_allocations()
    if iid in alloc:
        err(f"instance {iid} already allocated")
        sys.exit(1)
    idx = free_index(alloc)
    host_ip, ns_ip, tun_ip = instance_ips(idx)
    vhost, vns = veth_names(iid)

    proxy = cfg.get("proxy") or {}
    use_proxy = proxy.get("type", "none") != "none"
    proxy_ip = None
    if use_proxy:
        try:
            proxy_ip = socket.getaddrinfo(proxy["host"], proxy["port"],
                                          socket.AF_INET, socket.SOCK_STREAM)[0][4][0]
        except OSError as e:
            err(f"cannot resolve proxy {proxy['host']}:{proxy['port']}: {e}")
            sys.exit(1)

    log(f"instance {iid}: idx={idx} veth {vhost}<->{vns} "
        f"host={host_ip} ns={ns_ip} tun={tun_ip}")
    if use_proxy:
        log(f"instance {iid}: proxy {proxy['type']} {proxy_ip}:{proxy['port']}")

    # 1. network namespace
    r = sudo_run(["ip", "netns", "add", ns], check=False)
    if r.returncode != 0:
        err(f"ip netns add {ns}: {r.stderr.strip()}")
        sys.exit(1)

    def cleanup():
        sudo_run(["ip", "netns", "del", ns], check=False)
        sudo_run(["ip", "link", "del", vhost], check=False)

    # 2. veth pair
    r = sudo_run(["ip", "link", "add", vhost, "type", "veth", "peer", "name", vns], check=False)
    if r.returncode != 0:
        err(f"ip link add veth: {r.stderr.strip()}")
        cleanup(); sys.exit(1)
    r = sudo_run(["ip", "link", "set", vns, "netns", ns], check=False)
    if r.returncode != 0:
        err(f"ip link set netns: {r.stderr.strip()}")
        cleanup(); sys.exit(1)
    sudo_run(["ip", "addr", "add", f"{host_ip}/30", "dev", vhost], check=False)
    sudo_run(["ip", "link", "set", vhost, "up"], check=False)
    ns_cmd(ns, ["ip", "addr", "add", f"{ns_ip}/30", "dev", vns], check=False)
    ns_cmd(ns, ["ip", "link", "set", vns, "up"], check=False)
    ns_cmd(ns, ["ip", "route", "add", "default", "via", host_ip, "dev", vns], check=False)

    # 3. host NAT + forward (per-instance nft table)
    uplink = host_uplink()
    sudo_run(["sysctl", "-w", "net.ipv4.ip_forward=1"], check=False)
    sudo_run(["nft", "add", "table", "inet", f"ap-nat-{iid}"], check=False)
    sudo_run(["nft", "add", "chain", "inet", f"ap-nat-{iid}", "postrouting",
              "{ type nat hook postrouting priority 100; policy accept; }"], check=False)
    sudo_run(["nft", "add", "chain", "inet", f"ap-nat-{iid}", "forward",
              "{ type filter hook forward priority 0; policy drop; }"], check=False)
    sudo_run(["nft", "add", "rule", "inet", f"ap-nat-{iid}", "postrouting",
              f"ip saddr {ns_ip}/32 oifname {uplink} masquerade", f"comment \"{iid}\""], check=False)
    sudo_run(["nft", "add", "rule", "inet", f"ap-nat-{iid}", "forward",
              f"iifname {vhost} oifname {uplink} accept comment \"{iid}\""], check=False)
    sudo_run(["nft", "add", "rule", "inet", f"ap-nat-{iid}", "forward",
              f"iifname {uplink} oifname {vhost} accept comment \"{iid}\""], check=False)

    # 4. forced remote DNS + kill-switch inside the namespace
    dns_mode = proxy.get("dns_mode", "system") if use_proxy else "system"
    if dns_mode != "system":
        sudo_run(["mkdir", "-p", f"{ETC_NETNS}/{ns}"], check=False)
        sudo_run(["bash", "-c", f"echo 'nameserver {REMOTE_DNS}' > {ETC_NETNS}/{ns}/resolv.conf"], check=False)
        log(f"instance {iid}: forced remote DNS {REMOTE_DNS} via /etc/netns/{ns}/resolv.conf")

    # kill-switch: drop-by-default, only lo/tun0/proxy-path allowed; ipv6 dropped outright
    nft_ns(ns, "add", "table", "inet", f"ap-ks-{iid}")
    nft_ns(ns, "add", "chain", "inet", f"ap-ks-{iid}", "output",
           "{ type filter hook output priority 0; policy drop; }")
    nft_ns(ns, "add", "chain", "inet", f"ap-ks-{iid}", "input",
           "{ type filter hook input priority 0; policy drop; }")
    nft_ns(ns, "add", "chain", "inet", f"ap-ks-{iid}", "forward",
           "{ type filter hook forward priority 0; policy drop; }")
    for chain in ("output", "input", "forward"):
        nft_ns(ns, "add", "rule", "inet", f"ap-ks-{iid}", chain,
               "meta nfproto ipv6 drop")
    nft_ns(ns, "add", "rule", "inet", f"ap-ks-{iid}", "output", 'oifname "lo" accept')
    nft_ns(ns, "add", "rule", "inet", f"ap-ks-{iid}", "input", 'iifname "lo" accept')
    nft_ns(ns, "add", "rule", "inet", f"ap-ks-{iid}", "output", 'oifname "tun0" accept')
    nft_ns(ns, "add", "rule", "inet", f"ap-ks-{iid}", "input", 'iifname "tun0" accept')
    if use_proxy:
        port = proxy["port"]
        nft_ns(ns, "add", "rule", "inet", f"ap-ks-{iid}", "output",
               f"ip daddr {proxy_ip} tcp dport {port} oifname {vns} accept")
        nft_ns(ns, "add", "rule", "inet", f"ap-ks-{iid}", "output",
               f"ip daddr {proxy_ip} udp dport {port} oifname {vns} accept")
        nft_ns(ns, "add", "rule", "inet", f"ap-ks-{iid}", "input",
               f"ip saddr {proxy_ip} iifname {vns} accept")
    # disable ipv6 in the namespace as a second line of defence
    ns_cmd(ns, ["sysctl", "-w", "net.ipv6.conf.all.disable_ipv6=1"], check=False)
    ns_cmd(ns, ["sysctl", "-w", "net.ipv6.conf.default.disable_ipv6=1"], check=False)
    ns_cmd(ns, ["sysctl", "-w", "net.ipv6.conf.lo.disable_ipv6=1"], check=False)
    log(f"instance {iid}: kill-switch installed (policy drop; ipv6 disabled)")

    # 5. tunnel: tun2socks bound to tun0 inside the namespace, forwarding to proxy
    if use_proxy:
        backend = TUN2SOCKS if os.path.exists(TUN2SOCKS) else TUNNEL_FALLBACK
        if backend == TUN2SOCKS:
            cmd = [backend, "--device", f"tun://{TUN_DEV}", "--proxy", proxy_url(proxy),
                   "--loglevel", "info",
                   "--tun-pre-up", f"ip addr add {tun_ip}/24 dev {TUN_DEV}",
                   "--tun-post-up",
                   (f"ip link set {TUN_DEV} up && "
                    f"ip route replace default dev {TUN_DEV} && "
                    f"ip route add {proxy_ip} dev {vns}")]
        else:
            cmd = ["python3", backend, "--tun", TUN_DEV, "--tun-addr", tun_ip,
                   "--proxy", proxy_url(proxy),
                   "--proxy-route", f"{proxy_ip} dev {vns}"]
        script = (shlex.join(cmd) +
                  f" > {os.path.join(STATES, iid + '.tunnel.log')} 2>&1 & " +
                  f"echo $! > {os.path.join(STATES, iid + '.tunnel.pid')}")
        ns_cmd(ns, ["sh", "-c", script], check=False)
        time.sleep(1.0)
        pid = read_tunnel_pid(iid)
        if not pid or not pid_alive(pid):
            err("tunnel process did not start; see states/<id>.tunnel.log")
            destroy(iid, silent=True)
            sys.exit(1)
        log(f"instance {iid}: tunnel pid {pid} ({os.path.basename(backend)})")

    state = {
        "instance_id": iid, "idx": idx,
        "veth_host": vhost, "veth_ns": vns,
        "host_ip": host_ip, "ns_ip": ns_ip, "tun_ip": tun_ip,
        "uplink": uplink, "proxy": proxy if use_proxy else None,
        "proxy_ip": proxy_ip, "dns_mode": dns_mode,
    }
    with open(state_path(iid), "w") as f:
        json.dump(state, f, indent=2)
    alloc[iid] = idx
    save_allocations(alloc)
    log(f"instance {iid}: created (state saved)")


def pid_alive(pid):
    try:
        os.kill(pid, 0)
        return True
    except OSError:
        return False


def read_tunnel_pid(iid):
    p = os.path.join(STATES, f"{iid}.tunnel.pid")
    try:
        with open(p) as f:
            return int(f.read().strip())
    except (FileNotFoundError, ValueError):
        return None


def destroy(iid, silent=False):
    def l(msg):
        if not silent:
            log(msg)
    state = load_state(iid)
    if not state:
        if not silent:
            err(f"no state for {iid}")
        return
    ns = namespace(iid)
    idx = state["idx"]

    pid = read_tunnel_pid(iid)
    if pid and pid_alive(pid):
        try:
            os.kill(pid, 15)
            time.sleep(0.5)
            if pid_alive(pid):
                os.kill(pid, 9)
        except OSError:
            pass
    for ext in (".tunnel.pid", ".tunnel.log"):
        try:
            os.remove(os.path.join(STATES, f"{iid}{ext}"))
        except FileNotFoundError:
            pass

    nft_ns(ns, "delete", "table", "inet", f"ap-ks-{iid}", check=False)
    sudo_run(["nft", "delete", "table", "inet", f"ap-nat-{iid}"], check=False)
    sudo_run(["ip", "link", "del", state["veth_host"]], check=False)
    sudo_run(["ip", "netns", "del", ns], check=False)
    resolv = f"{ETC_NETNS}/{ns}/resolv.conf"
    try:
        os.remove(resolv)
        os.rmdir(f"{ETC_NETNS}/{ns}")
    except FileNotFoundError:
        pass
    try:
        os.remove(state_path(iid))
    except FileNotFoundError:
        pass
    alloc = load_allocations()
    alloc.pop(iid, None)
    save_allocations(alloc)
    l(f"instance {iid}: destroyed")


def load_state(iid):
    try:
        with open(state_path(iid)) as f:
            return json.load(f)
    except FileNotFoundError:
        return None


def status(iid):
    state = load_state(iid)
    if not state:
        err(f"no state for {iid}")
        sys.exit(1)
    ns = namespace(iid)
    print(f"instance {iid}: idx={state['idx']} ns={ns}")
    print(f"  veth {state['veth_host']}({state['host_ip']}) <-> "
          f"{state['veth_ns']}({state['ns_ip']}) tun={state['tun_ip']}")
    print(f"  uplink={state['uplink']} dns_mode={state['dns_mode']}")
    if state.get("proxy"):
        p = state["proxy"]
        print(f"  proxy={p['type']} {state['proxy_ip']}:{p['port']} "
              f"kill_switch via nftables ap-ks-{iid}")
    pid = read_tunnel_pid(iid)
    print(f"  tunnel pid={pid} alive={pid_alive(pid) if pid else False}")
    r = ns_cmd(ns, ["ip", "route", "show"], check=False)
    print("  routes (ns):")
    for line in r.stdout.splitlines():
        print(f"    {line}")
    r = ns_cmd(ns, ["nft", "list", "table", "inet", f"ap-ks-{iid}"], check=False)
    print("  kill-switch rules:")
    print(r.stdout or "    (none)")


def list_instances():
    alloc = load_allocations()
    if not alloc:
        print("no instances")
        return
    for iid in sorted(alloc):
        state = load_state(iid)
        pid = read_tunnel_pid(iid) if state else None
        alive = pid_alive(pid) if pid else False
        print(f"  {iid} idx={alloc[iid]} tunnel={'up' if alive else 'down'}")


def exec_cmd(iid, cmd):
    state = load_state(iid)
    if not state:
        err(f"no state for {iid}")
        sys.exit(1)
    ns = namespace(iid)
    os.execvp("sudo", ["sudo", "ip", "netns", "exec", ns] + cmd)


def usage():
    print(__doc__)


def main():
    if len(sys.argv) < 2:
        usage(); sys.exit(1)
    cmd = sys.argv[1]
    if cmd == "create" and len(sys.argv) == 4:
        create(sys.argv[2], sys.argv[3])
    elif cmd == "destroy" and len(sys.argv) == 3:
        destroy(sys.argv[2])
    elif cmd == "start" and len(sys.argv) == 3:
        err("start not yet implemented (use create / destroy)")
        sys.exit(2)
    elif cmd == "stop" and len(sys.argv) == 3:
        err("stop not yet implemented (use create / destroy)")
        sys.exit(2)
    elif cmd == "status" and len(sys.argv) == 3:
        status(sys.argv[2])
    elif cmd == "list" and len(sys.argv) == 2:
        list_instances()
    elif cmd == "exec" and len(sys.argv) >= 4:
        exec_cmd(sys.argv[2], sys.argv[3:])
    elif cmd == "tester" and len(sys.argv) == 3:
        os.execvp("python3", ["python3", os.path.join(BASE, "tester", "server.py"),
                              sys.argv[2]])
    else:
        usage(); sys.exit(2)


if __name__ == "__main__":
    main()
