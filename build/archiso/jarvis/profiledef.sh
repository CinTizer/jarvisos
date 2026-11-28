#!/usr/bin/env bash
# shellcheck disable=SC2034

# JARVIS OS — archiso live/install media profile

build_date="$(date --date="@${SOURCE_DATE_EPOCH:-$(date +%s)}" +%Y%m%d)"

iso_name="jarvisos"
iso_label="JARVISOS_${build_date:0:6}"
iso_publisher="JARVIS OS <https://jarvisos.local>"
iso_application="JARVIS OS Live/Install Media"
iso_version="${build_date:0:4}.${build_date:4:2}.${build_date:6:2}"
install_dir="jarvis"
bootmodes=('bios.syslinux' 'uefi.systemd-boot')
arch="x86_64"
pacman_conf="pacman.conf"
airootfs_image_type="squashfs"
airootfs_image_tool_options=('-comp' 'xz' '-Xbcj' 'x86,arm64' '-b' '1M' '-Xdict-size' '1M')

file_permissions=(
  ["/root"]="0:0:750"
  ["/usr/local/bin/jarvis-ui"]="0:0:755"
  ["/usr/local/bin/jarvis-session"]="0:0:755"
  ["/usr/local/bin/jarvis-office"]="0:0:755"
  ["/usr/local/bin/jarvis-store"]="0:0:755"
  ["/usr/local/bin/jarvis-start"]="0:0:755"
  ["/usr/local/bin/jarvis-install"]="0:0:755"
  ["/root/Desktop/01-firefox.desktop"]="0:0:755"
  ["/root/Desktop/02-files.desktop"]="0:0:755"
  ["/root/Desktop/03-store.desktop"]="0:0:755"
  ["/root/Desktop/04-terminal.desktop"]="0:0:755"
  ["/root/Desktop/05-office.desktop"]="0:0:755"
  ["/root/Desktop/06-settings.desktop"]="0:0:755"
  ["/root/Desktop/07-install.desktop"]="0:0:755"
)
