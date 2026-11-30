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
[Установка](#install) ·
[Управление](#controls) ·
[Дизайн](#design) ·
[Контрибуторы](#contributors) ·
[Сборка](#build)

<img src="docs/desktop.png" alt="Рабочий стол JARVIS OS" width="920">

<sub>Живой рабочий стол: polybar, фирменные ярлыки, тёмная тема и иконки в стиле Старка.</sub>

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
| Графитовая палитра, золотое свечение, дуги реактора и hex-сетка. | Firefox, Проводник, Магазин, Терминал, Офис, Настройки и Install JARVIS. | J.DOC, J.SHEET, J.PRESENT и общий хаб приложений. |
| ⌨️ **Два Window Manager** | 🚀 **BIOS и UEFI** | 💾 **Установка на диск** |
| Openbox по умолчанию, i3 выбирается в меню сессий. | Syslinux и systemd-boot с фирменным splash. | Archinstall с готовым конфигом и JARVIS POST-скриптом. |
| 🔐 **Проверенный образ** | 🧩 **Расширяемый профиль** | 🤖 **CI-сборка** |
| `sha256sums.txt` прикрепляется к каждому релизу. | Профиль archiso 92, всё в исходниках. | Тег `v*` → ISO и суммы автоматически в релизе. |

<a id="screenshots"></a>

## 🖼️ Взгляд изнутри

| Интерфейс JARVIS | Офисный пакет |
|:---:|:---:|
| <img src="docs/hud.png" alt="HUD-интерфейс JARVIS OS" width="430"> | <img src="docs/office.png" alt="JARVIS Office" width="430"> |
| Прототип интерфейса: HUD, панель, док и рабочие пространства. | Обновлённый хаб J.DOC / J.SHEET / J.PRESENT с карточками и недавними файлами. |

| J.DOC | J.SHEET | J.PRESENT |
|:---:|:---:|:---:|
| <img src="docs/office-doc.png" alt="J.DOC" width="280"> | <img src="docs/office-sheet.png" alt="J.SHEET" width="280"> | <img src="docs/office-pres.png" alt="J.PRESENT" width="280"> |

<a id="design"></a>

## 🎨 Язык дизайна

JARVIS OS не копирует другой дистрибутив, но заимствованные приёмы у проверенных
десктопов помогают сделать интерфейс привычным:

- **GNOME / Adwaita** — округлые поверхности, читаемая типографика и мягкие состояния фокуса;
- **KDE Plasma / Breeze** — стеклянные панели, тонкие тени и заметный активный индикатор;
- **elementary OS** — сдержанные карточки, «срезанные» углы и много воздуха;
- **Ubuntu / Yaru** — тёплый акцент и радиальный свет на рабочем столе;
- **Linux Mint / Cinnamon** — привычная панель и информативная статусная строка.

Окна получили мягкие скругления и кнопку разворачивания, слева появился док,
а в верхней панели — три рабочих пространства. Всё это узнаваемые приёмы
современных десктопов, но перекрашенные в фирменную графитно-золотую палитру.

Поверх этого — гексагональная сетка, дуги реактора и золотая подсветка.

---

<a id="quick-start"></a>

## ⚡ Быстрый старт

### 1. Скачайте и проверьте образ

Скачайте ISO и `sha256sums.txt` со [страницы последнего релиза](https://github.com/CinTizer/jarvisos/releases/latest),
затем в каталоге с файлами выполните:

```bash
sha256sum -c sha256sums.txt
```

Файл сумм генерируется CI при сборке, поэтому всегда соответствует конкретному образу.

### 2. Запишите на флешку

```bash
sudo dd if=jarvisos-*.iso of=/dev/sdX bs=4M status=progress conv=fsync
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
| `jarvis-install` | Запустить установку на диск через archinstall |
| `jarvis-session i3` | Переключить следующую live-сессию на i3 |
| `jarvis-session openbox` | Вернуть Openbox (по умолчанию) |

Сеть поднимается через NetworkManager; в live-образе доступен `nmcli`.

---

<a id="install"></a>

## 💾 Установка на диск

Откройте на рабочем столе **Install JARVIS** или выполните `jarvis-install`.
Дальше работает обычный archinstall: вы выбираете диск, пользователя и пароль,
а всё остальное уже прописано в конфиге образа:

- GRUB (BIOS и UEFI), русская локаль, NetworkManager и NTP;
- X11-стек (Openbox, i3, polybar, rofi, picom), Firefox, Kitty, PCManFM и офис;
- POST-скрипт клонирует репозиторий и раскладывает UI, иконки и конфиги по системе;
- вход через LightDM с выбором сессии **JARVIS OS (Openbox)** или **JARVIS OS (i3)**.

> ⚠️ Установщик стирает выбранный диск. Проверьте устройство перед подтверждением.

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
- **push** тега `v*` → ISO и `sha256sums.txt` прикрепляются к GitHub Release.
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
│   ├── install/                   # конфиг archinstall и POST-скрипт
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

<a id="contributors"></a>

## 🤝 Контрибуторы

<a href="https://github.com/CinTizer/jarvisos/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=CinTizer/jarvisos" alt="Контрибуторы JARVIS OS">
</a>

Список участников — в [CONTRIBUTORS.md](CONTRIBUTORS.md), короткая инструкция —
в [CONTRIBUTING.md](CONTRIBUTING.md). Pull request'ы по UI, офису, локализации и
тестированию ISO приветствуются.

---

## 📝 Заметки

- Live-сессия запускается от `root` — для демонстрационного образа это ожидаемо.
- Установленная система работает от обычного пользователя и входит через LightDM.
- Размер ISO — около 1,3 ГБ; для записи понадобится флешка от 2 ГБ.
- Образ с установщиком проверен в QEMU: загрузка, рабочий стол, polybar, иконки и `sha256sum -c`.
- Установка на диск добавляет седьмой ярлык **Install JARVIS**; после установки он не копируется.

---

<div align="center">

Собрано с интересом к деталям и большим количеством кофе.  
**JARVIS OS · 2026**

[⬆️ Наверх](#jarvis-os) · [Релизы](https://github.com/CinTizer/jarvisos/releases)

</div>
