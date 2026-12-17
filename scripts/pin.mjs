// Maintainer tool: rewrite skills/kanso/skills-lock.json from the current upstream commits.
// Usage: node scripts/pin.mjs
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { SKILLS } from '../skills/kanso/scripts/registry.mjs';

const ON_REQUEST = ['agentation', 'refero-design'];
const lock = { version: 1, sources: {}, skills: {} };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kanso-pin-'));
try {
  for (const s of SKILLS.filter(s => s.kind !== 'tool' && s.kind !== 'out')) {
    const [, repo, sub] = s.url.match(/github\.com\/([^/]+\/[^/]+)(?:\/tree\/main\/(.+))?$/);
    const dir = path.join(tmp, repo.replace('/', '__'));
    if (!lock.sources[repo]) {
      execFileSync('git', ['clone', '-q', '--depth', '1', `https://github.com/${repo}`, dir]);
      lock.sources[repo] = execFileSync('git', ['-C', dir, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    }
    const skillPath = `${sub ?? 'skills/' + s.name}/SKILL.md`;
    const text = fs.readFileSync(path.join(dir, skillPath), 'utf8');
    lock.skills[s.name] = {
      source: repo, path: skillPath,
      title: text.match(/^# (.+)$/m)[1].trim(),
      sha256: createHash('sha256').update(text).digest('hex'),
      ...(ON_REQUEST.includes(s.name) && { onRequest: true }),
    };
  }
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }
fs.writeFileSync(new URL('../skills/kanso/skills-lock.json', import.meta.url), JSON.stringify(lock, null, 2) + '\n');
console.log(`Pinned ${Object.keys(lock.skills).length} skills from ${Object.keys(lock.sources).length} repos.`);
