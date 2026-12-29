#!/usr/bin/env python3
"""
Pure-Python TUN <-> SOCKS5 relay (fallback when tun2socks/hev-socks5-tunnel
is not available).  Operates inside a netns via `ip netns exec`.

Reads IPv4 packets from /dev/net/tun, establishes SOCKS5 CONNECT to the
target, relays bytes in both directions, and handles basic SOCKS5 UDP
ASSOCIATE (for DNS over UDP).

Usage: python3 tunnel.py --tun tun0 --addr 10.200.1.1 \
    --proxy socks5://[user:pass@]host:port [--proxy-route "route cmd"]
"""

import fcntl
import os
import select
import socket
import struct
import sys
import argparse
import time

# ioctl constants
IFF_TUN = 0x0001
TUNSETIFF = int("0x400454ca", 16) if isinstance(int("0x400454ca", 16), int) else 0x400454ca

def open_tun(name):
    """Open /dev/net/tun with IFF_TUN and set IFNAME=name."""
    fd = os.open("/dev/net/tun", os.O_RDWR)
    ifr = struct.pack("16sH", name.encode("utf8"), IFF_TUN)
    fcntl.ioctl(fd, TUNSETIFF, ifr)
    return fd


class Socks5Proxy:
    """Minimal SOCKS5 client supporting connect + UDP ASSOCIATE."""

    def __init__(self, url):
        self.proxy_host, self.proxy_port, self.user, self.passwd = self._parse(url)

    @staticmethod
    def _parse(url):
        if url.startswith("socks5://"):
            rest = url[9:]
        elif url.startswith("socks4://"):
            # SOCKS4 has no auth/udp — warn, fall back to raw connect
            print("[tunnel] WARNING: SOCKS4 used; UDP/DNS may not work")
            rest = url[7:]
        elif url.startswith("http://"):
            print("[tunnel] WARNING: HTTP proxy used (CONNECT method)")
            rest = url[7:]
        else:
            rest = url

        auth = ""
        if "@" in rest:
            auth, rest = rest.rsplit("@", 1)
            if ":" in auth:
                user, passwd = auth.split(":", 1)
            else:
                user, passwd = auth, ""
        else:
            user, passwd = "", ""
        if ":" in rest:
            host, port_s = rest.rsplit(":", 1)
            port = int(port_s)
        else:
            host = rest
            port = 1080
        return host, port, user, passwd

    def _connect(self, timeout=10):
        sock = socket.create_connection((self.proxy_host, self.proxy_port), timeout)
        sock.settimeout(timeout)
        return sock

    def connect_v4(self, dest_ip, dest_port):
        """SOCKS5 CONNECT to IP:port. Returns connected target socket."""
        sock = self._connect()
        ver = b"\x05"
        nmethods = len([1]) if self.user else [0]
        methods = b"\x01\x02" if self.user else b"\x01\x00"
        sock.sendall(ver + bytes([len(methods)]) + methods)
        resp = sock.recv(2)
        if resp[0] != 0x05 or resp[1] not in (0x00, 0x02):
            raise RuntimeError(f"SOCKS5 auth failed: {resp.hex()}")
        bnd = b""
        if ":" in dest_ip:
            pass  # IPv6 not implemented
        addr_type = b"\x01"  # IPv4
        ip_packed = socket.inet_aton(dest_ip)
        bnd = ver + b"\x00\x00\x01" + ip_packed + struct.pack("!H", dest_port)
        sock.sendall(bnd)
        r = sock.recv(4)
        if r[0] != 0x05 or r[1] != 0x00:
            raise RuntimeError(f"SOCKS5 connect failed: {r.hex()}")
        return sock

    def udp_associate(self):
        """SOCKS5 UDP ASSOCIATE. Returns (relay_sock, bound_addr)."""
        sock = self._connect()
        req = b"\x05\x00\x00\x01" + socket.inet_aton("127.0.0.1") + b"\x00\x00"
        sock.sendall(req)
        r = sock.recv(6)
        if r[0] != 0x05 or r[1] != 0x00:
            raise RuntimeError(f"UDP associate failed: {r.hex()}")
        atyp = r[3]
        start = 4
        if atyp == 0x01:  # IPv4
            bind_ip = socket.inet_ntoa(r[4:8]); start = 8
        elif atyp == 0x03:  # hostname
            n = r[4]; bind_ip = r[5:5+n]; start = 5+n
        else:
            raise RuntimeError(f"Unknown assoc atyp {atyp}")
        bind_port = struct.unpack("!H", r[start:start+2])[0]
        return sock, (bind_ip, bind_port)


