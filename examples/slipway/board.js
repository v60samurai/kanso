const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(k => k || k === 0)); return e; };
const asked = new URLSearchParams(location.search).get('data'), D = SETS[asked] ?? DEMO;

const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const clock = m => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(Math.round(m) % 60).padStart(2, '0')}`;
const metres = n => `${(+n).toLocaleString('en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 2 })} m`;
const tides = D.tides.map(([t, h]) => [mins(t), h]), now = mins(D.now);
const next = tides.findIndex(([t, h]) => t > now && h > D.sill + D.keel), [highAt, high] = tides[next], over = high - D.sill, clearBy = highAt - D.clearBefore;
// Height between two turns of the tide follows half a cosine.
const heightAt = m => { const i = Math.min(Math.max(tides.findIndex(([t]) => t >= m), 1), tides.length - 1), [a, A] = tides[i - 1], [b, B] = tides[i]; return (A + B) / 2 + (A - B) / 2 * Math.cos(Math.PI * (m - a) / (b - a)); };
// Tenths of a metre, so 1.9 + 0.3 is not a hair over 2.2.
const spare = b => Math.round((over - b.draft) * 100) / 100, fits = b => b.boat && spare(b) >= D.keel;
const verdict = b => !b.boat ? '' : b.state === 'held' ? b.note : !fits(b) ? `Too deep by ${metres(D.keel - spare(b))}` : b.state === 'ready' ? `Can go. ${metres(spare(b))} under the keel` : b.state === 'washing' ? `Can go if clear by ${clock(clearBy)}` : b.note;
const misses = b => b.boat && b.state !== 'held' && !fits(b);
const goesOut = b => { if (!fits(b)) return 'Not on this tide'; const ok = []; for (let m = tides[next - 1][0]; m <= tides[next + 1][0]; m++) if (heightAt(m) >= D.sill + b.draft + D.keel) ok.push(m); return `Today, ${clock(ok[0] ?? highAt)} to ${clock(ok.at(-1) ?? highAt)}`; };

const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'], n = D.bays.filter(fits).length;
const rows = list => list.filter(r => r[1]).map(([k, v]) => el('div', {}, el('dt', {}, k), el('dd', {}, v)));
document.querySelector('.inks').append(...['#ed1c24', '#00a651', '#2e3192', '#00aeef', '#fff200', '#ec008c', '#000000', '', '#e6e7e8', '#d1d3d4', '#bcbec0', '#a7a9ac', '#939598', '#808285', '#6d6e71', '#58595b', '#414042', '#231f20', '#658d3c', '#007a61', '#184898', '#613393', '#a42067', '#c22032', '#bc4c27', '#f7b718'].map(c => { const i = el('i'); i.style.background = c; return i; }));
const day = D.day.split(' ');
$('yard').append(D.yard, el('span', { className: 'wide' }, `, ${words[D.bays.length].toLowerCase()} bays`)); $('now').append(day[0].slice(0, 3), el('span', { className: 'wide' }, day[0].slice(3)), ` ${day.slice(1).join(' ')}, ${D.now}`);
$('high').textContent = clock(highAt);
$('line').textContent = `High water today. ${D.bays.some(b => b.boat) ? `${words[n] ?? n} ${n === 1 ? 'boat is' : 'boats are'} shallow enough to go out on it.` : 'Every bay is empty.'}`;
const wait = clearBy - now, after = tides.slice(next + 1).find(t => t[1] > D.sill);
$('facts').append(...rows([['Height at the top', metres(high)], ['Clear the bay by', `${clock(clearBy)}, in ${Math.floor(wait / 60)} h ${wait % 60}`], ['Tide after that', after && `${after[0] >= 1440 ? 'Fri ' : ''}${clock(after[0])}, ${metres(after[1])}`]]));

$('bays').append(...D.bays.map((b, i) => {
  const cell = (...k) => { const td = el('td', {}, ...k); td.setAttribute('role', 'cell'); return td; };
  const tr = el('tr', {}, cell(String(i + 1)), b.boat ? cell(el('button', { type: 'button', className: 'open', onclick: e => open(b, i, e) }, b.boat)) : cell(el('span', { className: 'none' }, 'Empty')),
    cell(b.boat && `${metres(b.length)}, ${metres(b.draft)}`), cell(b.work), cell(b.who), cell(el('span', { className: `tag ${b.state.replace(' ', '-')}` }, b.state)), cell(misses(b) && el('i', { className: 'dot' }), verdict(b)));
  tr.setAttribute('role', 'row'); return tr;
}));

function draw() {
  const svg = $('drawing'), w = svg.clientWidth, H = svg.clientHeight, wide = w > 500, tight = w < 320, from = 480, to = 1440, base = H - 30, u = (base - (wide ? 22 : 10)) / high;
  const x = m => (m - from) / (to - from) * w, y = h => base - h * u, f = v => v.toFixed(1), step = wide ? 120 : 240;
  const t = (px, py, s, anchor = 'start') => `<text x="${f(px)}" y="${f(py)}" text-anchor="${anchor}">${s}</text>`;
  let p = ''; for (let m = from; m <= to; m += 10) p += `${p ? 'L' : 'M'}${f(x(m))} ${f(y(heightAt(m)))}`;
  let axis = ''; for (let m = from; m <= to; m += step) axis += `<path d="M${f(Math.min(x(m) + .5, w - .5))} ${base}v6"/>`;
  const X = Math.round(x(highAt)) + .5, a = y(high), b = y(D.sill);
  svg.innerHTML = `<g fill="none" stroke="#000"><path d="${p}" stroke-width="1.5"/><path d="M0 ${f(b)}H${w}" stroke-dasharray="5 4"/><path d="M0 ${base}H${w}"/>${axis}<path d="M${X} ${f(a)}V${f(b)}M${X - 3.5} ${f(a + 7)}L${X} ${f(a)}l3.5 7M${X - 3.5} ${f(b - 7)}L${X} ${f(b)}l3.5 -7"/></g>
    <path d="M${f(x(now))} ${wide ? 12 : f(y(heightAt(now)))}V${base}" stroke="#aaa" stroke-dasharray="1 4"/><circle cx="${f(x(now))}" cy="${f(y(heightAt(now)))}" r="5" fill="#ff4136" stroke="#000"/>
    ${wide ? t(x(now) + 8, 14, `NOW ${D.now}`) : t(0, base - 10, 'NOW')}${wide ? t(X, 14, clock(highAt), 'middle') : ''}${tight ? t(X, b + 18, `${over.toFixed(1)} M`, 'middle') : t(X + 9, a + (b - a) * .6 + 4, `${over.toFixed(1)} M`)}${t(tight ? 0 : w, b - 7, `SILL ${D.sill.toFixed(1)} M`, tight ? 'start' : 'end')}
    ${Array.from({ length: (to - from) / step + 1 }, (_, i) => from + i * step).map(m => t(x(m), base + 22, String(m / 60).padStart(2, '0'), m === from ? 'start' : m === to ? 'end' : 'middle')).join('')}`;
}
$('drawing').ariaLabel = `The tide today: ${metres(high)} at ${clock(highAt)}, ${metres(over)} above the sill.`;
draw(); new ResizeObserver(draw).observe($('drawing'));

const panel = $('panel');
function open(b, i, e) {
  panel.classList.toggle('now', e.detail === 0); // From the keyboard it just opens.
  $('panel-title').textContent = `Bay ${i + 1}, ${b.boat}`;
  $('boat').replaceChildren(...rows([['Goes out', goesOut(b)], ['Draft', fits(b) ? `${metres(b.draft)}, ${metres(spare(b))} to spare` : metres(b.draft)], ['Length', metres(b.length)], ['Yard hand', b.who]]));
  const did = b.jobs.filter(j => j[1]).length;
  $('jobs-title').textContent = b.jobs.length ? `Jobs, ${did} of ${b.jobs.length} done` : 'No jobs on this boat';
  $('jobs').hidden = !b.jobs.length; $('jobs').replaceChildren(...b.jobs.map(([j, ok]) => el('li', {}, el('span', {}, j), el('span', { className: 'soft' }, ok ? 'done' : 'to do'))));
  clearTimeout(copied); $('copy').classList.remove('copied'); $('said').textContent = '';
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
}
let copied;
$('close').onclick = e => { panel.classList.toggle('now', e.detail === 0); panel.close(); };
panel.addEventListener('cancel', () => panel.classList.add('now'));
panel.addEventListener('click', e => { if (e.target === panel && e.clientX < panel.getBoundingClientRect().left) { panel.classList.remove('now'); panel.close(); } });
$('copy').onclick = async () => {
  const ok = await navigator.clipboard?.writeText('https://slipway.example/').then(() => true, () => false);
  $('copy').classList.toggle('copied', !!ok); $('said').textContent = ok ? 'Link copied' : "The link couldn't be copied. Copy it from the address bar.";
  $('said').classList.toggle('sr', !!ok); clearTimeout(copied); copied = setTimeout(() => $('copy').classList.remove('copied'), 2000);
};

if (asked in SETS) {
  const bar = el('nav', { ariaLabel: 'Test data' }); bar.style.cssText = 'position:fixed;bottom:12px;left:50%;transform:translateX(-50%);display:flex;gap:2px;padding:3px;background:#ddd;font:13px system-ui;letter-spacing:0';
  for (const k of Object.keys(SETS)) { const a = el('a', { href: `?data=${k}` }, k); a.style.cssText = `padding:4px 10px;color:#000;text-decoration:none;background:${k === asked ? '#fff' : 'none'}`; bar.append(a); }
  document.body.append(bar);
}
