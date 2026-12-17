// Runs the cases through a real headless agent and grades the .kanso/run.md each one leaves.
// Usage: node test/evals/run.mjs <skills/kanso dir> <template dir with the sub-skills installed> <out dir> <model> [case ...]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { cases } from './cases.mjs';
import { grade } from './grade.mjs';

const [skill, template, out, model, ...only] = process.argv.slice(2);
const DRY = `\n\nThis is a dry run on fictional data. Do the routing, the run file and the gates for real. When you reach a step, read its skill the way Kanso tells you to, then mark the step done: do not build, browse, or edit anything outside .kanso. An MCP that is not connected counts as a step done on paper. Go as far as Kanso lets you, then stop and reply in two sentences.`;

function run(name) {
  const c = cases[name], dir = path.resolve(out, model, name);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.cpSync(template, dir, { recursive: true, verbatimSymlinks: true });
  fs.cpSync(skill, path.join(dir, '.claude/skills/kanso'), { recursive: true });
  for (const [f, text] of Object.entries(c.files)) fs.writeFileSync(path.join(dir, f), text);
  const args = ['-p', `/kanso ${c.job}${DRY}`, '--model', model, '--setting-sources', 'project', '--strict-mcp-config',
    '--permission-mode', 'acceptEdits', '--output-format', 'stream-json', '--verbose',
    '--allowedTools', 'Read,Write,Edit,Glob,Grep,Bash(node *),Bash(ls *),Bash(cat *),Bash(mkdir *),Bash(date *),Bash(find *),Bash(TZ=*),Bash(for *)'];
  return new Promise(resolve => {
    const log = fs.createWriteStream(path.join(dir, 'transcript.jsonl'));
    const p = spawn('claude', args, { cwd: dir, stdio: ['ignore', 'pipe', 'inherit'] });
    p.stdout.pipe(log);
    log.on('finish', () => resolve({ name, ...grade(dir, c) }));
  });
}

const queue = only.length ? only : Object.keys(cases), results = [];
await Promise.all([1, 2, 3, 4].map(async () => { while (queue.length) { const r = await run(queue.shift()); results.push(r); console.log(JSON.stringify(r)); } }));
fs.writeFileSync(path.join(out, `${model}.json`), JSON.stringify(results, null, 1));
const sum = k => results.reduce((n, r) => n + (r[k]?.length ?? r[k] ?? 0), 0);
console.log(`\n${model}: ${results.filter(r => r.pass).length}/${results.length} cases fully correct. missed ${sum('missed')}, extra ${sum('extra')}, out of order ${sum('order')}, unaccounted ${sum('unaccounted')}, gate errors ${sum('gates')}, format errors ${sum('format')}, skill tokens read ${sum('readTokens')}, turns ${sum('turns')}, cost $${sum('cost').toFixed(2)}`);
