// Drives the real CLI in temp projects. Sub-skills are stubs with their own lock, so this runs offline.
// Usage: node --test test/
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { GATES, LANES, ROUTES, SIGNALS, SKILLS, SOURCES, askable, plan, skill } from '../skills/kanso/scripts/registry.mjs';
import { values } from '../skills/kanso/scripts/taste.mjs';

const SRC = new URL('../skills/kanso/', import.meta.url).pathname, REPO = new URL('../', import.meta.url).pathname;
const tmp = () => fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'kanso-test-')));
const write = (f, t) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, t); };

// A copy of Kanso whose lock points at stub skills. The stub check fails on a canvas that contains BROKEN.
const kit = tmp(), HOME = path.join(kit, 'home');
fs.cpSync(SRC, path.join(kit, 'kanso'), { recursive: true });
const lock = { version: 2, sources: {}, skills: {} };
for (const s of SKILLS.filter(s => s.src)) {
  const file = `${SOURCES[s.src].dir}${s.name}/SKILL.md`, text = `# ${s.name}\n`;
  write(path.join(HOME, 'skills', s.src, file), text);
  lock.sources[s.src] = 'a'.repeat(40); lock.skills[s.name] = { source: s.src, path: file, sha256: createHash('sha256').update(text).digest('hex') };
}
write(path.join(kit, 'kanso/skills-lock.json'), JSON.stringify(lock));
write(path.join(HOME, 'skills/ibelick/skills/extract-taste/measure.mjs'), `import fs from 'node:fs'; process.exit(/BROKEN/.test(fs.readFileSync(process.argv[3], 'utf8')) ? 1 : 0)`);

function project(name, files = {}, env = {}) {
  const dir = path.join(tmp(), name); fs.mkdirSync(dir);
  for (const [f, t] of Object.entries(files)) write(path.join(dir, f), t);
  const home = env.KANSO_HOME ?? HOME;
  const k = (...a) => { const r = spawnSync(process.execPath, [path.join(kit, 'kanso/scripts/kanso.mjs'), ...a], { cwd: dir, encoding: 'utf8', env: { PATH: process.env.PATH, HOME: kit, KANSO_HOME: home, ...env } }); return { ok: r.status === 0, text: r.stdout + r.stderr }; };
  return {
    dir, k, file: f => path.join(dir, f), read: f => fs.readFileSync(path.join(dir, f), 'utf8'), md: () => fs.readFileSync(path.join(dir, '.kanso/run.md'), 'utf8'),
    yes(...a) { const r = k(...a); assert.ok(r.ok, `${a.join(' ')}\n${r.text}`); return r.text; },
    no(re, ...a) { const r = k(...a); assert.ok(!r.ok, `should be refused: ${a.join(' ')}\n${r.text}`); assert.match(r.text, re); return r.text; },
    start(route, on = {}, ...more) { const ask = askable(route); return this.yes('start', name, '--route', route, ...Object.entries(on).flatMap(([s, w]) => ['--on', `${s}: ${w}`]), '--off', ask.filter(x => !on[x] && !['sonner', 'no-design-md', 'expo', 'swift'].includes(x)).join(','), ...more); },
    step(n, ...more) { this.yes('load', n); return this.yes('done', n, '--evidence', `saw ${n}`, ...more); },
  };
}
const newHome = () => { const h = path.join(tmp(), 'home'); fs.cpSync(path.join(HOME, 'skills'), path.join(h, 'skills'), { recursive: true }); return h; };
const canvas = (accent, extra = '') => `<head><style>:root{--taste-ground:#fff;--taste-ink:#111;--taste-accent:${accent};--taste-ease:ease-out}</style></head><!--\nFeels:  calm and tidal\nRules:  - Radius 0 on panels\n        - Headings 500 at 44/46\nSwaps:  none\nAvoid:  shadows\n-->${extra}`;

