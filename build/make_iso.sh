#!/usr/bin/env bash
# Build JARVIS OS ISO on an Arch Linux host.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PROFILE="$ROOT/build/archiso/jarvis"
WORK="${1:-$ROOT/build/work}"
OUT="${2:-$ROOT/build/out}"

bash "$ROOT/build/sync_ui.sh"

if ! command -v mkarchiso >/dev/null 2>&1; then
  echo "==> Installing archiso..."
  sudo pacman -S --needed --noconfirm archiso
fi

mkdir -p "$WORK" "$OUT"
echo "==> Profile : $PROFILE"
echo "==> Work dir: $WORK"
echo "==> Output  : $OUT"

sudo mkarchiso -v -w "$WORK" -o "$OUT" "$PROFILE"
echo "==> Done. ISO files are in $OUT"