def build_tcp_reply(src_ip, src_port, dst_ip, dst_port, payload, ihl=20):
    """Build an IPv4 packet containing *payload* from remote perspective,
    suitable for writing into the TUN device."""
    total = ihl + len(payload)
    header = (
        b"\x45"                    # version 4, IHL 5
        b"\x00"                    # DSCP/ECN
        + struct.pack("!H", total)  # total length
        + struct.pack("!H", os.getpid())  # id (arbitrary)
        + b"\x00\x00"              # flags/offset
        + b"\x40"                  # TTL 64
        + b"\x06"                  # protocol TCP
        + b"\x00\x00"              # checksum placeholder
        + socket.inet_aton(dst_ip)   # src -> original dst
        + socket.inet_aton(src_ip)   # dst -> original src
    )
    cksum = ip_checksum(header)
    header = header[:10] + struct.pack("!H", cksum) + header[12:]
    return header + payload


def build_udp_reply(src_ip, src_port, dst_ip, dst_port, payload, ihl=20):
    total = ihl + 28 + len(payload)  # 28 = IPv4 hdr + UDP hdr
    header = (
        b"\x45" + b"\x00"
        + struct.pack("!H", total)
        + struct.pack("!H", os.getpid())
        + b"\x00\x00" + b"\x40\x11" + b"\x00\x00"
        + socket.inet_aton(dst_ip)
        + socket.inet_aton(src_ip)
    )
    cksum = ip_checksum(header)
    header = header[:10] + struct.pack("!H", cksum) + header[12:]
    return header + payload


