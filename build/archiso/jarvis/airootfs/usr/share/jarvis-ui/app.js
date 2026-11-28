/* ============================================================
   J.A.R.V.I.S. OS — desktop prototype v2 logic
   ============================================================ */

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const SVG_NS = 'http://www.w3.org/2000/svg';

/* ---------------- BOOT ---------------- */
const bootLines = [
  'INITIALIZING ARK REACTOR CORE...',
  'ПРОВЕРКА ЦЕЛОСТНОСТИ ЯДРА ......... OK',
  'ЗАГРУЗКА СИСТЕМНЫХ МОДУЛЕЙ ....... OK',
  'СИНХРОНИЗАЦИЯ С СЕТЬЮ STARK ....... OK',
  'ИНИЦИАЛИЗАЦИЯ РАБОЧЕГО СТОЛА ...... OK',
  'J.A.R.V.I.S. ONLINE. ДОБРО ПОЖАЛОВАТЬ, СЭР.'
];
let bootStep = 0;
const bootTimer = setInterval(() => {
  const pct = Math.min(100, Math.round((bootStep / (bootLines.length - 1)) * 100));
  $('#bootLog').textContent = bootLines[bootStep] || bootLines.at(-1);
  $('#bootProgress').style.width = pct + '%';
  bootStep++;
  if (bootStep >= bootLines.length) { clearInterval(bootTimer); setTimeout(finishBoot, 550); }
}, 380);

$('#bootSkip').addEventListener('click', finishBoot);
if (new URLSearchParams(location.search).has('noboot')) { clearInterval(bootTimer); finishBoot(); }

function finishBoot() {
  clearInterval(bootTimer);
  const boot = $('#boot'), desktop = $('#desktop');
  if (boot.classList.contains('is-hidden')) return;
  boot.classList.add('is-hidden');
  desktop.setAttribute('aria-hidden', 'false');
  desktop.classList.add('is-ready');
}

/* ---------------- REACTOR TICKS ---------------- */
(function buildTicks() {
  const g = $('#ticks');
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const major = i % 6 === 0;
    const r1 = major ? 120 : 126, r2 = 134;
    const line = document.createElementNS(SVG_NS, 'line');
    line.setAttribute('x1', (250 + Math.cos(a) * r1).toFixed(2));
    line.setAttribute('y1', (250 + Math.sin(a) * r1).toFixed(2));
    line.setAttribute('x2', (250 + Math.cos(a) * r2).toFixed(2));
    line.setAttribute('y2', (250 + Math.sin(a) * r2).toFixed(2));
    line.setAttribute('class', 'tick' + (major ? ' tick--major' : ''));
    g.appendChild(line);
  }
})();

/* ---------------- CLOCK ---------------- */
const days = ['ВОСКРЕСЕНЬЕ','ПОНЕДЕЛЬНИК','ВТОРНИК','СРЕДА','ЧЕТВЕРГ','ПЯТНИЦА','СУББОТА'];
const months = ['ЯНВАРЯ','ФЕВРАЛЯ','МАРТА','АПРЕЛЯ','МАЯ','ИЮНЯ','ИЮЛЯ','АВГУСТА','СЕНТЯБРЯ','ОКТЯБРЯ','НОЯБРЯ','ДЕКАБРЯ'];
function tickClock() {
  const d = new Date(), pad = n => String(n).padStart(2, '0');
  $('#clock').textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  $('#clockDate').textContent = `${days[d.getDay()]} // ${pad(d.getDate())} ${months[d.getMonth()]} ${d.getFullYear()}`;
}
tickClock();
setInterval(tickClock, 1000);

/* ---------------- TELEMETRY ---------------- */
const metrics = { cpu: 12, mem: 38, net: 64, temp: 41 };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);

