/* suite.js — общая шапка и три стиля для «Главной» и четырёх сайтов: меню, заявки, проверка, сверка Report.
   Подключается в <head> каждого сайта строкой <script src="/common/suite.js"></script> (раньше стилей и других скриптов),
   а в начале <body> стоит <suite-bar></suite-bar> — на этом месте появляется шапка.
   Если файл не загрузился, класса suite у <html> нет, и сайт открывается в своём прежнем виде.

   Что где хранится (в браузере, адрес у всех сайтов один, поэтому память общая):
     suite-style — стиль: strict | sea | aurora
     theme       — light | dark (этим ключом уже пользовались меню и проверка)
     site-theme  — то же самое для сайта заявок
     suite-fx    — off, если эффекты выключены кнопкой в списке стилей
   Шрифты стилей лежат у нас, в common/fonts: в Google за ними никто не ходит.
   Иконка вкладки тоже меняется вместе со стилем: icon(), картинки в common/icons.
   Картинки и эффекты стилей лежат отдельно, в fx.js. Он грузится после страницы: без него сайты работают так же.
   Цвета стилей — переменные --s-*; каждый сайт раскладывает их по своим переменным в своём файле suite.css. */
(() => {
  'use strict';
  const SITES = [
    { path: '/', name: 'Главная', short: 'Главная', icon: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4Z"/>' },
    { path: '/gen_menu_kerege/', name: 'Генерация Меню', short: 'Меню', tab: 'menu', icon: '<path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-3 2-3 8 0 9v9"/>' },
    { path: '/camp_turan/', name: 'Подсчёт заявок на питание', short: 'Заявки', tab: 'count', icon: '<circle cx="9" cy="8" r="3.400"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 5a3.400 3.400 0 0 1 0 6.400M18 15c2 1 3 2.600 3 5"/>' },
    { path: '/meals/', name: 'Проверка отчётов по питанию', short: 'Проверка', tab: 'check', icon: '<path d="M6 3h9l4 4v14H6Z"/><path d="m9 13 2.500 2.500L16 11"/>' },
    { path: '/sverka_report/', name: 'Сверка Report', short: 'Сверка', tab: 'sverka', icon: '<path d="M12 20H5V4h12v6M8.500 8h5M8.500 12H11"/><circle cx="15.500" cy="15.500" r="3.500"/><path d="m18.200 18.200 2.800 2.800"/>' }
  ];
  const STYLES = [
    { id: 'strict', name: 'Строгий', note: 'Чертёж: сетка, линейка и штамп', sw: ['#ffffff', '#1b55b0', '#14233a'] },
    { id: 'sea', name: 'Море', note: 'Волны, чайки и кораблик', sw: ['#e6f4f3', '#13676e', '#e2c58f'] },
    { id: 'aurora', name: 'Аврора', note: 'Северное сияние и звёзды', sw: ['#e9e4ff', '#7c3aed', '#0891b2'] }
  ];
  const root = document.documentElement;
  const mem = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { if (localStorage.getItem(k) !== v) localStorage.setItem(k, v); } catch (e) { /* память браузера закрыта: выбор действует до закрытия страницы */ } }
  };
  const isStyle = s => STYLES.some(x => x.id === s), isTheme = t => t === 'light' || t === 'dark';
  const readStyle = () => { const s = mem.get('suite-style'); return isStyle(s) ? s : 'strict'; };
  const readTheme = () => { const t = mem.get('theme'); return isTheme(t) ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; };

  /* ---------- цвета трёх стилей ---------- */
  const css = document.createElement('style');
  css.id = 'suite-css';
  css.textContent = `
  html.suite{color-scheme:light;--suite-h:60px}html.suite[data-theme=dark]{color-scheme:dark}
  /* «Строгий» — чертёж: бумага в клетку, прямые углы, без теней; тёмная тема — синька */
  html.suite[data-s=strict]{--s-bg:#f5f8fc;--s-pp:#ffffff;--s-pp2:#f7fafd;--s-hv:#eaf1fb;--s-ink:#14233a;--s-mu:#52647d;--s-bd:#c3d0e2;--s-bd2:#9fb2cc;
    --s-acc:#1b55b0;--s-acc2:#143f85;--s-soft:#e6eefa;--s-on:#ffffff;--s-solid:#1b55b0;--s-solid2:#143f85;--s-btn:#1b55b0;--s-ring:rgba(27,85,176,.22);
    --s-ok:#15733a;--s-oks:#e6f4ea;--s-err:#c22f22;--s-errs:#fdecea;--s-wr:#8f5300;--s-wrs:#fff3da;--s-mb:#8f5300;--s-ml:#15733a;--s-md:#4a4fb8;
    --s-hd:#ffffff;--s-hi:#14233a;--s-hb:#1b55b0;--s-cur:#1b55b0;--s-curi:#ffffff;--s-bgx:none;--s-r:2px;--s-r2:2px;--s-g1:rgba(27,85,176,.075);--s-g2:rgba(27,85,176,.15);
    --s-sh:none;--s-sh2:4px 4px 0 rgba(27,85,176,.16);--s-f:"IBM Plex Sans","Segoe UI",system-ui,Arial,sans-serif;--s-fh:var(--s-f);--s-fn:"IBM Plex Mono",Consolas,monospace;
    --s-page:linear-gradient(var(--s-g2) 1px,transparent 1px) 0 0/120px 120px,linear-gradient(90deg,var(--s-g2) 1px,transparent 1px) 0 0/120px 120px,linear-gradient(var(--s-g1) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,var(--s-g1) 1px,transparent 1px) 0 0/24px 24px,var(--s-bg)}
  html.suite[data-s=strict][data-theme=dark]{--s-bg:#0b2a52;--s-pp:#10356a;--s-pp2:#0e2f5e;--s-hv:#184380;--s-ink:#eef5ff;--s-mu:#b3cbe9;--s-bd:#3a639c;--s-bd2:#5f88bf;
    --s-acc:#ffd666;--s-acc2:#ffe49a;--s-soft:#1b4682;--s-on:#0b2a52;--s-solid:#2c6bc9;--s-solid2:#2459ab;--s-btn:#2c6bc9;--s-ring:rgba(255,214,102,.28);
    --s-ok:#8ff0b4;--s-oks:#155064;--s-err:#ffb3a7;--s-errs:#4b3557;--s-wr:#ffd666;--s-wrs:#3c4a5c;--s-mb:#ffd666;--s-ml:#8ff0b4;--s-md:#cdd2ff;
    --s-hd:#0a2446;--s-hi:#eef5ff;--s-hb:#5f88bf;--s-cur:#ffd666;--s-curi:#0b2a52;--s-g1:rgba(190,215,255,.055);--s-g2:rgba(190,215,255,.13);--s-sh2:4px 4px 0 rgba(4,16,36,.45)}
  html.suite[data-s=sea]{--s-bg:#e6f4f3;--s-pp:#fbfefd;--s-pp2:#f1f8f7;--s-hv:#e3f1ef;--s-ink:#0f2f37;--s-mu:#4d6a71;--s-bd:#cfe1e0;--s-bd2:#a9c6c6;
    --s-acc:#10606a;--s-acc2:#0b4652;--s-soft:#d5ece9;--s-on:#f4fbfa;--s-solid:#13676e;--s-solid2:#0d575d;--s-btn:#13676e;--s-ring:rgba(42,157,143,.25);
    --s-ok:#1b7a4b;--s-oks:#dcf1e4;--s-err:#b23a25;--s-errs:#fbe9e4;--s-wr:#8f5a10;--s-wrs:#f8edd6;--s-mb:#a4660f;--s-ml:#1a7469;--s-md:#1f5f8b;
    --s-hd:#0b4652;--s-hi:#e6f4f3;--s-hb:#0b4652;--s-cur:#eef8f6;--s-curi:#0b4652;--s-bgx:linear-gradient(180deg,#cfe9ef 0,#eef8f6 200px,transparent 420px);--s-r:10px;--s-r2:8px;
    --s-sh:0 1px 2px rgba(15,47,55,.05),0 12px 30px -18px rgba(11,70,82,.4);--s-sh2:0 2px 6px rgba(15,47,55,.1),0 16px 34px -16px rgba(11,70,82,.5);
    --s-f:Manrope,system-ui,"Segoe UI",sans-serif;--s-fh:Lora,Georgia,serif;--s-fn:var(--s-f);--s-page:var(--s-bgx) no-repeat,var(--s-bg)}
  html.suite[data-s=sea][data-theme=dark]{--s-bg:#071d25;--s-pp:#0d2a33;--s-pp2:#0a242d;--s-hv:#143642;--s-ink:#e2f1f0;--s-mu:#8fb0b3;--s-bd:#1d3f49;--s-bd2:#2f5a65;
    --s-acc:#6fd0c4;--s-acc2:#8fd8cf;--s-soft:#12404a;--s-on:#052027;--s-solid:#1a7a80;--s-solid2:#146269;--s-btn:#1a7a80;--s-ring:rgba(111,208,196,.25);
    --s-ok:#7fdca8;--s-oks:#103a35;--s-err:#f59b83;--s-errs:#3a2526;--s-wr:#f0b860;--s-wrs:#33301f;--s-mb:#f0b860;--s-ml:#6fd0b0;--s-md:#7fb8e8;
    --s-hd:#05313b;--s-hb:#05313b;--s-bgx:linear-gradient(180deg,#061722 0,#0a2530 200px,transparent 420px);
    --s-sh:0 12px 32px -18px rgba(0,0,0,.8);--s-sh2:0 0 0 1px rgba(111,208,196,.25),0 16px 34px -16px rgba(0,0,0,.9)}
  html.suite[data-s=aurora]{--s-bg:#f4f1fd;--s-pp:#ffffff;--s-pp2:#f7f8ff;--s-hv:#f0eefe;--s-ink:#161a33;--s-mu:#5d6385;--s-bd:#dcdef5;--s-bd2:#bfc3ea;
    --s-acc:#7c3aed;--s-acc2:#5b21b6;--s-soft:#ebe6fd;--s-on:#ffffff;--s-solid:#6d3be0;--s-solid2:#4f35c9;--s-btn:linear-gradient(120deg,#7c3aed,#4f46e5 55%,#0878a0);--s-ring:rgba(124,58,237,.25);
    --s-ok:#0b7a5e;--s-oks:#dcf5ec;--s-err:#cf2049;--s-errs:#fdecf1;--s-wr:#9a5b00;--s-wrs:#fff2dc;--s-mb:#a34a08;--s-ml:#0e7490;--s-md:#6d3be0;
    --s-hd:rgba(255,255,255,.78);--s-hi:#161a33;--s-hb:#dcdef5;--s-cur:linear-gradient(120deg,#7c3aed,#4f46e5 55%,#0878a0);--s-curi:#ffffff;
    --s-bgx:linear-gradient(180deg,#d9ccff 0,#e6dcfb 130px,#f0e9fb 260px,transparent 460px),radial-gradient(60vw 460px at 100% 90%,rgba(244,114,182,.18),transparent);--s-r:22px;--s-r2:16px;
    --s-sh:0 18px 40px -26px rgba(40,45,120,.4);--s-sh2:0 24px 48px -22px rgba(79,70,229,.45);
    --s-f:Inter,system-ui,"Segoe UI",sans-serif;--s-fh:Manrope,Inter,system-ui,sans-serif;--s-fn:var(--s-f);--s-page:var(--s-bgx) no-repeat,var(--s-bg)}
  html.suite[data-s=aurora][data-theme=dark]{--s-bg:#100c2b;--s-pp:#1b1642;--s-pp2:#171239;--s-hv:#2a2260;--s-ink:#f3f0ff;--s-mu:#b4adda;--s-bd:#372e72;--s-bd2:#544897;
    --s-acc:#b79cff;--s-acc2:#d0bfff;--s-soft:#32286b;--s-on:#150b38;--s-solid:#6d3be0;--s-solid2:#5a2fc4;--s-ring:rgba(167,139,250,.32);
    --s-ok:#4ae3a8;--s-oks:#173b4a;--s-err:#ff93a8;--s-errs:#45204a;--s-wr:#fbc54a;--s-wrs:#3b2c40;--s-mb:#fbc54a;--s-ml:#6fe9f5;--s-md:#d0bfff;
    --s-hd:rgba(18,13,48,.78);--s-hi:#f3f0ff;--s-hb:#372e72;
    --s-bgx:linear-gradient(180deg,#0b0826 0,#1a1147 170px,#1c1449 260px,transparent 520px),radial-gradient(60vw 460px at 100% 95%,rgba(236,72,153,.16),transparent);
    --s-sh:0 24px 60px -26px rgba(0,0,0,.8);--s-sh2:0 0 0 1px rgba(139,92,246,.45),0 24px 60px -20px rgba(124,58,237,.55)}
`;
  (document.head || root).appendChild(css);

  const DIR = new URL('.', document.currentScript.src).href;   /* папка common */
  function font(style) {   /* шрифт грузится только для выбранного стиля */
    const id = 'suite-font-' + style;
    if (document.getElementById(id)) return;
    const l = document.createElement('link');
    l.id = id; l.rel = 'stylesheet';
    l.href = `${DIR}fonts/${style}.css`;
    (document.head || root).appendChild(l);
  }

  /* ---------- иконка вкладки: своя у каждого сайта и у каждого стиля ----------
     Картинки лежат в common/icons: сайт-стиль-размер.png. На «Главной» это домик в цвете стиля.
     Иконка, записанная в самой странице, остаётся запасной: она видна, только если этот файл не загрузился. */
  const HERE = SITES.slice(1).find(s => location.pathname.startsWith(s.path)) || SITES[0], BASE = DIR + 'icons/', HOUSE = { strict: '#1d5fd0', sea: '#13676e', aurora: '#6d3be0' };
  let shown = '';
  function icon(style) {
    if (shown === style) return; shown = style;
    document.querySelectorAll('link[rel~=icon],link[rel=apple-touch-icon]').forEach(l => l.remove());      // новые теги, а не новый адрес: так вкладку обновляет любой браузер
    const add = (rel, href, sizes) => { const l = document.createElement('link'); l.rel = rel; l.href = href; if (sizes) l.setAttribute('sizes', sizes); (document.head || root).appendChild(l); };
    if (!HERE.tab) { add('icon', 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${HOUSE[style]}"/><path d="M7 15.500 16 8l9 7.500V25h-6v-6h-6v6H7Z" fill="none" stroke="#fff" stroke-width="2.200" stroke-linejoin="round"/></svg>`)); return; }
    [16, 32, 192].forEach(n => add('icon', `${BASE}${HERE.tab}-${style}-${n}.png`, n + 'x' + n)); add('apple-touch-icon', `${BASE}${HERE.tab}-${style}-180.png`);
  }

  /* ---------- состояние ---------- */
  const S = window.SUITE = {
    styles: STYLES, sites: SITES, style: readStyle(), theme: readTheme(),
    setStyle(s) { if (isStyle(s)) { mem.set('suite-style', s); apply(s, S.theme); } },
    setTheme(t) { if (isTheme(t)) { mem.set('theme', t); mem.set('site-theme', t); apply(S.style, t); } },
    fx: mem.get('suite-fx') !== 'off',
    setFx(on) { S.fx = !!on; mem.set('suite-fx', on ? 'on' : 'off'); document.dispatchEvent(new CustomEvent('suite:change', { detail: { style: S.style, theme: S.theme } })); },
    cheer() { /* радость после удачного действия: настоящая функция приходит из fx.js */ }
  };
  function apply(style, theme) {
    S.style = style; S.theme = theme;
    if (root.dataset.s !== style) root.dataset.s = style;
    if (root.dataset.theme !== theme) root.dataset.theme = theme;
    font(style); icon(style);
    document.dispatchEvent(new CustomEvent('suite:change', { detail: { style, theme } }));
  }
  /* мягкий переход между сайтами: верхняя строка стоит на месте, страница под ней сменяется плавно.
     Правило нужно браузеру сразу, при открытии страницы, поэтому оно здесь, а не в fx.js */
  const vt = document.createElement('style'); (document.head || root).appendChild(vt);
  const smooth = () => { vt.textContent = S.fx ? '@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}suite-bar{view-transition-name:suite-bar}::view-transition-group(*){animation-duration:.22s}}' : ''; };
  document.addEventListener('suite:change', smooth); smooth();
  root.classList.add('suite');
  mem.set('site-theme', S.theme); mem.set('aurora-v1', '1');   /* сайт заявок читает эти ключи сам, до своей шапки */
  apply(S.style, S.theme);

  /* сайт сам сменил тему (своей кнопкой или клавишей T): запоминаем её для всех */
  new MutationObserver(() => {
    const t = root.dataset.theme === 'dark' ? 'dark' : 'light';
    if (t !== S.theme || !root.dataset.theme) S.setTheme(t);
  }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  /* выбор сделан в другой вкладке или на другом сайте, а сюда вернулись кнопкой «Назад» */
  const reread = () => { const f = mem.get('suite-fx') !== 'off'; if (f !== S.fx) S.setFx(f); const s = readStyle(), t = isTheme(mem.get('theme')) ? mem.get('theme') : S.theme; if (s !== S.style || t !== S.theme) apply(s, t); };
  addEventListener('storage', e => { if (e.key === 'suite-style' || e.key === 'theme' || e.key === 'suite-fx') reread(); });
  addEventListener('pageshow', e => { if (e.persisted) reread(); });

  /* ---------- шапка ---------- */
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const BAR = `<style>
  :host{display:block!important;position:relative!important;z-index:90!important;margin:0!important;font:500 15px/1.25 var(--s-f);color:var(--s-hi);-webkit-font-smoothing:antialiased}@media print{:host{display:none!important}}
  *{box-sizing:border-box}.bar{background:var(--s-hd);border-bottom:1px solid var(--s-hb)}
  .in{display:flex;align-items:center;gap:6px 14px;padding:8px max(16px,calc((100% - 1320px)/2 + 24px))}
  nav{display:flex;gap:4px;flex:1;min-width:0}a,button{font:inherit;color:inherit;text-decoration:none;min-height:44px;border:0;border-radius:var(--s-r2);background:none;cursor:pointer}
  a{display:flex;align-items:center;gap:8px;padding:0 13px;white-space:nowrap}a:hover,.ctl button:hover{background:color-mix(in srgb,currentColor 10%,transparent)}
  a[aria-current]{background:var(--s-cur);color:var(--s-curi)}a .s{display:none}
  :focus-visible{outline:3px solid var(--s-acc);outline-offset:2px}
  svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  .ctl{position:relative;display:flex;gap:6px;flex:none}.ctl>button{display:flex;align-items:center;justify-content:center;gap:8px;padding:0 12px;border:1px solid color-mix(in srgb,currentColor 28%,transparent)}
  .dot{width:16px;height:16px;border-radius:50%;flex:none;box-shadow:0 0 0 1px color-mix(in srgb,currentColor 35%,transparent)}
  .pop{position:absolute;right:0;top:calc(100% + 8px);width:290px;padding:8px;background:var(--s-pp);color:var(--s-ink);border:1px solid var(--s-bd2);border-radius:var(--s-r);box-shadow:var(--s-sh2)}
  .pop[hidden]{display:none}.pop p{margin:6px 10px 8px;font-size:14px;color:var(--s-mu);font-weight:400}
  .pop button{display:flex;align-items:center;gap:12px;width:100%;padding:9px 10px;text-align:left}.pop button:hover{background:var(--s-hv)}
  .pop .sw{display:flex;flex:none;width:46px;height:34px;border-radius:8px;overflow:hidden;box-shadow:0 0 0 1px rgba(127,127,127,.4)}.pop .sw i{flex:1}
  .pop b{display:block;font-weight:600}.pop small{display:block;font-size:13px;color:var(--s-mu);font-weight:400}.pop .ok{margin-left:auto;color:var(--s-acc);visibility:hidden}.pop [aria-checked=true] .ok{visibility:visible}
  .pop .fx{margin-top:6px;border-top:1px solid var(--s-bd);border-radius:0;padding-top:12px}.sl{margin-left:auto;flex:none;width:42px;height:24px;border-radius:12px;background:var(--s-bd2);position:relative;transition:background .2s}.sl::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .2s}.fx[aria-checked=true] .sl{background:var(--s-solid)}.fx[aria-checked=true] .sl::after{transform:translateX(18px)}
  @media(max-width:1260px){a .f{display:none}a .s{display:inline}}
  @media(max-width:800px){.in{flex-wrap:wrap;padding:8px 12px}nav{order:2;flex:1 0 100%;display:grid;grid-template-columns:repeat(${SITES.length},minmax(0,1fr))}a{flex-direction:column;gap:2px;justify-content:center;padding:5px 0;min-height:54px;font-size:13px}.ctl{margin-left:auto;width:100%}.ctl>button:first-child{flex:1}.pop{left:0;right:auto;width:min(320px,100%)}}
  </style><div class="bar"><div class="in"><nav aria-label="Сайты">${SITES.map(s => `<a href="${s.path}" title="${s.name}">${svg(s.icon)}<span class="f">${s.name}</span><span class="s">${s.short}</span></a>`).join('')}</nav>
  <div class="ctl"><button type="button" class="st" aria-haspopup="true" aria-expanded="false" title="Стиль для всех сайтов"><span class="dot"></span><span class="nm"></span>${svg('<path d="m7 10 5 5 5-5"/>')}</button><button type="button" class="th"></button>
  <div class="pop" role="radiogroup" aria-label="Стиль" hidden><p>Стиль меняется сразу на всех сайтах и запоминается.</p>${STYLES.map(s => `<button type="button" role="radio" data-s="${s.id}"><span class="sw">${s.sw.map(c => `<i style="background:${c}"></i>`).join('')}</span><span><b>${s.name}</b><small>${s.note}</small></span><span class="ok">${svg('<path d="m5 12.500 4.500 4.500L19 7.500"/>')}</span></button>`).join('')}<button type="button" class="fx" role="switch"><span><b>Эффекты</b><small>Картинка, движение и отклик на нажатия</small></span><i class="sl"></i></button></div></div></div></div>`;

  class SuiteBar extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const r = this.attachShadow({ mode: 'open' }), $ = q => r.querySelector(q);
      r.innerHTML = BAR;
      r.querySelectorAll('nav a')[SITES.indexOf(HERE)].setAttribute('aria-current', 'page');
      const st = $('.st'), th = $('.th'), pop = $('.pop');
      const open = on => { pop.hidden = !on; st.setAttribute('aria-expanded', on); };
      const paint = () => {
        const s = STYLES.find(x => x.id === S.style), dark = S.theme === 'dark';
        $('.nm').textContent = s.name; $('.dot').style.background = `linear-gradient(135deg,${s.sw[0]} 0 34%,${s.sw[1]} 34% 67%,${s.sw[2]} 67%)`;
        th.innerHTML = svg(dark ? '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M5.600 18.400 7 17M17 7l1.400-1.400"/>' : '<path d="M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500Z"/>');
        th.title = dark ? 'Светлая тема' : 'Тёмная тема'; th.setAttribute('aria-label', th.title);
        r.querySelectorAll('.pop button').forEach(b => b.setAttribute('aria-checked', b.dataset.s ? b.dataset.s === S.style : S.fx));
      };
      st.addEventListener('click', () => open(pop.hidden));
      th.addEventListener('click', () => S.setTheme(S.theme === 'dark' ? 'light' : 'dark'));
      pop.addEventListener('click', e => { const b = e.target.closest('button'); if (b && !b.dataset.s) S.setFx(!S.fx); else if (b) { S.setStyle(b.dataset.s); open(false); st.focus(); } });
      document.addEventListener('pointerdown', e => { if (!e.composedPath().includes(this)) open(false); });
      r.addEventListener('pointerdown', e => { if (!e.composedPath().includes($('.ctl'))) open(false); });
      this.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { open(false); st.focus(); } });
      document.addEventListener('suite:change', paint); paint();
      if (window.ResizeObserver) new ResizeObserver(() => root.style.setProperty('--suite-h', this.offsetHeight + 'px')).observe(this);
    }
  }
  if (!customElements.get('suite-bar')) customElements.define('suite-bar', SuiteBar);

  const fx = document.createElement('script');
  fx.src = new URL('fx.js?v=2', document.currentScript.src).href; fx.async = true;
  (document.head || root).appendChild(fx);
})();
