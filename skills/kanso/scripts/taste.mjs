// Reads taste canvases, keeps the library, and finds values outside a system.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const HOME = process.env.KANSO_HOME || path.join(os.homedir(), '.kanso');
const LIB = path.join(HOME, 'library');
const read = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
const norm = v => v.trim().toLowerCase().replace(/\s+/g, '').replace(/(^|[^\d.])0\./g, '$1.').replace(/["']/g, '');
export const same = (a, b) => !!a && !!b && norm(a) === norm(b);

export const okSlug = slug => /^[a-z0-9][a-z0-9-]{0,60}$/.test(slug ?? '');

// The newest version of a canvas: the highest vN.html, or index.html before any refine.
export function latest(dir) {
  if (!fs.existsSync(dir)) return null;
  const n = fs.readdirSync(dir).map(f => +(f.match(/^v(\d+)\.html$/)?.[1] ?? 0)).reduce((a, b) => Math.max(a, b), 0);
  if (n) return { file: path.join(dir, `v${n}.html`), version: n };
  return fs.existsSync(path.join(dir, 'index.html')) ? { file: path.join(dir, 'index.html'), version: 1 } : null;
}
export function readCanvas(file) {
  const html = read(file), head = html.split(/<\/head>/i)[0];
  const values = Object.fromEntries([...head.matchAll(/(--taste-[\w-]+)\s*:\s*([^;}]+)/g)].map(m => [m[1], m[2].trim()]));
  const note = html.match(/<!--(?:(?!-->)[\s\S])*Rules:[\s\S]*?-->/)?.[0] ?? '';
  const rules = (note.split(/Rules:/)[1] ?? '').split(/\n\s*(?:Swaps|Avoid):/)[0].split('\n').map(l => l.trim()).filter(l => l.startsWith('- ')).map(l => l.slice(2));
  const line = k => note.match(new RegExp(`${k}:\\s*(.+)`))?.[1].trim() ?? '';
  return { values, rules, feels: line('Feels'), avoid: line('Avoid'), swaps: line('Swaps') };
}

// What Harshit decided about a taste, one line each. Every later version holds them, and they go to the library with it.
const HEAD = '# Decisions\n\nWhat was asked for and kept. Every next version holds all of it.\n\n';
export const decisions = dir => read(path.join(dir, 'decisions.md')).split('\n').filter(l => l.startsWith('- '));
export function decide(dir, text, from) {
  const f = path.join(dir, 'decisions.md'), had = read(f) || HEAD;
  fs.writeFileSync(f, `${had.trimEnd()}${had === HEAD ? '\n' : ''}\n- **${text}** "${from.replace(/\s+/g, ' ')}"\n`);
}

// --- Library. Append only: a saved version is never changed, so an old project can always be read.
export const libraryDir = slug => path.join(LIB, slug);
const meta = slug => { try { return JSON.parse(read(path.join(LIB, slug, 'taste.json'))); } catch { return null; } };
export const library = () => fs.existsSync(LIB) ? fs.readdirSync(LIB).filter(okSlug).map(meta).filter(Boolean) : [];
const keep = f => !/^source\./i.test(f) && !f.startsWith('.DS_');
function writeIndex() {
  const rows = library().map(t => `| [${t.slug}](${t.slug}/index.html) | ${t.feel.replaceAll('|', '/')} | v${t.version} | ${t.usedIn.map(u => u.project).join(', ')} |`);
  fs.writeFileSync(path.join(LIB, 'index.md'), `# Taste library\n\n| Taste | Feel | Approved version | Used in |\n|---|---|---|---|\n${rows.join('\n')}\n`);
}
export function save(from, slug, { feel, project, at }) {
  const to = libraryDir(slug), now = latest(from), had = meta(slug);
  if (had) for (const f of fs.readdirSync(to).filter(f => /^v\d+\.html$/.test(f)))
    if (read(path.join(to, f)) !== read(path.join(from, f)))
      throw Error(`The library's ${slug}/${f} differs from this project's, so another project moved this taste on. Save under a new slug, or bring the library version in first.`);
  if (had && now.version < had.version) throw Error(`The library already has v${had.version} of ${slug} and this project has v${now.version}. Nothing saved.`);
  // Two projects can each add a decision to the same version. Keep both.
  const mine = decisions(from), theirs = decisions(to).filter(l => !mine.includes(l));
  if (theirs.length) fs.writeFileSync(path.join(from, 'decisions.md'), `${(read(path.join(from, 'decisions.md')) || HEAD).trimEnd()}\n${theirs.join('\n')}\n`);
  fs.mkdirSync(to, { recursive: true });
  for (const f of fs.readdirSync(from).filter(keep)) fs.cpSync(path.join(from, f), path.join(to, f), { recursive: true });
  const usedIn = [...(had?.usedIn ?? []).filter(u => u.project !== project), { project, at }];
  fs.writeFileSync(path.join(to, 'taste.json'), JSON.stringify({ slug, feel, version: now.version, usedIn }, null, 2) + '\n');
  writeIndex();
  return now.version;
}
export function use(slug, project, at, to) {
  const t = meta(slug);
  if (!t) throw Error(`No taste called ${slug} in the library. It has: ${library().map(x => x.slug).join(', ') || 'nothing yet'}.`);
  if (fs.existsSync(to)) throw Error(`${to} already exists. Kanso doesn't write over a canvas.`);
  fs.cpSync(libraryDir(slug), to, { recursive: true, filter: f => path.basename(f) !== 'taste.json' && keep(path.basename(f)) });
  if (!t.usedIn.some(u => u.project === project)) t.usedIn.push({ project, at });
  fs.writeFileSync(path.join(libraryDir(slug), 'taste.json'), JSON.stringify(t, null, 2) + '\n');
  writeIndex();
  return t;
}

// --- Profile: rules Harshit says apply everywhere.
export const profileFile = path.join(HOME, 'profile.md');
export const profile = () => read(profileFile).split('\n').filter(l => l.startsWith('- **'));

// --- Values in code. Colors are compared as 8-digit hex, so #FFF and rgb(255 255 255) are one color.
const hex2 = n => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, '0');
function color(raw) {
  const c = raw.toLowerCase();
  if (c[0] === '#') { const h = c.slice(1); return '#' + (h.length < 6 ? [...h].map(x => x + x).join('') : h).padEnd(8, 'f'); }
  const n = c.match(/[\d.]+%?/g) ?? [];
  if (c.startsWith('rgb') && n.length >= 3) {
    const part = (x, m) => x.endsWith('%') ? parseFloat(x) / 100 * m : +x;
    return '#' + n.slice(0, 3).map(x => hex2(part(x, 255))).join('') + hex2(n[3] ? part(n[3], 1) * 255 : 255);
  }
  return c.replace(/\s+/g, ' ');
}
const GENERIC = /^(serif|sans-serif|monospace|cursive|system-ui|ui-[\w-]+|-apple-system|blinkmacsystemfont|inherit|initial|unset|segoe ui|helvetica neue|helvetica|arial|georgia|menlo|consolas|courier new|times new roman|emoji)$/i;
const ICONS = /(?:from|require\()\s*['"]((?:lucide|@phosphor-icons|react-icons|@tabler\/icons|@heroicons|@radix-ui\/react-icons|@hugeicons|iconoir)[\w@/-]*)/g;
export function values(text) {
  const css = text.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, ' ');
  // A hex must sit where a value goes, so #add-trip and url(#clip) are not colors.
  const colors = [...css.matchAll(/(?<=[:\s,("'`[=])(?<!href=["']?|url\(["']?)#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\((?!\s*(?:var|from))[^)]+\)/gi)].map(m => color(m[0]));
  // A face with only local() sources is a metric-matched stand-in, so text doesn't jump. It is not a new font.
  const standIns = [...css.matchAll(/@font-face\s*{[^}]*}/g)].filter(m => /local\(/.test(m[0]) && !/url\(/.test(m[0])).map(m => m[0].match(/font-family:\s*["']?([^"';}]+)/)?.[1].trim().toLowerCase());
  const fonts = [...css.matchAll(/(?:font-family|fontFamily|--[\w-]*(?:font|sans|serif|mono|display)[\w-]*)["']?\s*:\s*["'`]?([^;}\n]+)/g)]
    .flatMap(m => m[1].split(',')).map(f => f.replace(/["'`]/g, '').trim().toLowerCase()).filter(f => /^[a-z][\w -]+$/.test(f) && !GENERIC.test(f) && !/^\d|px$|^var/.test(f) && !standIns.includes(f));
  const icons = [...css.matchAll(ICONS)].map(m => m[1].split('/').slice(0, m[1][0] === '@' ? 2 : 1).join('/'));
  return { colors: [...new Set(colors)], fonts: [...new Set(fonts)], icons: [...new Set(icons)] };
}
const CODE = /\.(css|scss|html|jsx?|tsx?|mjs|vue|svelte|md|json)$/;
export function filesUnder(p) {
  if (!fs.existsSync(p)) throw Error(`No such file: ${p}`);
  if (fs.statSync(p).isFile()) return [p];
  return fs.readdirSync(p).filter(f => !/^(node_modules|\..*|dist|build|taste|.*lock.*)$/.test(f)).flatMap(f => filesUnder(path.join(p, f))).filter(f => CODE.test(f));
}
export const valuesOf = paths => {
  const all = paths.flatMap(filesUnder).map(f => [f, values(read(f))]);
  const out = { colors: {}, fonts: {}, icons: {} };
  for (const [f, v] of all) for (const k in out) for (const x of v[k]) (out[k][x] ??= []).push(f);
  return out;
};