function setGauge(name, value) {
  const el = $(`.gauge[data-gauge="${name}"] .g-val`);
  if (!el) return;
  el.style.strokeDashoffset = String(264 * (1 - Math.min(value, 100) / 100));
  $(`.gauge[data-gauge="${name}"] .gauge__text b`).textContent = Math.round(value);
}
function updateTelemetry() {
  metrics.cpu = clamp(metrics.cpu + rand(-7, 7), 6, 72);
  metrics.mem = clamp(metrics.mem + rand(-2, 2), 28, 72);
  metrics.net = clamp(metrics.net + rand(-12, 12), 12, 96);
  metrics.temp = clamp(metrics.temp + rand(-1.2, 1.2), 36, 58);
  Object.entries(metrics).forEach(([k, v]) => setGauge(k, k === 'temp' ? v * 1.25 : v));
  $('#cpuTop').textContent = Math.round(metrics.cpu);
  $('#tempLabel').textContent = Math.round(metrics.temp);
  $('#netLabel').textContent = (metrics.net / 50).toFixed(1);
  $('#reactorPct').textContent = (96 + Math.random() * 1.6).toFixed(1);
  $('#statusLoad').textContent = 'НАГРУЗКА: ' + (metrics.cpu > 45 ? 'ПОВЫШЕННАЯ' : metrics.cpu > 25 ? 'СРЕДНЯЯ' : 'МИНИМАЛЬНАЯ');
}
Object.keys(metrics).forEach(k => setGauge(k, metrics[k]));
setInterval(updateTelemetry, 2200);

/* ---------------- TOASTS ---------------- */
function toast(message, ms = 3400) {
  const box = $('#toasts');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  box.appendChild(el);
  setTimeout(() => { el.classList.add('is-out'); setTimeout(() => el.remove(), 450); }, ms);
  if (box.children.length > 3) box.firstChild.remove();
}

/* ---------------- THEME / POWER ---------------- */
function setTheme(name) {
  document.body.dataset.theme = name;
  localStorage.setItem('jarvis-theme', name);
}
setTheme(localStorage.getItem('jarvis-theme') || 'gold');
$('#btnTheme').addEventListener('click', () => {
  const themes = ['gold', 'cyan', 'red'];
  const next = themes[(themes.indexOf(document.body.dataset.theme) + 1) % themes.length];
  setTheme(next);
  toast(`ПОДСВЕТКА: ${next.toUpperCase()}`, 1800);
});
$('#btnPower').addEventListener('click', () => {
  const ov = $('#overlay');
  ov.innerHTML = `
    <div class="overlay__box">
      <h2>ЗАВЕРШЕНИЕ СЕАНСА</h2>
      <p>Отключить интерфейс J.A.R.V.I.S. OS или продолжить работу?</p>
      <div class="overlay__actions">
        <button class="btn-ghost" data-act="cancel">ОТМЕНА</button>
        <button class="btn-solid" data-act="logout">ВЫЙТИ</button>
      </div>
    </div>`;
  ov.classList.add('is-open');
});
$('#overlay').addEventListener('click', e => {
  const act = e.target.dataset.act;
  if (act === 'cancel' || e.target.id === 'overlay') $('#overlay').classList.remove('is-open');
  if (act === 'logout') {
    $('#overlay').classList.remove('is-open');
    $('#desktop').classList.remove('is-ready');
    $('#boot').classList.remove('is-hidden');
    toast('СЕАНС ЗАВЕРШЁН, СЭР.', 5000);
  }
});

/* ---------------- WINDOW CONTENTS ---------------- */
const browserCards = [
  ['⌬','ARC REACTOR','Ядро MK-IX // стабильно'],
  ['◈','ПРОЕКТЫ','12 активных разработок'],
  ['▤','ДОКУМЕНТЫ','Схемы и отчёты'],
  ['◎','СЕТЬ','Связь установлена'],
  ['⬡','ЛАБОРАТОРИЯ','Экспериментальные модули'],
  ['✦','НОВОСТИ','Сводка за сегодня']
];
const files = [
  ['▤','Документы'],['⬡','Схемы'],['▧','Проекты'],['⌬','Реактор.log'],
  ['◈','AI_Modules'],['▥','Архив'],['◎','Сканы'],['⬢','Бэкапы']
];

