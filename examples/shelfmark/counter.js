const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const { attrs = {}, ...rest } = props, e = Object.assign(document.createElement(tag), rest); for (const k in attrs) e.setAttribute(k, attrs[k]); e.append(...kids.filter(k => k || k === 0)); return e; };
const params = new URLSearchParams(location.search), asked = params.get('data'), tools = structuredClone(SETS[asked] ?? DEMO);

const today = NOW.slice(0, 10), DAY = 864e5, utc = d => new Date(`${d}T00:00Z`);
const date = d => new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC', ...(d.slice(0, 4) !== today.slice(0, 4) && { year: 'numeric' }) }).format(utc(d)).replaceAll(',', '');
const plural = (n, word) => `${n.toLocaleString('en-GB')} ${word}${n === 1 ? '' : 's'}`;
const daysLate = t => t.state === 'out' ? Math.round((utc(today) - utc(t.due)) / DAY) : 0;
const state = t => t.state === 'out' ? daysLate(t) > 0 ? 'late' : 'out' : t.state;
const LABEL = { shelf: 'on shelf', out: 'out', late: 'late', repair: 'in repair' };
const tag = s => el('span', { className: `tag ${s}` }, LABEL[s] ?? s);
const dot = () => el('i', { className: 'dot' });

// A01 to A05 is the top shelf, 16 to 20 the bottom one.
const spot = t => { const n = +t.shelf.slice(1) - 1; return { rack: t.shelf[0], row: Math.floor(n / 5), col: n % 5 }; };
const ROWS = ['top shelf', 'second shelf down', 'third shelf down', 'bottom shelf'], COLS = ['first', 'second', 'third', 'fourth', 'last'];
const place = t => { const s = spot(t); return `Rack ${s.rack}, ${ROWS[s.row]}, ${COLS[s.col]} along.`; };
const height = row => ((3 - row) * .4 + .2).toFixed(1);

function rack(t) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), s = spot(t), here = t.state === 'shelf';
  svg.setAttribute('class', 'rack'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', `Rack ${s.rack} from the front. Shelf ${t.shelf} is ${height(s.row)} metres up${here ? '' : ', and empty'}.`);
  const draw = () => {
    const w = svg.clientWidth, H = svg.clientHeight; if (!w) return;
    const big = H > 200, cw = Math.min(big ? 112 : 56, Math.floor((w - 70) / 5)), rh = big ? 48 : 32, W = cw * 5, floor = rh * 4 + (big ? 30 : 18), y = (s.row + 1) * rh, X = W + (big ? 24 : 20);
    let cells = '';
    for (let i = 0; i < 20; i++) {
      const x = i % 5 * cw, v = Math.floor(i / 5) * rh, it = i === s.row * 5 + s.col;
      cells += `<rect x="${x + .5}" y="${v + .5}" width="${cw}" height="${rh}" fill="${it && here ? '#000' : 'none'}" stroke="#000"/>${it && !here ? `<rect x="${x + 4.5}" y="${v + 4.5}" width="${cw - 8}" height="${rh - 8}" fill="none" stroke="#000" stroke-dasharray="5 4"/>` : ''}<text x="${x + cw / 2}" y="${v + rh / 2 + 4.5}" text-anchor="middle" fill="${it ? here ? '#fff' : '#000' : '#666'}">${String(i + 1).padStart(2, '0')}</text>`;
    }
    svg.innerHTML = `${cells}<g fill="none" stroke="#000"><path d="M.5 ${rh * 4}V${floor}M${W + .5} ${rh * 4}V${floor}M${W + 5} ${y + .5}H${X + 11}M${X + .5} ${y + 1}V${floor}M${X - 3} ${y + 8}L${X + .5} ${y + 1}l3.5 7M${X - 3} ${floor - 7}L${X + .5} ${floor}l3.5 -7"/><path d="M0 ${floor + .5}H${Math.min(w, X + 60)}" stroke-dasharray="5 4"/></g><text x="${X + 10}" y="${(y + floor) / 2 + 5}">${height(s.row)} M</text>`;
  };
  new ResizeObserver(draw).observe(svg);
  return svg;
}