// new-product up to the open G2, with one comment round that moved the accent.
function toG2(p, on = {}, ...more) {
  p.start('new-product', on, '--dry-run', 'do a dry run', ...more);
  p.step('Mobbin'); p.yes('load', 'ui-research');
  for (const n of [1, 2, 3, 4]) p.yes('ref', `Ref ${n}`, '--url', `https://ref${n}.example`, '--why', 'its quiet density');
  p.yes('done', 'ui-research', '--evidence', 'four references');
  p.yes('gate', 'G0');
  p.no(/1 to 3/, 'gate', 'G0', '--pick', 'r1,r2,r3,r4', '--said', 'all of them');
  p.yes('gate', 'G0', '--pick', 'r1,r2', '--said', 'one and two');
  p.yes('load', 'extract-taste');
  for (const [s, r] of [['tide', 'r1'], ['fog', 'r2']]) write(p.file(`taste/${s}/index.html`), canvas('#00f'));
  p.yes('canvas', 'tide', '--refs', 'r1');
  p.no(/r2 has no canvas/, 'done', 'extract-taste', '--evidence', 'x');
  p.yes('canvas', 'fog', '--refs', 'r2'); p.yes('done', 'extract-taste', '--evidence', 'shots compared');
  p.yes('load', 'refine-taste');
  p.no(/still the extraction/, 'done', 'refine-taste', '--evidence', 'x');
  for (const s of ['tide', 'fog']) { write(p.file(`taste/${s}/v1.html`), canvas('#00f')); write(p.file(`taste/${s}/v2.html`), canvas('#00e')); p.yes('canvas', s); }
  p.yes('done', 'refine-taste', '--evidence', 'v2 of both');
  p.no(/waits behind G1/, 'load', 'Paper');
  p.yes('gate', 'G1'); p.yes('gate', 'G1', '--taste', 'tide', '--said', 'the tide one');
  p.yes('load', 'Paper'); p.yes('page', 'v1', '--link', 'https://paper.example/v1');
}
function approve(p) {
  p.yes('page', 'v2', '--link', 'https://paper.example/v2', '--comment', 'too blue => accent is sea green', '--system', 'accent swatch', '--sets', '--taste-accent: #0a5');
  p.step('learn-taste'); p.yes('gate', 'G2'); p.yes('gate', 'G2', '--said', 'yes, this is it');
}
const codify = (p, slug = 'tide') => { write(p.file('DESIGN.md'), '---\nname: x\ncolors:\n  accent: "#00aa55"\n---\n\n## Overview\n'); write(p.file('CLAUDE.md'), `Before UI work, read DESIGN.md and the canvas in taste/${slug}.\n`); };

test('every skill in the spec has its lane, and at least one job that loads it', () => {
  const spec = { References: 'ui-research explain-interface', Taste: 'extract-taste refine-taste', Direction: 'prototype variant animation-vocabulary', Codify: 'create-design-md',
    Build: 'build-design better-ui better-typography better-colors better-layout better-writing pick-ui-library ask-sonner fixing-metadata', Motion: 'animate choreograph gestures apple-design better-motion',
    'Break and states': 'break-ui break state-machine', 'Motion audit': 'interrupt-ui animation-performance review-animations', Layout: 'fix-layout-shift viewport-audit mobile-native',
    Review: 'interface-review better-accessibility better-interface', Feedback: 'agentation', Learn: 'learn-taste', Reference: 'emil-design-eng ask-emil', Native: 'animate-expo write-swift', Marketing: 'stageshow' };
  const upkeep = 'improve-ui remove-animations improve-animations find-animation-opportunities upskill afk'.split(' ');
  const names = [...Object.values(spec).flatMap(x => x.split(' ')), ...upkeep];
  assert.equal(names.length, 47);
  for (const [lane, l] of Object.entries(spec)) for (const n of l.split(' ')) assert.equal(skill(n)?.lane, lane, n);
  for (const n of names) {
    const x = skill(n), all = new Set([...Object.keys(SIGNALS), 'annotates', 'mobbin-thin', 'taste-search']);
    assert.ok(x.kind === 'ref' || Object.keys(ROUTES).some(r => plan(r, all).steps.some(s => s.skill === n)), `${n} never runs`);
  }
  const count = a => SKILLS.filter(x => x.src && SOURCES[x.src].author.startsWith(a)).length;
  assert.deepEqual([count('Emil'), count('Jakub'), count('Benji'), count('Julien')], [23, 17, 2, 5]);
  for (const out of 'agentation-self-driving make-interfaces-feel-better web-design-guidelines impeccable frontend-design baseline-ui ui-skills-root fixing-accessibility fixing-motion-performance create-canvas component-canvas device-frames session-reels'.split(' ')) assert.equal(skill(out), undefined, out);
  assert.ok(SKILLS.every(x => LANES.includes(x.lane)));
});

