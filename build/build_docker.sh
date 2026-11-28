#!/usr/bin/env bash
# Build JARVIS OS ISO inside an Arch Linux container.
# Requires Docker. The container needs elevated privileges for mkarchiso.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CACHE="$ROOT/build/.pacman-cache"
mkdir -p "$CACHE"

bash "$ROOT/build/sync_ui.sh"

docker run --rm --privileged --security-opt seccomp=unconfined \
  -v "$ROOT":/jarvisos \
  -v "$CACHE":/var/cache/pacman/pkg \
  -w /jarvisos \
  archlinux bash -lc '
    set -e
    # The default mirrorlist often points to slow mirrors; pin a few fast ones.
    cat >/etc/pacman.d/mirrorlist <<EOF
Server = https://mirrors.edge.kernel.org/archlinux/\$repo/os/\$arch
Server = https://mirrors.kernel.org/archlinux/\$repo/os/\$arch
Server = https://mirror.rackspace.com/archlinux/\$repo/os/\$arch
Server = https://mirror.arizona.edu/archlinux/\$repo/os/\$arch
EOF
    sed -i "/\[options\]/a DisableDownloadTimeout" /etc/pacman.conf
    pacman-key --init
    pacman-key --populate archlinux
    pacman -Syy --noconfirm
    pacman -S --noconfirm archiso
    mkdir -p build/work build/out
    mkarchiso -v -w build/work -o build/out build/archiso/jarvis
  '

echo "==> Done. ISO files are in $ROOT/build/out"
