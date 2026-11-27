#!/usr/bin/env bash
# shellcheck disable=SC2034

# JARVIS OS — archiso live/install media profile

iso_name="jarvisos"
iso_label="JARVISOS_$(date +%Y%m)"
iso_publisher="JARVIS OS <https://jarvisos.local>"
iso_application="JARVIS OS Live/Install Media"
iso_version="$(date +%Y.%m.%d)"
install_dir="jarvis"
bootmodes=(
  'bios.syslinux.mbr'
  'bios.syslinux.eltorito'
  'uefi-x64.systemd-boot.esp'
  'uefi-x64.systemd-boot.eltorito'
)
arch="x86_64"
pacman_conf="pacman.conf"
airootfs_image_type="squashfs"
airootfs_image_tool_options=('-comp' 'xz' '-Xbcj' 'x86' '-b' '1M' '-Xdict-size' '1M')

file_permissions=(
  ["/etc/shadow"]="0:0:400"
  ["/etc/gshadow"]="0:0:400"
  ["/usr/local/bin/jarvis-ui"]="0:0:755"
  ["/usr/local/bin/jarvis-session"]="0:0:755"
)