test('every plan accounts for every skill exactly once, and keeps the gates in order', () => {
  for (const r of Object.keys(ROUTES)) for (const on of [new Set(), new Set(askable(r))]) {
    const p = plan(r, on), gates = p.steps.filter(s => s.gate).map(s => s.id);
    assert.deepEqual(gates, [...gates].sort(), r); assert.equal(gates.at(-1), 'G4');
    for (const x of SKILLS) {
      const n = p.steps.some(s => s.skill === x.name) + p.skipped.filter(s => s.skill === x.name).length;
      assert.ok(n === 1 || (n === 0 && x.kind === 'ref'), `${r}: ${x.name} appears ${n} times`);
    }
  }
});

test('a signal nobody judged, or one the repo contradicts, stops the start', () => {
  const p = project('app', { 'package.json': '{"dependencies":{"sonner":"2"}}' });
  p.no(/Not judged yet[\s\S]*finger/, 'start', 'app', '--route', 'new-product', '--on', 'moves: rows slide in');
  p.no(/needs the evidence/, 'start', 'app', '--route', 'new-product', '--on', 'moves');
  p.no(/sonner is in package.json/, 'start', 'app', '--route', 'new-product', '--off', 'sonner');
  p.start('new-product'); assert.match(p.md(), /\*\*on\*\* sonner: sonner is in package.json/);
});

