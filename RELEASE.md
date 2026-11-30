<div align="center">

# JARVIS OS

**«Сэр, система готова к запуску.»**

Live ISO на базе Arch Linux с интерфейсом в стиле Тони Старка, собственным
офисным пакетом и установкой на диск через archinstall.

[⬇️ Открыть релиз и скачать ISO](https://github.com/CinTizer/jarvisos/releases) ·
[📖 README](https://github.com/CinTizer/jarvisos#readme)

</div>

---

## ✨ Что внутри

- **HUD в стиле Старка** — графитовая тема, золотое свечение, дуги арк-реактора и hex-сетка.
- **Док и рабочие пространства** — быстрый запуск приложений и три независимых экрана в прототипе интерфейса.
- **Живой рабочий стол** — Firefox, Проводник, Магазин, Терминал, Офис, Настройки и Install JARVIS.
- **JARVIS Office** — J.DOC, J.SHEET, J.PRESENT и единый хаб приложений с обновлёнными карточками и панелями.
- **X11-стек** — Openbox по умолчанию, i3 как альтернатива, polybar, rofi и picom.
- **Установка на диск** — `jarvis-install` запускает archinstall с готовым конфигом JARVIS.
- **Две загрузки** — Syslinux для BIOS и systemd-boot для UEFI с фирменным splash.
- **Автосборка** — при пуше тега `v*` ISO и контрольные суммы попадают в релиз.

## 💾 Установка на диск

1. Загрузитесь с ISO и откройте ярлык **Install JARVIS** (или выполните `jarvis-install`).
2. Archinstall предложит выбрать диск, пользователя и пароль — остальное уже настроено:
   GRUB, русская локаль, NetworkManager, X11-стек и все приложения JARVIS.
3. После установки POST-скрипт клонирует репозиторий и переносит интерфейс,
   иконки, конфиги и офисный пакет в новую систему.
4. Войдите через LightDM; в меню сессий доступны **JARVIS OS (Openbox)** и **JARVIS OS (i3)**.

> Установщик стирает выбранный диск. Делайте резервные копии.

## 🔐 Контрольная сумма

Файл `sha256sums.txt` прикреплён к релизу. Проверить скачанный образ можно так:

```bash
sha256sum -c sha256sums.txt
```

## ⚡ Запуск live-режима

```bash
# Вместо /dev/sdX укажите своё устройство — данные на нём будут стёрты!
sudo dd if=jarvisos-*.iso of=/dev/sdX bs=4M status=progress conv=fsync
```

Загрузитесь с флешки, выбрав **JARVIS OS** в меню UEFI или BIOS. Live-система
автоматически войдёт в `root` и откроет рабочий стол с polybar и иконками.

| Команда | Действие |
|---|---|
| `jarvis-ui` | Открыть интерфейс JARVIS |
| `jarvis-office` | Открыть J.DOC / J.SHEET / J.PRESENT |
| `jarvis-store` | Открыть магазин приложений |
| `jarvis-install` | Запустить установку на диск |
| `jarvis-session i3` | Использовать i3 после следующего входа в live-сессию |

Горячие клавиши: `Super + Return` — терминал, `Super + D` — rofi,
`Super + F` — полноэкранный режим, `Super + U` — JARVIS UI (Openbox).

## 📝 Заметки

- Профиль собран под archiso 92; `systemd-firstboot` замаскирован, чтобы не было запроса часового пояса.
- `pcmanfm` стартует до polybar/picom — иначе иконки рабочего стола не отрисовываются.
- Установленная система использует LightDM, а не root-автологин live-образа.

---

Хотите помочь? Загляните в [CONTRIBUTING.md](https://github.com/CinTizer/jarvisos/blob/main/CONTRIBUTING.md)
и [список контрибуторов](https://github.com/CinTizer/jarvisos/blob/main/CONTRIBUTORS.md).

Неофициальный фанатский проект, не связанный с Marvel Studios или STARK Industries.
Подробности и исходный код — в [репозитории](https://github.com/CinTizer/jarvisos).
