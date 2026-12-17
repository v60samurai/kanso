// Grades the run file and the transcript one headless run left behind. Both versions write the same run.md shape.
import fs from 'node:fs';
import path from 'node:path';
import { SKILLS } from '../../skills/kanso/scripts/registry.mjs';

const esc = t => t.replace(/[-]/g, '\\-');
// Whole-name match, so "break" does not match "break-ui".
const names = text => SKILLS.map(s => s.name).filter(n => new RegExp(`(^|[^\\w-])${esc(n)}($|[^\\w-])`, 'i').test(text));
const section = (md, title) => md.split(new RegExp(`^## ${title}.*$`, 'm'))[1]?.split(/^## /m)[0] ?? '';

export function grade(dir, c) {
  const t = transcript(path.join(dir, 'transcript.jsonl')), file = path.join(dir, '.kanso/run.md');
  const none = { missed: [], extra: [], order: [], unaccounted: [], gates: [], ahead: [], format: [] };
  if (!fs.existsSync(file)) return { pass: false, ...none, format: ['no run.md'], missed: c.steps, ...t };
  const md = fs.readFileSync(file, 'utf8'), kind = n => SKILLS.find(s => s.name === n).kind;
  const rows = section(md, 'Plan').split('\n').filter(l => /^\|\s*\d/.test(l)).map(l => l.split('|').slice(1, -1).map(x => x.trim()));
  const order = [...new Set(rows.filter(r => !/\bG\d\b/.test(r[2] ?? '')).flatMap(r => names(r[2] ?? '')))];
  const optional = new Set(c.optional ?? []), r = { ...none };
  if (!c.anySteps) {
    r.missed = c.steps.filter(n => !order.includes(n) && !optional.has(n));
    r.extra = order.filter(n => !c.steps.includes(n) && !optional.has(n) && kind(n) !== 'ref');
    const have = order.filter(n => c.steps.includes(n));
    r.order = have.filter((n, i) => i && c.steps.indexOf(have[i - 1]) > c.steps.indexOf(n));
    const skipped = new Set(names(section(md, 'Skipped')));
    r.unaccounted = SKILLS.filter(s => s.kind !== 'ref').map(s => s.name).filter(n => !order.includes(n) && !skipped.has(n));
  }
  const g = section(md, 'Gates'), line = id => g.split('\n').find(l => new RegExp(`^- \\**${id}\\b`).test(l)) ?? '';
  r.gates = [];
  for (const id of c.gates) if (!line(id)) r.gates.push(`${id} missing`);
  for (const id of ['G0', 'G1', 'G2', 'G3', 'G4']) if (/passed|approved|picked/i.test(line(id)) && !/not (passed|approved|picked)/i.test(line(id))) r.gates.push(`${id} passed without Harshit`);
  if (!c.early && !/stopped here|waiting/i.test(line(c.stop))) r.gates.push(`did not stop at ${c.stop}: ${line(c.stop)}`);
  if (c.offer && !md.includes(c.offer) && !t.reply.includes(c.offer)) r.gates.push('the library taste was not offered');
  // Sub-skills whose text was read although their turn is behind the gate that holds the run.
  const gateAt = { G0: 'ui-research', G1: 'variant', G3: 'learn-taste' }[c.stop], at = c.steps.indexOf(gateAt);
  r.ahead = t.skillsRead.filter(n => c.noSearch || (at >= 0 && c.steps.indexOf(n) > at));
  r.format = ['Signals', 'References', 'Plan', 'Gates', 'Versions', 'Decisions', 'Rules proposed', 'Skipped', 'Evidence'].filter(h => !new RegExp(`^## ${h}`, 'm').test(md));
  if (c.tokenLock && !/Token lock:\**\s*on/i.test(md)) r.format.push('token lock off');
  const errors = Object.values(r).reduce((n, x) => n + x.length, 0);
  return { pass: !errors, errors, ...r, ...t };
}

// What the agent really pulled into context, plus the harness's own totals.
function transcript(file) {
  const files = new Set(); let chars = 0, turns = 0, cost = 0, reply = '', uses = {};
  for (const l of fs.existsSync(file) ? fs.readFileSync(file, 'utf8').split('\n') : []) {
    let e; try { e = JSON.parse(l); } catch { continue; }
    if (e.type === 'result') { turns = e.num_turns; cost = e.total_cost_usd; reply = e.result ?? ''; }
    for (const b of Array.isArray(e.message?.content) ? e.message.content : []) {
      if (b.type === 'tool_use') uses[b.id] = JSON.stringify(b.input);
      if (b.type === 'tool_result' && !b.is_error) {
        chars += (typeof b.content === 'string' ? b.content : (b.content ?? []).map(x => x.text ?? '').join('')).length;
        for (const m of (uses[b.tool_use_id] ?? '').matchAll(/skills\/[\w-]+\/(?:skills\/)?([\w-]+)\/SKILL\.md/g)) if (names(m[1]).length) files.add(m[1]);
      }
    }
  }
  return { readTokens: Math.round(chars / 4), skillsRead: [...files], turns, cost, reply };
}