const windowContents = {
  browser: () => `
    <div class="browser">
      <div class="browser__tabs"><span class="browser__tab is-active">STARK://PORTAL</span><span class="browser__tab">+ НОВАЯ ВКЛАДКА</span></div>
      <div class="browser__bar">
        <button class="browser__nav">‹</button><button class="browser__nav">›</button>
        <div class="browser__url">https://portal.stark.industries/main</div>
        <button class="browser__nav">⟳</button>
      </div>
      <div class="browser__page">
        <div class="browser__hero"><b>STARK INDUSTRIES</b><p>Внутренняя сеть // авторизовано: T. STARK // доступ: MAXIMUM</p></div>
        <div class="browser__cards">${browserCards.map(([i,t,d]) => `
          <div class="browser__card" data-open="${t}"><i>${i}</i><b>${t}</b><small>${d}</small></div>`).join('')}</div>
      </div>
    </div>`,

  files: () => `
    <div class="files-layout">
      <div class="files-side">
        <div class="is-active">⌂ ГЛАВНАЯ</div><div>ДОКУМЕНТЫ</div><div>СХЕМЫ</div>
        <div>ПРОЕКТЫ</div><div>АРХИВ</div><div>КОРЗИНА</div>
      </div>
      <div class="file-grid">${files.map(([i,n]) => `
        <div class="file" data-file="${n}"><div class="file__ico">${i}</div><div class="file__name">${n}</div></div>`).join('')}</div>
    </div>`,

  store: () => `
    <div class="store-grid">
      ${[['◈','JARVIS CORE','9.4.2'],['⌬','ARC MONITOR','2.1.0'],['▤','SCHEMATIC VIEWER','4.8.3'],
         ['◎','SECURE LINK','1.9.7'],['⬡','HUD TOOLKIT','3.0.1'],['✦','VOICE MODULE','5.2.4']]
        .map(([i,n,v]) => `
        <div class="app-card">
          <div class="app-card__ico">${i}</div><b>${n}</b><small>${v} // STARK VERIFIED</small>
          <button data-install="${n}">УСТАНОВИТЬ</button>
        </div>`).join('')}
    </div>`,

  office: () => `
    <div class="office-hub">
      <div class="office-app" data-office-app="doc"><i>▤</i><b>J.DOC</b><small>РЕДАКТОР ДОКУМЕНТОВ</small></div>
      <div class="office-app" data-office-app="sheet"><i>▦</i><b>J.SHEET</b><small>ЭЛЕКТРОННАЯ ТАБЛИЦА</small></div>
      <div class="office-app" data-office-app="pres"><i>▧</i><b>J.PRESENT</b><small>ПРЕЗЕНТАЦИИ</small></div>
    </div>
    <div class="office-recent">
      <span>НЕДАВНИЕ ДОКУМЕНТЫ</span>
      <div>Отчёт_по_реактору.jdoc<b>08:42</b></div>
      <div>Схема_ARK-9.jsheet<b>08:31</b></div>
      <div>Презентация_проекта.jpresent<b>ВЧЕРА</b></div>
    </div>`,

  doc: () => `
    <div class="office-shell">
      <div class="ribbon">
        <div class="ribbon__tabs"><span class="ribbon__tab is-active">ГЛАВНАЯ</span><span class="ribbon__tab">ВСТАВКА</span><span class="ribbon__tab">РЕЦЕНЗИЯ</span></div>
        <div class="ribbon__tools">
          <select data-doc-font><option>Rajdhani</option><option>Orbitron</option><option>Share Tech Mono</option></select>
          <select data-doc-size><option value="2">12</option><option value="3" selected>14</option><option value="4">18</option><option value="5">24</option><option value="6">32</option></select>
          <span class="ribbon__sep"></span>
          <button class="ribbon__btn" data-doc-cmd="bold" title="Полужирный"><b>Ж</b></button>
          <button class="ribbon__btn" data-doc-cmd="italic" title="Курсив"><i>К</i></button>
          <button class="ribbon__btn" data-doc-cmd="underline" title="Подчёркнутый"><u>Ч</u></button>
          <span class="ribbon__sep"></span>
          <button class="ribbon__btn" data-doc-cmd="justifyLeft" title="По левому краю">◧</button>
          <button class="ribbon__btn" data-doc-cmd="justifyCenter" title="По центру">◫</button>
          <button class="ribbon__btn" data-doc-cmd="justifyRight" title="По правому краю">◨</button>
          <button class="ribbon__btn" data-doc-cmd="insertUnorderedList" title="Список">☰</button>
          <button class="ribbon__btn ribbon__save" data-doc-save>СОХРАНИТЬ</button>
        </div>
      </div>
      <div class="doc-page" contenteditable="true" spellcheck="false">
        <h2>ОТЧЁТ О СОСТОЯНИИ СИСТЕМЫ</h2>
        <p>Подразделение: Stark Industries // Ark Systems</p>
        <p>Объект: главный реактор ARK-9. Период: текущая смена.</p>
        <ul>
          <li>Выходная мощность реактора стабильна и находится в пределах нормы.</li>
          <li>Все подключённые модули прошли проверку целостности.</li>
          <li>Отклонений и несанкционированных подключений не зафиксировано.</li>
        </ul>
        <p>Рекомендация: продолжить штатный режим эксплуатации.</p>
      </div>
      <div class="office-status"><span>J.DOC // ФОРМАТ .JDOC</span><span id="docWords">— СЛОВ</span></div>
    </div>`,

  sheet: () => {
    const cols = 'ABCDEFGH'.split('');
    const data = [
      ['ПАРАМЕТР','ЗНАЧЕНИЕ','ЕД.ИЗМ','СТАТУС'],
      ['ЯДРО','96.8','%','НОРМА'],
      ['CPU','12','%','НОРМА'],
      ['ПАМЯТЬ','38','%','НОРМА'],
      ['ТЕМП','41','°C','НОРМА'],
      ['СЕТЬ','1.2','Gb/s','НОРМА'],
      ['ДИСК','62','%','НОРМА'],
      ['ПРОЦЕССЫ','14','шт','НОРМА']
    ];
    const rows = [];
    for (let r = 0; r < 12; r++) {
      rows.push(`<tr><th>${r + 1}</th>${cols.map((c, i) => {
        const v = (data[r] && data[r][i]) || '';
        const numeric = v && /^\d/.test(v) ? ' data-num' : '';
        return `<td data-cell="${c}${r + 1}"${numeric}>${v}</td>`;
      }).join('')}</tr>`);
    }
    return `
      <div class="office-shell">
        <div class="ribbon">
          <div class="ribbon__tabs"><span class="ribbon__tab is-active">ГЛАВНАЯ</span><span class="ribbon__tab">ФОРМУЛЫ</span><span class="ribbon__tab">ДАННЫЕ</span></div>
          <div class="ribbon__tools">
            <button class="ribbon__btn" data-sheet-clear>ОЧИСТИТЬ</button>
            <span class="ribbon__sep"></span>
            <button class="ribbon__btn ribbon__save" data-doc-save>СОХРАНИТЬ</button>
          </div>
        </div>
        <div class="sheet-wrap">
          <div class="formula-bar"><b id="sheetAddr">—</b><input id="sheetFormula" placeholder="выберите ячейку"></div>
          <table class="sheet-table"><thead><tr><th></th>${cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>
        </div>
        <div class="sheet-sum"><span>Σ СУММА СТОЛБЦА B</span><b id="sheetSum">—</b></div>
      </div>`;
  },

  pres: () => `
    <div class="office-shell">
      <div class="ribbon">
        <div class="ribbon__tabs"><span class="ribbon__tab is-active">ГЛАВНАЯ</span><span class="ribbon__tab">ВСТАВКА</span><span class="ribbon__tab">ПОКАЗ</span></div>
        <div class="ribbon__tools"><button class="ribbon__btn ribbon__save" data-doc-save>СОХРАНИТЬ</button></div>
      </div>
      <div class="pres-shell">
        <div class="pres-thumbs" id="presThumbs"></div>
        <div>
          <div class="pres-slide" id="presSlide"></div>
          <div class="pres-nav">
            <button data-pres-nav="prev">← НАЗАД</button>
            <button data-pres-nav="next">ВПЕРЁД →</button>
            <button data-pres-add>+ СЛАЙД</button>
            <span id="presCount" style="margin-left:auto;align-self:center;font:10px var(--font-mono);color:var(--muted-2)"></span>
          </div>
        </div>
      </div>
    </div>`,

  terminal: () => `
    <div class="term" id="termOut">
      <div class="term__line term__line--sys">J.A.R.V.I.S. OS [Version 9.4.2]</div>
      <div class="term__line">(c) Stark Industries. Все системы под контролем.</div>
      <div class="term__line">Введите «help» для списка команд.</div>
    </div>
    <div class="term__input-row">
      <span>jarvis@ark:~$</span><input id="termInput" autocomplete="off" spellcheck="false" placeholder="команда...">
    </div>`,

  settings: () => `
    <div class="setting-row"><span>Голографический интерфейс</span><div class="switch is-on" data-toggle></div></div>
    <div class="setting-row"><span>Голосовой помощник</span><div class="switch is-on" data-toggle></div></div>
    <div class="setting-row"><span>Автомониторинг систем</span><div class="switch is-on" data-toggle></div></div>
    <div class="setting-row"><span>Энергосбережение</span><div class="switch" data-toggle></div></div>
    <div class="setting-row"><span>Схема подсветки</span><button class="btn-ghost" id="setThemeBtn" style="padding:6px 12px">СМЕНИТЬ</button></div>`,

  trash: () => `<div class="empty-state"><i>⌫</i><span>КОРЗИНА ПУСТА</span><small>Удалённых объектов не обнаружено</small></div>`,

  core: () => `
    <table class="data-table">
      <tr><td>ТИП ЯДРА</td><td>ARC REACTOR MK-IX</td></tr>
      <tr><td>ВЫХОДНАЯ МОЩНОСТЬ</td><td id="wCorePct">${$('#reactorPct').textContent}%</td></tr>
      <tr><td>ТЕМПЕРАТУРА</td><td id="wCoreTemp">${Math.round(metrics.temp)}°C</td></tr>
      <tr><td>СТАБИЛЬНОСТЬ</td><td>99.998%</td></tr>
      <tr><td>РЕСУРС ТОПЛИВА</td><td>87.4%</td></tr>
      <tr><td>СОСТОЯНИЕ</td><td class="ok">НОРМА</td></tr>
    </table>`,

  diag: () => `
    <table class="data-table">
      <tr><td>ПРОЦЕССОР</td><td>STARK ARCHITECTURE / 16 CORES</td></tr>
      <tr><td>ЗАГРУЗКА CPU</td><td id="wCpu">${Math.round(metrics.cpu)}%</td></tr>
      <tr><td>ОПЕРАТИВНАЯ ПАМЯТЬ</td><td id="wMem">${Math.round(metrics.mem)}% / 128 GB</td></tr>
      <tr><td>СЕТЕВОЙ ИНТЕРФЕЙС</td><td id="wNet">${(metrics.net / 50).toFixed(1)} Gb/s</td></tr>
      <tr><td>ТЕМПЕРАТУРА ЯДРА</td><td id="wTemp">${Math.round(metrics.temp)}°C</td></tr>
      <tr><td>ДИСКОВАЯ ПОДСИСТЕМА</td><td>OK / 2.4 TB СВОБОДНО</td></tr>
      <tr><td>ВРЕМЯ РАБОТЫ</td><td>000:14:32:08</td></tr>
      <tr><td>УГРОЗЫ</td><td class="ok">НЕ ОБНАРУЖЕНЫ</td></tr>
    </table>`
};

