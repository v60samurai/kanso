// Maintainer tool: rewrite skills/kanso/skills-lock.json from the current upstream commits.
// Read the upstream diff before you commit the result. Usage: node scripts/pin.mjs
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { SKILLS, SOURCES } from '../skills/kanso/scripts/registry.mjs';

const lock = { version: 2, sources: {}, skills: {} };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kanso-pin-'));
try {
  for (const s of SKILLS.filter(s => s.src)) {
    const { repo, dir: sub } = SOURCES[s.src], dir = path.join(tmp, s.src);
    if (!lock.sources[s.src]) {
      execFileSync('git', ['clone', '-q', '--depth', '1', `https://github.com/${repo}`, dir]);
      lock.sources[s.src] = execFileSync('git', ['-C', dir, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    }
    const file = `${sub}${s.name}/SKILL.md`;
    lock.skills[s.name] = { source: s.src, path: file, sha256: createHash('sha256').update(fs.readFileSync(path.join(dir, file))).digest('hex') };
  }
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }
fs.writeFileSync(new URL('../skills/kanso/skills-lock.json', import.meta.url), JSON.stringify(lock, null, 2) + '\n');
console.log(`Pinned ${Object.keys(lock.skills).length} skills from ${Object.keys(lock.sources).length} repos.`);
