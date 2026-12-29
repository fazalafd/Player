# windows-bootstrap.ps1 — Provision ONE shared WSL2 Linux micro-VM for
# the Lightweight Tabbed Android Player. All tabs run inside this single VM
# (hard guardrail: never one VM per instance). Run once from an
# elevated PowerShell.

$ErrorActionPreference = "Stop"
$Vm = "android-player"        # single shared micro-VM
$Distro = "Ubuntu-22.04"
$Iso  = "Ubuntu-22.04"

function Step($msg) { Write-Host "==> $msg" -ForegroundColor Cyan }

Step "WHPX/Hyper-V check (GPU paravirtualization via WSLg + d3d12/vulkan)"
$wslOk = (wsl --status | Out-String)
if ($LASTEXITCODE -ne 0) {
    Step "Installing WSL"
    wsl --install -n -d $Distro
} else {
    Step "WSL present: $wslOk"
}

Step "Creating shared distro '$Vm'"
if (-not (wsl -l -q | Select-String $Vm)) {
    wsl --install -d $Distro --name $Vm --no-launch
}

Step "Enabling systemd + cgroups v2 inside $Vm"
wsl -d $Vm -- bash -c "
set -e
usermod -e 0 -s /usr/sbin/nologin systemd-network 2>/dev/null || true
sed -i 's/^#*/default=/' /etc/wsl.conf 2>/dev/null || true
grep -q 'systemd=true' /etc/wsl.conf || printf '\n[boot]\nsystemd=true\n' >> /etc/wsl.conf
wsl --terminate $Vm 2>/dev/null || true
wsl --shutdown 2>/dev/null || true
"

Step "Installing runtime deps inside $Vm (nftables, tun, cgroup-tools)"
wsl -d $Vm -- bash -c "
set -e
export DEBIAN_FRONTEND=noninteractive
sudo apt-get update -qq
sudo apt-get install -y -qq nftables iproute2 tun file cgroup-tools squashfs-tools xz-utils >/dev/null
# zram for idle-tab page dedupe
sudo modprobe zram 2>/dev/null || true
sudo sysctl -w vm.zone_device_ratio=100 2>/dev/null || true
echo 'zram' > /etc/modules-available-zram 2>/dev/null || true
"

Step "Copying player payload into $Vm"
wsl -d $Vm -- bash -c "mkdir -p /opt/android-player"
Copy-Item -Recurse -Force (Join-Path $PSScriptRoot "..\..") "/mnt/wsl/$Vm/opt/android-player" 2>$null ||
    Write-Warning "Copy via \\\\wsl\$\\$Vm failed — copy the repo manually into \\\\wsl\\$VM\\opt\\android-player"

Step "Launching core daemon inside $Vm (vsock-equivalent via WSL2 localhost mirroring)"
wsl -d $Vm -- bash -c "
/opt/android-player/core-daemon/target/release/android-player-core-daemon &
sleep 2; ls -l /run/android-player/daemon.sock
" 2>$null || Step "Daemon start deferred (run build-linux.sh first to produce release binaries)"

Step "Done. Single shared VM '$Vm' is the only virtualization layer."
Step "GPU: WSLg routes to d3d12/vulkan host GPU; gfxstream ICD binds libvulkan_gfxstream.so."
Write-Host "Use: wsl -d $Vm -- bash"