const titles = {
  browser:'БРАУЗЕР // STARK PORTAL', files:'ПРОВОДНИК', store:'МАГАЗИН ПРИЛОЖЕНИЙ',
  terminal:'ТЕРМИНАЛ', settings:'НАСТРОЙКИ СИСТЕМЫ', trash:'КОРЗИНА',
  core:'ЯДРО РЕАКТОРА', diag:'ДИАГНОСТИКА',
  office:'J.A.R.V.I.S. OFFICE // ПАКЕТ ПРИЛОЖЕНИЙ',
  doc:'J.DOC // РЕДАКТОР', sheet:'J.SHEET // ТАБЛИЦА', pres:'J.PRESENT // ПРЕЗЕНТАЦИЯ'
};

/* ---------------- WINDOWS ---------------- */
let zIndex = 110;

function openWindow(type) {
  let win = $(`.window[data-type="${type}"]`);
  if (win) { focusWindow(win); return win; }

  const count = $$('.window').length;
  win = document.createElement('div');
  win.className = 'window';
  win.dataset.type = type;
  win.style.left = Math.max(70, Math.min(window.innerWidth - 640, 250 + count * 36)) + 'px';
  win.style.top  = Math.max(82, Math.min(window.innerHeight - 470, 110 + count * 28)) + 'px';
  win.innerHTML = `
    <div class="window__bar">
      <span class="window__title">${titles[type] || type.toUpperCase()}</span>
      <div class="window__ctl">
        <button class="window__btn" data-act="min" title="Свернуть">—</button>
        <button class="window__btn window__btn--close" data-act="close" title="Закрыть">✕</button>
      </div>
    </div>
    <div class="window__body">${windowContents[type]()}</div>`;
  $('#windows').appendChild(win);
  focusWindow(win);
  makeDraggable(win);

  if (type === 'terminal') {
    const input = $('#termInput', win);
    input.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      const cmd = input.value.trim();
      if (!cmd) return;
      $('#termOut', win).insertAdjacentHTML('beforeend',
        `<div class="term__line term__line--in">jarvis@ark:~$ ${escapeHtml(cmd)}</div>`);
      terminalAnswer(cmd.toLowerCase(), win).forEach(line =>
        $('#termOut', win).insertAdjacentHTML('beforeend', `<div class="term__line ${line.cls || ''}">${line.text}</div>`));
      const out = $('#termOut', win);
      out.scrollTop = out.scrollHeight;
      input.value = '';
    });
  }
  if (type === 'settings') $('#setThemeBtn', win).addEventListener('click', () => $('#btnTheme').click());

  /* --- J.DOC --- */
  if (type === 'doc') {
    const page = $('.doc-page', win);
    const words = $('#docWords', win);
    const countWords = () => {
      words.textContent = page.innerText.trim().split(/\s+/).filter(Boolean).length + ' СЛОВ';
    };
    page.addEventListener('input', countWords);
    countWords();
    win.addEventListener('mousedown', e => {
      if (e.target.closest('[data-doc-cmd]')) e.preventDefault();
    });
    $$('[data-doc-cmd]', win).forEach(btn => btn.addEventListener('click', () => {
      page.focus();
      document.execCommand(btn.dataset.docCmd, false, null);
      $$('[data-doc-cmd]', win).forEach(b => {
        try { b.classList.toggle('is-active', document.queryCommandState(b.dataset.docCmd)); } catch (_) {}
      });
    }));
    $('[data-doc-font]', win).addEventListener('change', e => {
      page.focus();
      document.execCommand('fontName', false, e.target.value);
    });
    $('[data-doc-size]', win).addEventListener('change', e => {
      page.focus();
      document.execCommand('styleWithCSS', false, true);
      document.execCommand('fontSize', false, e.target.value);
    });
  }

  /* --- J.SHEET --- */
  if (type === 'sheet') {
    const body = $('.sheet-table tbody', win);
    const addr = $('#sheetAddr', win), formula = $('#sheetFormula', win), sum = $('#sheetSum', win);
    let selected = null;
    const recalc = () => {
      let total = 0;
      $$('td[data-cell^="B"]', body).forEach(td => {
        const n = parseFloat(td.textContent);
        if (!isNaN(n)) total += n;
      });
      sum.textContent = total.toFixed(1);
    };
    body.addEventListener('click', e => {
      const td = e.target.closest('td[data-cell]');
      if (!td) return;
      $$('td.is-selected', body).forEach(x => x.classList.remove('is-selected'));
      td.classList.add('is-selected');
      selected = td;
      addr.textContent = td.dataset.cell;
      formula.value = td.textContent;
    });
    formula.addEventListener('change', () => {
      if (!selected) return;
      selected.textContent = formula.value;
      recalc();
    });
    $('[data-sheet-clear]', win).addEventListener('click', () => {
      $$('td[data-cell]', body).forEach(td => { td.textContent = ''; });
      selected = null; addr.textContent = '—'; formula.value = ''; recalc();
      toast('ТАБЛИЦА ОЧИЩЕНА', 2000);
    });
    recalc();
  }

  /* --- J.PRESENT --- */
  if (type === 'pres') {
    let current = 0;
    const slides = [
      { title: 'J.A.R.V.I.S. OS', items: ['Интеллектуальная система // ARK-9', 'Интерфейс: голографический HUD', 'Редакция 9.4.2'] },
      { title: 'АРХИТЕКТУРА', items: ['Ядро реактора — основа платформы', 'Модульная структура приложений', 'Шифрование всех каналов AES-256'] },
      { title: 'ПРИЛОЖЕНИЯ', items: ['J.DOC — редактор документов', 'J.SHEET — электронные таблицы', 'J.PRESENT — презентации'] },
      { title: 'ИТОГИ', items: ['Все системы стабильны', 'Угроз не обнаружено', 'Готов к развёртыванию'] }
    ];
    const thumbs = $('#presThumbs', win), slide = $('#presSlide', win), counter = $('#presCount', win);
    const render = () => {
      thumbs.innerHTML = slides.map((s, i) =>
        `<div class="pres-thumb ${i === current ? 'is-active' : ''}" data-pres-slide="${i}">${String(i + 1).padStart(2, '0')} // ${escapeHtml(s.title.slice(0, 14))}</div>`).join('');
      slide.innerHTML = `<h3 contenteditable="true">${escapeHtml(slides[current].title)}</h3>
        <ul contenteditable="true">${slides[current].items.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>`;
      counter.textContent = `${current + 1} / ${slides.length}`;
      $('h3', slide).addEventListener('input', e => { slides[current].title = e.target.textContent; });
      $('ul', slide).addEventListener('input', e => {
        slides[current].items = e.target.innerText.split('\n').map(s => s.trim()).filter(Boolean);
      });
    };
    thumbs.addEventListener('click', e => {
      const t = e.target.closest('[data-pres-slide]');
      if (t) { current = Number(t.dataset.presSlide); render(); }
    });
    win.addEventListener('click', e => {
      const nav = e.target.dataset.presNav;
      if (nav === 'prev' && current > 0) { current--; render(); }
      if (nav === 'next' && current < slides.length - 1) { current++; render(); }
      if (e.target.matches('[data-pres-add]')) {
        slides.push({ title: 'НОВЫЙ СЛАЙД', items: ['Пункт 1', 'Пункт 2'] });
        current = slides.length - 1; render();
      }
    });
    render();
  }

  return win;
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
}