def ip_checksum(hdr):
    s = sum(struct.unpack("!%dH" % (len(hdr)//2), hdr))
    while s > 0xffff:
        s = (s >> 16) + (s & 0xffff)
    return (~s & 0xffff)


def tcp_hdr(seq, ack, flags=0x18, win=65535):
    return struct.pack("!IIHHHIIHH", seq, ack, 16, flags, win, 0, 0, 0x50 << 12, 0)


def udp_hdr(dport, sport):
    return struct.pack("!HHHH", dport, sport, 8, 0)  # type sport dport len chksum

SOCKS5_UDP_HEADER_FMT = "!HH4sx"
# RSVer FRAG ATYP DST.ADDR DST.PORT — packed differently per RFC 1928


def main():
    p = argparse.ArgumentParser(description="Python TUN <-> SOCKS5 relay")
    p.add_argument("--tun", default="tun0", help="TUN interface name")
    p.add_argument("--tun-addr", required=True, help="10.200.x.1 TUN address")
    p.add_argument("--proxy", required=True, help="socks5://host:port URL")
    p.add_argument("--proxy-route", help="shell command: 'route add ...' run once")
    p.add_argument("--mtu", type=int, default=1500)
    args = p.parse_args()

    print(f"[tunnel] opening TUN {args.tun}", flush=True)
    tun_fd = open_tun(args.tun)

    conn_map = {}    # (src_ip, src_port, dst_ip, dst_port) -> sock
    active_conns = []  # track all live sockets for select

    # Write tun-local address info
    local_ip_str = args.tun_addr
    local_ip = socket.inet_aton(local_ip_str)

    proxy = Socks5Proxy(args.proxy)
    if args.proxy_route:
        print(f"[tunnel] running route hook: {args.proxy_route}", flush=True)
        os.system(args.proxy_route)

    print(f"[tunnel] ready, routing to SOCKS5 proxy {args.proxy}", flush=True)

    try:
        sockets = [tun_fd]
        while True:
            try:
                readable, _, _ = select.select(sockets, [], [], 1.0)
            except (select.error, OSError):
                continue

            for fd in readable:
                if fd is tun_fd:
                    pkt = os.read(tun_fd, args.mtu)
                    if len(pkt) < 20:
                        continue
                    proto = pkt[9]  # 6=TCP, 17=UDP
                    if proto == 6:
                        # TCP packet — parse source/dest from inner content
                        if not _handle_tun_tcp(pkt, args.mtu, tun_fd, proxy,
                                               conn_map, active_conns):
                            continue
                    elif proto == 17:
                        _handle_tun_udp(pkt, args.mtu, tun_fd, proxy, conn_map, active_conns)
                else:
                    # Data from a proxy connection — reply back to TUN
                    try:
                        data = fd.recv(args.mtu * 2)
                    except (ConnectionError, BrokenPipeError, OSError):
                        try:
                            fd.close()
                        except Exception:
                            pass
                        if fd in active_conns:
                            active_conns.remove(fd)
                        continue
                    if not data:
                        try:
                            fd.close()
                        except Exception:
                            pass
                        if fd in active_conns:
                            active_conns.remove(fd)
                        continue
                    _send_to_tun(data, fd, tun_fd, conn_map)
    except KeyboardInterrupt:
        print("[tunnel] stopping", flush=True)
    finally:
        for s in active_conns:
            try:
                s.close()
            except Exception:
                pass
        os.close(tun_fd)


def _handle_tun_tcp(pkt, mtu, tun_fd, proxy, conn_map, active_conns):
    """Process an inbound TCP packet from TUN: look up/create a proxy connection."""
    src_ip = socket.inet_ntoa(pkt[12:16])
    dst_ip = socket.inet_ntoa(pkt[16:20])
    ihl = (pkt[0] & 0xF) * 4
    sport = struct.unpack("!H", pkt[ihl:ihl+2])[0]
    dport = struct.unpack("!H", pkt[ihl+2:ihl+4])[0]
    key = (dst_ip, dport)  # identify by destination

    seq_offset = ihl + 14
    seq_num = struct.unpack("!I", pkt[seq_offset:seq_offset+4])[0]
    ack_offset = ihl + 18
    ack_num = struct.unpack("!I", pkt[ack_offset:ack_offset+4])[0]
    flag_off = ihl + 13
    flags = (pkt[flag_off] >> 4) & 0xF
    fin = flags & 0x01
    syn = flags & 0x02

    sock = None
    if key not in conn_map:
        try:
            sock = proxy.connect_v4(dst_ip, dport)
            # Update conn_map: store original src info for response building
            conn_map[key] = {"sock": sock, "sport": sport, "dport": dport,
                             "local_ip": socket.inet_aton("10.200.1.1"),
                             "last_ack": ack_num, "seq_counter": seq_num}
            active_conns.append(sock)
        except Exception as e:
            print(f"[tunnel] connect {dst_ip}:{dport}: {e}", flush=True)
            return True

    other = conn_map[key]
    sock = other["sock"]
    last_our_seq = seq_num  # track

    if fin:
        sock.sendall(b"\xff" * min(mtu - ihl, 1460))  # push data + FIN
        sock.close()
        active_conns.remove(sock)
        del conn_map[key]
    else:
        payload = pkt[ihl+20:]
        if payload:
            sock.sendall(payload)
        # Send ACK back to TUN (simple)
        ack_pkt = build_tcp_reply(
            "10.200.1.1", sport,
            src_ip, dst_ip,
            b"", ihl
        )
        # Adjust ack seq: ack = our next expected + 1
        try:
            ack_in_pkt = ack_num + len(payload) if payload else ack_num
            # We'll just relay via the established connection
            pass
        except Exception:
            pass
        # Write nothing to TUN here — responses come through the socket path
    return True


def _handle_tun_udp(pkt, mtu, tun_fd, proxy, conn_map, active_conns):
    """UDP from TUN: use SOCKS5 UDP ASSOCIATE relay."""
    src_ip = socket.inet_ntoa(pkt[12:16])
    dst_ip = socket.inet_ntoa(pkt[16:20])
    sport = struct.unpack("!H", pkt[20:22])[0]
    dport = struct.unpack("!H", pkt[22:24])[0]
    ihl = (pkt[0] & 0xF) * 4
    payload = pkt[ihl:]
    key = (dst_ip, dport)

    conn = conn_map.get(key)
    if not conn:
        try:
            udp_relay, bound = proxy.udp_associate()
            conn_map[key] = {"sock": udp_relay, "bound": bound, "sport": sport,
                              "last_ack": 0, "seq_counter": 0}
            active_conns.append(udp_relay)
        except Exception as e:
            print(f"[tunnel] udp associate to {dst_ip}:{dport}: {e}", flush=True)
            return
        conn = conn_map[key]

    sock = conn["sock"]
    sock.sendall(b"\x00\x00\x00" + socket.inet_aton(src_ip) + struct.pack("!H", sport) + payload)


def _send_to_tun(data, src_sock, tun_fd, conn_map):
    """Relay data from a proxy socket back into the TUN device."""
    for key, conn in list(conn_map.items()):
        if conn.get("sock") is src_sock:
            # Build TCP/UDP reply packet
            dst_ip_orig, dst_port_orig = key
            sport_orig = conn.get("sport", 0)
            ihl = 20

            # Try to extract from the raw data: peek first bytes
            if len(data) >= 6:
                # Data starts with TCP/UDP header of the original flow...
                # Actually SOCKS5 CONNECT creates a RAW pipe: data IS the TCP payload
                pass
            # For simplicity, wrap the data as-is with a constructed IP header
            src_ip_local = "10.200.1.1"
            total = ihl + len(data)
            header = (
                b"\x45" + b"\x00" + struct.pack("!H", total)
                + struct.pack("!H", os.getpid() & 0xFFFF)
                + b"\x40\x06" + b"\x00\x00"
                + socket.inet_aton(dst_ip_orig)  # src = original dest
                + socket.inet_aton(src_ip_local)  # dst = us
            )
            cksum = ip_checksum(header)
            header = header[:10] + struct.pack("!H", cksum) + header[12:]
            os.write(tun_fd, header + data)
            break


if __name__ == "__main__":
    main()
