#!/usr/bin/env bash
# Build JARVIS OS ISO inside an Arch Linux container.
# Requires Docker. The container needs elevated privileges for mkarchiso.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

bash "$ROOT/build/sync_ui.sh"

docker run --rm --privileged --security-opt seccomp=unconfined \
  -v "$ROOT":/jarvisos \
  -w /jarvisos \
  archlinux bash -lc '
    set -e
    pacman-key --init
    pacman-key --populate archlinux
    pacman -Syy --noconfirm
    pacman -S --noconfirm archiso
    mkdir -p build/work build/out
    mkarchiso -v -w build/work -o build/out build/archiso/jarvis
  '

echo "==> Done. ISO files are in $ROOT/build/out"