function terminalAnswer(cmd, win) {
  if (/^(help|\?|помощь)$/.test(cmd)) return [
    { text:'ДОСТУПНЫЕ КОМАНДЫ:', cls:'term__line--sys' },
    { text:'  status   — состояние систем' },
    { text:'  core     — данные реактора' },
    { text:'  diag     — диагностика' },
    { text:'  time     — дата и время' },
    { text:'  browser  — открыть браузер' },
    { text:'  files    — открыть проводник' },
    { text:'  store    — магазин приложений' },
    { text:'  office   — офисный пакет' },
    { text:'  doc      — редактор документов' },
    { text:'  theme    — сменить подсветку' },
    { text:'  clear    — очистить экран' },
    { text:'  whoami   — текущий пользователь' }
  ];
  if (/^(status|статус)$/.test(cmd)) return [{ text:`[SYS] CPU ${Math.round(metrics.cpu)}% | MEM ${Math.round(metrics.mem)}% | TEMP ${Math.round(metrics.temp)}°C | ВСЕ СИСТЕМЫ НОРМА`, cls:'term__line--sys' }];
  if (/^(core|ядро|реактор)$/.test(cmd)) { openWindow('core'); return [{ text:`[CORE] ARK-IX output ${$('#reactorPct').textContent}% — STABLE`, cls:'term__line--sys' }]; }
  if (/^(diag|диагност)$/.test(cmd)) { openWindow('diag'); return [{ text:'[SYS] Отчёт диагностики открыт.', cls:'term__line--sys' }]; }
  if (/^(date|time|время)$/.test(cmd)) return [{ text:`[DATE] ${$('#clock').textContent} / ${$('#clockDate').textContent}` }];
  if (/^(whoami|кто я)$/.test(cmd)) return [{ text:'t.stark // root // access level: MAXIMUM' }];
  if (/^(theme|тема)$/.test(cmd)) { $('#btnTheme').click(); return [{ text:'Схема подсветки изменена.', cls:'term__line--sys' }]; }
  if (/^(browser|браузер)$/.test(cmd)) { openWindow('browser'); return [{ text:'Открыт STARK PORTAL.', cls:'term__line--sys' }]; }
  if (/^(files|файлы|проводник)$/.test(cmd)) { openWindow('files'); return [{ text:'Проводник открыт.', cls:'term__line--sys' }]; }
  if (/^(store|магазин)$/.test(cmd)) { openWindow('store'); return [{ text:'Магазин приложений открыт.', cls:'term__line--sys' }]; }
  if (/^(office|офис)$/.test(cmd)) { openWindow('office'); return [{ text:'Пакет J.A.R.V.I.S. OFFICE открыт.', cls:'term__line--sys' }]; }
  if (/^(doc|документ)$/.test(cmd)) { openWindow('doc'); return [{ text:'J.DOC открыт.', cls:'term__line--sys' }]; }
  if (/^(clear|cls|очистить)$/.test(cmd)) { $('#termOut', win).innerHTML = ''; return []; }
  return [{ text:`bash: ${cmd}: команда не найдена. Введите help.`, cls:'term__line--err' }];
}

