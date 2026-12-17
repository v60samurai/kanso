#!/usr/bin/env node
// Kanso's router and gatekeeper. The agent has the taste conversation; this file holds the order,
// the gates, the pins and the 3-skill cap, so none of them depends on an agent remembering them.
// State: .kanso/run.json. What people read: .kanso/run.md, written from it after every command.
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { COMPANIONS, GATES, LATE_SIGNALS, REPO_SIGNALS, ROUTES, SIGNALS, SKILLS, SOURCES, askable, plan, refOpen, skill } from './registry.mjs';
import { HOME, decide, decisions, latest, library, libraryDir, okSlug, profile, profileFile, readCanvas, same, save, use, values, valuesOf } from './taste.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LOCK = JSON.parse(fs.readFileSync(path.join(HERE, '../skills-lock.json'), 'utf8'));
const RUN = '.kanso/run.json', CAP = 3;
const ME = `node ${path.relative(process.cwd(), path.join(HERE, 'kanso.mjs')).startsWith('..') ? path.join(HERE, 'kanso.mjs').replace(os.homedir(), '~') : path.relative(process.cwd(), path.join(HERE, 'kanso.mjs'))}`;
const now = () => new Date().toISOString();
const local = t => new Date(t).toLocaleString('sv', { timeZoneName: 'short' }).replace(/:\d\d( |$)/, '$1');
const out = (...l) => console.log(l.flat().filter(x => x !== undefined && x !== false).join('\n'));
class Refused extends Error {}
const refuse = (...l) => { throw new Refused(l.join('\n')); };
const need = (c, ...l) => { if (!c) refuse(...l); };

// --- Arguments: positional words, then --name value. A name given twice becomes a list.
const argv = process.argv.slice(2), cmd = argv.shift(), pos = [], opt = {};
while (argv.length) {
  const a = argv.shift();
  if (!a.startsWith('--')) { pos.push(a); continue; }
  const k = a.slice(2), v = argv.length && !/^--[a-z]/.test(argv[0]) || /^--taste-/.test(argv[0] ?? '') ? argv.shift() : true;
  (opt[k] ??= []).push(v);
}
const one = k => { const v = opt[k]?.at(-1); return v === true ? '' : v; };
const list = k => (opt[k] ?? []).filter(v => v !== true);
const csv = k => list(k).flatMap(v => v.split(',')).map(x => x.trim()).filter(Boolean);

// --- State
let S = fs.existsSync(RUN) ? JSON.parse(fs.readFileSync(RUN, 'utf8')) : null;
const on = () => new Set(Object.entries(S.signals).filter(([, v]) => v.on).map(([k]) => k));
const P = () => plan(S.route, on(), { libraryTaste: S.taste?.from === 'library', saveTaste: S.saveOwed });
const stepState = id => S.steps[id]?.status ?? 'pending';
const passed = g => ['passed', 'not needed'].includes(S.gates[g]?.state);
const tasteDir = slug => path.join('taste', slug);
const note = (what, why, undo) => S.decisions.push({ what, why, undo, at: now() });
const inPlan = id => P().steps.some(x => x.id === id);
// Past the point where the taste is settled: after G2, or on a route that has no G2.
const settled = () => !inPlan('G2') || passed('G2');
const paperOpen = () => inPlan('Paper') && !passed('G2') && S.pages.length > 0;

// What Harshit approved in Paper or at G3 that the newest canvas version doesn't hold yet.
function owedToTaste() {
  if (!S.taste?.slug) return [];
  const now_ = latest(tasteDir(S.taste.slug)), have = now_ ? readCanvas(now_.file).values : {};
  return Object.entries(S.language).filter(([k, v]) => !same(have[k], v)).map(([k, v]) => `${k}: ${v}`);
}

// A version made on disk but not yet checked and recorded, so it can't slip past the library.
const unrecorded = () => S.taste?.slug && latest(tasteDir(S.taste.slug))?.version > S.taste.version ? [`v${latest(tasteDir(S.taste.slug)).version} exists but is not checked and recorded`] : [];
const tasteWork = () => settled() ? [...owedToTaste(), ...unrecorded()] : [];

