<div align="center">

# JARVIS OS

**«Сэр, система готова к запуску.»**

Live ISO на базе Arch Linux с интерфейсом в стиле Тони Старка: графитовая тема,
золотое свечение, арк-реактор и собственный офисный пакет — всё в X11, без тяжёлого DE.

[![Build ISO](https://github.com/CinTizer/jarvisos/actions/workflows/build-iso.yml/badge.svg)](https://github.com/CinTizer/jarvisos/actions/workflows/build-iso.yml)
[![Release](https://img.shields.io/github/v/release/CinTizer/jarvisos?display_name=tag&color=ffb63d)](https://github.com/CinTizer/jarvisos/releases/latest)
![Arch Linux](https://img.shields.io/badge/base-Arch%20Linux-1793d1)
![Display](https://img.shields.io/badge/display-X11-00d4ff)
![Architecture](https://img.shields.io/badge/ISO-x86__64-2e7d32)

[⬇️ Скачать ISO](https://github.com/CinTizer/jarvisos/releases/latest) ·
[Быстрый старт](#quick-start) ·
[Сборка](#build) ·
[Управление](#controls)

<img src="docs/desktop.png" alt="Рабочий стол JARVIS OS" width="920">

<sub>Живой рабочий стол: polybar, шесть фирменных ярлыков, тёмная тема и иконки в стиле Старка.</sub>

</div>

---

<a id="about"></a>

## 🧠 Что это

JARVIS OS — это не дистрибутив «на каждый день», а аккуратно собранный **live-образ**:
загрузили с флешки — и сразу получили рабочий стол с фирменным HUD, браузером,
терминалом и офисным пакетом. Никакой установки и настройки не требуется.

Это скорее атмосферный фанатский проект, чем точная копия вымышленной ОС:
здесь нет дословного интерфейса из фильмов, но есть чёрное стекло, золотая
подсветка, голограммные дуги и гексагональная сетка.

> Неофициальный фанатский проект. Не связан с Marvel Studios или STARK Industries.

### ✨ Основное

| 🖥️ **HUD в стиле Старка** | 🗂️ **Рабочий стол с иконками** | 📑 **JARVIS Office** |
|:---:|:---:|:---:|
| Графитовая палитра, золотое свечение, дуги реактора и hex-сетка. | Firefox, Проводник, Магазин, Терминал, Офис и Настройки. | J.DOC, J.SHEET, J.PRESENT и общий хаб приложений. |
| ⌨️ **Два Window Manager** | 🚀 **BIOS и UEFI** | 🤖 **CI-сборка** |
| Openbox по умолчанию, i3 включается одной командой. | Syslinux и systemd-boot с фирменным splash. | Тег `v*` → ISO автоматически прикрепляется к релизу. |

<a id="screenshots"></a>

## 🖼️ Взгляд изнутри

| Интерфейс JARVIS | Офисный пакет |
|:---:|:---:|
| <img src="docs/hud.png" alt="HUD-интерфейс JARVIS OS" width="430"> | <img src="docs/office.png" alt="JARVIS Office" width="430"> |
| Прототип интерфейса: HUD, панель и фирменная графика. | Хаб J.DOC / J.SHEET / J.PRESENT в полноэкранном режиме. |

---

<a id="quick-start"></a>

## ⚡ Быстрый старт

### 1. Скачайте и проверьте образ

```bash
curl -L -O https://github.com/CinTizer/jarvisos/releases/download/v2026.11.28/jarvisos-2026.11.28-x86_64.iso
sha256sum jarvisos-2026.11.28-x86_64.iso
# c055eec85ac7921c49e07077eec5628c4f08d47b9a671bb193542af7453d6d3a
```

Контрольная сумма приведена для релиза `v2026.11.28`. Для других версий
сверяйтесь с описанием соответствующих релизов.

### 2. Запишите на флешку

```bash
sudo dd if=jarvisos-2026.11.28-x86_64.iso of=/dev/sdX bs=4M status=progress conv=fsync
```

> ⚠️ Вместо `/dev/sdX` укажите своё устройство. **Все данные на нём будут удалены.**
> Проверить имя можно командой `lsblk`.

### 3. Загрузитесь

Выберите в меню загрузки запись **JARVIS OS** (UEFI или BIOS). Live-система
автоматически войдёт в `root`, запустит Openbox, polybar, picom и отобразит
иконки на рабочем столе.

### 4. Что запускать

| Команда | Что открывает |
|---|---|
| `jarvis-ui` | Основной интерфейс JARVIS в полноэкранном Firefox |
| `jarvis-office` | Хаб J.DOC / J.SHEET / J.PRESENT |
| `jarvis-store` | Прототип магазина приложений |
| `jarvis-session i3` | Переключить следующую сессию на i3 |
| `jarvis-session openbox` | Вернуть Openbox (по умолчанию) |

Сеть поднимается через NetworkManager; в live-образе доступен `nmcli`.

---

<a id="controls"></a>

## ⌨️ Управление

Горячие клавиши работают в обеих сессиях — Openbox и i3.

| Комбинация | Действие |
|---|---|
| `Super + Return` | Открыть терминал kitty |
| `Super + D` | Запустить приложение через rofi |
| `Super + Space` | Список окон (только Openbox) |
| `Super + F` | Полноэкранный режим |
| `Super + C` | Закрыть окно (Openbox) |
| `Super + Shift + Q` | Закрыть окно (i3) |
| `Alt + F10` / `Alt + F9` | Развернуть / свернуть окно (Openbox) |
| `Super + U` | Открыть JARVIS UI (Openbox) |

Для i3 также доступна комбинация `Super + Shift + E` для выхода из сессии.

---

<a id="build"></a>

## 🛠️ Сборка

Основной путь — GitHub Actions. Локально сборка возможна в Docker или на Arch Linux.

### Через GitHub Actions

- **push** в `main` с изменениями в `prototype/`, `build/` или workflow → ISO в артефактах (30 дней).
- **push** тега `v*` → ISO прикрепляется к GitHub Release.
- Ручной запуск доступен через **Actions → Build JARVIS OS ISO → Run workflow**.

### Локально

Требуется Docker:

```bash
git clone git@github.com:CinTizer/jarvisos.git
cd jarvisos
./build/build_docker.sh
```

На Arch Linux можно напрямую через `mkarchiso`:

```bash
./build/make_iso.sh
```

Готовый образ появится в `build/out/`. Подробности — в [build/README.md](build/README.md).

### Почему сборка именно такая

- Зеркала Arch закреплены в `build/build_docker.sh`, `ParallelDownloads = 1` — меньше обрывов при скачивании.
- `systemd-firstboot` замаскирован: live-система не останавливается с запросом часового пояса.
- `pcmanfm` запускается раньше polybar/picom — иначе иконки на рабочем столе не отрисовываются.
- Профиль приведён к archiso 92: `bootmodes`, `bootstrap_packages`, `mkinitcpio-archiso`.

---

## 📁 Структура проекта

```text
.
├── prototype/                     # HTML/CSS/JS-прототип интерфейса и офиса
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── docs/                          # Скриншоты для README и релиза
├── build/
│   ├── archiso/jarvis/            # archiso-профиль live-образа
│   │   ├── profiledef.sh
│   │   ├── packages.x86_64
│   │   ├── syslinux/              # BIOS-меню и splash
│   │   ├── efiboot/loader/        # systemd-boot (UEFI)
│   │   └── airootfs/              # X11-конфиги, лаунчеры, иконки, UI
│   ├── build_docker.sh            # Сборка в контейнере archlinux
│   ├── make_iso.sh                # Сборка на Arch Linux
│   ├── sync_ui.sh                 # Синхронизация интерфейса в образ
│   └── out/                       # Готовые ISO
└── .github/workflows/build-iso.yml
```

---

## 📝 Заметки

- Это **live-образ**: установщик на диск пока не входит в состав ISO.
- Сессия запускается от `root` — для демонстрационного образа это ожидаемо.
- Размер ISO — около 1,3 ГБ; для записи понадобится флешка от 2 ГБ.
- Проверено в QEMU: загрузка, рабочий стол, polybar и все шесть иконок.

---

<div align="center">

Собрано с интересом к деталям и большим количеством кофе.  
**JARVIS OS · 2026**

[⬆️ Наверх](#jarvis-os) · [Релизы](https://github.com/CinTizer/jarvisos/releases)

</div>