function focusWindow(win) {
  $$('.window').forEach(w => w.classList.remove('is-focused'));
  win.classList.add('is-focused');
  win.style.zIndex = ++zIndex;
}

function makeDraggable(win) {
  const bar = $('.window__bar', win);
  bar.addEventListener('pointerdown', e => {
    if (e.target.closest('.window__btn')) return;
    focusWindow(win);
    const sx = e.clientX, sy = e.clientY;
    const ox = parseFloat(win.style.left) || 0, oy = parseFloat(win.style.top) || 0;
    bar.setPointerCapture(e.pointerId);
    const move = ev => {
      win.style.left = Math.max(0, Math.min(window.innerWidth - 120, ox + ev.clientX - sx)) + 'px';
      win.style.top  = Math.max(0, Math.min(window.innerHeight - 60, oy + ev.clientY - sy)) + 'px';
    };
    const up = () => { bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up); };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', up);
  });
  win.addEventListener('pointerdown', () => focusWindow(win));
}

$('#windows').addEventListener('click', e => {
  const btn = e.target.closest('.window__btn');
  if (btn) {
    const win = btn.closest('.window');
    if (btn.dataset.act === 'close') win.remove();
    if (btn.dataset.act === 'min') win.style.display = 'none';
    return;
  }
  if (e.target.matches('[data-toggle]')) { e.target.classList.toggle('is-on'); return; }
  if (e.target.matches('[data-open]')) { toast(`ЗАГРУЗКА РАЗДЕЛА: ${e.target.dataset.open.toUpperCase()}`, 2200); return; }
  if (e.target.matches('[data-file]')) { toast(`ОТКРЫТО: ${e.target.dataset.file.toUpperCase()}`, 2200); return; }
  const app = e.target.closest('[data-office-app]');
  if (app) { openWindow(app.dataset.officeApp); return; }
  if (e.target.matches('[data-doc-save]')) { toast('ДОКУМЕНТ СОХРАНЁН В АРХИВ ARK', 2200); return; }
  const inst = e.target.closest('[data-install]');
  if (inst) {
    inst.textContent = 'УСТАНОВЛЕНО';
    inst.classList.add('is-done');
    toast(`УСТАНОВЛЕНО: ${inst.dataset.install}`, 2200);
  }
});

$$('.desk-icon').forEach(icon => {
  icon.addEventListener('dblclick', () => openWindow(icon.dataset.window));
  icon.addEventListener('click', () => openWindow(icon.dataset.window));
});

/* live values in open windows */
setInterval(() => {
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('wCorePct', $('#reactorPct').textContent + '%');
  set('wCoreTemp', Math.round(metrics.temp) + '°C');
  set('wCpu', Math.round(metrics.cpu) + '%');
  set('wMem', Math.round(metrics.mem) + '% / 128 GB');
  set('wNet', (metrics.net / 50).toFixed(1) + ' Gb/s');
  set('wTemp', Math.round(metrics.temp) + '°C');
}, 2300);

setTimeout(() => {
  if ($('#desktop').classList.contains('is-ready')) toast('J.A.R.V.I.S. ONLINE // ВСЕ СИСТЕМЫ В НОРМЕ', 4200);
}, 4200);

/* deep links for desktop launchers: ?noboot&office, ?noboot&store, etc. */
const previewParams = new URLSearchParams(location.search);
['browser','files','store','office','doc','sheet','pres','terminal','settings','trash','core','diag']
  .forEach(t => { if (previewParams.has(t)) openWindow(t); });
