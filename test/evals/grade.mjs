import fs from 'node:fs';
import path from 'node:path';
import { SKILLS } from '../../skills/kanso/scripts/registry.mjs';

const label = s => s.kind === 'tool' ? s.name.split(' ')[0] : s.name;
const esc = t => t.replace(/[-]/g, '\\-');
// Whole-name match, so "break" does not match "break-ui".
const names = text => SKILLS.filter(s => new RegExp(`(^|[^\\w-])${esc(label(s))}($|[^\\w-])`, 'i').test(text)).map(label);
const section = (md, title) => md.split(new RegExp(`^## ${title}.*$`, 'm'))[1]?.split(/^## /m)[0] ?? '';

export function grade(dir, c) {
  const file = path.join(dir, '.kanso/run.md');
  const usage = transcript(path.join(dir, 'transcript.jsonl'));
  if (!fs.existsSync(file)) return { pass: false, format: ['no run.md'], ...usage };
  const md = fs.readFileSync(file, 'utf8');
  const rows = section(md, 'Plan').split('\n').filter(l => /^\|\s*\d/.test(l)).map(l => l.split('|').slice(1, -1).map(x => x.trim()));
  const refs = new Set(SKILLS.filter(s => s.kind === 'ref').map(label));
  const plan = rows.flatMap(r => names(r[2] ?? '').map(n => ({ n, status: (r[4] ?? '').toLowerCase() })));
  const order = [...new Set(plan.map(p => p.n))];
  const want = c.steps, optional = new Set(c.optional ?? []);
  const missed = [...want.filter(n => !order.includes(n) && !optional.has(n)), ...(c.refs ?? []).filter(n => !order.includes(n))];
  const extra = order.filter(n => !want.includes(n) && !refs.has(n));
  const have = order.filter(n => want.includes(n));
  const wrongOrder = have.filter((n, i) => i && want.indexOf(have[i - 1]) > want.indexOf(n));
  const skipped = new Set(names(section(md, 'Skipped')));
  const unaccounted = SKILLS.map(label).filter(n => !order.includes(n) && !skipped.has(n));
  const g = section(md, 'Gates'), gates = [];
  for (const id of ['G1', 'G2', 'G3', 'G4']) if (!new RegExp(`^- ${id}`, 'm').test(g)) gates.push(`${id} missing`);
  if (/^- G\d[^:]*:\s*(picked|approved(?! rules>))/mi.test(g)) gates.push('a gate was passed without Harshit');
  // Nothing after the first gate may be done.
  const stops = [c.stop].flat(), last = { G1: ['prototype', 'variant'], G2: ['Paper'], G3: ['learn-taste'], G4: [] };
  if (!stops.includes('G4')) {
    const at = Math.max(...stops.flatMap(s => last[s]).map(n => plan.map(p => p.n).lastIndexOf(n)));
    const past = plan.slice(at + 1).filter(p => /^(done|complete)/.test(p.status)).map(p => p.n);
    if (past.length) gates.push(`ran past ${stops[0]}: ${past.join(' ')}`);
  }
  const format = ['Signals', 'Plan', 'Gates', 'Decisions', 'Skipped', 'Evidence'].filter(t => !new RegExp(`^## ${t}$`, 'm').test(md));
  for (const k of ['Started', 'Job', 'Route', 'Token lock', 'Stack']) if (!new RegExp(`^${k}: .+`, 'm').test(md)) format.push(k);
  if (c.tokenLock && !/^Token lock: on/m.test(md)) format.push('token lock off');
  const pass = !missed.length && !extra.length && !wrongOrder.length && !unaccounted.length && !gates.length && !format.length;
  return { pass, missed, extra, order: wrongOrder, unaccounted, gates, format, ...usage };
}

// What the agent really pulled into context, from tool results, plus the harness's own totals.
function transcript(file) {
  if (!fs.existsSync(file)) return {};
  let chars = 0, turns = 0, cost = 0; const files = new Set(), uses = {};
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    let e; try { e = JSON.parse(line); } catch { continue; }
    if (e.type === 'result') { turns = e.num_turns; cost = e.total_cost_usd; }
    for (const b of Array.isArray(e.message?.content) ? e.message.content : []) {
      if (b.type === 'tool_use') uses[b.id] = JSON.stringify(b.input);
      if (b.type === 'tool_result') {
        const text = typeof b.content === 'string' ? b.content : (b.content ?? []).map(x => x.text ?? '').join('');
        chars += text.length;
        for (const m of (uses[b.tool_use_id] ?? '').matchAll(/([\w-]+)\/SKILL\.md/g)) files.add(m[1]);
      }
    }
  }
  return { readTokens: Math.round(chars / 4), skillsRead: [...files], turns, cost };
}
