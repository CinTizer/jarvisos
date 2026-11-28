<div align="center">

# JARVIS OS 2026.11.28

**«Сэр, система готова к запуску.»**

Первый публичный live-ISO с рабочим столом в стиле Тони Старка,
фирменным офисным пакетом и автосборкой через GitHub Actions.

[⬇️ Скачать ISO · 1,27 ГБ](https://github.com/CinTizer/jarvisos/releases/download/v2026.11.28/jarvisos-2026.11.28-x86_64.iso) ·
[📖 README](https://github.com/CinTizer/jarvisos#readme)

</div>

---

## ✨ Что внутри

- **HUD в стиле Старка** — графитовая тема, золотое свечение, дуги арк-реактора и hex-сетка.
- **Живой рабочий стол** — Firefox, Проводник, Магазин, Терминал, Офис и Настройки. Иконки проверены в QEMU.
- **JARVIS Office** — J.DOC, J.SHEET, J.PRESENT и единый хаб приложений.
- **X11-стек** — Openbox по умолчанию, i3 как альтернатива, polybar, rofi и picom.
- **Две загрузки** — Syslinux для BIOS и systemd-boot для UEFI с фирменным splash.
- **Автосборка** — при пуше тега `v*` ISO автоматически появляется в релизе.

## 🔐 Контрольная сумма

```text
c055eec85ac7921c49e07077eec5628c4f08d47b9a671bb193542af7453d6d3a  jarvisos-2026.11.28-x86_64.iso
```

Проверить после скачивания:

```bash
sha256sum jarvisos-2026.11.28-x86_64.iso
```

## ⚡ Запуск

```bash
# Вместо /dev/sdX укажите своё устройство — данные на нём будут стёрты!
sudo dd if=jarvisos-2026.11.28-x86_64.iso of=/dev/sdX bs=4M status=progress conv=fsync
```

Загрузитесь с флешки, выбрав **JARVIS OS** в меню UEFI или BIOS. Live-система
автоматически войдёт в `root` и откроет рабочий стол с polybar и иконками.

| Команда | Действие |
|---|---|
| `jarvis-ui` | Открыть интерфейс JARVIS |
| `jarvis-office` | Открыть J.DOC / J.SHEET / J.PRESENT |
| `jarvis-store` | Открыть магазин приложений |
| `jarvis-session i3` | Использовать i3 после следующего входа |

Горячие клавиши: `Super + Return` — терминал, `Super + D` — rofi,
`Super + F` — полноэкранный режим, `Super + U` — JARVIS UI (Openbox).

## 📝 Заметки

- Это live-образ: установщик на диск пока не включён.
- Сессия работает от `root` — для демонстрационного образа это ожидаемо.
- Профиль собран под archiso 92; `systemd-firstboot` замаскирован, чтобы не было запроса часового пояса.
- `pcmanfm` стартует до polybar/picom — иначе иконки рабочего стола не отрисовываются.

---

Неофициальный фанатский проект, не связанный с Marvel Studios или STARK Industries.
Подробности и исходный код — в [репозитории](https://github.com/CinTizer/jarvisos).
