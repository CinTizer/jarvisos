# JARVIS OS — сборка системы

Обзор проекта и скриншоты — в [корневом README](../README.md).

## Выбранные решения

- **Графический стек:** X11 — Openbox (по умолчанию) + i3 (альтернатива), polybar, rofi, picom.
- **Установка на диск:** archinstall с готовым конфигом и POST-скриптом (`build/install/`).
- **Сборка ISO:** GitHub Actions через Docker-контейнер `archlinux`.

## Состояние

- [x] Прототип интерфейса (HTML/CSS/JS): `prototype/`
- [x] Офисный пакет J.DOC / J.SHEET / J.PRESENT
- [x] archiso-профиль: `build/archiso/jarvis/`
- [x] X11-сессия, автовход, polybar/rofi/picom/i3 конфиги
- [x] Синхронизация UI в образ: `build/sync_ui.sh`
- [x] GitHub Actions: `.github/workflows/build-iso.yml`
- [x] Загрузчики Syslinux (BIOS) и systemd-boot (UEFI), фирменный splash
- [x] Профиль приведён к archiso 92 (`bootmodes`, `bootstrap_packages`, mkinitcpio-archiso)
- [x] Первый ISO собран локально: `build/out/jarvisos-*.iso` (~1.3 ГБ)
- [x] Проверка ISO в QEMU: загрузка, polybar и иконки рабочего стола
- [x] Установщик на базе archinstall + JARVIS POST-скрипт
- [ ] Проверка установки на диск в QEMU
- [ ] Перенос HUD-элементов из прототипа в polybar/темы окон

> Сборка требует Arch Linux или контейнера `archlinux`.
> Локальная машина — Ubuntu, поэтому профиль готов, но `mkarchiso` здесь недоступен.

## Структура

```
build/
  install/
    archinstall-config.json          # готовые ответы archinstall + пакеты
    jarvis-post-install.sh           # POST-скрипт внутри установленной системы
  archiso/jarvis/
    profiledef.sh                 # параметры ISO
    packages.x86_64               # пакеты live-системы
    bootstrap_packages
    pacman.conf
    syslinux/                       # BIOS-меню и splash.png
    efiboot/loader/                 # systemd-boot (loader.conf + entries/)
    airootfs/
      etc/mkinitcpio.conf.d/archiso.conf
      etc/systemd/.../autologin.conf
      root/.xinitrc
      root/.config/{openbox,polybar,rofi,i3}/...
      root/.config/picom.conf
      usr/local/bin/{jarvis-ui,jarvis-session,jarvis-start,jarvis-install}
      usr/share/applications/jarvis-ui.desktop
      usr/share/jarvis-ui/        # копируется из prototype/
      usr/share/jarvis-install/   # копируется из build/install/
  sync_ui.sh                      # копирует UI и конфиг установщика в образ
  make_iso.sh                     # сборка на Arch
  build_docker.sh                 # сборка через Docker / CI
  work/                           # временные файлы
  out/                            # готовые ISO
```

## Как собрать

На Arch Linux:

```bash
chmod +x build/*.sh
./build/make_iso.sh
```

Через Docker локально или в CI:

```bash
chmod +x build/*.sh
./build/build_docker.sh
```

GitHub Actions запускается вручную (`workflow_dispatch`) или при пуше в `main`
с изменениями в `prototype/`, `build/` или самом workflow. ISO прикрепляется
к артефакту, а при теге — к релизу. Описание релиза берётся из `RELEASE.md`,
а `sha256sums.txt` генерируется в CI и добавляется в конец описания.

Если меняете установщик, обновите тег в `build/install/archinstall-config.json`:
POST-скрипт клонирует репозиторий именно с этого тега.

## Полезное

> В `pacman.conf` профиля стоит `ParallelDownloads = 1`: при 5 параллельных
> загрузках зеркала Arch иногда обрывают крупные файлы. Зеркала закреплены
> в `build_docker.sh`.

> `systemd-firstboot.service` замаскирован: иначе при `machine-id = uninitialized`
> live-система останавливается с запросом часового пояса вместо автологина.

- `jarvis-ui` — открыть интерфейс в полноэкранном Firefox.
- `jarvis-install` — запустить установку на диск через archinstall.
- `jarvis-session openbox|i3` — переключить WM для следующего live-входа.
- `JARVIS_SRC=$PWD JARVIS_ROOT=/tmp/root bash build/install/jarvis-post-install.sh` — проверка POST-скрипта без записи в систему.
- После сборки: `qemu-system-x86_64 -m 2048 -cdrom build/out/jarvisos-*.iso`.
