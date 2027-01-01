/* fx.js — картинки и лёгкие эффекты трёх стилей. Подключает его suite.js. Убери файл — сайты работают как раньше.
   У каждого стиля своё лицо, у каждого сайта своя картинка справа от заголовка:
                 Главная             Меню                    Заявки               Проверка         Сверка
     Строгий     план четырёх комнат баранчик с размерами    жилой модуль         лист под лупой   штамп к двум спискам
     Море        остров и парусники  (свой берег сайта)      плавучий городок     маяк             баржа под списками
     Аврора      домик в горах       костёр с котелком       палатки с гирляндой  обсерватория     ели под списками
   Сами списки «Сверки» и луч, который их сравнивает, рисует её собственный fx.js: отсюда ему приходит высота горизонта (--scene-y).
   Отклик: за мышкой едет метка на линейке / парусник / мягкий свет; нажатие кнопки — прицел / брызги / искры;
   удачное действие (SUITE.cheer) — штамп / стая чаек / падающие звёзды.
   Нагрузка: анимируются только transform и opacity; картинка вне экрана стоит; «Эффекты» в списке стилей всё выключают;
   при системной настройке «уменьшить движение» картинка есть, движения нет. На печать и в файлы ничего не попадает. */
(() => {
  'use strict';
  const S = window.SUITE; if (!S) return;
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)');
  const PAGES = { '/gen_menu_kerege/': 'menu', '/camp_turan/': 'camp', '/meals/': 'meals', '/sverka_report/': 'sverka' }, site = PAGES[Object.keys(PAGES).find(p => location.pathname.startsWith(p))] || 'home';
  const rnd = (a, b) => a + Math.random() * (b - a), uri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const now = new Date(), hour = now.getHours() + now.getMinutes() / 60, dayPart = Math.min(1, Math.max(0, (hour - 6) / 14));   /* 0 — рассвет, 1 — закат */
  const dd = now.toLocaleDateString('ru-RU');

  /* ───────── Строгий: чертежи. Линии рисуются сами один раз, размеры — красным карандашом ───────── */
  const P = (d, c = 'l', i = 0) => `<path class="${c}" pathLength="1" style="--i:${i}" d="${d}"/>`;
  const T = (x, y, t, c = 't', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
  const dimH = (x1, x2, y, t, i = 8) => P(`M${x1} ${y}H${x2}M${x1} ${y - 6}V${y + 6}M${x2} ${y - 6}V${y + 6}M${x1} ${y}l8-3v6zM${x2} ${y}l-8-3v6z`, 'd', i) + T((x1 + x2) / 2, y - 5, t, 'td');
  const dimV = (y1, y2, x, t, i = 9) => P(`M${x} ${y1}V${y2}M${x - 6} ${y1}h12M${x - 6} ${y2}h12M${x} ${y1}l-3 8h6zM${x} ${y2}l-3-8h6z`, 'd', i) + `<text class="td" transform="translate(${x + 13} ${(y1 + y2) / 2}) rotate(90)" text-anchor="middle">${t}</text>`;
  const plate = (n, t) => `<g class="pl" transform="translate(24 90)">${P('M0 0H136V38H0ZM0 19H136M92 0V38', 'l f', 10)}${T(6, 13, t, 't', 'start')}${T(6, 31, dd, 't', 'start')}${T(114, 13, 'лист')}${T(114, 31, n + ' из 5')}</g>`;
  const man = (x, y, i) => P(`M${x} ${y - 25}a4.500 4.500 0 1 0 .1 0M${x - 6} ${y - 1}v-9q0-5 6-5t6 5v9z`, 'l f', i);
  const DRAFT = {
    home: P('M262 24H520V128H262Z', 'b f') + P('M327 24V98M391 24V98M455 24V98M327 128V120M391 128V120M455 128V120', 'l', 2) + P('M327 98a22 22 0 0 1-22 22M391 98a22 22 0 0 1-22 22M455 98a22 22 0 0 1-22 22', 'l q', 4) +
      P('M285 46v14M279 46v7a6 6 0 0 0 12 0V46M285 60v26M306 46c-7 4-7 20 0 22v18', 'l', 5) + man(343, 88, 5) + man(359, 88, 6) + man(375, 88, 7) + P('M407 44h30v44h-30zM413 56h18M413 66h18M413 76h10', 'l', 6) + P('M424 78l7 8 14-18', 'd', 9) + P('M466 44h19v44h-19zM491 44h19v44h-19zM470 54h11M470 65h11M470 76h11M495 54h11M495 76h11', 'l', 7) + P('M495 65h11', 'd', 10) + dimH(262, 520, 142, '4 сайта') + dimV(24, 128, 540, 'вход') + plate(1, 'Главная'),
    menu: P('M282 118a92 88 0 0 1 184 0Z', 'b f') + P('M262 118H486M270 126H478M374 30V22M374 22a8 8 0 1 0-.1 0', 'b', 2) + P('M302 104a72 66 0 0 1 40-52', 'l q', 4) + P('M374 6V140M250 118H498', 'l c', 5) +
      P('M228 36v24a8 8 0 0 0 16 0V36M236 36v92M516 128V36c-12 8-14 40 0 50', 'l', 5) + dimH(282, 466, 146, '⌀ 260') + dimV(30, 118, 536, '180') + plate(2, 'Меню'),
    camp: P('M258 40H500V128H258ZM258 84H500M250 40h258l-10-12H260z', 'b f') + P([270, 312, 396, 438].map(x => `M${x} 52h28v18h-28z`).join('') + [270, 312, 438].map(x => `M${x} 96h28v18h-28z`).join('') + 'M362 52h22v32M362 84V52M358 128V94h26v34M379 112h1', 'l', 3) + P('M500 128V84l28 44M506 94v34M514 106v22', 'l', 5) +
      man(226, 128, 6) + man(210, 128, 7) + man(194, 128, 8) + dimH(258, 500, 146, 'жилой модуль') + dimV(40, 128, 544, '2 этажа') + plate(3, 'Заявки'),
    meals: P('M300 14H410V134H300Z', 'b f') + P('M314 34h50M314 54h50M314 74h40M314 94h50M314 114h36', 'l', 3) + P('M380 34l5 5 10-11M380 54l5 5 10-11M380 94l5 5 10-11', 'l', 5) + P('M462 86L506 130L498 138L454 94Z', 'b f', 6) + P('M436 36a32 32 0 1 0 .1 0Z', 'b g', 4) + P('M421 68l11 12 21-26', 'd h', 9) + P('M318 74h32', 'd', 10) + dimV(14, 134, 284, 'A4') + plate(4, 'Проверка'),
    sverka: plate(5, 'Сверка')
  };

  /* ───────── Море: берег, лодки, маяк ───────── */
  const palm = '<path fill="var(--tr)" d="M56 142Q58 96 78 50L84 52Q66 98 64 142Z"/><g fill="var(--lf)"><path d="M81 50Q58 22 28 36Q58 36 80 54Z"/><path d="M81 50Q104 22 134 34Q104 36 82 54Z"/><path d="M81 50Q62 58 46 82Q66 64 80 54Z"/></g><g fill="var(--lf2)"><path d="M81 50Q74 16 50 8Q74 28 79 52Z"/><path d="M81 50Q94 16 120 12Q96 30 83 52Z"/><path d="M81 50Q100 58 112 84Q92 64 81 54Z"/></g>';
  const boat = (c = 'var(--co)') => `<path fill="var(--ma)" d="M29 6h2.400v70H29z"/><path fill="var(--sl)" d="M32 12L58 72H32z"/><path fill="var(--sl2)" d="M28 24L10 72H28z"/><path fill="${c}" d="M30 0l14 5-14 5z"/><path fill="var(--co)" d="M0 76h62l-9 12H8z"/>`;
  const at = (x, y, k, cls, c) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="bob ${cls}">${boat(c)}</g></g>`;
  const cabin = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/>` + Array.from({ length: Math.floor((w - 6) / 14) }, (_, i) => `<rect class="wn" x="${x + 7 + i * 14}" y="${y + 9}" width="8" height="9" rx="1"/>`).join('');
  const SEA = {
    home: `<g transform="translate(300 8)"><path fill="var(--sa)" d="M-6 151Q60 120 120 124Q170 126 214 151Z"/>${palm}<g transform="translate(196 30) scale(-.78 .78)">${palm}</g></g>${at(140, 98, .6, '', '#f2b33d')}${at(192, 112, .44, 'b2', '#3fa36c')}${at(230, 104, .52, 'b3', '#5b8fd6')}${at(272, 113, .42, '', '#c85f9a')}`,
    menu: '',
    camp: `<g class="bob"><g class="smk" fill="var(--sl2)"><circle cx="474" cy="34" r="6"/><circle cx="486" cy="24" r="8"/><circle cx="502" cy="14" r="10"/></g><path fill="var(--co)" d="M462 40h20v30h-20z"/><path fill="var(--sl)" d="M462 47h20v7h-20z"/>
      ${cabin(300, 62, 50, 28, '#e9b44c')}${cabin(354, 62, 50, 28, '#5aa9a0')}${cabin(280, 92, 50, 28, '#5aa9a0')}${cabin(334, 92, 50, 28, 'var(--sl)')}${cabin(388, 92, 50, 28, '#e9b44c')}<path fill="var(--sl)" d="M446 66h48v54h-48z"/><path class="wn" d="M452 74h36v10h-36z"/><path class="wn" d="M456 96h8v24h-8z"/>
      <path fill="var(--ma)" d="M290 34h2v28h-2z"/><path fill="var(--co)" d="M292 34l18 6-18 6z"/><g fill="var(--ma)"><circle cx="508" cy="108" r="3.600"/><path d="M504 120v-5q0-3 4-3t4 3v5z"/><circle cx="520" cy="108" r="3.600"/><path d="M516 120v-5q0-3 4-3t4 3v5z"/></g>
      <path fill="var(--co)" d="M252 120H544q-6 30-34 44H290q-28-14-38-44z"/><path fill="var(--sl)" d="M255 128H543l-3 7H258z"/></g>${at(196, 112, .44, 'b2', '#f2b33d')}`,
    meals: `<g class="beam"><path fill="url(#bm)" d="M452 40L120-30V110Z"/></g><path fill="var(--rk)" d="M356 166q16-34 58-38 60-6 92 38z"/><path fill="var(--sl)" d="M430 132l8-80h28l8 80z"/><path fill="var(--co)" d="M432.400 108h39.200l-1.800-18h-35.600zM436.400 70h31.200l-1.600-18h-28z"/><path fill="var(--ma)" d="M432 46h40v6h-40z"/><rect class="lm" x="441" y="28" width="22" height="18" rx="2"/><path fill="var(--co)" d="M436 28l16-15 16 15z"/><path class="wn" d="M447 114h10v18h-10z"/>${at(286, 108, .48, 'b2', '#f2b33d')}`,
    sverka: `<path fill="var(--ma)" d="M226 112h5v18h-5zM324 112h5v18h-5zM438 112h5v18h-5zM536 112h5v18h-5z"/><path fill="var(--co)" d="M196 124H560q-6 28-32 42H232q-28-14-36-42z"/><path fill="var(--sl)" d="M199 132H559l-3 7H202z"/>${at(112, 104, .52, 'b2', '#f2b33d')}`
  };
  const gull = '<svg viewBox="0 0 40 16"><path d="M2 9Q11-2 20 9Q29-2 38 9" fill="none" stroke="var(--gu)" stroke-width="2.600" stroke-linecap="round"/></svg>';
  const wave = (c, k) => uri(`<svg xmlns='http://www.w3.org/2000/svg' width='240' height='100' viewBox='0 0 240 100'><path d='M0 12q30-9 60 0t60 0 60 0 60 0V100H0z' fill='${c}'/><path d='M0 12q30-9 60 0t60 0 60 0 60 0' fill='none' stroke='${k}' stroke-width='2'/></svg>`);

  /* ───────── Аврора: ночь в горах, а в светлой теме — рассвет ───────── */
  const fir = (x, y, k) => `<path class="fi" transform="translate(${x} ${y}) scale(${k})" d="M0-46L14-20H7L19 0H-19L-7-20H-14z"/>`;
  const tent = (x, y, w, h, i) => `<g><path class="tn" d="M${x} ${y}L${x + w / 2} ${y - h}L${x + w} ${y}z"/><path class="gl" style="--i:${i}" d="M${x + w * .32} ${y}L${x + w / 2} ${y - h * .72}L${x + w * .68} ${y}z"/></g>`;
  const star = (x, y, r = 3) => `<path class="st" d="M${x} ${y - r * 2}L${x + r * .5} ${y - r * .5}L${x + r * 2} ${y}L${x + r * .5} ${y + r * .5}L${x} ${y + r * 2}L${x - r * .5} ${y + r * .5}L${x - r * 2} ${y}L${x - r * .5} ${y - r * .5}z"/>`;
  const HILL = '<path class="hl" d="M40 240Q210 143 400 142Q560 143 730 240z"/>';
  const NIGHT = {
    home: `${fir(300, 150, 1)}${fir(326, 152, .7)}${fir(520, 154, .95)}${fir(496, 152, .65)}<g class="smk" fill="var(--sm)"><circle cx="446" cy="66" r="5"/><circle cx="452" cy="54" r="7"/><circle cx="462" cy="40" r="9"/></g><path class="tn" d="M440 76h12v24h-12z"/><path class="wl" d="M362 104h104v42H362z"/><path class="tn" d="M350 108l64-44 64 44z"/><path class="gl" d="M376 114h20v16h-20z"/><path class="gl" style="--i:2" d="M434 114h20v16h-20z"/><path class="tn" d="M405 114h18v32h-18z"/>`,
    menu: `${fir(296, 152, .9)}${fir(516, 154, 1.050)}${fir(544, 158, .75)}<ellipse class="hz" cx="410" cy="134" rx="92" ry="34"/><path class="ln" d="M366 146L410 62L454 146M410 62v22"/><path class="tn" d="M386 90h48q2 28-24 28t-24-28z"/><path class="ln" d="M386 90q24-14 48 0"/><g class="smk" fill="var(--sm)"><circle cx="402" cy="76" r="4"/><circle cx="414" cy="64" r="6"/><circle cx="404" cy="48" r="8"/></g><g class="fl"><path fill="#ff8a3d" d="M394 146q-6-16 10-28 0 8 6 10 4-8 2-16 18 14 12 34z"/><path fill="#ffd35c" d="M402 146q-2-10 8-16 8 8 6 16z"/></g><path class="tn" d="M382 144h56v5h-56z"/><g class="spk" fill="#ffd35c"><circle cx="398" cy="120" r="1.800"/><circle cx="420" cy="114" r="1.500"/><circle cx="410" cy="104" r="1.700"/></g>`,
    camp: `${fir(270, 154, .85)}${fir(548, 160, .9)}${tent(300, 150, 74, 48, 0)}${tent(388, 148, 92, 62, 2)}${tent(486, 154, 62, 40, 4)}<path class="ln" d="M292 150V70M524 154V66M292 72Q350 104 408 84Q470 62 524 70"/><g class="lt">${[[316, 82], [342, 89], [368, 91], [394, 87], [422, 79], [450, 71], [478, 67], [504, 67]].map(([x, y], i) => `<circle style="--i:${i}" cx="${x}" cy="${y + 4}" r="3.200"/>`).join('')}</g>`,
    meals: `<g class="cn"><path class="ln2" d="M250 66L290 104L372 14"/>${star(250, 66, 3.4)}${star(290, 104, 4)}${star(330, 60, 2.6)}${star(372, 14, 4.2)}</g>${fir(382, 150, .8)}${fir(548, 158, .95)}<path class="wl" d="M416 112h84v36h-84z"/><path class="tn" d="M414 112a44 44 0 0 1 88 0z"/><path class="gl" d="M446 112L432 77l9-5 16 40z"/><path class="tn" d="M448 100L424 60l8-5 24 40z"/><path class="gl" style="--i:3" d="M428 122h14v12h-14z"/><path class="tn" d="M464 122h16v26h-16z"/>`,
    sverka: `<path class="tn" d="M226 112h5v42h-5zM324 112h5v42h-5zM438 112h5v42h-5zM536 112h5v42h-5z"/>${fir(196, 154, .8)}${fir(380, 156, .7)}${fir(552, 158, .95)}${fir(530, 160, .6)}`
  };

  /* ───────── оформление ───────── */
  const Y = { home: 196, menu: 196, camp: 176, meals: 150, sverka: 166 }[site];
  const CSS = `:host{display:block!important;position:relative!important;height:0!important;margin:0!important;padding:0!important;z-index:-1!important;pointer-events:none!important}
  .sc{--y:${Y}px;position:absolute;left:0;right:0;top:0;height:calc(var(--y) + 54px);overflow:hidden}
  .bare>*:not(.rl):not(.mk):not(.ss):not(.cu){visibility:hidden}
  .m{position:absolute;top:calc(var(--y) - 150px);right:max(16px,calc((100% - ${{ meals: 1180, sverka: 1288 }[site] || 1320}px)/2 + 8px));width:560px;height:234px;transform-origin:100% 150px${site === 'menu' ? ';transform:scale(.8)' : ''}}
  .m svg{width:100%;height:100%;overflow:visible;display:block}.bob,.smk circle,.fl path,.spk circle{transform-box:fill-box}
  @media(max-width:1100px){.m{transform:scale(.8)}}@media(max-width:900px){.m{transform:scale(.66)}}@media(max-width:1180px){.sun,.pl{display:none}}@media(max-width:760px){.sc{display:none}}@media print{:host{display:none!important}}
  .still *,.off *,.still *::before,.off *::before{animation-play-state:paused!important}
  /* чертёж */
  .strict .rl{position:absolute;left:0;right:0;top:0;height:15px;border-bottom:1px solid var(--s-bd2);background:repeating-linear-gradient(90deg,var(--s-bd2) 0 1px,transparent 1px 120px) 0 0/100% 15px,repeating-linear-gradient(90deg,var(--s-bd2) 0 1px,transparent 1px 60px) 0 100%/100% 10px no-repeat,repeating-linear-gradient(90deg,var(--s-bd2) 0 1px,transparent 1px 12px) 0 100%/100% 6px no-repeat}
  .strict .mk{position:absolute;top:0;left:-6px;width:12px;height:15px;background:var(--rd);clip-path:polygon(0 0,100% 0,50% 100%);transform:translateX(calc(var(--x,62vw)));transition:transform .12s linear}
  .strict path{fill:none;stroke:var(--s-acc);stroke-width:1.300;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 1;animation:draw 1s cubic-bezier(.5,0,.2,1) calc(var(--i)*90ms) backwards}
  .dark.strict path{stroke:#dbe9ff}.strict path.b{stroke-width:2.200}.strict path.f{fill:var(--s-bg)}.strict path.g{fill:color-mix(in srgb,var(--s-soft) 60%,transparent)}.strict path.q{opacity:.55}.strict path.c{opacity:.4;stroke-width:.9}
  .strict path.d{stroke:var(--rd);stroke-width:1.100}.strict path.h{stroke-width:3.400}.strict text{font:500 10.500px var(--s-fn);fill:var(--s-acc)}.dark.strict text{fill:#dbe9ff}.strict text.td{fill:var(--rd)}.strict text{animation:show .5s 1.100s backwards}
  .strict{--rd:#cf3a2a}.dark.strict{--rd:#ffa294}
  @keyframes draw{from{stroke-dashoffset:1}}@keyframes show{from{opacity:0}}
  /* море */
  .sea{--co:#c65f45;--sl:#fdfcf6;--sl2:#e9e4d4;--ma:#27474f;--sa:#ecd59f;--tr:#9a7448;--lf:#2f8a5a;--lf2:#3fa36c;--rk:#7d918f;--gu:#2c5560;--wn:#27474f;--w1:${wave('#a9dbd5', 'rgba(255,255,255,.7)')};--w2:${wave('#81c7bf', 'rgba(255,255,255,.55)')}}
  .dark.sea{--co:#9c4f3d;--sl:#cfdfe1;--sl2:#9fb8bd;--ma:#b8d0d4;--sa:#2d4a44;--tr:#2f423f;--lf:#16443c;--lf2:#1d5449;--rk:#24454c;--gu:#a9c9ce;--wn:#ffd978;--w1:${wave('#10394a', 'rgba(159,214,224,.3)')};--w2:${wave('#0c2f3c', 'rgba(159,214,224,.22)')}}
  .sea .sun{position:absolute;left:calc(50% + ${(dayPart * 15).toFixed(1)}%);top:calc(var(--y) - ${Math.round(34 + Math.sin(dayPart * Math.PI) * 78)}px);width:76px;height:76px;border-radius:50%;background:#f8d582;opacity:.9;box-shadow:0 0 0 14px rgba(248,213,130,.25),0 0 0 30px rgba(248,213,130,.12);animation:breathe 7s ease-in-out infinite alternate}
  .dark.sea .sun{width:46px;height:46px;background:#f3efd8;box-shadow:0 0 0 16px rgba(243,239,216,.07),0 0 0 34px rgba(243,239,216,.04)}
  .sea .wv{position:absolute;left:0;width:calc(100% + 240px);height:100px;top:calc(var(--y) - 12px);background:var(--w1) repeat-x;animation:drift 16s linear infinite}.sea .v2{top:calc(var(--y) + 12px);background:var(--w2) -90px 0 repeat-x;animation-duration:24s;animation-direction:reverse}
  .sea.sc{-webkit-mask-image:linear-gradient(#000 calc(100% - 44px),transparent);mask-image:linear-gradient(#000 calc(100% - 44px),transparent)}
  .bob{animation:bob 4.600s ease-in-out infinite alternate}.b2{animation-duration:3.700s}.b3{animation-duration:5.300s}.sea svg .bob{transform-origin:50% 100%}
  .sea .wn{fill:var(--wn)}.sea .lm{fill:#ffd978;animation:lamp 2.400s ease-in-out infinite alternate}.beam{transform-box:view-box;transform-origin:452px 38px;animation:sweep 9s ease-in-out infinite alternate}
  .sea .sail{position:absolute;top:calc(var(--y) - 40px);left:-31px;width:46px;height:56px;transform:translateX(max(47vw,var(--x,54vw)));transition:transform 7s cubic-bezier(.3,.1,.2,1)}
  @media(max-width:1100px){.sea .sail{transform:translateX(max(66vw,var(--x,66vw)))}}
  .sea .gl0{position:absolute;top:calc(var(--y) - var(--t));left:44vw;width:34px;animation:fly var(--d) linear var(--w) infinite}.gl0 svg{display:block;animation:flap .5s ease-in-out infinite alternate}
  .smk circle{animation:smoke 4.500s ease-out infinite}.smk circle:nth-child(2){animation-delay:-1.500s}.smk circle:nth-child(3){animation-delay:-3s}
  @keyframes drift{to{transform:translateX(-240px)}}@keyframes bob{from{transform:translateY(-2px) rotate(-1deg)}to{transform:translateY(3px) rotate(1.200deg)}}@keyframes breathe{to{transform:scale(1.050)}}@keyframes sweep{from{transform:rotate(-9deg)}to{transform:rotate(11deg)}}@keyframes lamp{to{opacity:.6}}
  @keyframes fly{0%{transform:translate(0,26px);opacity:0}8%{opacity:1}50%{transform:translate(28vw,-14px)}100%{transform:translate(62vw,18px)}}@keyframes flap{from{transform:scaleY(1)}to{transform:scaleY(.35)}}@keyframes smoke{0%{opacity:0;transform:translate(0,10px)}30%{opacity:.6}100%{opacity:0;transform:translate(12px,-12px)}}
  /* аврора */
  .aurora{--sm:rgba(255,255,255,.8);--r1:#b9a8ee;--r2:#9d8ae2;--hl:#7f6bcf;--tn:#5b46ad;--wl:#8f7ddb;--fi:#6a56bd;--gl:#ffe7a6;--ln:#5b46ad}
  .dark.aurora{--sm:rgba(210,200,255,.5);--r1:#2a2166;--r2:#1f1850;--hl:#150f3b;--tn:#0c0826;--wl:#2d2368;--fi:#0f0a30;--gl:#ffc861;--ln:#8a78d6}
  .aurora.sc{-webkit-mask-image:linear-gradient(#000 calc(100% - 50px),transparent);mask-image:linear-gradient(#000 calc(100% - 50px),transparent)}
  .aurora .cu{position:absolute;top:-40px;height:calc(var(--y) + 30px);left:var(--l);width:var(--w);opacity:.75;transform-origin:50% 100%;background:linear-gradient(to top,transparent,var(--a) 22%,var(--b) 62%,transparent);-webkit-mask-image:var(--ms);mask-image:var(--ms);--ms:linear-gradient(90deg,transparent,#000 9%,rgba(0,0,0,.35) 17%,#000 27%,rgba(0,0,0,.5) 38%,#000 46%,rgba(0,0,0,.25) 58%,#000 68%,rgba(0,0,0,.45) 79%,#000 88%,transparent);animation:curtain var(--d) ease-in-out infinite alternate}
  .aurora .c1{--l:36%;--w:44%;--a:rgba(45,212,191,.42);--b:rgba(167,139,250,.38);--d:13s}.aurora .c2{--l:58%;--w:50%;--a:rgba(244,114,182,.34);--b:rgba(129,140,248,.4);--d:17s}.aurora .c3{--l:-8%;--w:54%;height:calc(var(--y) - 40px);--a:rgba(251,191,36,.24);--b:rgba(244,114,182,.25);--d:21s}
  .dark.aurora .c1{--a:rgba(52,240,170,.62);--b:rgba(96,120,255,.42)}.dark.aurora .c2{--a:rgba(70,235,215,.5);--b:rgba(192,90,250,.5)}.dark.aurora .c3{--a:rgba(120,255,160,.3);--b:rgba(236,72,153,.32)}
  .aurora .ss,.aurora .ss::before{position:absolute;inset:0;background:radial-gradient(1.400px 1.400px at 24px 34px,#fff,transparent),radial-gradient(1px 1px at 96px 92px,#fff,transparent),radial-gradient(1.200px 1.200px at 168px 22px,#dcd2ff,transparent),radial-gradient(1px 1px at 214px 124px,#fff,transparent),radial-gradient(1.600px 1.600px at 262px 62px,#cfe6ff,transparent);background-size:290px 150px;opacity:.75}
  .aurora .ss::before{content:"";background-position:130px 70px;animation:twinkle 3.600s ease-in-out infinite alternate}.aurora:not(.dark) .ss{display:none}
  .aurora .rg{position:absolute;left:0;width:100%;height:150px;top:calc(var(--y) - 92px)}.aurora .rg path{fill:var(--r1)}.aurora .rg path+path{fill:var(--r2)}
  .aurora .hl{fill:var(--hl)}.aurora .tn{fill:var(--tn)}.aurora .wl{fill:var(--wl)}.aurora .fi{fill:var(--fi)}.aurora .gl{fill:var(--gl);animation:glow 3.200s ease-in-out calc(var(--i,0)*-.7s) infinite alternate}
  .aurora .ln{fill:none;stroke:var(--ln);stroke-width:2;stroke-linecap:round}.aurora .ln2{fill:none;stroke:var(--s-acc);stroke-width:1.600;stroke-dasharray:3 5;opacity:.8}.aurora .st{fill:var(--s-acc2);animation:twinkle 2.600s ease-in-out infinite alternate}.aurora .st:nth-of-type(odd){animation-delay:-1.300s}
  .aurora .lt circle{fill:var(--gl);stroke:var(--tn);stroke-width:.8;animation:glow 1.800s ease-in-out calc(var(--i)*-.35s) infinite alternate}.aurora .hz{fill:#ffb35c;opacity:.28;animation:glow2 1.300s ease-in-out infinite alternate}
  .aurora .fl path{transform-origin:50% 100%;animation:flame .55s ease-in-out infinite alternate}.aurora .fl path+path{animation-duration:.4s}.aurora .spk circle{animation:spark 2.400s ease-out infinite}.aurora .spk circle:nth-child(2){animation-delay:-.8s}.aurora .spk circle:nth-child(3){animation-delay:-1.600s}
  .aurora.joy .cu{filter:brightness(1.700)}
  @keyframes curtain{0%{transform:translateX(-3%) scaleY(.86) skewX(-7deg);opacity:.5}50%{opacity:.95}100%{transform:translateX(5%) scaleY(1.080) skewX(8deg);opacity:.65}}@keyframes twinkle{from{opacity:.25}to{opacity:1}}@keyframes glow{from{opacity:.72}to{opacity:1}}@keyframes glow2{from{opacity:.18}to{opacity:.36}}
  @keyframes flame{from{transform:scaleY(.86) skewX(-4deg)}to{transform:scaleY(1.100) skewX(5deg)}}@keyframes spark{0%{opacity:0;transform:none}20%{opacity:1}100%{opacity:0;transform:translate(9px,-48px)}}`;

  const RIDGE = '<svg class="rg" viewBox="0 0 1440 150" preserveAspectRatio="none"><path d="M0 104L120 92L250 101L380 86L500 97L610 72L700 88L800 46L880 78L960 54L1060 88L1180 26L1270 72L1350 46L1440 76V150H0z"/><path d="M0 120L160 108L300 119L450 104L590 117L720 98L850 118L980 92L1100 116L1230 88L1340 114L1440 94V150H0z"/></svg>';
  const m = (b, d = '') => b ? `<div class="m"><svg viewBox="0 0 560 234">${d}${b}</svg></div>` : '';
  const DRAW = {
    strict: () => `<div class="rl"></div><div class="mk"></div>${m(DRAFT[site])}`,
    sea: dark => `<div class="sun"></div>${[[118, 34, -4], [92, 47, -30]].map(([t, d, w]) => `<div class="gl0" style="--t:${t}px;--d:${d}s;--w:${w}s">${gull}</div>`).join('')}<div class="wv"></div>${m(SEA[site], `<defs><linearGradient id="bm" x1="1" x2="0"><stop offset="0" stop-color="#ffe08a" stop-opacity="${dark ? .5 : .75}"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></linearGradient></defs>`)}<div class="sail"><div class="bob"><svg viewBox="0 0 62 90">${boat('#f2b33d')}</svg></div></div><div class="wv v2"></div>`,
    aurora: () => `<div class="ss"></div><div class="cu c1"></div><div class="cu c2"></div><div class="cu c3"></div>${RIDGE}${m(HILL + NIGHT[site])}`
  };

  /* ───────── сцена и слой откликов ───────── */
  const make = (tag, css) => { if (!customElements.get(tag)) customElements.define(tag, class extends HTMLElement {}); const e = document.createElement(tag); e.setAttribute('aria-hidden', 'true'); const r = e.attachShadow({ mode: 'open' }), st = document.createElement('style'), box = document.createElement('div'); st.textContent = css; r.append(st, box); return [e, box]; };
  const [scene, sc] = make('suite-scene', CSS);
  const [spark, sp] = make('suite-spark', `:host{display:block!important;position:fixed!important;inset:0!important;z-index:10060!important;pointer-events:none!important;overflow:hidden!important;contain:strict}div{pointer-events:none}@media print{:host{display:none!important}}
  .c{position:absolute;width:0;height:0}.c i,.c svg{position:absolute;display:block}
  .aim{left:-22px;top:-22px;width:44px;height:44px;fill:none;stroke:#d6402f;stroke-width:1.600;animation:aim .5s ease-out forwards}
  .ring{left:-26px;top:-13px;width:52px;height:26px;border:2px solid #4fb3a8;border-radius:50%;animation:ring .6s ease-out forwards}
  .drop{left:-3px;top:-4px;width:6px;height:8px;border-radius:60% 60% 50% 50%;background:#4fb3a8;animation:drop .62s cubic-bezier(.2,.7,.6,1) forwards}
  .sprk{left:-2px;top:-2px;width:5px;height:5px;border-radius:50%;background:var(--k);box-shadow:0 0 8px var(--k);animation:sprk .7s cubic-bezier(.1,.7,.3,1) forwards}
  .stamp{position:absolute;right:max(30px,calc((100% - 1320px)/2 + 60px));top:calc(var(--suite-h,60px) + 90px);padding:10px 22px 8px;border:4px double #d6402f;border-radius:4px;color:#d6402f;background:color-mix(in srgb,var(--s-pp) 86%,transparent);font:700 27px/1.1 var(--s-fn);text-transform:uppercase;letter-spacing:.06em;text-align:center;animation:stamp 2.600s cubic-bezier(.2,1.300,.4,1) forwards}.stamp small{display:block;margin-top:4px;font-size:12.500px;font-weight:600;letter-spacing:0}
  .dk .stamp{color:#ffb3a7;border-color:#ffb3a7}
  .g{position:absolute;left:-60px;top:calc(var(--suite-h,60px) + var(--t));width:var(--z);animation:flock var(--d) cubic-bezier(.4,.1,.6,.9) var(--w) both}.g svg{display:block;width:100%;animation:flap .22s ease-in-out infinite alternate}
  .m{position:absolute;left:var(--l);top:calc(var(--suite-h,60px) - 20px);width:170px;height:2.500px;border-radius:2px;background:linear-gradient(90deg,transparent,#c9b6ff 60%,#fff);filter:drop-shadow(0 0 6px #a78bfa);transform:rotate(24deg) translateX(-200px);opacity:0;animation:meteor 1.300s ease-in var(--w) both}
  .lgt.m{background:linear-gradient(90deg,transparent,#a78bfa 60%,#7c3aed)}
  .spot{position:absolute;left:-230px;top:-230px;width:460px;height:460px;border-radius:50%;opacity:0;transition:opacity .5s;background:radial-gradient(closest-side,rgba(124,58,237,.10),transparent)}.dk .spot{background:radial-gradient(closest-side,rgba(167,139,250,.13),transparent)}
  @keyframes aim{0%{transform:scale(.3) rotate(-40deg);opacity:0}40%{opacity:1}100%{transform:scale(1.150);opacity:0}}@keyframes ring{from{transform:scale(.2);opacity:1}to{transform:scale(1.500);opacity:0}}@keyframes drop{60%{opacity:1}to{transform:translate(var(--dx),var(--dy));opacity:0}}@keyframes sprk{to{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}
  @keyframes stamp{0%{transform:rotate(-9deg) scale(2.600);opacity:0}13%{transform:rotate(-9deg) scale(1);opacity:.95}78%{transform:rotate(-9deg) scale(1);opacity:.95}100%{transform:rotate(-9deg) scale(1);opacity:0}}
  @keyframes flock{0%{transform:translate(0,120px)}100%{transform:translate(calc(100vw + 140px),var(--e))}}@keyframes flap{from{transform:scaleY(1)}to{transform:scaleY(.3)}}@keyframes meteor{10%{opacity:1}100%{transform:rotate(24deg) translateX(720px);opacity:0}}`);
  const moves = () => S.fx && !calm.matches;
  const put = (html, x, y, ms) => { const e = document.createElement('div'); e.className = 'c'; if (x !== undefined) { e.style.left = x + 'px'; e.style.top = y + 'px'; } else e.style.cssText = 'inset:0;width:auto;height:auto'; e.innerHTML = html; sp.append(e); setTimeout(() => e.remove(), ms); return e; };
  const fan = (n, r1, r2, cls, col) => Array.from({ length: n }, (_, i) => { const a = cls === 'drop' ? rnd(-2.7, -.45) : i / n * 6.283 + rnd(-.2, .2), r = rnd(r1, r2); return `<i class="${cls}" style="--dx:${(Math.cos(a) * r).toFixed(1)}px;--dy:${(Math.sin(a) * r).toFixed(1)}px${col ? ';--k:' + col[i % col.length] : ''}"></i>`; }).join('');

  let drawn = '';
  function paint() {
    const key = [S.style, S.theme, S.fx].join(), dark = S.theme === 'dark'; if (key === drawn) return;
    const redraw = drawn && drawn.split(',')[0] === S.style; drawn = key;
    const own = site === 'menu' && S.style === 'sea';   /* у меню в «Море» уже есть свой берег */
    sc.className = `sc ${S.style}${dark ? ' dark' : ''}${calm.matches ? ' still' : ''}${sc.classList.contains('off') ? ' off' : ''}${sc.classList.contains('bare') ? ' bare' : ''}`;
    sc.innerHTML = S.fx && !own ? DRAW[S.style](dark) : '';
    if (redraw || calm.matches) sc.querySelectorAll('.strict path,.strict text').forEach(e => { e.style.animation = 'none'; });
    sp.className = dark ? 'dk' : ''; sp.innerHTML = '<div class="spot"></div>';
  }

  /* мышка */
  let mx = 0, my = 0, tick = 0;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || !moves()) return; mx = e.clientX; my = e.clientY;
    if (!tick) tick = requestAnimationFrame(() => { tick = 0;
      if (S.style === 'aurora') { const s = sp.firstElementChild; if (s) { s.style.transform = `translate(${mx}px,${my}px)`; s.style.opacity = 1; } }
      else if (!sc.classList.contains('off')) sc.style.setProperty('--x', mx + 'px'); });
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { const s = sp.firstElementChild; if (s) s.style.opacity = 0; });

  /* нажатие на кнопку или вкладку */
  addEventListener('pointerdown', e => {
    if (!moves() || e.button) return;
    const b = e.composedPath().find(n => n.matches && n.matches('button,a,[role=button],.btn,.dropzone,.drop-zone,.dz,label[for]')); if (!b || b.disabled) return;
    const x = e.clientX, y = e.clientY;
    if (S.style === 'strict') put('<svg class="aim" viewBox="0 0 44 44"><circle cx="22" cy="22" r="13"/><path d="M22 2v12M22 30v12M2 22h12M30 22h12"/></svg>', x, y, 520);
    else if (S.style === 'sea') put('<i class="ring"></i>' + fan(6, 18, 40, 'drop'), x, y, 660);
    else put(fan(9, 20, 46, 'sprk', ['#a78bfa', '#5eead4', '#f9a8d4', '#fde68a']), x, y, 740);
  }, { passive: true });

  /* удачное действие: SUITE.cheer('День сохранён') */
  let last = 0;
  S.cheer = text => {
    if (!moves() || document.hidden || Date.now() - last < 2500) return; last = Date.now();
    if (S.style === 'strict') { const e = put('<div class="stamp"><span></span><small></small></div>', undefined, 0, 2650); e.querySelector('span').textContent = text || 'Готово'; e.querySelector('small').textContent = new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
    else if (S.style === 'sea') put(Array.from({ length: 9 }, () => `<div class="g" style="--gu:var(--s-acc);--t:${rnd(10, 190) | 0}px;--e:${rnd(-120, 20) | 0}px;--z:${rnd(24, 48) | 0}px;--d:${rnd(2.4, 3.6).toFixed(2)}s;--w:${rnd(0, .9).toFixed(2)}s">${gull}</div>`).join(''), undefined, 0, 4700);
    else { put([8, 34, 60, 78].map((l, i) => `<div class="m${S.theme === 'dark' ? '' : ' lgt'}" style="--l:${l}%;--w:${(i * .28).toFixed(2)}s"></div>`).join(''), undefined, 0, 2600); sc.classList.add('joy'); setTimeout(() => sc.classList.remove('joy'), 2200); }
  };

  const start = () => {
    const main = document.querySelector('main'); if (!main || document.querySelector('suite-scene')) return;
    const box = site === 'sverka' && document.querySelector('.hero') || main;      /* у «Сверки» заголовок стоит в шапке над main */
    box.before(scene); document.body.append(spark); paint();
    document.addEventListener('suite:change', paint); calm.addEventListener('change', () => { drawn = ''; paint(); });
    /* горизонт картинки — сразу под текстом заголовка, поэтому вода и горы не заходят под буквы;
       на вкладках без заголовка (карточки с самого верха) картинки нет */
    const head = () => site === 'meals' ? [...main.querySelectorAll('.pagehead')].find(e => e.offsetParent) : box.querySelector({ home: '.lead', sverka: 'h1+p' }[site] || 'h1+.muted');
    const place = () => {
      const h = head(); sc.classList.toggle('bare', !h); if (!h) { sc.style.top = ''; return; }
      const m0 = box.getBoundingClientRect().top, top = site === 'meals' ? Math.max(0, h.getBoundingClientRect().top - m0 - 24) : 0, end = (site === 'meals' ? h.lastElementChild : h).getBoundingClientRect().bottom - m0 - top;
      const y = Math.round(Math.max(site === 'meals' ? 132 : 150, end + 16)) + 'px';
      sc.style.top = top + 'px'; sc.style.setProperty('--y', y); root.style.setProperty('--scene-y', y);
    };
    if (site !== 'menu') {
      place(); if (window.ResizeObserver) new ResizeObserver(place).observe(box);
      const seen = new MutationObserver(place); [...main.children].forEach(e => seen.observe(e, { attributes: true, attributeFilter: ['class'] }));
      document.addEventListener('suite:change', () => requestAnimationFrame(place)); if (document.fonts) document.fonts.ready.then(place);
    }
    if (window.IntersectionObserver) new IntersectionObserver(([v]) => sc.classList.toggle('off', !v.isIntersecting)).observe(sc);
  };
  if (document.body && document.querySelector('main')) start(); else document.addEventListener('DOMContentLoaded', start);
})();
