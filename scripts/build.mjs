// Writes the generated tables from registry.mjs: SKILL.md, references/skills-table.md and the README block.
// Usage: node scripts/build.mjs [--check]
import fs from 'node:fs';
import { GATES, LANES, ROUTES, SIGNALS, SKILLS, SOURCES, LATE_SIGNALS, askable } from '../skills/kanso/scripts/registry.mjs';

const root = new URL('../', import.meta.url), check = process.argv.includes('--check');
const lock = JSON.parse(fs.readFileSync(new URL('skills/kanso/skills-lock.json', root), 'utf8'));
const byLane = [...SKILLS].sort((a, b) => LANES.indexOf(a.lane) - LANES.indexOf(b.lane));
const short = x => x.src ? `${x.src}/${lock.skills[x.name].path.replace('/SKILL.md', '')}` : 'MCP';
const link = x => `https://github.com/${SOURCES[x.src].repo}/tree/${lock.sources[x.src]}/${lock.skills[x.name].path.replace('/SKILL.md', '')}`;
const TOOLS = { Mobbin: 'https://mobbin.com', Paper: 'https://paper.design', 'Taste Search': 'https://tastelabs.com/blog/introducing-the-taste-search-api' };

const blocks = {
  skills: ['| Skill | Path | Lane | Loads when |', '|---|---|---|---|', ...byLane.map(x => `| ${x.name} | ${short(x)} | ${x.lane}${x.kind === 'ref' ? ', by section' : ''} | ${x.trigger} |`)],
  routes: ['| Route | Job |', '|---|---|', ...Object.entries(ROUTES).map(([k, r]) => `| \`${k}\` | ${r.title}. ${r.job}.${r.readOnly ? ' Read only.' : ''}${r.lock ? ' Token lock on.' : ''} |`)],
  gates: Object.entries(GATES).map(([k, g]) => `- **${k} ${g.name}.** ${g.when}. ${g.rule}`),
  credits: ['| Skill | Author | License | Lane |', '|---|---|---|---|', ...byLane.map(x => x.src ? `| [${x.name}](${link(x)}) | ${SOURCES[x.src].author} | ${SOURCES[x.src].license} | ${x.lane} |` : `| [${x.name}](${TOOLS[x.name]}) | ${x.name === 'Taste Search' ? 'Taste Labs' : x.name} | Service | ${x.lane} |`)],
  table: ['| Author | Skill | Lane | Trigger | Fires on | Binding rules |', '|---|---|---|---|---|---|', ...byLane.map(x => `| ${x.src ? SOURCES[x.src].author : 'Service'} | ${x.src ? `[${x.name}](${link(x)})` : `[${x.name}](${TOOLS[x.name]})`} | ${x.lane} | ${x.trigger} | ${x.on.join(', ') || 'the route'} | ${x.bind.join(' ')} |`)],
  signals: ['| Signal | Question | Asked on |', '|---|---|---|', ...Object.entries(SIGNALS).map(([k, v]) => `| ${k} | ${v} | ${Object.keys(ROUTES).filter(r => askable(r).includes(k)).join(', ')} |`), ...Object.entries(LATE_SIGNALS).map(([k, v]) => `| ${k} | ${v} | raised during the run |`)],
};
let stale = [];
for (const f of ['skills/kanso/SKILL.md', 'skills/kanso/references/skills-table.md', 'README.md']) {
  const url = new URL(f, root); if (!fs.existsSync(url)) continue;
  const old = fs.readFileSync(url, 'utf8');
  const text = old.replace(/(<!-- gen:(\w+) -->\n)[\s\S]*?(<!-- \/gen -->)/g, (_, a, k, z) => `${a}${blocks[k].join('\n')}\n${z}`);
  if (text !== old) { stale.push(f); if (!check) fs.writeFileSync(url, text); }
}
if (check && stale.length) { console.error(`Out of date: ${stale.join(', ')}. Run: node scripts/build.mjs`); process.exitCode = 1; } else console.log(stale.length ? `Wrote ${stale.join(', ')}` : 'Up to date.');