function slip(t) {
  const s = state(t), late = daysLate(t);
  const line = s === 'shelf' ? place(t) : s === 'repair' ? 'On the bench, not on its shelf.' : `${t.who} has it. ${late > 0 ? 'It was due' : 'It is due'} ${late === 0 ? 'today by 17:00' : date(t.due)}.`;
  const facts = s === 'repair' ? [['Why', t.why || 'Nobody wrote it down'], ['Who has it', t.who], ['Since', date(t.since)]]
    : [[s === 'shelf' ? 'Goes out with' : 'Comes back with', t.parts], ['Look out for', t.care], ['Back by', s === 'shelf' && date(new Date(+utc(today) + LOAN_DAYS * DAY).toISOString().slice(0, 10))]];
  const rows = facts.filter(f => f[1]).map(([k, v]) => el('div', {}, el('dt', {}, k), el('dd', {}, v)));
  const deed = s === 'shelf' ? lendForm(t) : s === 'repair' ? el('p', {}, 'You can lend it again when the repair is done.') : el('button', { type: 'button', className: 'act', id: 'back', onclick: () => takeBack(t) }, 'Take it back');
  return el('section', { className: s === 'shelf' ? '' : 'not-here', attrs: { 'aria-labelledby': 'slip-title' } },
    el('div', { className: 'slip-head' }, el('h2', { id: 'slip-title' }, t.name), tag(s)), el('div', { className: 'band' }),
    el('div', { className: 'cols' },
      el('div', { className: 'left' }, el('div', { className: 'where-is' }, el('p', { className: 'figure' }, t.shelf), el('p', { className: 'line' }, late > 0 && dot(), el('span', {}, line))),
        el('div', { className: 'rest' }, rows.length > 0 && el('dl', { className: 'box facts' }, ...rows), el('div', { className: 'deed' }, deed))),
      rack(t)));
}

