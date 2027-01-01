/* Строка состояния дня на «Главной» (day.js). Запуск: node tests/day.test.js. Данные вымышленные. */
'use strict';
const assert = require('assert'), D = require('../day.js');
let n = 0; const t = (name, f) => { try { f(); n++; } catch (e) { console.error('✗ ' + name + '\n  ' + e.message.split('\n').slice(0, 6).join('\n  ')); process.exitCode = 1; } };
const at = (d, h = 10, m = 0) => new Date(2026, 11, d, h, m).getTime(), eq = (r, ok, re) => { assert.strictEqual(r && r.ok, ok); assert.match(r.text, re); };
const day = (o = {}) => ({ ts: at(17, 8, 5), files: 3, errors: 0, day: 1250, night: 40, lbx: 7, missing: 0, repeats: 0, ...o });
const week = (a, b, whole = ['Word', 'JPEG']) => ({ from: a, to: b, week: 1, ts: at(7), whole }), W1 = week('07.12.2026', '13.12.2026'), W2 = week('14.12.2026', '20.12.2026', ['Word']);

t('заявок ещё не было: строки нет', () => [null, undefined, {}, { ts: 0 }, 'мусор'].forEach((x) => assert.strictEqual(D.count(x, at(17)), null)));
t('посчитано сегодня', () => { eq(D.count(day(), at(17, 9)), 'yes', /^Сегодня в 08:05: день 1.250, ночь 40, ланчбоксы 7\.$/); });
t('посчитано сегодня, но есть что проверить', () => eq(D.count(day({ missing: 2, repeats: 3, errors: 1 }), at(17, 9)), 'warn', /Проверьте, не прислали: 2, повторы: 3, ошибок в файлах: 1\.$/));
t('последняя загрузка вчера', () => eq(D.count(day(), at(18, 0, 5)), 'no', /ещё не загружали\. Последние: 17 декабря/));
t('весь сегодняшний день строка держится', () => eq(D.count(day(), at(17, 23, 59)), 'yes', /Сегодня/));

t('меню не скачивали: строки нет', () => [null, [], {}, 'мусор', [{ from: 'x', to: 'y' }]].forEach((x) => assert.strictEqual(D.menu(x, at(9)), null)));
t('неделя скачана', () => eq(D.menu([W1], at(9)), 'yes', /^Меню по 13 декабря скачано: Word и картинки\.$/));
t('скачан только Word', () => eq(D.menu([W2], at(15)), 'yes', /: Word\.$/));
t('скачаны только отдельные дни', () => eq(D.menu([week('07.12.2026', '13.12.2026', [])], at(9)), 'yes', /: отдельные дни\.$/));
t('первый и последний день недели входят в неё', () => { eq(D.menu([W1], at(7, 0, 1)), 'yes', /Меню по 13/); eq(D.menu([W1, W2], at(13, 23, 59)), 'yes', /следующую/); });
t('в субботу напоминает о следующей неделе', () => { eq(D.menu([W1], at(11, 23)), 'yes', /Меню по 13/); eq(D.menu([W1], at(12, 1)), 'warn', /Меню с 14 декабря ещё не скачано/); eq(D.menu([W1, W2], at(12)), 'yes', /следующую неделю скачано: Word/); });
t('на текущую неделю меню нет', () => eq(D.menu([W1], at(16)), 'no', /На эту неделю/));
t('порядок отметок не важен', () => eq(D.menu([W2, W1], at(9)), 'yes', /по 13 декабря/));
t('переход через Новый год', () => eq(D.menu([week('28.12.2026', '03.01.2027')], new Date(2027, 0, 1, 9).getTime()), 'yes', /по 3 января/));

const rep = (o = {}) => ({ ts: at(17, 8, 5), days: 31, lost: 2, n: 13, ...o });
t('Report не сверяли: строки нет', () => [null, {}, 'мусор', { ts: 0, days: 3 }, { ts: 5, days: 0 }].forEach((x) => assert.strictEqual(D.sverka(x, at(17)), null)));
t('сверено сегодня, есть пропавшие', () => eq(D.sverka(rep(), at(17, 9)), 'warn', /^Сегодня в 08:05: сверено 31 день, пропали 2 человека\.$/));
t('сверено раньше: стоит дата', () => eq(D.sverka(rep({ days: 3, lost: 1 }), at(20)), 'warn', /^17 декабря: сверено 3 дня, пропал 1 человек\.$/));
t('никто не пропал', () => eq(D.sverka(rep({ days: 14, lost: 0, n: 0 }), at(17, 9)), 'yes', /сверено 14 дней, никто не пропал\.$/));

if (!process.exitCode) console.log(`day: все проверки пройдены (${n})`);
