#!/usr/bin/env bash
# Post-install hook for archinstall: turn a fresh Arch system into JARVIS OS.
# Runs inside the installed system via archinstall's `custom_commands`.
# JARVIS_ROOT can be set to a directory to test the file operations without
# touching the host system.
set -euo pipefail

SRC="${JARVIS_SRC:-/opt/jarvisos}"
AI="$SRC/build/archiso/jarvis/airootfs"
UI="$SRC/prototype"
ROOT="${JARVIS_ROOT:-/}"

prefix() {
  printf '%s%s' "$ROOT" "$1"
}

echo "==> Installing JARVIS OS components into ${ROOT}"

install -d -m 755 \
  "$(prefix /usr/local/bin)" \
  "$(prefix /usr/share/jarvis-ui)" \
  "$(prefix /usr/share/icons/jarvis)" \
  "$(prefix /usr/share/fonts/jarvis)" \
  "$(prefix /usr/share/applications)" \
  "$(prefix /usr/share/xsessions)" \
  "$(prefix /etc/skel)" \
  "$(prefix /etc/lightdm/lightdm.conf.d)"

# Interface, wallpaper, icons and fonts.
cp "$UI/index.html" "$UI/styles.css" "$UI/app.js" \
  "$AI/usr/share/jarvis-ui/wallpaper.svg" "$(prefix /usr/share/jarvis-ui)/"
cp "$AI"/usr/share/icons/jarvis/*.svg "$(prefix /usr/share/icons/jarvis)/"
cp "$AI"/usr/share/fonts/jarvis/*.ttf "$(prefix /usr/share/fonts/jarvis)/"

# Launchers (the live-only installer launcher is intentionally excluded).
for launcher in jarvis-ui jarvis-office jarvis-store jarvis-session jarvis-start; do
  install -m 755 "$AI/usr/local/bin/$launcher" "$(prefix /usr/local/bin)/$launcher"
done

cp "$AI"/usr/share/applications/*.desktop "$(prefix /usr/share/applications)/"

# Xsession entries for LightDM: Openbox by default, i3 available in the menu.
cat > "$(prefix /usr/share/xsessions/jarvis-openbox.desktop)" <<'EOF'
[Desktop Entry]
Name=JARVIS OS (Openbox)
Comment=Stark-inspired X11 desktop
Exec=/usr/local/bin/jarvis-start openbox
Type=XSession
EOF

cat > "$(prefix /usr/share/xsessions/jarvis-i3.desktop)" <<'EOF'
[Desktop Entry]
Name=JARVIS OS (i3)
Comment=Tiling JARVIS session
Exec=/usr/local/bin/jarvis-start i3
Type=XSession
EOF

cat > "$(prefix /etc/lightdm/lightdm.conf.d/50-jarvis.conf)" <<'EOF'
[Seat:*]
user-session=jarvis-openbox
greeter-session=lightdm-gtk-greeter
EOF

# Populate /etc/skel, root and every existing home with the desktop profile.
for home in "$(prefix /etc/skel)" "$(prefix /root)" "$(prefix /home)"/*; do
  [ -d "$home" ] || continue

  install -d -m 755 "$home/.config" "$home/Desktop"
  cp -a "$AI/root/.config/." "$home/.config/"
  cp "$AI/root/.xinitrc" "$home/.xinitrc"

  for desktop_file in "$AI"/root/Desktop/0[1-6]-*.desktop; do
    install -m 755 "$desktop_file" "$home/Desktop/"
  done

  if [ "$ROOT" = "/" ] && [ "$home" != "$(prefix /etc/skel)" ]; then
    owner="$(stat -c '%u:%g' "$home")"
    chown -R "$owner" "$home/.config" "$home/Desktop" "$home/.xinitrc"
  fi
done

# Locale and font cache in the real chroot.
if [ "$ROOT" = "/" ]; then
  if [ -f /etc/locale.gen ]; then
    sed -i 's/^#ru_RU\.UTF-8 UTF-8/ru_RU.UTF-8 UTF-8/' /etc/locale.gen
    grep -q '^ru_RU\.UTF-8 UTF-8' /etc/locale.gen || echo 'ru_RU.UTF-8 UTF-8' >> /etc/locale.gen
    locale-gen || true
  fi
  echo 'LANG=ru_RU.UTF-8' > /etc/locale.conf
  command -v fc-cache >/dev/null 2>&1 && fc-cache -f || true
  systemctl enable NetworkManager.service lightdm.service || true
fi

echo "==> JARVIS OS post-install complete"
