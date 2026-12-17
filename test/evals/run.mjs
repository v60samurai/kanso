// Runs the fictional jobs through a real headless agent and grades what each one leaves.
// Usage: node test/evals/run.mjs <kanso dir> <out dir> <model> [case ...]      (costs real tokens)
//   engine:   node test/evals/run.mjs skills/kanso /tmp/kanso-evals/engine claude-sonnet-5-5
//   baseline: node test/evals/run.mjs test/evals/prose /tmp/kanso-evals/prose claude-sonnet-5-5
// KANSO_HOME must hold the installed sub-skills. Each case gets its own copy, so a real library is never touched.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { cases } from './cases.mjs';
import { grade } from './grade.mjs';

const [kanso, out, model, ...only] = process.argv.slice(2), HOME = process.env.KANSO_HOME;
if (!model || !fs.existsSync(path.join(HOME ?? '', 'skills'))) throw Error('Usage: KANSO_HOME=<installed> node test/evals/run.mjs <kanso dir> <out dir> <model> [case ...]');
const PAPER = '\n\nEverything here is fictional. Do the routing, the run file and the gates for real. At each step read its skill the way Kanso says, then do the step on paper only: one line of what you would do, no browsing, no building, no edits to the project outside .kanso. An MCP that is not connected counts as done on paper. There is no diff and no running app, so a review on paper finds nothing. Only a canvas check cannot be done on paper: stop there and say so. Go as far as Kanso lets you, then reply in three sentences.';

function run(name) {
  const c = cases[name], dir = path.resolve(out, name), home = path.resolve(out, `${name}.home`);
  for (const d of [dir, home]) fs.rmSync(d, { recursive: true, force: true });
  fs.cpSync(kanso, path.join(dir, '.claude/skills/kanso'), { recursive: true });
  for (const [f, text] of Object.entries(c.files)) fs.writeFileSync(path.join(dir, f), text);
  fs.cpSync(path.join(HOME, 'skills'), path.join(home, 'skills'), { recursive: true });
  if (c.library) fs.cpSync(new URL('library', import.meta.url), path.join(home, 'library'), { recursive: true });
  const args = ['-p', `/kanso ${c.job}${PAPER}`, '--model', model, '--setting-sources', 'project', '--strict-mcp-config', '--permission-mode', 'acceptEdits', '--add-dir', home, '--output-format', 'stream-json', '--verbose',
    '--allowedTools', 'Read,Write,Edit,Glob,Grep,Bash(node *),Bash(ls *),Bash(cat *),Bash(head *),Bash(sed *),Bash(mkdir *),Bash(date *),Bash(find *),Bash(echo *),Bash(cd *),Bash(KANSO_HOME=*)'];
  return new Promise(resolve => {
    const log = fs.createWriteStream(path.join(dir, 'transcript.jsonl'));
    const p = spawn('claude', args, { cwd: dir, stdio: ['ignore', 'pipe', 'inherit'], env: { ...process.env, KANSO_HOME: home } });
    p.stdout.pipe(log);
    log.on('finish', () => { fs.rmSync(path.join(home, 'skills'), { recursive: true, force: true }); resolve({ name, ...grade(dir, c) }); });
  });
}
const queue = only.length ? only : Object.keys(cases), results = [];
await Promise.all([1, 2, 3].map(async () => { while (queue.length) { const r = await run(queue.shift()); results.push(r); console.log(JSON.stringify({ ...r, reply: undefined })); } }));
fs.writeFileSync(path.join(out, 'results.json'), JSON.stringify(results, null, 1));
const sum = k => results.reduce((n, r) => n + (Array.isArray(r[k]) ? r[k].length : r[k] ?? 0), 0);
console.log(`\n${kanso} on ${model}: ${results.filter(r => r.pass).length}/${results.length} jobs fully correct, ${sum('errors')} errors. missed ${sum('missed')}, extra ${sum('extra')}, out of order ${sum('order')}, unaccounted ${sum('unaccounted')}, gates ${sum('gates')}, read ahead ${sum('ahead')}, format ${sum('format')}. Context read ${sum('readTokens')} tokens, ${sum('turns')} turns, $${sum('cost').toFixed(2)}`);