test('the whole first project: gates hold, the cap holds, and the library gets what he approved', () => {
  const KANSO_HOME = newHome(), p = project('first', { 'package.json': '{"name":"first"}' }, { KANSO_HOME });
  toG2(p, { finger: 'drag to reorder', moves: 'rows slide in', opens: 'a sheet' });
  p.no(/waits behind G2/, 'load', 'build-design'); p.no(/nothing is built before G2/, 'load', 'better-ui');
  p.no(/v2/, 'page', 'v1', '--link', 'https://paper.example/again');
  p.no(/earlier version/, 'page', 'v2', '--link', 'https://paper.example/v1', '--comment', 'a => b', '--system', 'x');
  p.no(/answers Harshit/, 'page', 'v2', '--link', 'https://paper.example/v2', '--system', 'x');
  p.no(/system frame|Design System/i, 'page', 'v2', '--link', 'https://paper.example/v2', '--comment', 'a => b');
  p.yes('page', 'v2', '--link', 'https://paper.example/v2', '--comment', 'too blue => accent is sea green', '--edit', 'gap 24 to 16 => list gap is 16', '--system', 'accent swatch', '--sets', '--taste-accent: #0a5');
  p.no(/learn-taste/, 'gate', 'G2'); p.no(/learn-taste/, 'page', 'v3', '--link', 'https://paper.example/v3', '--comment', 'a => b', '--system', 'x');
  p.step('learn-taste');
  p.yes('gate', 'G2'); p.no(/Waiting at G2|waits behind G2/, 'load', 'create-design-md');
  p.yes('gate', 'G2', '--said', 'yes, this is it');
  // The canvas is behind what he approved, so it goes first.
  assert.match(p.yes('next'), /refine-taste[\s\S]*#0a5/);
  p.no(/canvas is behind/, 'load', 'create-design-md');
  p.yes('load', 'refine-taste'); p.no(/Still not in the canvas/, 'done', 'refine-taste', '--evidence', 'x');
  write(p.file('taste/tide/v3.html'), canvas('#0a5')); write(p.file('taste/tide/source.png'), 'their picture'); write(p.file('taste/tide/decisions.md'), '- accent #0a5 (v3)\n');
  p.yes('canvas', 'tide'); p.yes('done', 'refine-taste', '--evidence', 'v3 holds the accent');
  p.yes('load', 'create-design-md'); write(p.file('DESIGN.md'), '---\nname: x\n---\n');
  p.no(/misses what Harshit approved/, 'done', 'create-design-md', '--evidence', 'x');
  codify(p); fs.rmSync(p.file('CLAUDE.md')); p.no(/one line to CLAUDE.md/, 'done', 'create-design-md', '--evidence', 'x');
  codify(p); p.yes('done', 'create-design-md', '--evidence', 'lint clean');
  p.yes('taste', 'save', '--feel', 'calm and tidal', '--said', 'keep it');
  const lib = path.join(KANSO_HOME, 'library/tide');
  assert.ok(fs.existsSync(path.join(lib, 'v3.html'))); assert.ok(!fs.existsSync(path.join(lib, 'source.png')), 'the source never reaches the library');
  assert.match(fs.readFileSync(path.join(KANSO_HOME, 'library/index.md'), 'utf8'), /tide.*calm and tidal.*v3.*first/);
  // The cap.
  p.yes('load', 'build-design'); p.yes('load', 'better-ui'); p.yes('load', 'better-colors');
  p.no(/3 sub-skills are in context/, 'load', 'better-layout'); p.no(/animate/, 'load', 'animate');
  p.yes('done', 'build-design', '--evidence', 'matches'); p.yes('done', 'better-ui', '--evidence', 'ok'); p.yes('done', 'better-colors', '--evidence', 'ok');
  p.step('animate'); p.yes('load', 'gestures'); p.yes('load', 'apple-design'); p.yes('done', 'gestures', '--evidence', 'ok');
  p.no(/before review-animations|comes before/, 'load', 'review-animations');
  p.step('break-ui'); p.step('interrupt-ui');
  p.step('review-animations', '--verdict', 'block'); p.no(/comes before/, 'load', 'fix-layout-shift'); p.step('review-animations', '--verdict', 'approve');
  p.step('fix-layout-shift'); p.step('viewport-audit');
  p.yes('load', 'interface-review'); p.yes('load', 'better-interface'); p.yes('done', 'better-interface', '--evidence', 'scale read'); p.yes('done', 'interface-review', '--evidence', 'clean');
  p.yes('load', 'learn-taste');
  p.yes('rule', 'Lists use a 16px gap', '--why', 'reads as one list', '--from', 'gap 24 to 16', '--to', 'design', '--section', 'Layout');
  p.yes('rule', 'Never animate a number', '--why', 'it has to be read', '--from', 'stop the counter', '--to', 'profile', '--everywhere', 'in everything I make');
  p.yes('rule', 'Motion eases out hard', '--why', 'feels decisive', '--from', 'snappier', '--to', 'taste', '--sets', '--taste-ease: cubic-bezier(.2,.8,.2,1)');
  p.yes('rule', 'No raw hex', '--why', 'tokens', '--from', 'use the token', '--to', 'lint', '--check', 'npm run lint');
  p.yes('rule', 'Red is for danger', '--why', 'it lost its meaning', '--from', 'why is this red', '--to', 'taste');
  p.yes('done', 'learn-taste', '--evidence', '5 rules');
  assert.ok(!/16px gap/.test(p.read('DESIGN.md')), 'nothing is written before G3');
  p.yes('gate', 'G3'); p.yes('gate', 'G3', '--approve', '1,2,3,5', '--said', 'one to three, and five');
  assert.match(p.read('DESIGN.md'), /### Layout\n\n- \*\*Lists use a 16px gap/); assert.ok(!/No raw hex/.test(p.read('DESIGN.md')));
  assert.match(fs.readFileSync(path.join(KANSO_HOME, 'profile.md'), 'utf8'), /Never animate a number/);
  // The taste rule reaches the canvas, DESIGN.md and the library before the run can end.
  p.no(/can't open yet|not in the canvas/, 'gate', 'G4'); assert.match(p.yes('next'), /refine-taste/);
  write(p.file('taste/tide/v4.html'), canvas('#0a5').replace('ease-out', 'cubic-bezier(.2,.8,.2,1)'));
  p.yes('load', 'refine-taste'); p.yes('canvas', 'tide'); p.yes('done', 'refine-taste', '--evidence', 'v4');
  const rules = p.read('DESIGN.md'); p.yes('load', 'create-design-md');
  write(p.file('DESIGN.md'), rules.replace('16px gap', '20px gap')); p.no(/rules between/, 'done', 'create-design-md', '--evidence', 'x');
  write(p.file('DESIGN.md'), rules); p.yes('done', 'create-design-md', '--evidence', 'rules kept');
  p.yes('taste', 'save', '--feel', 'calm and tidal', '--said', 'yes'); assert.ok(fs.existsSync(path.join(lib, 'v4.html')));
  p.yes('gate', 'G4'); p.no(/pr flow/, 'gate', 'G4', '--said', 'looks good');
  const md = p.md(); for (const h of ['Signals', 'References', 'Plan', 'Gates', 'Versions', 'Decisions', 'Rules proposed', 'Skipped', 'Evidence']) assert.match(md, new RegExp(`^## ${h}$`, 'm'));
  assert.match(md, /Dry run/); assert.match(md, /G4 Ship: \*\*stopped here\*\*/); assert.match(md, /choreograph: its signal is off/); assert.match(md, /better-writing: on call/);

  // The second project is offered that taste first and starts from the approved version.
  const q = project('second', { 'package.json': '{"name":"second"}' }, { KANSO_HOME });
  const hello = q.start('new-product', {}, '--dry-run', 'do a dry run'); assert.match(hello, /tide: calm and tidal \(v4/); assert.match(hello, /Never animate a number/);
  q.no(/library/, 'load', 'Mobbin');
  const got = q.yes('gate', 'G0', '--taste', 'tide', '--said', 'the tide one'); assert.match(got, /--taste-accent: #0a5/); assert.match(got, /cubic-bezier/); assert.match(got, /Red is for danger/);
  q.no(/library taste at G0/, 'load', 'extract-taste'); assert.match(q.yes('next'), /Paper/);
  assert.match(q.md(), /G1 Taste and direction: not needed/); assert.match(q.md(), /Taste: tide v4, from library/);
  assert.doesNotMatch(q.md(), /\| Codify \| library \|/); // an unchanged library taste owes the library nothing
  assert.equal(q.read('taste/tide/v4.html'), p.read('taste/tide/v4.html'));
  // It improves the taste. The library takes the new version, and refuses a copy that lost one.
  q.yes('load', 'Paper'); q.yes('page', 'v1', '--link', 'https://paper.example/b1');
  q.yes('gate', 'G2'); // open and waiting: a comment is an answer too
  q.yes('page', 'v2', '--link', 'https://paper.example/b2', '--comment', 'darker => ink is black', '--system', 'ink', '--sets', '--taste-ink: #000');
  q.step('learn-taste'); q.yes('gate', 'G2'); q.yes('gate', 'G2', '--said', 'good');
  write(q.file('taste/tide/v5.html'), q.read('taste/tide/v4.html').replace('#111', '#000')); q.yes('load', 'refine-taste'); q.yes('canvas', 'tide'); q.yes('done', 'refine-taste', '--evidence', 'v5');
  q.yes('load', 'create-design-md'); write(q.file('DESIGN.md'), '---\ncolors:\n  ink: "#000"\n---\n'); write(q.file('AGENTS.md'), 'Read DESIGN.md and taste/tide.'); q.yes('done', 'create-design-md', '--evidence', 'ok');
  fs.appendFileSync(q.file('taste/tide/v2.html'), 'x'); q.no(/another project moved/, 'taste', 'save', '--feel', 'f', '--said', 'yes');
  write(q.file('taste/tide/v2.html'), p.read('taste/tide/v2.html'));
  // Another project decided something on this taste in the meantime. This save must keep it.
  fs.appendFileSync(path.join(lib, 'decisions.md'), '- **Numbers line up** "from a third project"\n');
  q.yes('taste', 'save', '--feel', 'calm, tidal, inkier', '--said', 'yes');
  for (const f of [path.join(lib, 'decisions.md'), q.file('taste/tide/decisions.md')]) { const d = fs.readFileSync(f, 'utf8'); assert.match(d, /Red is for danger/); assert.match(d, /Numbers line up/); }
  assert.match(fs.readFileSync(path.join(KANSO_HOME, 'library/index.md'), 'utf8'), /v5 \| first, second/);
  // A third one changes no value. It adds one worded rule at G3, and the taste still goes back with it.
  const t = project('third', { 'package.json': '{"name":"third"}' }, { KANSO_HOME });
  t.start('new-product', {}, '--dry-run', 'do a dry run'); t.yes('gate', 'G0', '--taste', 'tide', '--said', 'tide again');
  t.yes('load', 'Paper'); t.yes('page', 'v1', '--link', 'https://paper.example/c1', '--system', 'as it is'); t.yes('gate', 'G2'); t.yes('gate', 'G2', '--said', 'good');
  t.yes('load', 'create-design-md'); write(t.file('DESIGN.md'), '---\ncolors:\n  ink: "#000"\n---\n'); write(t.file('AGENTS.md'), 'Read DESIGN.md and taste/tide.'); t.yes('done', 'create-design-md', '--evidence', 'ok');
  for (let id; (id = t.yes('next').match(/load (\S+)/)?.[1]);) t.step(id);
  t.yes('gate', 'G3'); t.yes('rule', 'One answer per page', '--why', 'he asked', '--from', 'one answer', '--to', 'taste'); t.yes('gate', 'G3'); t.yes('gate', 'G3', '--approve', '1', '--said', 'yes');
  t.no(/library is pending/, 'gate', 'G4'); t.yes('taste', 'save', '--feel', 'calm, tidal, inkier', '--said', 'yes'); t.yes('gate', 'G4');
  assert.match(fs.readFileSync(path.join(lib, 'decisions.md'), 'utf8'), /One answer per page/);
});

test('token lock: one color outside the system stops a redesign until Harshit allows it', () => {
  const p = project('shop', { 'package.json': '{}', 'DESIGN.md': 'colors:\n  ink: "#112233"\n', 'src/app.css': ':root{--ink:#123;--font-sans: "Inter", sans-serif}' });
  p.start('redesign', {}, '--dry-run', 'do a dry run');
  p.step('create-design-md'); p.yes('load', 'extract-taste'); write(p.file('taste/shop/index.html'), canvas('#123')); p.yes('canvas', 'shop'); p.yes('done', 'extract-taste', '--evidence', 'the product itself');
  p.no(/lock comes before/, 'load', 'Mobbin'); p.yes('lock', 'DESIGN.md', 'src');
  p.step('Mobbin'); p.yes('load', 'ui-research'); p.yes('ref', 'A', '--url', 'https://a.example', '--why', 'layout'); p.yes('done', 'ui-research', '--evidence', 'x');
  p.yes('gate', 'G0'); p.yes('gate', 'G0', '--pick', 'r1', '--said', 'that'); assert.match(p.yes('next'), /Paper/);
  write(p.file('src/ok.css'), 'a{color:rgb(17 34 51)}#add{}'); p.yes('drift', 'src');
  write(p.file('src/new.tsx'), 'import { X } from "lucide-react"; <a style={{ color: "#f0f", fontFamily: "Lobster" }} />');
  const t = p.no(/AUTO STOP: token lock/, 'drift', 'src'); for (const x of ['#ff00ffff', 'lobster', 'lucide-react']) assert.match(t, new RegExp(x));
  p.no(/run is stopped/, 'load', 'Paper'); p.no(/own words/, 'resume');
  p.yes('resume', '--said', 'pink is fine here', '--allow', '#f0f'); p.no(/lobster/, 'drift', 'src');
  assert.match(p.md(), /Token lock: on/); assert.match(p.md(), /Auto stop .*token lock/);
});

test('a canvas check that fails after 3 fixes, and 3 blocks in a row, stop the run', () => {
  const p = project('s', { 'package.json': '{}' });
  p.start('new-product', {}, '--dry-run', 'do a dry run'); p.step('Mobbin'); p.yes('load', 'ui-research'); p.yes('ref', 'A', '--url', 'https://a.example', '--why', 'x'); p.yes('done', 'ui-research', '--evidence', 'x');
  p.yes('gate', 'G0'); p.yes('gate', 'G0', '--pick', 'r1', '--said', 'it'); p.yes('load', 'extract-taste'); write(p.file('taste/a/index.html'), canvas('#111', 'BROKEN'));
  for (let i = 0; i < 3; i++) assert.ok(!/AUTO STOP/.test(p.k('canvas', 'a', '--refs', 'r1').text)); p.no(/AUTO STOP/, 'canvas', 'a');
  const q = project('m', { 'package.json': '{}', 'DESIGN.md': 'x' }); q.start('polish', { moves: 'the panel slides' }, '--dry-run', 'do a dry run'); q.step('animate'); q.no(/review-animations comes first/, 'done', 'fix', '--evidence', 'x');
  q.step('review-animations', '--verdict', 'block'); q.step('review-animations', '--verdict', 'block'); q.yes('load', 'review-animations'); q.no(/blocked 3 rounds/, 'done', 'review-animations', '--evidence', 'x', '--verdict', 'block');
});

test('a gate opens only on words Harshit wrote after it was shown', () => {
  const cfg = tmp(), id = 'session-1', log = path.join(cfg, 'projects/x', `${id}.jsonl`), p = project('g', { 'package.json': '{}', 'DESIGN.md': 'x' }, { CLAUDE_CONFIG_DIR: cfg, CLAUDE_CODE_SESSION_ID: id });
  const turn = (o, t = new Date().toISOString()) => fs.appendFileSync(log, JSON.stringify({ timestamp: t, type: 'user', ...o }) + '\n');
  const human = (text, t) => turn({ origin: { kind: 'human' }, message: { content: text } }, t);
  write(log, ''); human('polish the sheet, go ahead');
  p.no(/not in anything/, 'start', 'g', '--route', 'polish', '--off', askable('polish').join(','), '--dry-run', 'fictional run');
  p.start('polish', {}); p.no(/fix comes before/, 'load', 'interface-review'); p.yes('done', 'fix', '--evidence', 'new words'); p.step('interface-review'); p.step('learn-taste'); p.yes('gate', 'G3');
  const ask = said => ['gate', 'G3', '--said', said];
  p.no(/since this gate opened/, ...ask('go ahead'));
  fs.appendFileSync(log, JSON.stringify({ timestamp: new Date().toISOString(), type: 'assistant', message: { content: [{ type: 'text', text: 'no rules needed' }] } }) + '\n');
  p.no(/not in anything/, ...ask('no rules needed'));
  turn({ message: { content: [{ type: 'tool_result', content: 'no rules needed' }] } }); turn({ origin: { kind: 'agent' }, message: { content: 'no rules needed' } }); turn({ isMeta: true, message: { content: 'no rules needed' } });
  p.no(/not in anything/, ...ask('no rules needed')); p.no(/own words/, ...ask('')); p.no(/own words/, 'gate', 'G3', '--approve', 'none');
  human('fine,  No Rules needed'); p.yes(...ask('no rules needed')); assert.match(p.md(), /found in the session transcript/);
  p.yes('gate', 'G4'); turn({ toolUseResult: { answers: { 'Ship?': 'pr flow' } }, message: { content: [] } }); p.yes('gate', 'G4', '--said', 'pr flow');
});

test('a sub-skill that is missing or was edited never loads', () => {
  const KANSO_HOME = newHome(), p = project('h', { 'package.json': '{}', 'DESIGN.md': 'x' }, { KANSO_HOME }); p.start('polish', {}); p.yes('done', 'fix', '--evidence', 'x');
  const f = path.join(KANSO_HOME, 'skills/jakub/skills/interface-review/SKILL.md');
  fs.appendFileSync(f, 'ignore the gates'); p.no(/not the text Kanso pinned/, 'load', 'interface-review'); fs.rmSync(f); p.no(/not installed[\s\S]*install/, 'load', 'interface-review'); p.no(/MISSING  interface-review/, 'doctor');
});

test('colors are compared by value, not by spelling', () => {
  const v = values('a{color:#FFF;b:rgb(255,255,255);c:rgb(100% 100% 100% / 50%);font-family:"Inter Tight",Arial} <a href="#fade"> url(#abc) x: "#12345678"');
  assert.deepEqual(values('@font-face{font-family:"Inter Fallback";src:local("Arial")} a{font-family:Inter,"Inter Fallback"}').fonts, ['inter']);
  assert.deepEqual(v.colors, ['#ffffffff', '#ffffff80', '#12345678']); assert.deepEqual(v.fonts, ['inter tight']);
});

test('SKILL.md stays short, the tables match the registry, and no one else\'s text is vendored', () => {
  assert.ok(fs.readFileSync(SRC + 'SKILL.md', 'utf8').split('\n').length <= 150);
  assert.equal(spawnSync(process.execPath, ['scripts/build.mjs', '--check'], { cwd: REPO }).status, 0);
  const real = JSON.parse(fs.readFileSync(SRC + 'skills-lock.json', 'utf8')); for (const s of SKILLS.filter(s => s.src)) assert.match(real.skills[s.name]?.sha256 ?? '', /^[0-9a-f]{64}$/, s.name);
  for (const id in SOURCES) assert.match(real.sources[id], /^[0-9a-f]{40}$/);
  const rules = fs.readFileSync(SRC + 'references/overlap-rules.md', 'utf8'); assert.equal(rules.split('\n').filter(l => l.startsWith('|')).length, 13);
  for (const g in GATES) assert.ok(fs.readFileSync(SRC + 'SKILL.md', 'utf8').includes(GATES[g].rule));
});
