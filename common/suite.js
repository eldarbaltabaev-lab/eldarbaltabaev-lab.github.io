/* suite.js — общая шапка и три стиля для «Главной» и трёх сайтов: меню, заявки, проверка.
   Подключается в <head> каждого сайта строкой <script src="/common/suite.js"></script> (раньше стилей и других скриптов),
   а в начале <body> стоит <suite-bar></suite-bar> — на этом месте появляется шапка.
   Если файл не загрузился, класса suite у <html> нет, и сайт открывается в своём прежнем виде.

   Что где хранится (в браузере, адрес у всех сайтов один, поэтому память общая):
     suite-style — стиль: strict | sea | aurora
     theme       — light | dark (этим ключом уже пользовались меню и проверка)
     site-theme  — то же самое для сайта заявок
   Цвета стилей — переменные --s-*; каждый сайт раскладывает их по своим переменным в своём файле suite.css. */
(() => {
  'use strict';
  const SITES = [
    { path: '/', name: 'Главная', short: 'Главная', icon: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4Z"/>' },
    { path: '/gen_menu_kerege/', name: 'Генерация Меню', short: 'Меню', icon: '<path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-3 2-3 8 0 9v9"/>' },
    { path: '/camp_turan/', name: 'Подсчёт заявок на питание', short: 'Заявки', icon: '<circle cx="9" cy="8" r="3.400"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 5a3.400 3.400 0 0 1 0 6.400M18 15c2 1 3 2.600 3 5"/>' },
    { path: '/meals/', name: 'Проверка отчётов по питанию', short: 'Проверка', icon: '<path d="M6 3h9l4 4v14H6Z"/><path d="m9 13 2.500 2.500L16 11"/>' }
  ];
  const STYLES = [
    { id: 'strict', name: 'Строгий', note: 'Белый и синий, для таблиц', sw: ['#F4F6FA', '#1D5FD0', '#1A2433'], font: 'Roboto:wght@400;500;700' },
    { id: 'sea', name: 'Море', note: 'Бирюза, волны и песок', sw: ['#e6f4f3', '#13676e', '#e2c58f'], font: 'Manrope:wght@400;500;600;700;800&family=Lora:wght@600;700' },
    { id: 'aurora', name: 'Аврора', note: 'Мягкое свечение и градиенты', sw: ['#e9e4ff', '#7c3aed', '#0891b2'], font: 'Inter:wght@400;500;600;700&family=Manrope:wght@500;600;700;800' }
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
  html.suite[data-s=strict]{--s-bg:#F4F6FA;--s-pp:#FFFFFF;--s-pp2:#F8FAFC;--s-hv:#EEF4FF;--s-ink:#1A2433;--s-mu:#5A6A80;--s-bd:#D8DFEA;--s-bd2:#C5CEDB;
    --s-acc:#1D5FD0;--s-acc2:#164CA8;--s-soft:#E8F0FD;--s-on:#FFFFFF;--s-solid:#1D5FD0;--s-solid2:#164CA8;--s-btn:#1D5FD0;--s-ring:rgba(29,95,208,.22);
    --s-ok:#15733A;--s-oks:#E6F4EA;--s-err:#C9302C;--s-errs:#FDECEB;--s-wr:#8F5300;--s-wrs:#FFF3DA;--s-mb:#A35F00;--s-ml:#15733A;--s-md:#4A4FB8;
    --s-hd:#FFFFFF;--s-hi:#1A2433;--s-hb:#D8DFEA;--s-cur:#1D5FD0;--s-curi:#FFFFFF;--s-bgx:none;--s-r:8px;--s-r2:6px;
    --s-sh:0 1px 2px rgba(23,43,77,.06),0 2px 8px rgba(23,43,77,.05);--s-sh2:0 2px 6px rgba(23,43,77,.1),0 10px 24px -8px rgba(23,43,77,.18);
    --s-f:Roboto,"Segoe UI",system-ui,Arial,sans-serif;--s-fh:var(--s-f)}
  html.suite[data-s=strict][data-theme=dark]{--s-bg:#060913;--s-pp:#0E1526;--s-pp2:#0B1120;--s-hv:#13233a;--s-ink:#E6EEFF;--s-mu:#8EA0C4;--s-bd:#1F2D4B;--s-bd2:#2A3B63;
    --s-acc:#22D3EE;--s-acc2:#67E8F9;--s-soft:#0f2a3d;--s-on:#021016;--s-solid:#0E7490;--s-solid2:#0b5f77;--s-btn:#0E7490;--s-ring:rgba(34,211,238,.25);
    --s-ok:#34F5A0;--s-oks:#0d2b2b;--s-err:#FF7FA3;--s-errs:#2d1830;--s-wr:#FFC857;--s-wrs:#2a2620;--s-mb:#FFC857;--s-ml:#4ADE80;--s-md:#A5B4FC;
    --s-hd:#0E1526;--s-hi:#E6EEFF;--s-hb:#1F2D4B;--s-cur:#22D3EE;--s-curi:#021016;
    --s-sh:0 8px 24px -12px rgba(0,0,0,.9);--s-sh2:0 0 0 1px rgba(34,211,238,.3),0 12px 28px -8px rgba(0,0,0,.9)}
  html.suite[data-s=sea]{--s-bg:#e6f4f3;--s-pp:#fbfefd;--s-pp2:#f1f8f7;--s-hv:#e3f1ef;--s-ink:#0f2f37;--s-mu:#4d6a71;--s-bd:#cfe1e0;--s-bd2:#a9c6c6;
    --s-acc:#10606a;--s-acc2:#0b4652;--s-soft:#d5ece9;--s-on:#f4fbfa;--s-solid:#13676e;--s-solid2:#0d575d;--s-btn:#13676e;--s-ring:rgba(42,157,143,.25);
    --s-ok:#1b7a4b;--s-oks:#dcf1e4;--s-err:#b23a25;--s-errs:#fbe9e4;--s-wr:#8f5a10;--s-wrs:#f8edd6;--s-mb:#a4660f;--s-ml:#1a7469;--s-md:#1f5f8b;
    --s-hd:#0b4652;--s-hi:#e6f4f3;--s-hb:#0b4652;--s-cur:#eef8f6;--s-curi:#0b4652;--s-bgx:linear-gradient(180deg,#cfe9ef 0,#eef8f6 200px,transparent 420px);--s-r:10px;--s-r2:8px;
    --s-sh:0 1px 2px rgba(15,47,55,.05),0 12px 30px -18px rgba(11,70,82,.4);--s-sh2:0 2px 6px rgba(15,47,55,.1),0 16px 34px -16px rgba(11,70,82,.5);
    --s-f:Manrope,system-ui,"Segoe UI",sans-serif;--s-fh:Lora,Georgia,serif}
  html.suite[data-s=sea][data-theme=dark]{--s-bg:#071d25;--s-pp:#0d2a33;--s-pp2:#0a242d;--s-hv:#143642;--s-ink:#e2f1f0;--s-mu:#8fb0b3;--s-bd:#1d3f49;--s-bd2:#2f5a65;
    --s-acc:#6fd0c4;--s-acc2:#8fd8cf;--s-soft:#12404a;--s-on:#052027;--s-solid:#1a7a80;--s-solid2:#146269;--s-btn:#1a7a80;--s-ring:rgba(111,208,196,.25);
    --s-ok:#7fdca8;--s-oks:#103a35;--s-err:#f59b83;--s-errs:#3a2526;--s-wr:#f0b860;--s-wrs:#33301f;--s-mb:#f0b860;--s-ml:#6fd0b0;--s-md:#7fb8e8;
    --s-hd:#05313b;--s-hb:#05313b;--s-bgx:linear-gradient(180deg,#061722 0,#0a2530 200px,transparent 420px);
    --s-sh:0 12px 32px -18px rgba(0,0,0,.8);--s-sh2:0 0 0 1px rgba(111,208,196,.25),0 16px 34px -16px rgba(0,0,0,.9)}
  html.suite[data-s=aurora]{--s-bg:#f3f5fc;--s-pp:#ffffff;--s-pp2:#f7f8ff;--s-hv:#f0eefe;--s-ink:#161a33;--s-mu:#5d6385;--s-bd:#dcdef5;--s-bd2:#bfc3ea;
    --s-acc:#7c3aed;--s-acc2:#5b21b6;--s-soft:#ebe6fd;--s-on:#ffffff;--s-solid:#6d3be0;--s-solid2:#4f35c9;--s-btn:linear-gradient(120deg,#7c3aed,#4f46e5 55%,#0878a0);--s-ring:rgba(124,58,237,.25);
    --s-ok:#0b7a5e;--s-oks:#dcf5ec;--s-err:#cf2049;--s-errs:#fdecf1;--s-wr:#9a5b00;--s-wrs:#fff2dc;--s-mb:#a34a08;--s-ml:#0e7490;--s-md:#6d3be0;
    --s-hd:rgba(255,255,255,.78);--s-hi:#161a33;--s-hb:#dcdef5;--s-cur:linear-gradient(120deg,#7c3aed,#4f46e5 55%,#0878a0);--s-curi:#ffffff;
    --s-bgx:radial-gradient(48vw 380px at 8% 2%,rgba(167,139,250,.38),transparent),radial-gradient(48vw 420px at 96% 8%,rgba(56,189,248,.3),transparent),radial-gradient(50vw 420px at 70% 100%,rgba(244,114,182,.22),transparent);--s-r:16px;--s-r2:12px;
    --s-sh:0 18px 40px -26px rgba(40,45,120,.4);--s-sh2:0 24px 48px -22px rgba(79,70,229,.45);
    --s-f:Inter,system-ui,"Segoe UI",sans-serif;--s-fh:Manrope,Inter,system-ui,sans-serif}
  html.suite[data-s=aurora][data-theme=dark]{--s-bg:#060914;--s-pp:#111731;--s-pp2:#0d1229;--s-hv:#1d2247;--s-ink:#eef0ff;--s-mu:#a0a7cf;--s-bd:#262d58;--s-bd2:#3b4380;
    --s-acc:#a78bfa;--s-acc2:#c4b5fd;--s-soft:#251f4d;--s-on:#0d0726;--s-solid:#6d3be0;--s-solid2:#5a2fc4;--s-ring:rgba(167,139,250,.32);
    --s-ok:#34d399;--s-oks:#0f2d33;--s-err:#fb8597;--s-errs:#33182d;--s-wr:#fbbf24;--s-wrs:#2b2526;--s-mb:#fbbf24;--s-ml:#67e8f9;--s-md:#c4b5fd;
    --s-hd:rgba(10,14,32,.72);--s-hi:#eef0ff;--s-hb:#262d58;
    --s-bgx:radial-gradient(48vw 380px at 8% 2%,rgba(124,58,237,.42),transparent),radial-gradient(48vw 420px at 96% 8%,rgba(6,182,212,.26),transparent),radial-gradient(50vw 420px at 70% 100%,rgba(236,72,153,.2),transparent);
    --s-sh:0 24px 60px -26px rgba(0,0,0,.8);--s-sh2:0 0 0 1px rgba(139,92,246,.35),0 24px 60px -20px rgba(99,102,241,.5)}
  @media print{suite-bar{display:none!important}}`;
  (document.head || root).appendChild(css);

  function font(style) {   /* шрифт грузится только для выбранного стиля */
    const id = 'suite-font-' + style;
    if (document.getElementById(id)) return;
    const l = document.createElement('link');
    l.id = id; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=' + STYLES.find(x => x.id === style).font + '&display=swap';
    (document.head || root).appendChild(l);
  }

  /* ---------- состояние ---------- */
  const S = window.SUITE = {
    styles: STYLES, sites: SITES, style: readStyle(), theme: readTheme(),
    setStyle(s) { if (isStyle(s)) { mem.set('suite-style', s); apply(s, S.theme); } },
    setTheme(t) { if (isTheme(t)) { mem.set('theme', t); mem.set('site-theme', t); apply(S.style, t); } }
  };
  function apply(style, theme) {
    S.style = style; S.theme = theme;
    if (root.dataset.s !== style) root.dataset.s = style;
    if (root.dataset.theme !== theme) root.dataset.theme = theme;
    font(style);
    document.dispatchEvent(new CustomEvent('suite:change', { detail: { style, theme } }));
  }
  root.classList.add('suite');
  mem.set('site-theme', S.theme); mem.set('aurora-v1', '1');   /* сайт заявок читает эти ключи сам, до своей шапки */
  apply(S.style, S.theme);

  /* сайт сам сменил тему (своей кнопкой или клавишей T): запоминаем её для всех */
  new MutationObserver(() => {
    const t = root.dataset.theme === 'dark' ? 'dark' : 'light';
    if (t !== S.theme || !root.dataset.theme) S.setTheme(t);
  }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  /* выбор сделан в другой вкладке или на другом сайте, а сюда вернулись кнопкой «Назад» */
  const reread = () => { const s = readStyle(), t = isTheme(mem.get('theme')) ? mem.get('theme') : S.theme; if (s !== S.style || t !== S.theme) apply(s, t); };
  addEventListener('storage', e => { if (e.key === 'suite-style' || e.key === 'theme') reread(); });
  addEventListener('pageshow', e => { if (e.persisted) reread(); });

  /* ---------- шапка ---------- */
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const BAR = `<style>
  :host{display:block!important;position:relative!important;z-index:90!important;margin:0!important;font:500 15px/1.25 var(--s-f);color:var(--s-hi);-webkit-font-smoothing:antialiased}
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
  @media(max-width:1100px){a .f{display:none}a .s{display:inline}}
  @media(max-width:700px){.in{flex-wrap:wrap;padding:8px 12px}nav{order:2;flex:1 0 100%;display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}a{flex-direction:column;gap:2px;justify-content:center;padding:5px 0;min-height:54px;font-size:13px}.ctl{margin-left:auto;width:100%}.ctl>button:first-child{flex:1}.pop{left:0;right:auto;width:min(320px,100%)}}
  </style><div class="bar"><div class="in"><nav aria-label="Сайты">${SITES.map(s => `<a href="${s.path}" title="${s.name}">${svg(s.icon)}<span class="f">${s.name}</span><span class="s">${s.short}</span></a>`).join('')}</nav>
  <div class="ctl"><button type="button" class="st" aria-haspopup="true" aria-expanded="false" title="Стиль для всех сайтов"><span class="dot"></span><span class="nm"></span>${svg('<path d="m7 10 5 5 5-5"/>')}</button><button type="button" class="th"></button>
  <div class="pop" role="radiogroup" aria-label="Стиль" hidden><p>Стиль меняется сразу на всех сайтах и запоминается.</p>${STYLES.map(s => `<button type="button" role="radio" data-s="${s.id}"><span class="sw">${s.sw.map(c => `<i style="background:${c}"></i>`).join('')}</span><span><b>${s.name}</b><small>${s.note}</small></span><span class="ok">${svg('<path d="m5 12.500 4.500 4.500L19 7.500"/>')}</span></button>`).join('')}</div></div></div></div>`;

  class SuiteBar extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const r = this.attachShadow({ mode: 'open' }), $ = q => r.querySelector(q);
      r.innerHTML = BAR;
      const here = SITES.slice(1).find(s => location.pathname.startsWith(s.path)) || SITES[0];
      r.querySelectorAll('nav a')[SITES.indexOf(here)].setAttribute('aria-current', 'page');
      const st = $('.st'), th = $('.th'), pop = $('.pop');
      const open = on => { pop.hidden = !on; st.setAttribute('aria-expanded', on); };
      const paint = () => {
        const s = STYLES.find(x => x.id === S.style), dark = S.theme === 'dark';
        $('.nm').textContent = s.name; $('.dot').style.background = `linear-gradient(135deg,${s.sw[0]} 0 34%,${s.sw[1]} 34% 67%,${s.sw[2]} 67%)`;
        th.innerHTML = svg(dark ? '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M5.600 18.400 7 17M17 7l1.400-1.400"/>' : '<path d="M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500Z"/>');
        th.title = dark ? 'Светлая тема' : 'Тёмная тема'; th.setAttribute('aria-label', th.title);
        r.querySelectorAll('.pop button').forEach(b => b.setAttribute('aria-checked', b.dataset.s === S.style));
      };
      st.addEventListener('click', () => open(pop.hidden));
      th.addEventListener('click', () => S.setTheme(S.theme === 'dark' ? 'light' : 'dark'));
      pop.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { S.setStyle(b.dataset.s); open(false); st.focus(); } });
      document.addEventListener('pointerdown', e => { if (!e.composedPath().includes(this)) open(false); });
      r.addEventListener('pointerdown', e => { if (!e.composedPath().includes($('.ctl'))) open(false); });
      this.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { open(false); st.focus(); } });
      document.addEventListener('suite:change', paint); paint();
      if (window.ResizeObserver) new ResizeObserver(() => root.style.setProperty('--suite-h', this.offsetHeight + 'px')).observe(this);
    }
  }
  if (!customElements.get('suite-bar')) customElements.define('suite-bar', SuiteBar);
})();
