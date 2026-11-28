#!/usr/bin/env bash
# Copy the HTML/CSS/JS interface prototype into the archiso profile.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC="$ROOT/prototype"
DST="$ROOT/build/archiso/jarvis/airootfs/usr/share/jarvis-ui"

mkdir -p "$DST"
cp "$SRC/index.html" "$SRC/styles.css" "$SRC/app.js" "$DST/"
echo "==> UI synced: $DST"

INSTALL_SRC="$ROOT/build/install"
INSTALL_DST="$ROOT/build/archiso/jarvis/airootfs/usr/share/jarvis-install"
mkdir -p "$INSTALL_DST"
cp "$INSTALL_SRC/archinstall-config.json" "$INSTALL_DST/"
echo "==> Installer config synced: $INSTALL_DST"