// --- Did Harshit say it? Looks for the words in the turns he typed, or the answers he clicked, in this session's transcript.
// Returns true, false, or null when there is no transcript to read (Codex and others).
function heard(quote, since) {
  const id = process.env.CLAUDE_CODE_SESSION_ID;
  const root = path.join(process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude'), 'projects');
  if (!id || !fs.existsSync(root)) return null;
  const file = fs.readdirSync(root).map(d => path.join(root, d, `${id}.jsonl`)).find(f => fs.existsSync(f));
  if (!file) return null;
  const flat = t => t.toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
  return fs.readFileSync(file, 'utf8').split('\n').some(l => {
    if (!l.includes('"type":"user"')) return false;
    let e; try { e = JSON.parse(l); } catch { return false; }
    if (e.type !== 'user' || e.isMeta || e.isSidechain || (since && e.timestamp < since)) return false;
    const answers = e.toolUseResult?.answers && Object.values(e.toolUseResult.answers);
    if (answers) return answers.some(a => flat(String(a)).includes(flat(quote)));
    if (e.origin && e.origin.kind !== 'human') return false;
    const c = e.message?.content;
    const text = typeof c === 'string' ? c : (c ?? []).filter(b => b.type === 'text').map(b => b.text).join(' ');
    return flat(text.replace(/<system-reminder[\s\S]*?<\/system-reminder>/g, '')).includes(flat(quote));
  });
}
function his(quote, since, what) {
  need(quote && quote.trim().length > 1, `${what} needs Harshit's own words: --said "<exactly what he wrote>".`, 'If he has not answered, stop here and ask him. Never answer for him.');
  if (S.dryRun) return { said: quote, by: 'script (dry run)', at: now() };
  const h = heard(quote, since);
  need(h !== false, `Refused: "${quote}" is not in anything Harshit wrote${since ? ' since this gate opened' : ' in this session'}.`, 'Ask him, stop, and use his exact words when he answers.');
  return { said: quote, by: h ? 'Harshit, found in the session transcript' : 'Harshit, as quoted by the agent (no transcript to check here)', at: now() };
}

// --- Sub-skills: pinned checkouts in ~/.kanso/skills, outside every folder a harness scans, so none can trigger by itself.
const SRC = path.join(HOME, 'skills');
const skillPath = name => { const x = LOCK.skills[name]; return x && path.join(SRC, x.source, x.path); };
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
function health(name) {
  const f = skillPath(name);
  if (!fs.existsSync(f)) return 'missing';
  return createHash('sha256').update(fs.readFileSync(f)).digest('hex') === LOCK.skills[name].sha256 ? 'ok' : 'changed';
}
const installLine = name => `${ME} install${SOURCES[LOCK.skills[name].source].onRequest ? ` --with ${LOCK.skills[name].source}` : ''}`;
function install() {
  const want = csv('with'), bad = want.filter(x => !SOURCES[x]);
  need(!bad.length, `Unknown source: ${bad.join(', ')}. Sources: ${Object.keys(SOURCES).join(', ')}.`);
  for (const [id, src] of Object.entries(SOURCES)) {
    const dir = path.join(SRC, id), sha = LOCK.sources[id];
    if (src.onRequest && !want.includes(id)) { if (!fs.existsSync(dir)) out(`-  ${id}: only on request (${src.license}). ${ME} install --with ${id}`); continue; }
    if (!fs.existsSync(path.join(dir, '.git'))) { fs.mkdirSync(dir, { recursive: true }); git('-C', dir, 'init', '-q'); git('-C', dir, 'remote', 'add', 'origin', `https://github.com/${src.repo}`); }
    let at = ''; try { at = git('-C', dir, 'rev-parse', 'HEAD'); } catch { /* nothing checked out yet */ }
    if (at !== sha) {
      need(!at || !git('-C', dir, 'status', '--porcelain'), `${dir} has local changes. Nothing overwritten. Move them away, then run install again.`);
      git('-C', dir, 'fetch', '-q', '--depth', '1', 'origin', sha); git('-C', dir, 'checkout', '-q', '--detach', sha);
    }
    out(`ok ${id}: ${src.repo} at ${sha.slice(0, 10)}, ${src.license}, by ${src.author}`);
  }
  return doctor();
}
function doctor() {
  const rows = SKILLS.filter(x => x.kind !== 'tool').map(x => [x.name, health(x.name), SOURCES[x.src].onRequest]);
  const bad = rows.filter(([, h, req]) => h === 'changed' || (h === 'missing' && !req));
  out(`${rows.filter(r => r[1] === 'ok').length} of ${rows.length} sub-skills present at their pinned commit, in ${SRC.replace(os.homedir(), '~')}.`,
    ...rows.filter(r => r[1] !== 'ok').map(([n, h, req]) => `${h === 'changed' ? 'CHANGED' : req ? 'on request' : 'MISSING'}  ${n}: ${installLine(n)}`));
  if (bad.length) process.exitCode = 1;
}

// --- Commands
const C = {
  install, doctor,

  routes() { out('Pick the route, then run `signals <route>`.', ...Object.entries(ROUTES).map(([k, r]) => `  ${k.padEnd(12)} ${r.title}. ${r.job}.`)); },

  signals() {
    const r = pos[0]; need(ROUTES[r], `Which route? ${Object.keys(ROUTES).join(', ')}`);
    out(`Judge every one from the job, the PRD and the code. On needs words that say it: a guess, a "might" or a nice-to-have is off. Pass each to start as --on "<signal>: <the words in the job that show it>" or --off <signal>,<signal>.`,
      ...askable(r).map(x => `  ${x.padEnd(16)} ${SIGNALS[x]}${REPO_SIGNALS.includes(x) ? '  (Kanso reads this one from the repo)' : ''}`));
  },

  start() {
    const route = one('route'), title = pos.join(' ');
    need(title, 'Usage: start "<job title>" --route <route> --on "<signal>: <evidence>" --off a,b,c');
    need(ROUTES[route], `--route must be one of: ${Object.keys(ROUTES).join(', ')}`);
    need(!S || S.ended, `A run is already open here: "${S?.title}". Continue it with \`next\`, or close it with \`end --said "<Harshit's words>"\`.`);
    const signals = {}, repo = repoSignals(), ask = askable(route), judge = ask.filter(x => !REPO_SIGNALS.includes(x));
    for (const v of list('on')) {
      const [, id, why] = v.match(/^([\w-]+)\s*:\s*(.+)$/s) ?? [];
      need(id, `--on needs the evidence too: --on "finger: drag a trip to reorder it". Got: ${v}`);
      need(SIGNALS[id], `No signal called ${id}. See \`signals ${route}\`.`);
      need(ask.includes(id), `${id} decides nothing on the ${route} route. Leave it out. See \`signals ${route}\`.`);
      need(!REPO_SIGNALS.includes(id) || repo[id], `${id} is read from the repo, and the repo says no.`);
      signals[id] = { on: true, why };
    }
    for (const id of csv('off')) {
      need(SIGNALS[id], `No signal called ${id}. See \`signals ${route}\`.`);
      need(!signals[id], `${id} is in both --on and --off.`);
      need(!repo[id], `${id} is on: ${repo[id]}.`);
      if (ask.includes(id)) signals[id] = { on: false, why: 'not in the job' };
    }
    for (const id of REPO_SIGNALS.filter(x => ask.includes(x))) signals[id] = repo[id] ? { on: true, why: repo[id] } : { on: false, why: 'read from the repo' };
    const left = judge.filter(x => !signals[x]);
    need(!left.length, 'Not judged yet. Put each in --on with its evidence, or in --off:', ...left.map(x => `  ${x.padEnd(16)} ${SIGNALS[x]}`));
    need(route !== 'native' || repo.expo || repo.swift, 'The native route needs React Native, Expo or Swift in the repo, and there is none.');
    if (S) fs.renameSync(RUN, `.kanso/run-${S.started.replace(/[:.]/g, '-')}.json`), fs.copyFileSync('.kanso/run.md', `.kanso/run-${S.started.replace(/[:.]/g, '-')}.md`);
    S = { version: 2, title, route, started: now(), dryRun: false, signals, steps: {}, loaded: [], used: {}, gates: {}, refs: [], canvases: {}, taste: ROUTES[route].order.some(x => /extract-taste/.test(x)) ? null : projectTaste(), direction: null,
      pages: [], language: {}, lock: null, drift: null, blocks: 0, rules: [], decisions: [], evidence: [], stop: null };
    // A script answers the gates on a dry run, so only Harshit can ask for one.
    if (opt['dry-run']) S.dryRun = his(one('dry-run'), null, 'A dry run (--dry-run "<his words>")').said;
    const tastes = plan(route, on()).steps.some(x => x.skill === 'refine-taste') ? library() : [];
    if (tastes.length) S.offer = 'pending';
    if (ROUTES[route].lock) note('Token lock is on', 'The route is Redesign: references may change layout, density, hierarchy and motion only', 'Harshit can allow a value with `resume --allow`');
    out(`Route: ${ROUTES[route].title}. Run file: .kanso/run.md`);
    const pr = profile(); if (pr.length) out('', `Harshit's profile applies to this project (${profileFile.replace(os.homedir(), '~')}):`, ...pr);
    out(''); C.next();
  },

  // The one next thing to do.
  next() {
    run();
    if (S.stop) return out(`STOPPED: ${S.stop.why}`, `Tell Harshit, then wait. Go on with: resume --said "<his words>"`);
    if (S.offer === 'pending') return offer();
    const open = Object.entries(S.gates).find(([, g]) => g.state === 'open');
    if (open) return out(`Waiting at ${open[0]} for Harshit. ${GATES[open[0]].rule}`, gateHelp(open[0]));
    if (S.loaded.length) out(`In context now (${S.loaded.length} of ${CAP}): ${S.loaded.join(', ')}. Finish with: done <skill> --evidence "<what you saw>"`);
    const round = S.pages.findLast(p => p.comments.length && !p.learned);
    if (paperOpen() && round) return out(`Next: load learn-taste, for the round that made ${round.name}.`);
    if (P().steps.some(x => x.id === 'Paper') && stepState('Paper') === 'done' && !passed('G2')) return out('Next: gate G2 (or `page <next>` when Harshit has commented).');
    const owed = tasteWork();
    const step = P().steps.find(x => x.gate ? !passed(x.id) : stepState(x.id) !== 'done');
    if (owed.length) return out(`Next: load refine-taste. The canvas in taste/${S.taste.slug} is behind: ${owed.join('; ')}`);
    if (!step) return out('Every step is done.');
    if (step.gate) return out(`Next: gate ${step.id}  (${GATES[step.id].name})`);
    if (step.id === 'library') return out(`Next: ask Harshit whether this taste joins his library, then: taste save --feel "<one line>" --said "<his words>"  (or: taste skip --said "<his words>")`);
    if (step.id === 'fix') return out('Next: make the fix, if a step above has not made it already. Open the section it needs (better-writing for words, better-ui, better-typography, better-colors, better-layout). Touch nothing else. Then: done fix --evidence "<what changed>"');
    if (step.id === 'lock') return out('Next: lock DESIGN.md <the files that hold the tokens>');
    out(`Next: load ${step.skill}  (${step.lane}: ${skill(step.skill).trigger})`);
  },

  signal() {
    run(); const id = pos[0], all = { ...SIGNALS, ...LATE_SIGNALS };
    need(all[id], `No signal called ${id}. Known: ${Object.keys(all).join(', ')}`);
    need(one('why'), 'Say what showed it: --why "<evidence>"');
    if (opt.off) need(id in S.signals, `${id} is not on.`);
    S.signals[id] = { on: !opt.off, why: one('why'), late: now() };
    if (id === 'uncovered' && !opt.off) { note('A skill outside every lane may be needed', one('why'), 'Skip it'); out('Look it up in the ui-skills.com registry, name it here with `decide`, and ask Harshit before installing anything.'); }
    C.next();
  },

  load() {
    run(); const name = (pos[0] ?? '').replace(/^\//, ''), sk = skill(name);
    need(sk, `Kanso has no skill called "${name}".`);
    if (S.offer === 'pending') refuse('Harshit may already like a taste in his library. Offer it first: `next`.');
    if (S.loaded.includes(name)) return card(name);
    const { steps, skipped } = P(), id = steps.find(x => x.skill === name && stepState(x.id) !== 'done')?.id ?? steps.findLast(x => x.skill === name)?.id;
    const beside = S.loaded.find(x => COMPANIONS[x]?.includes(name));
    const openGate = steps.find(x => x.gate && !passed(x.id));
    if (passed('G2') && name !== 'refine-taste' && sk.kind === 'step') need(!tasteWork().length, `The canvas is behind what Harshit approved: ${tasteWork().join('; ')}. Load refine-taste first, so nothing is built from the old language.`);
    const inRound = name === 'learn-taste' && paperOpen() && S.pages.some(p => p.comments.length && !p.learned);
    const owed = name === 'refine-taste' && tasteWork().length > 0;
    if (sk.kind === 'ref' || (beside && !id)) {
      need(beside || refOpen(S.route, sk, on()), `${name} is not open on this run: ${skipped.find(x => x.skill === name)?.why ?? 'no step needs it'}.`);
      need(sk.lane === 'Reference' || !steps.some(x => x.id === 'G2') || passed('G2'), `${name} belongs to the ${sk.lane} lane, and nothing is built before G2.`);
    } else if (!inRound && !owed) {
      need(id, `${name} will not run: ${skipped.find(x => x.skill === name)?.why}.`, 'If the job changed, raise the signal: signal <name> --why "<evidence>"');
      const at = steps.findIndex(x => x.id === id), block = steps.slice(0, at).find(x => x.gate ? !passed(x.id) : stepState(x.id) !== 'done');
      if (block?.gate) refuse(`${name} waits behind ${block.id}. ${GATES[block.id].rule}`);
      if (block) refuse(`${block.id} comes before ${name}. Run \`next\`.`);
      const later = steps.slice(at + 1).filter(x => x.gate && passed(x.id) && x.id !== 'G0');
      if (stepState(id) === 'done' && later.length && name === 'refine-taste') refuse(`refine-taste runs toward the source only before G1. After it, changes come from Harshit's comments and edits: record them with \`page\` or \`rule\`.`);
    }
    if (openGate && S.gates[openGate.id]?.state === 'open' && !inRound) refuse(`Waiting at ${openGate.id} for Harshit. Nothing loads until he answers.`);
    if (sk.kind === 'tool') { S.steps[id] = { status: 'working', at: now() }; return out(`${name} is an MCP, not a skill.`, ...sk.bind.map(b => `- ${b}`)); }
    need(S.loaded.length < CAP, `${CAP} sub-skills are in context already: ${S.loaded.join(', ')}. Finish one first: done <skill> --evidence "..."`);
    const other = S.loaded.find(x => skill(x).kind === 'step');
    need(sk.kind === 'ref' || !other || beside, `${other} is still in context. Finish it before ${name} loads: done ${other} --evidence "..."`);
    const h = health(name);
    need(h !== 'missing', `${name} is not installed. Run: ${installLine(name)}`, 'Never guess what a skill says.');
    need(h === 'ok', `${skillPath(name)} is not the text Kanso pinned. Run: ${installLine(name)}`);
    S.loaded.push(name); (S.used[name] ??= []).push(now());
    if (id && sk.kind !== 'ref' && !inRound && !owed) S.steps[id] = { ...S.steps[id], status: 'working', at: now() };
    if (name === 'create-design-md') S.rulesBefore = rulesBlock();
    card(name);
  },

  done() {
    run(); const name = (pos[0] ?? '').replace(/^\//, ''), sk = skill(name), ev = one('evidence');
    if (name === 'fix' && inPlan('fix')) {
      const { steps } = P(), block = steps.slice(0, steps.findIndex(x => x.id === 'fix')).find(x => x.gate ? !passed(x.id) : stepState(x.id) !== 'done');
      need(!block, `${block?.id} comes first.`); need(ev, '--evidence "<what changed>"');
      S.steps.fix = { status: 'done', at: now(), evidence: ev }; S.evidence.push({ skill: 'fix', text: ev, at: now() }); return C.next();
    }
    need(sk, `Kanso has no skill called "${name}".`);
    const working = P().steps.find(x => x.skill === name && stepState(x.id) === 'working')?.id;
    need(S.loaded.includes(name) || working, `${name} is not loaded.`);
    need(ev, `What did you see? --evidence "<a path, a number or a command's output>". Say "not checked" when you didn't.`);
    const block = finish(name, working);
    S.loaded = S.loaded.filter(x => x !== name);
    S.evidence.push({ skill: name, text: ev, at: now() });
    if (name === 'learn-taste' && paperOpen()) for (const p of S.pages) if (p.comments.length) p.learned ??= now();
    if (working && !block) S.steps[working] = { status: 'done', at: now(), evidence: ev };
    if (sk.kind === 'step') S.loaded = S.loaded.filter(x => skill(x).kind !== 'ref' || !COMPANIONS[name]?.includes(x));
    out(`${name} is finished${block ? `, with a block (${S.blocks} in a row). Fix the findings, then load it again` : ''}. Drop its instructions.`, ''); C.next();
  },

  ref() {
    run(); const [url, why] = [one('url'), one('why')], title = pos.join(' ');
    need(title && /^https?:\/\//.test(url ?? '') && why, 'Usage: ref "<title>" --url https://... --why "<one line: why it was saved>"');
    S.refs.push({ id: `r${S.refs.length + 1}`, title, url, why }); out(`Saved as r${S.refs.length}.`);
  },

  // Runs extract-taste's own check. Kanso reads the exit code, so "passing" is never a claim.
  canvas() {
    run(); const slug = pos[0]; need(okSlug(slug), 'Usage: canvas <slug> [--refs r1]');
    const dir = tasteDir(slug), cur = latest(dir); need(cur, `No canvas in ${dir}.`);
    need(health('extract-taste') === 'ok', `extract-taste is not at its pin. Run: ${installLine('extract-taste')}`);
    const shots = path.join(os.tmpdir(), `kanso-${slug}-v${cur.version}`);
    const r = spawnSync(process.execPath, [path.join(path.dirname(skillPath('extract-taste')), 'measure.mjs'), 'check', cur.file, shots], { encoding: 'utf8' });
    const c = S.canvases[slug] ??= { refs: [], checks: [], fails: 0 };
    if (csv('refs').length) { for (const x of csv('refs')) need(S.refs.some(y => y.id === x), `No reference ${x}.`); c.refs = csv('refs'); }
    const ok = r.status === 0; c.fails = ok ? 0 : c.fails + 1;
    c.checks.push({ file: cur.file, version: cur.version, ok, at: now(), sha: sha(cur.file) });
    out((r.stdout || r.stderr || '').trim(), '', ok ? `check passes on ${cur.file}. Now put each shot beside the same part of the source, at 1:1.` : `check failed on ${cur.file} (${c.fails === 1 ? 'first run' : `after ${c.fails - 1} fix${c.fails > 2 ? 'es' : ''}`}).`);
    if (c.fails > 3) halt(`extract-taste's check still fails on taste/${slug} after 3 fixes`);
    if (!ok) process.exitCode = 1;
  },

  gate() {
    run(); const g = (pos[0] ?? '').toUpperCase(), { steps } = P();
    need(GATES[g], 'Usage: gate G0|G1|G2|G3|G4');
    if (S.offer === 'pending') return g === 'G0' && answering() ? offerAnswer() : offer();
    const at = steps.findIndex(x => x.id === g);
    need(at >= 0, `${g} is not on this run.`);
    need(!passed(g), `${g} is already settled.`);
    const block = steps.slice(0, at).find(x => x.gate ? !passed(x.id) : stepState(x.id) !== 'done');
    need(!block, `${g} can't open yet: ${block?.id} is ${block?.gate ? 'not passed' : stepState(block?.id)}.`);
    ready[g]?.();
    const st = S.gates[g] ??= { state: 'open', opened: now() };
    if (!answering()) return out(`${g} ${GATES[g].name}. ${GATES[g].rule}`, '', ...show[g](), '', gateHelp(g), 'STOP. End your turn here. Harshit answers, not you.');
    answer[g](st); if (S.ended) out('Closed. Harshit said pr flow, so his ship flow takes over.'); else C.next();
  },

  // One Paper page per version. Comments that made this version travel with it.
  page() {
    run(); const name = pos[0]; need(/^v\d+$/.test(name ?? ''), 'Usage: page v1 --link <paper page> | page v2 --link <paper page> --comment "<his comment> => <what changed>" --system "<what changed on the Design System frame>" [--sets "--taste-accent: #0a5"]');
    need(inPlan('Paper') && (stepState('Paper') !== 'pending'), 'The Paper step has not started. Run `next`.');
    need(!passed('G2'), 'G2 is passed. The proof screen is settled.');
    const n = +name.slice(1), link = one('link'); need(n === S.pages.length + 1, `The next page is v${S.pages.length + 1}. A comment round never writes over an earlier page.`);
    need(link, '--link: where this version can be opened.'); need(!S.pages.some(p => p.link === link), `${link} already holds an earlier version. Each round is a new page.`);
    const comments = [...list('comment').map(c => [c, 'comment']), ...list('edit').map(c => [c, 'hand edit'])].map(([c, kind]) => { const [said, change] = c.split('=>').map(x => x?.trim()); need(said && change, `--${kind === 'comment' ? 'comment' : 'edit'} "<what he wrote or moved> => <what changed>". Got: ${c}`); return { said, change, kind }; });
    const prev = S.pages.at(-1);
    if (n > 1) { need(comments.length, 'A new version answers Harshit: give each comment, or each edit he made by hand, with what changed.'); need(one('system'), '--system: what changed on the Design System frame. An accepted change updates the system, not only the screen. Say "nothing, it is about this screen only" when that is true.'); }
    need(!prev?.comments.length || prev.learned, `Run /learn-taste on the round that made ${prev?.name} first.`);
    const sets = {}; for (const v of list('sets')) { const m = v.match(/^(--taste-[\w-]+)\s*[:=]\s*(.+)$/); need(m, `--sets "--taste-<name>: <value>". Got: ${v}`); sets[m[1]] = m[2].trim(); }
    Object.assign(S.language, sets);
    if (Object.keys(sets).length) S.signals['tokens-changed'] = { on: true, why: `${name} changed ${Object.keys(sets).join(', ')}`, late: now() };
    S.pages.push({ name, link, comments, system: one('system'), sets, at: now() });
    if (S.gates.G2?.state === 'open') delete S.gates.G2; // he commented instead of approving
    S.steps.Paper = { status: 'done', at: now(), evidence: link };
    out(`${name} is recorded.`); C.next();
  },

  rule() {
    run(); const text = pos.join(' '), to = one('to');
    need(text && one('why') && one('from') && ['design', 'profile', 'lint', 'taste'].includes(to), 'Usage: rule "<rule>" --why "<why>" [--inferred] --from "<his words, or the diff>" --to design|profile|lint|taste [--section Motion] [--check "<command>"] [--sets "--taste-ease: ..."] [--everywhere "<his words>"]');
    const r = { id: S.rules.length + 1, text, why: one('why'), inferred: !!opt.inferred, from: one('from'), to, section: one('section') ?? 'General', state: 'proposed' };
    if (to === 'profile') r.everywhere = his(one('everywhere'), null, 'A profile rule (--everywhere instead of --said)');
    if (to === 'lint') { need(one('check'), 'A lint rule needs --check "<the command that catches it>".'); r.check = one('check'); }
    if (to === 'taste') { r.sets = Object.fromEntries(list('sets').map(v => v.match(/^(--taste-[\w-]+)\s*[:=]\s*(.+)$/)?.slice(1)).filter(Boolean)); need(S.taste?.slug, 'There is no taste on this run.'); }
    S.rules.push(r); out(`Rule ${r.id} is proposed. Nothing is written before G3.`);
  },

  taste() {
    const what = pos[0];
    if (what === 'list') { const l = library(); return out(l.length ? l.map(t => `${t.slug}  v${t.version}  ${t.feel}  (used in ${t.usedIn.map(u => u.project).join(', ')})`) : 'The library is empty.'); }
    run(); const step = P().steps.find(x => x.id === 'library');
    need(step && settled(), 'The library comes after G2, on a run that made or changed a taste.');
    need(!inPlan('create-design-md') || stepState('create-design-md') === 'done', 'Codify first: create-design-md.');
    const since = S.gates.G2?.at ?? S.started;
    if (what === 'skip') { const h = his(one('said'), since, 'Leaving it out of the library'); S.steps.library = { status: 'done', at: now(), evidence: `not saved: "${h.said}"` }; return C.next(); }
    need(what === 'save', 'Usage: taste save --feel "<one line>" --said "<his words>" | taste skip --said "<his words>" | taste list');
    need(one('feel'), '--feel: one line, how it feels.');
    const { slug } = S.taste, cur = latest(tasteDir(slug)), owed = owedToTaste();
    need(!owed.length, `taste/${slug} is behind what Harshit approved: ${owed.join('; ')}.`, 'Load refine-taste, make the version, then save. The library holds what he approved, not what was extracted.');
    const k = S.canvases[slug], file = sha(cur.file);
    need(k?.sha === file || (k?.checks.at(-1)?.ok && k.checks.at(-1).sha === file), `Run \`canvas ${slug}\` on the newest version first.`);
    const h = his(one('said'), since, 'Saving to the library');
    const v = save(tasteDir(slug), slug, { feel: one('feel'), project: projectName(), at: now() });
    S.taste.version = v; S.steps.library = { status: 'done', at: now(), evidence: `${slug} v${v} in the library, said: "${h.said}"` };
    out(`Saved ${slug} v${v} to ${libraryDir(slug).replace(os.homedir(), '~')}. The next project can start from it.`); C.next();
  },

  // Token lock. Records every color, font and icon set the product uses today.
  lock() {
    run(); need(inPlan('lock'), 'Token lock belongs to the redesign route.'); need(pos.length, 'Usage: lock DESIGN.md src/app/globals.css ...');
    const v = valuesOf(pos); S.lock = { files: pos, colors: Object.keys(v.colors), fonts: Object.keys(v.fonts), icons: Object.keys(v.icons), at: now() };
    need(S.lock.colors.length, 'No colors found in those files. Point at the files that hold the tokens.');
    S.steps.lock = { status: 'done', at: now(), evidence: `${S.lock.colors.length} colors, ${S.lock.fonts.length} fonts, ${S.lock.icons.length} icon sets` };
    out(`Locked ${S.steps.lock.evidence} from ${pos.join(', ')}.`); C.next();
  },

  // Finds colors, fonts and icon sets the system doesn't hold. Under token lock, one is enough to stop the run.
  drift() {
    run(); need(pos.length, 'Usage: drift <files or folders you built>');
    const base = S.lock ?? (() => { const f = ['DESIGN.md', S.taste?.slug && latest(tasteDir(S.taste.slug))?.file].filter(x => x && fs.existsSync(x)); need(f.length, 'No DESIGN.md or taste to compare with.'); const v = valuesOf(f); return { files: f, colors: Object.keys(v.colors), fonts: Object.keys(v.fonts), icons: Object.keys(v.icons) }; })();
    const v = valuesOf(pos), alien = [];
    for (const k of ['colors', 'fonts', 'icons']) for (const [x, files] of Object.entries(v[k])) if (!base[k].includes(x) && !(S.lock?.allowed ?? []).includes(x) && (k !== 'icons' || S.lock)) alien.push(`${k.slice(0, -1)} ${x} in ${[...new Set(files)].join(', ')}`);
    S.drift = { paths: pos, alien, at: now() };
    out(alien.length ? [`Outside the system in ${base.files.join(', ')}:`, ...alien.map(a => `- ${a}`)] : `Nothing outside the system in ${base.files.join(', ')}.`);
    if (alien.length) { process.exitCode = 1; if (S.lock) halt(`token lock: ${alien.join('; ')}`); }
  },

  stop() { run(); need(pos.length, 'Usage: stop "<why>"'); halt(pos.join(' ')); },
  resume() {
    run(); need(S.stop, 'The run is not stopped.');
    const h = his(one('said'), S.stop.at, 'Going on after a stop');
    if (opt.allow) { need(S.lock, '--allow is for token lock.'); const v = list('allow').flatMap(x => Object.values(values(`:root{--font-x: ${x}; color: ${x}}`)).flat()); need(v.length, `No color or font in: ${list('allow').join(', ')}`); (S.lock.allowed ??= []).push(...v); }
    note(`Went on after a stop: ${S.stop.why}`, `${h.by}: "${h.said}"`, 'Stop again with `stop`'); S.stops = [...(S.stops ?? []), { ...S.stop, resumed: h }]; S.stop = null;
    for (const c of Object.values(S.canvases)) c.fails = 0; S.blocks = 0; C.next();
  },
  decide() { run(); need(pos.length && one('why') && one('undo'), 'Usage: decide "<the call>" --why "<reason>" --undo "<how to undo it>"'); note(pos.join(' '), one('why'), one('undo')); },
  end() { run(); const h = his(one('said'), null, 'Closing a run'); S.ended = now(); note('Run closed', `"${h.said}"`, 'Start a new run'); out('Closed.'); },
  status() { run(); out(fs.readFileSync('.kanso/run.md', 'utf8')); },
};

// --- Helpers that need the state
function run() {
  need(S, `No run here. Start one: ${ME} routes`);
  need(!S.ended || cmd === 'status', 'This run is closed. Start a new one.');
  need(!S.stop || ['next', 'resume', 'status', 'stop', 'decide', 'end'].includes(cmd), `The run is stopped: ${S.stop?.why}.`, 'Only Harshit restarts it: resume --said "<his words>"');
}
// The canvas this project already builds with: the one its agent file names, or the only one there is.
function projectTaste() {
  if (!fs.existsSync('taste')) return null;
  const all = fs.readdirSync('taste').filter(d => okSlug(d) && latest(tasteDir(d)));
  const text = ['CLAUDE.md', 'AGENTS.md'].filter(f => fs.existsSync(f)).map(f => fs.readFileSync(f, 'utf8')).join();
  const slug = all.find(d => text.includes(`taste/${d}`)) ?? (all.length === 1 ? all[0] : null);
  return slug && { slug, version: latest(tasteDir(slug)).version, from: 'this project' };
}
const sha = f => createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const projectName = () => { try { return JSON.parse(fs.readFileSync('package.json', 'utf8')).name || path.basename(process.cwd()); } catch { return path.basename(process.cwd()); } };
function halt(why) { S.stop = { why, at: now() }; out(`AUTO STOP: ${why}.`, 'Tell Harshit what happened and what you would do. Then wait.'); process.exitCode = 1; }
function repoSignals() {
  let deps = {}; try { const p = JSON.parse(fs.readFileSync('package.json', 'utf8')); deps = { ...p.dependencies, ...p.devDependencies }; } catch { /* no package.json */ }
  const swift = fs.readdirSync('.').find(f => /\.(swift|xcodeproj|xcworkspace)$/.test(f) || f === 'Package.swift');
  return { sonner: deps.sonner && 'sonner is in package.json', 'no-design-md': !fs.existsSync('DESIGN.md') && 'there is no DESIGN.md',
    expo: (deps.expo || deps['react-native']) && 'expo or react-native is in package.json', swift: swift && `${swift} is in the repo` };
}
function card(name) {
  const x = skill(name), src = SOURCES[x.src];
  out(`Read ${skillPath(name)}`, `by ${src.author}, ${src.license}, ${src.repo} at ${LOCK.sources[x.src].slice(0, 10)}. In context: ${S.loaded.length} of ${CAP}.`,
    x.bind.length > 0 && 'Inside Kanso, where the two differ, these win:', ...x.bind.map(b => `- ${b}`),
    name === 'refine-taste' && passed('G1') && `- This version must hold: ${owedToTaste().join('; ') || 'what Harshit asked for'}`,
    `Then: done ${name} --evidence "<what you saw>"${name === 'review-animations' ? ' --verdict approve|block' : ''}`);
}
// He can pick in the job itself, when he names the thing: "make it feel like example.com".
const named = words => words.every(w => (one('said') ?? '').toLowerCase().includes(w.toLowerCase()));
const answering = () => ['said', 'pick', 'taste', 'direction', 'approve', 'none', 'decline'].some(k => k in opt);

function offer() {
  out("Harshit's library has tastes he approved before. Offer these before any new reference:", ...library().map(t => `- ${t.slug}: ${t.feel} (v${t.version}, used in ${t.usedIn.map(u => u.project).join(', ')}) ${path.join(libraryDir(t.slug), 'index.html')}`),
    '', 'Say which one you would pick for this job and why. Then STOP and let him answer.',
    'He takes one:   gate G0 --taste <slug> --said "<his words>"', 'He wants new references:   gate G0 --decline --said "<his words>"');
  S.offerAt ??= now();
}
function offerAnswer() {
  const h = his(one('said'), named([one('taste') || '\0']) ? null : S.offerAt, 'G0');
  if (opt.decline) { S.offer = 'declined'; note('New references instead of a library taste', `"${h.said}"`, 'Start a new run and take the library taste'); return C.next(); }
  takeLibraryTaste(h); C.next();
}
function takeLibraryTaste(h) {
  const slug = one('taste'); need(okSlug(slug), '--taste <slug from the library>');
  const t = use(slug, projectName(), now(), tasteDir(slug)), file = latest(tasteDir(slug)).file, c = readCanvas(file);
  S.offer = 'taken'; S.taste = { slug, version: t.version, from: 'library' };
  S.canvases[slug] = { refs: [], checks: [], fails: 0, library: t, sha: sha(file) }; // its check passed where it was made
  S.gates.G0 = { state: 'passed', opened: S.offerAt ?? now(), pick: `library taste ${slug} v${t.version}`, ...h };
  if (!inPlan('G1')) S.gates.G1 = { state: 'not needed', pick: `the taste was picked at G0 from the library`, at: now() };
  out(`Copied ${slug} v${t.version} into ${tasteDir(slug)}. It already holds what Harshit approved in ${t.usedIn[0].project}.`,
    `Feels: ${c.feels}`, ...Object.entries(c.values).map(([k, v]) => `${k}: ${v}`), 'Rules:', ...c.rules.map(r => `- ${r}`), `Avoid: ${c.avoid}`, 'What he decided on it before. Hold all of it:', ...decisions(tasteDir(slug)), '');
}

// What a step must prove before it counts as finished. Returns true when it finished with a block.
function finish(name, id) {
  if (name === 'extract-taste' && id === 'extract-taste') for (const r of S.gates.G0.picks) need(Object.values(S.canvases).some(c => c.refs.includes(r) && c.checks.some(k => k.ok)), `${r} has no canvas with a passing check. Run: canvas <slug> --refs ${r}`);
  if (name === 'extract-taste' && id === 'extract-taste:record') {
    const [slug, c] = Object.entries(S.canvases).at(-1) ?? []; need(c?.checks.at(-1)?.ok, 'No canvas of the product with a passing check. Run: canvas <slug>');
    S.taste = { slug, version: latest(tasteDir(slug)).version, from: 'the product itself' };
  }
  if (name === 'refine-taste' && id) for (const [slug, c] of Object.entries(S.canvases)) {
    const cur = latest(tasteDir(slug)), k = c.checks.at(-1);
    need(k?.ok && k.sha === sha(cur.file), `taste/${slug}: the newest version has no passing check. Run: canvas ${slug}`);
    need(cur.version > 1 || opt['nothing-left'], `taste/${slug} is still the extraction. Make v2 closer to the source, or pass --nothing-left when every piece already matches it.`);
    need(cur.version <= 4, `taste/${slug} is at v${cur.version}. Auto mode stops at 3 new versions.`);
  }
  if (name === 'refine-taste' && !id) {
    const { slug } = S.taste, owed = owedToTaste(), k = S.canvases[slug]?.checks.at(-1), cur = latest(tasteDir(slug));
    need(!owed.length, `Still not in the canvas: ${owed.join('; ')}`); need(k?.ok && k.sha === sha(cur.file), `Run: canvas ${slug}`);
    S.taste.version = cur.version;
    if (library().some(t => t.slug === slug)) { S.saveOwed = true; S.steps.library = undefined; }
  }
  if (name === 'create-design-md') {
    need(fs.existsSync('DESIGN.md'), 'There is no DESIGN.md.');
    const md = fs.readFileSync('DESIGN.md', 'utf8');
    need(rulesBlock() === (S.rulesBefore ?? ''), "The rules between the kanso:rules markers changed. /create-design-md keeps them as they are; /learn-taste owns them. Put them back.");
    if (id === 'create-design-md') {
      const had = new Set(values(md).colors), lost = Object.entries(S.language).filter(([, v]) => values(`x: ${v}`).colors.some(c => !had.has(c)));
      need(!lost.length, `DESIGN.md misses what Harshit approved in Paper: ${lost.map(x => x.join(': ')).join('; ')}`);
      const agents = ['CLAUDE.md', 'AGENTS.md'].filter(f => fs.existsSync(f)).map(f => fs.readFileSync(f, 'utf8')).join('\n');
      need(!S.taste || (agents.includes('DESIGN.md') && agents.includes(`taste/${S.taste.slug}`)), `Add one line to CLAUDE.md or AGENTS.md: Before UI work, read DESIGN.md and the canvas in taste/${S.taste?.slug}.`);
    }
  }
  if (name === 'review-animations') {
    const v = one('verdict'); need(['approve', 'block'].includes(v), '--verdict approve|block');
    S.blocks = v === 'block' ? S.blocks + 1 : 0;
    if (S.blocks >= 3) halt('/review-animations blocked 3 rounds in a row');
    return v === 'block';
  }
  if (name === 'interface-review' && S.lock && !ROUTES[S.route].readOnly) need(S.drift && !S.drift.alien.length, 'Token lock is on and `drift <what you built>` has not come back clean.');
}

// --- Gates: what has to be true before one opens, what Harshit sees, and what his answer does.
const ready = {
  G1() { if (ROUTES[S.route].order.includes('!refine-taste') && !S.taste) need(Object.keys(S.canvases).length, 'There is no canvas to pick from.'); },
  G2() { const last = S.pages.at(-1); need(last, 'No version is recorded. Use `page v1`.'); need(!last.comments.length || last.learned, `Run /learn-taste on the round that made ${last.name} first.`); },
  G4() {
    need(!S.loaded.length, `Still in context: ${S.loaded.join(', ')}.`);
    const owed = tasteWork(); need(!owed.length, `The approved system is not in the canvas yet: ${owed.join('; ')}. Load refine-taste.`);
  },
};
const show = {
  G0: () => !S.refs.length ? ['The search saved no references. Say what you looked for and what stopped you, and ask Harshit for one to three links. Never make one up.', 'When he sends one: ref "<title>" --url <link> --why "<his reason>", then pass his words to gate G0.'] : [...S.refs.map(r => `${r.id}  ${r.title}  ${r.url}\n    ${r.why}`), 'Show these, then say which 1 to 3 you would pick and why.'],
  G1: () => [...(S.taste ? [] : Object.entries(S.canvases).map(([slug, c]) => { const v = latest(tasteDir(slug)); return `${slug}  ${path.resolve(tasteDir(slug), 'index.html')}  v${v.version}  from ${c.refs.join(', ')}\n    ${readCanvas(v.file).feels}`; })),
    on().has('undecided') && 'Also the /prototype directions, with where to open them.', on().has('options') && 'Also the /variant versions, with where to open them.', 'Say which you would pick and why.'],
  G2: () => [...S.pages.map(p => `${p.name}  ${p.link}${p.comments.length ? `  after ${p.comments.length} comment${p.comments.length > 1 ? 's' : ''}` : ''}`), 'Ask whether the system holds on this screen. It is not approved until he says so.'],
  G3: () => S.rules.filter(r => r.state === 'proposed').length ? S.rules.filter(r => r.state === 'proposed').map(r => `${r.id}  ${r.text}\n    Why: ${r.why}${r.inferred ? ' (inferred, ask him)' : ''}\n    From: ${r.from}\n    Goes to: ${DEST[r.to]}`) : ['/learn-taste found no correction to turn into a rule. Tell Harshit, and ask whether he wants to add one.'],
  G4: () => [S.drift ? `Last drift check: ${S.drift.alien.length ? S.drift.alien.join('; ') : 'clean'}` : undefined, 'Report what was built, what was checked, and every deviation. Commit nothing.'],
};
const DEST = { design: 'DESIGN.md', profile: '~/.kanso/profile.md, every project', lint: 'a lint check, with one line in DESIGN.md', taste: 'the taste, so it goes with it to the next project' };
function gateHelp(g) {
  const q = '--said "<his exact words>"';
  if (g === 'G1') { const t = !S.taste, d = on().has('undecided') || on().has('options'); return `Yours to run after he answers, never to show him: gate G1 ${t ? '--taste <slug> ' : ''}${d ? '--direction "<name>" ' : ''}${q}`; }
  return { G0: `Yours to run after he answers, never to show him: gate G0 --pick r1,r3 ${q}`, G2: `Yours to run, never to show him. He approves: gate G2 ${q}\nHe comments or edits instead: page v${S.pages.length + 1} ...`, G3: `Yours to run after he answers, never to show him: gate G3 --approve 1,3 ${q}   (or --approve none)`, G4: `Yours to run, never to show him. He says pr flow: gate G4 ${q}` }[g];
}
const pass = (st, pick, h) => Object.assign(st, { state: 'passed', pick, ...h });
const answer = {
  G0(st) {
    const picks = csv('pick'); need(picks.length >= 1 && picks.length <= 3, 'Harshit picks 1 to 3 references: --pick r1,r3');
    need(new Set(picks).size === picks.length, 'A reference is picked twice.');
    for (const p of picks) need(S.refs.some(r => r.id === p), `No reference ${p}.`);
    pass(st, picks.join(', '), his(one('said'), named(picks.map(p => S.refs.find(r => r.id === p)).map(r => new URL(r.url).hostname.replace(/^www\.|\.\w+$/g, ''))) ? null : st.opened, 'G0')); st.picks = picks; for (const r of S.refs) r.picked = picks.includes(r.id);
  },
  G1(st) {
    const slug = one('taste'), dir = one('direction');
    if (!S.taste) need(S.canvases[slug], `--taste one of: ${Object.keys(S.canvases).join(', ')}`);
    if (on().has('undecided') || on().has('options')) need(dir, '--direction "<the version he picked>"');
    const h = his(one('said'), st.opened, 'G1');
    if (!S.taste) S.taste = { slug, version: latest(tasteDir(slug)).version, from: 'extract-taste' };
    S.direction = dir ?? null; pass(st, [slug, dir].filter(Boolean).join(', '), h);
  },
  G2(st) { const p = S.pages.at(-1); pass(st, `the system on ${p.name}`, his(one('said'), st.opened, 'G2')); },
  G3(st) {
    const open = S.rules.filter(r => r.state === 'proposed'), yes = one('approve') === 'none' || (!open.length && !one('approve')) ? [] : csv('approve').map(Number);
    need('approve' in opt || !open.length, '--approve 1,3 or --approve none'); for (const n of yes) need(open.some(r => r.id === n), `No proposed rule ${n}.`);
    const h = his(one('said'), st.opened, 'G3');
    for (const r of open) { r.state = yes.includes(r.id) ? 'approved' : 'not approved'; if (r.state === 'approved') writeRule(r, h); }
    pass(st, yes.length ? `${yes.length > 1 ? 'rules' : 'rule'} ${yes.join(', ')}` : 'no rules', h);
  },
  G4(st) { const said = one('said') ?? ''; need(/pr flow|ship it/i.test(said), 'G4 opens on "pr flow" only.'); pass(st, 'pr flow', his(said, st.opened, 'G4')); S.ended = now(); },
};

// /learn-taste's rules live between two markers, so /create-design-md can be run again without touching them.
const OPEN = '<!-- kanso:rules -->', SHUT = '<!-- /kanso:rules -->';
const rulesBlock = () => fs.existsSync('DESIGN.md') ? fs.readFileSync('DESIGN.md', 'utf8').split(OPEN)[1]?.split(SHUT)[0] ?? '' : '';
function writeRule(r, h) {
  const entry = `- **${r.text}**\n  Why: ${r.why}\n  <!-- ${now().slice(0, 10)}: "${r.from.replaceAll('--', '- -')}" -->\n`;
  if (r.to === 'taste') {
    decide(tasteDir(S.taste.slug), r.text, r.from);
    if (library().some(t => t.slug === S.taste.slug)) { S.saveOwed = true; S.steps.library = undefined; }
    if (!Object.keys(r.sets).length) return;
    Object.assign(S.language, r.sets); S.steps['create-design-md'] = undefined;
    S.signals['tokens-changed'] = { on: true, why: `rule ${r.id} changed ${Object.keys(r.sets).join(', ')}`, late: now() }; return;
  }
  if (r.to === 'profile') {
    fs.mkdirSync(HOME, { recursive: true });
    if (!fs.existsSync(profileFile)) fs.writeFileSync(profileFile, "# Harshit's profile\n\nRules he said apply everywhere. DESIGN.md wins over these, and these win over a taste canvas.\n\n");
    return fs.appendFileSync(profileFile, entry);
  }
  const md = fs.existsSync('DESIGN.md') ? fs.readFileSync('DESIGN.md', 'utf8') : `---\nname: ${projectName()}\n---\n`;
  if (rulesBlock().includes(`- **${r.text}**`)) return; // he said it before
  const line = r.to === 'lint' ? entry.replace('  <!--', `  Check: \`${r.check}\`\n  <!--`) : entry;
  const old = md.includes(OPEN) ? rulesBlock() : '\n', head = `### ${r.section}\n\n`;
  const block = old.includes(head) ? old.replace(head, head + line) : `${old.trimEnd()}\n\n${head}${line}`;
  fs.writeFileSync('DESIGN.md', md.includes(OPEN) ? md.replace(OPEN + old + SHUT, () => `${OPEN}${block}${SHUT}`) : `${md.trimEnd()}\n\n## Rules\n\n${OPEN}${block}${SHUT}\n`);
}

// --- .kanso/run.md
function render() {
  const { steps, skipped } = P(), t = S.taste, cell = x => String(x ?? '').replaceAll('|', '/').replace(/\n/g, ' ');
  const refsUnused = SKILLS.filter(x => x.kind === 'ref' && !S.used[x.name] && !skipped.some(y => y.skill === x.name));
  const ended = S.gates.G4 || S.ended;
  const gate = g => {
    const x = S.gates[g]; if (!steps.some(y => y.id === g) && !x) return `- ${g} ${GATES[g].name}: not on this route`;
    if (!x && g === 'G0' && S.offer === 'pending') return `- ${g} ${GATES[g].name}: **stopped here** ${local(S.offerAt ?? S.started)}, waiting for Harshit. His library comes first: ${library().map(t => t.slug).join(', ')}`;
    if (!x) return `- ${g} ${GATES[g].name}: not reached`;
    if (x.state === 'open') return `- ${g} ${GATES[g].name}: **stopped here** ${local(x.opened)}, waiting for Harshit`;
    if (x.state === 'not needed') return `- ${g} ${GATES[g].name}: not needed, ${x.pick}`;
    return `- ${g} ${GATES[g].name}: stopped ${local(x.opened)}, passed ${local(x.at)}. Pick: ${x.pick}. Said: "${x.said}" (${x.by})`;
  };
  const L = [`# Kanso run: ${S.title}`, '',
    `Route: ${ROUTES[S.route].title}   Token lock: ${ROUTES[S.route].lock ? 'on' : 'off'}   Taste: ${t ? `${t.slug} v${t.version}, from ${t.from}` : 'none yet'}`,
    `Started: ${local(S.started)}`, S.dryRun && '**Dry run. The job is fictional and a script gave the gate answers. Harshit approved nothing here.**', S.stop && `**Stopped: ${S.stop.why}**`,
    '', '## Signals', '', ...Object.entries(S.signals).map(([k, v]) => `- ${v.on ? '**on**' : 'off'} ${k}: ${v.why}${v.late ? ' (raised during the run)' : ''}`),
    '', '## References', '', ...(S.refs.length ? S.refs.map(r => `- ${r.id} [${r.title}](${r.url}): ${r.why}${r.picked ? ' **Picked at G0.**' : ''}`) : [t?.from === 'library' ? `- None searched. G0 took ${t.slug} from the library.` : '- None yet']),
    '', '## Plan', '', '| # | Lane | Step | Status | Skill read |', '|---|---|---|---|---|',
    ...steps.map((x, i) => x.gate ? `| ${i + 1} | Gate | **${x.id} ${GATES[x.id].name}** | ${S.gates[x.id]?.state ?? 'not reached'} | |`
      : `| ${i + 1} | ${x.lane} | ${x.skill ? x.id.replace(':record', ' (record what ships today)') : x.id} | ${stepState(x.id)} | ${x.skill && S.used[x.skill] ? `\`${skillPath(x.skill).replace(os.homedir(), '~').replace(SRC, '~/.kanso/skills')}\`` : ''} |`),
    '', `On call, read by section: ${SKILLS.filter(x => x.kind === 'ref' && S.used[x.name]).map(x => x.name).join(', ') || 'none used yet'}`,
    '', '## Gates', '', ...Object.keys(GATES).map(gate), ...(S.stops ?? []).map(x => `- Auto stop ${local(x.at)}: ${x.why}. Went on: "${x.resumed.said}" (${x.resumed.by})`),
    '', '## Versions', '', ...S.pages.flatMap(p => [`- Paper ${p.name}: ${p.link}`, ...p.comments.map(c => `  - ${c.kind === 'comment' ? 'Comment' : 'Hand edit'}: "${c.said}" Changed: ${c.change}`), p.system && `  - System frame: ${p.system}`, Object.keys(p.sets).length && `  - Language: ${Object.entries(p.sets).map(x => x.join(': ')).join('; ')}`].filter(Boolean)),
    ...Object.entries(S.canvases).flatMap(([slug, c]) => c.checks.map(k => `- Canvas ${k.file}: check ${k.ok ? 'passes' : 'fails'}, ${local(k.at)}`)), !S.pages.length && !Object.keys(S.canvases).length && '- None yet',
    '', '## Decisions', '', ...(S.decisions.length ? S.decisions.map(d => `- ${d.what}. Why: ${d.why}. Undo: ${d.undo}`) : ['- None yet']),
    '', '## Rules proposed', '', ...(S.rules.length ? ['| # | Rule | Why | Source | Destination | State |', '|---|---|---|---|---|---|', ...S.rules.map(r => `| ${r.id} | ${cell(r.text)} | ${cell(r.why)}${r.inferred ? ' (inferred)' : ''} | ${cell(r.from)} | ${DEST[r.to]} | ${r.state} |`)] : ['- None yet']),
    '', '## Skipped', '', ...skipped.map(x => `- ${x.skill}: ${x.why}`), ...(ended ? refsUnused.map(x => `- ${x.name}: on call, and no step needed it`) : []), '- agentation-self-driving: left out. Feedback comes from Harshit, not from an agent',
    '', '## Evidence', '', ...(S.evidence.length ? S.evidence.map(e => `- ${e.skill}: ${e.text}`) : ['- None yet']), S.drift && `- drift on ${S.drift.paths.join(', ')}: ${S.drift.alien.length ? S.drift.alien.join('; ') : 'nothing outside the system'}`, ''];
  fs.writeFileSync('.kanso/run.md', L.filter(x => x !== false && x !== undefined && x !== null).join('\n'));
}

const HELP = `Kanso. Commands: routes, signals <route>, start, next, load <skill>, done <skill>, ref, canvas <slug>, gate <G0-G4>, page <vN>, rule, taste, lock, drift, signal, decide, stop, resume, status, end, install, doctor`;
try {
  if (!C[cmd]) { out(HELP); process.exitCode = cmd ? 1 : 0; } else {
    C[cmd]();
    if (S && !['install', 'doctor', 'routes', 'signals'].includes(cmd)) { fs.mkdirSync('.kanso', { recursive: true }); fs.writeFileSync(RUN, JSON.stringify(S, null, 2)); render(); }
  }
} catch (e) {
  if (!(e instanceof Refused) && e.constructor !== Error) throw e;
  console.error(e.message); process.exitCode = 1;
}
