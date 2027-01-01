/* day.js — состояние дня в карточках «Главной»: загружены ли заявки, скачано ли меню, когда сверяли Report.
   Отметки оставляют сами сайты в памяти браузера (адрес у всех один): в них только числа и даты, без имён.
     suite-day-count — «Подсчёт заявок»: { ts, files, errors, day, night, lbx, missing, repeats }   (markDay() в script.js)
     suite-day-menu  — «Генерация Меню»: [{ from, to, week, ts, whole: ['Word', 'JPEG'] }]           (markWeek() в dict.js)
     suite-day-sverka — «Сверка Report»: { ts, days, lost, n }   дней сверено, людей пропало, пропаж всего   (markDay() в app.js)
   Видно только то, что сделано на этом компьютере. Правила — count(), menu() и sverka(), проверка: node tests/day.test.js */
(function (root) {
  'use strict';
  const pl = (n, a, b, c) => { const x = n % 10, y = n % 100; return x === 1 && y !== 11 ? a : x >= 2 && x <= 4 && (y < 10 || y >= 20) ? b : c; };
  const noon = (d) => { const x = new Date(d); x.setHours(12, 0, 0, 0); return x.getTime(); }, DAY = 864e5;
  const date = (d) => new Date(d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }), time = (d) => new Date(d).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  const num = (n) => Number(n || 0).toLocaleString('ru-RU'), ru = (s) => { const m = /^(\d\d)\.(\d\d)\.(\d{4})$/.exec(s || ''); return m ? new Date(+m[3], m[2] - 1, +m[1], 12).getTime() : NaN; };

  /* ответ: { ok: 'yes' | 'warn' | 'no', text } или null, если показывать нечего */
  function count(m, now) {
    if (!m || !(m.ts > 0)) return null;
    if (noon(m.ts) !== noon(now)) return { ok: 'no', text: `Сегодня заявки ещё не загружали. Последние: ${date(m.ts)}.` };
    const bad = [m.missing && `не прислали: ${m.missing}`, m.repeats && `повторы: ${m.repeats}`, m.errors && `ошибок в файлах: ${m.errors}`].filter(Boolean);
    return { ok: bad.length ? 'warn' : 'yes', text: `Сегодня в ${time(m.ts)}: день ${num(m.day)}, ночь ${num(m.night)}, ланчбоксы ${num(m.lbx)}.${bad.length ? ` Проверьте, ${bad.join(', ')}.` : ''}` };
  }
  function menu(list, now) {
    const L = (Array.isArray(list) ? list : []).filter((w) => ru(w.from) && ru(w.to)); if (!L.length) return null;
    const at = (d) => L.find((w) => ru(w.from) <= d && d <= ru(w.to)), today = noon(now), cur = at(today);
    const what = (w) => (w.whole && w.whole.length ? w.whole.map((x) => (x === 'JPEG' ? 'картинки' : x)).sort().join(' и ') : 'отдельные дни');
    if (!cur) return { ok: 'no', text: 'На эту неделю меню ещё не скачано.' };
    // за два дня до конца недели напоминает о следующей
    if (ru(cur.to) - today <= DAY * 1.5) { const next = at(ru(cur.to) + DAY); return next ? { ok: 'yes', text: `Меню на следующую неделю скачано: ${what(next)}.` } : { ok: 'warn', text: `Меню с ${date(ru(cur.to) + DAY)} ещё не скачано.` }; }
    return { ok: 'yes', text: `Меню по ${date(ru(cur.to))} скачано: ${what(cur)}.` };
  }
  function sverka(m, now) {
    if (!m || !(m.ts > 0) || !(m.days > 0)) return null;
    const when = noon(m.ts) === noon(now) ? `Сегодня в ${time(m.ts)}` : date(m.ts)[0].toUpperCase() + date(m.ts).slice(1), d = `${num(m.days)} ${pl(m.days, 'день', 'дня', 'дней')}`;
    return m.lost > 0 ? { ok: 'warn', text: `${when}: сверено ${d}, ${pl(m.lost, 'пропал', 'пропали', 'пропало')} ${num(m.lost)} ${pl(m.lost, 'человек', 'человека', 'человек')}.` } : { ok: 'yes', text: `${when}: сверено ${d}, никто не пропал.` };
  }
  const api = { count, menu, sverka };
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }

  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  function paint() {
    document.querySelectorAll('[data-day]').forEach((el) => {
      const k = el.dataset.day, r = api[k](read('suite-day-' + k), Date.now());
      el.hidden = !r; if (!r) return;
      el.dataset.ok = r.ok; el.textContent = r.text;
    });
  }
  paint();
  addEventListener('storage', (e) => { if (!e.key || e.key.startsWith('suite-day-')) paint(); });      // посчитали в соседней вкладке
  addEventListener('pageshow', paint); document.addEventListener('visibilitychange', paint);          // вернулись на вкладку, мог начаться новый день
})(typeof self !== 'undefined' ? self : this);
