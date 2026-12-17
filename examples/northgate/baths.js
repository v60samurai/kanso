// Everything is fictional. ?at=12:30 shows the board at another time.
const OPEN = 6, CLOSE = 21, DAY = [[1, 6, 6, 7, 'Lane swim'], [1, 2, 7, 12, 'Lane swim'], [3, 4, 7, 9, 'Otters club'], [5, 6, 7, 10, 'Lane swim'], [3, 4, 9, 12, 'Lessons'], [5, 6, 10, 12, 'Aqua aerobics'], [1, 6, 12, 13, 'Closed for cleaning'], [1, 4, 13, 21, 'Lane swim'], [5, 6, 13, 21, 'Lessons']]
  .map(([a, b, from, to, name]) => ({ a, b, from, to, name, swim: name === 'Lane swim', shut: name.startsWith('Closed') }));
const asked = new URLSearchParams(location.search).get('at'), clock = /^([01]\d|2[0-3]):[0-5]\d$/.test(asked) ? asked : '07:40', now = +clock.slice(0, 2) + clock.slice(3) / 60;

const list = xs => xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}` : `${xs[0]}`;
const span = s => Array.from({ length: s.b - s.a + 1 }, (_, i) => s.a + i);
const lanes = ss => { const n = ss.flatMap(span).sort((x, y) => x - y); return n.length === 6 ? 'every lane' : `lanes ${n.length > 2 && n.at(-1) - n[0] === n.length - 1 ? `${n[0]} to ${n.at(-1)}` : list(n)}`; };
const hour = h => `${String(h).padStart(2, '0')}:00`, Up = t => t[0].toUpperCase() + t.slice(1);
function answer() {
  const on = DAY.filter(s => s.swim && s.from <= now && now < s.to).sort((x, y) => y.to - x.to), next = DAY.filter(s => s.swim && s.from > now).sort((x, y) => x.from - y.from);
  if (on.length) return [`Swim now in ${lanes(on)}`, on.map(s => `${Up(lanes([s]))} until ${hour(s.to)}.`).join(' ')];
  if (next.length) return [`You can swim from ${hour(next[0].from)}`, `${Up(lanes(next.filter(s => s.from === next[0].from)))}, until ${hour(next[0].to)}.`];
  return ['The pool is closed for today', `It opens again at ${hour(OPEN)} tomorrow.`];
}
const $ = q => document.querySelector(q), el = (tag, text = '', cls = '') => Object.assign(document.createElement(tag), { textContent: text, className: cls });
const put = (e, vars) => { for (const k in vars) e.style.setProperty(`--${k}`, vars[k]); return e; };
[$('#answer').textContent, $('#until').textContent] = answer();
for (const s of DAY) {
  const on = s.from <= now && now < s.to, gone = now - s.from, side = on ? gone <= s.to - now ? 'after' : 'before' : '';
  const li = put(el('li', '', [s.swim && 'swim', s.shut && 'shut', s.to <= now && 'past', s.to - s.from === 1 && 'short', side].filter(Boolean).join(' ')), { lane: s.a - 1, lanes: s.b - s.a + 1, from: s.from - OPEN, hours: s.to - s.from, gone });
  li.append(el('b', s.name), el('span', `${lanes([s])}, `, 'sr'), el('span', `${hour(s.from)} to ${hour(s.to)}`)); $('.pool ul').append(li);
}
for (let i = 0; i < 6; i++) { const e = put(el('span', '', 'lane'), { i }); e.append(el('i', 'Lane '), `${i + 1}`); $('.axis').append(e); }
// An hour gives way to the time it is.
for (let h = OPEN; h < CLOSE; h += 2) if (h - now > .55 || now - h > 1.35) $('.axis').append(put(el('span', hour(h), 'hour'), { i: h - OPEN }));
if (now >= OPEN && now < CLOSE) { put($('.now'), { at: now - OPEN }); $('.now time').textContent = clock; } else $('.now').remove();
$('main').hidden = false;