function lendForm(t) {
  const err = el('p', { className: 'err', id: 'member-err', hidden: true }), input = el('input', { id: 'member', name: 'member', inputMode: 'numeric', enterKeyHint: 'done', autocomplete: 'off' });
  const fail = text => { err.replaceChildren(dot(), el('span', {}, text)); err.hidden = false; input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', 'member-err'); input.focus(); };
  return el('form', { noValidate: true, onsubmit: e => {
    e.preventDefault(); const no = input.value.trim();
    if (!no) return fail('Type the number on their card.');
    if (!Object.hasOwn(MEMBERS, no)) return fail(`No member has the number ${no}. Read it off their card and type it again.`);
    Object.assign(t, { state: 'out', who: MEMBERS[no], due: new Date(+utc(today) + LOAN_DAYS * DAY).toISOString().slice(0, 10) }); delete t.back;
    after(t, `Lent to ${t.who} until ${date(t.due)}.`);
  } }, el('label', { htmlFor: 'member' }, 'Member number'), el('div', { className: 'lend' }, input, el('button', { className: 'act' }, `Lend for ${LOAN_DAYS} days`)), err);
}
function takeBack(t) { t.back = { who: t.who, at: NOW.slice(11) }; t.state = 'shelf'; delete t.who; delete t.due; after(t, `${t.name} is back. Put it on shelf ${t.shelf}.`); }
// Ready for the next scan: the slip shows what just happened, and typing replaces the number.
function after(t, said) { show(t); due(); $('said').textContent = said; ready(); }
// Under a thumb a focused field raises the keyboard over the shelf number, so there the field lets go.
const thumb = matchMedia('(pointer: coarse)');
function ready() { if (thumb.matches) document.activeElement.blur(); else { $('tool').focus({ preventScroll: true }); $('tool').select(); } scrollTo(0, 0); }

const COLUMNS = ['Shelf', 'Tool', 'Number', 'Member', 'State', 'When'];
function table(list, when) {
  const cell = (...k) => el('td', { attrs: { role: 'cell' } }, ...k);
  return el('table', { attrs: { role: 'table' } }, el('thead', { attrs: { role: 'rowgroup' } }, el('tr', { attrs: { role: 'row' } }, ...COLUMNS.map(c => el('th', { attrs: { role: 'columnheader' } }, c)))),
    el('tbody', { className: 'box', attrs: { role: 'rowgroup' } }, ...list.map(t => { const w = when(t); return el('tr', { attrs: { role: 'row' } }, cell(t.shelf), cell(el('button', { type: 'button', className: 'open', onclick: () => choose(t) }, t.name)), cell(t.no), cell(w.who), cell(tag(w.tag)),
      cell(w.late && dot(), el('span', { className: 'when' }, el('span', { className: 'narrow' }, w.narrow), w.text))); })));
}
function due() {
  const list = tools.filter(t => t.back || (t.state === 'out' && daysLate(t) >= 0)).sort((a, b) => !!a.back - !!b.back || daysLate(b) - daysLate(a));
  $('due').replaceChildren(list.length ? table(list, t => t.back ? { who: t.back.who, tag: 'back', text: `back at ${t.back.at}`, narrow: `${t.back.who}, ` } : { who: t.who, tag: state(t), late: daysLate(t) > 0, text: daysLate(t) ? `${plural(daysLate(t), 'day')} late` : 'by 17:00', narrow: `${t.who}, ` })
    : el('p', { className: 'line' }, 'Nothing is due back today.'));
}
function choose(t) { $('tool').value = t.no; show(t); ready(); }

const flat = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd');
function match(q) {
  const exact = tools.find(t => flat(t.no) === flat(q)); if (exact) return [exact];
  const want = flat(q).split(/\s+/); return tools.filter(t => want.every(w => flat(`${t.no} ${t.name} ${t.label ?? ''}`).includes(w)));
}
function show(t) { $('slip').replaceChildren(slip(t)); $('said').textContent = `${t.shelf}. ${t.name}, ${LABEL[state(t)]}.`; }
function find() {
  const q = $('tool').value.trim(), hits = q ? match(q) : [];
  if (hits.length === 1) { show(hits[0]); return hits[0]; }
  const text = !q ? 'Scan a tool, or type its number or name.' : hits.length ? '' : `No tool matches “${q}”. Try the number on its label.`;
  $('slip').replaceChildren(text ? el('p', { className: 'line' }, text) : el('section', { attrs: { 'aria-labelledby': 'slip-title' } }, el('h2', { id: 'slip-title' }, `${hits.length} tools match. ${hits.length > 8 ? 'Type more, or choose one' : 'Choose one'}`), el('div', { className: 'dash' }),
    table(hits.slice(0, 8), t => ({ who: t.who, tag: state(t), text: t.label ?? (t.state === 'shelf' ? 'here now' : ''), narrow: `${t.no}${t.label ? ', ' : ''}` }))));
  $('said').textContent = q ? text || `${hits.length} tools match.` : '';
}
$('tool').addEventListener('input', find);
// A scanner types the number and presses Enter, so Enter moves on to what comes next.
$('find').addEventListener('submit', e => { e.preventDefault(); if (!find()) return; if (thumb.matches) ready(); else ($('member') ?? $('back') ?? $('tool')).focus(); });

document.querySelector('.inks').append(...['#ed1c24', '#00a651', '#2e3192', '#00aeef', '#fff200', '#ec008c', '#000000', '', '#e6e7e8', '#d1d3d4', '#bcbec0', '#a7a9ac', '#939598', '#808285', '#6d6e71', '#58595b', '#414042', '#231f20', '#658d3c', '#007a61', '#184898', '#613393', '#a42067', '#c22032', '#bc4c27', '#f7b718'].map(c => { const i = el('i'); i.style.background = c; return i; }));
{ const [d, ...rest] = date(today).split(' '); $('now').append(d, el('span', { className: 'wide' }, new Intl.DateTimeFormat('en-GB', { weekday: 'long', timeZone: 'UTC' }).format(utc(today)).slice(3)), ` ${rest.join(' ')}, ${NOW.slice(11)}`); }
$('tool').value = params.get('tool') ?? ''; due(); find();
$('today').hidden = false; // shown once it is filled, so nothing moves while the page loads

if (asked in SETS) {
  const bar = el('nav', { attrs: { 'aria-label': 'Test data' } }); bar.style.cssText = 'position:fixed;bottom:12px;left:50%;transform:translateX(-50%);display:flex;gap:2px;padding:3px;background:#ddd;font:13px system-ui;letter-spacing:0';
  for (const k of Object.keys(SETS)) { const a = el('a', { href: `?data=${k}` }, k); a.style.cssText = `padding:4px 10px;color:#000;text-decoration:none;background:${k === asked ? '#fff' : 'none'}`; bar.append(a); }
  document.body.append(bar);
}
