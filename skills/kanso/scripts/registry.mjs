// The one source for every skill, signal, route, gate and binding rule.
// SKILL.md, references/ and the README tables are generated from here by scripts/build.mjs.

export const LANES = ['Intake', 'References', 'Taste', 'Direction', 'Paper', 'Codify', 'Marketing', 'Build', 'Motion',
  'Break and states', 'Motion audit', 'Layout', 'Review', 'Feedback', 'Learn', 'Reference', 'Maintenance', 'Native', 'Away'];

export const SOURCES = {
  emil: { repo: 'emilkowalski/skills', author: 'Emil Kowalski', license: 'MIT', dir: 'skills/' },
  jakub: { repo: 'jakubkrehel/skills', author: 'Jakub Krehel', license: 'MIT', dir: 'skills/' },
  ibelick: { repo: 'ibelick/skills', author: 'Julien Thibeaut (ibelick)', license: 'MIT', dir: 'skills/' },
  benji: { repo: 'benjitaylor/skills', author: 'Benji Taylor', license: 'MIT', dir: '' },
  agentation: { repo: 'benjitaylor/agentation', author: 'Benji Taylor', license: 'PolyForm Shield 1.0.0', dir: 'skills/', onRequest: true },
  refero: { repo: 'referodesign/refero_skill', author: 'Refero', license: 'MIT', dir: 'skills/', onRequest: true },
};

// A signal is one question about the job. `repo` signals are read from the project, never judged.
export const SIGNALS = {
  undecided: 'The screen or flow direction is undecided',
  options: 'One existing component needs options',
  'how-built': 'Harshit asks how a reference site, effect or animation was built',
  'unnamed-motion': 'A motion is described but nobody, you included, can name it',
  moves: 'Something on the surface moves or animates',
  finger: 'Something the finger drives: drag, swipe, sheet',
  together: 'Several elements move together',
  opens: 'Something opens and closes',
  stutters: 'An animation stutters or drops frames',
  phone: 'It runs in a phone browser',
  gap: "A need coss ui and Animate UI can't meet: charts, drag and drop, long lists",
  states: 'A component with many states',
  scenarios: 'One component needs every scenario side by side',
  a11y: 'An accessibility ask, or keyboard, focus, ARIA or forms need a deeper check',
  'faux-ui': 'Faux product UI for marketing: hero, feature card, docs visual',
  'public-page': 'A new public page or route',
  jumps: 'Something jumps or shifts while it loads',
  widths: 'It breaks at some width',
  breaks: 'Real or worst-case data breaks it',
  whole: 'The audit covers a whole screen, flow or app, not a diff',
  drift: '"Does this still follow our system?"',
  'over-animated': 'The app feels slow or over-animated',
  'motion-work': 'Motion across the app needs work',
  static: 'The app feels static',
  sessions: 'Several sessions on this project are done',
  sonner: 'The project uses Sonner',
  'no-design-md': 'No DESIGN.md yet',
  expo: 'React Native or Expo',
  swift: 'Swift or SwiftUI',
};
export const REPO_SIGNALS = ['sonner', 'no-design-md', 'expo', 'swift'];
// Raised while the run is going, by what happens, so they are never asked at the start.
export const LATE_SIGNALS = {
  'mobbin-thin': 'Mobbin is down or returns thin results',
  'taste-search': 'The Taste Search API is configured here',
  annotates: 'Harshit annotates the running UI',
  corrected: 'Harshit corrected something during an audit or an away run',
  'tokens-changed': 'The approved work changed tokens',
  uncovered: 'The job needs a skill no lane covers',
};

// kind: step = read in full when its turn comes. ref = read by section, only when a step needs it. tool = an MCP, no SKILL.md.
// on: signals that fire it, any of them. Empty means every run of a route that holds its lane.
const s = (src, name, lane, kind, on, trigger, bind = []) => ({ src, name, lane, kind, on, trigger, bind });
const EMIL_WINS = 'Values: project motion tokens first (after G2 the taste\'s --taste-ease and motion pieces count as those), then Emil on whether to animate, curve, duration, spring, press scale, stagger and reduced motion. Known conflicts: press scale(0.97), stagger 30 to 80ms, spring bounce 0.2.';
const REF = 'Read only the section the step needs.';

export const SKILLS = [
  s('emil', 'ui-research', 'References', 'step', [], 'New screen, flow or product, or "how do the best apps do this?"',
    ['Mobbin is the first product source. Give every reference a link and a one-line reason, and add each with `ref`.', 'Its one recommendation is a proposal. Harshit picks at G0.']),
  s(null, 'Mobbin', 'References', 'tool', [], 'The first place to look for references',
    ['Search flows, screens and website sections. Save picks to one collection per project, with a comment on why each was saved.', 'Down or thin: raise the signal mobbin-thin.']),
  s('jakub', 'explain-interface', 'References', 'step', ['how-built'], 'Harshit asks how a reference site, effect or animation was built'),
  s(null, 'Taste Search', 'References', 'tool', ['taste-search'], 'Landing pages only, when its API is configured'),
  s('refero', 'refero-design', 'References', 'step', ['mobbin-thin'], 'Mobbin is down or thin', ['Use the Refero MCP, https://api.refero.design/mcp. Install the skill with `install --with refero`.']),
  s('ibelick', 'extract-taste', 'Taste', 'step', [], 'A reference Harshit picked, "make it feel like this", or his own product on a redesign',
    ['One canvas per picked reference, in parallel: one subagent each where the harness has them, so their text stays out of this context.',
      'Run `canvas <slug> --refs <ref id>` for the check. It runs measure.mjs and counts fixes. Three failed fixes stop the run.',
      'The source picture stays on this machine: source.* is gitignored, and the Source piece\'s <img> gets an onerror that shows the source URL as text instead.',
      'Never open the browser or offer a CLAUDE.md line. Kanso does that at Codify.']),
  s('ibelick', 'refine-taste', 'Taste', 'step', [], 'Right after extract-taste. Later, when an approved rule changes a :root value or a header rule',
    ['Before G1: auto mode only, toward the source, up to 3 versions per canvas. Don\'t serve the page or wait for Send.',
      'After G1: never toward the source. Only a change Harshit made in Paper, in an edit or in an approved rule, as a new version with its line in decisions.md.',
      'Run `canvas <slug>` after every version.']),
  s('emil', 'animation-vocabulary', 'Direction', 'step', ['unnamed-motion'], 'A motion is described without its name'),
  s('emil', 'prototype', 'Direction', 'step', ['undecided'], 'The screen or flow direction is undecided',
    ['2 to 4 directions on an isolated surface, using the picked taste. Never touch production code.', 'Stop at G1. Harshit picks. Say which one you would pick and why, and leave it there.', 'Phase 6, promotion, waits for G2.']),
  s('jakub', 'variant', 'Direction', 'step', ['options'], 'One existing component needs options',
    ['3 versions of the one component in the real page, on one axis: structure, density, emphasis, type or voice.', 'Stop at G1. Harshit picks.']),
  s(null, 'Paper', 'Paper', 'tool', [], 'Every job that needs a design pass', ['Read references/paper.md.', 'One proof screen before G2, nothing beyond it.']),
  s('ibelick', 'create-design-md', 'Codify', 'step', ['no-design-md', 'tokens-changed'], 'After G2, when there is no DESIGN.md or tokens changed. At intake on a redesign',
    ['Owns the frontmatter tokens and the system sections. Never invents intent, and never touches the block between the kanso:rules markers: /learn-taste owns that.',
      'The approved Paper system frame and the approved canvas version are the governing sources. Where they differ, Paper wins and the canvas gets a new version.',
      'Export target: css-tailwind for Tailwind v4.', 'Then add one line to the repo\'s CLAUDE.md or AGENTS.md: before UI work, read DESIGN.md and the canvas in taste/<slug>.']),
  s('benji', 'stageshow', 'Marketing', 'step', ['faux-ui'], 'Faux product UI for a hero, feature card or docs visual', ['Marketing visuals only, in the approved taste.']),
  s('emil', 'pick-ui-library', 'Build', 'step', ['gap'], "A need coss ui and Animate UI can't meet: charts, drag and drop, long lists",
    ['Only for the gap. coss ui and Animate UI stay the default.', 'prompt-kit is a candidate for chat UI.']),
  s('emil', 'ask-sonner', 'Build', 'step', ['sonner'], "The project uses Sonner. coss ui's toast is Base UI, so others skip it"),
  s('jakub', 'build-design', 'Build', 'step', [], 'Building from the approved Paper frames',
    ['The approved Paper frames are the design. Read them through the Paper MCP wherever the skill says Figma.',
      'Map values onto existing tokens and components, compare the render with the frames at 390px and 1440px, and list every deviation. A deviation is Harshit\'s call.',
      'Where the frames, DESIGN.md and the canvas are all silent, choose what the canvas\'s Application piece would.']),
  s('ibelick', 'fixing-metadata', 'Build', 'step', ['public-page'], 'A new public page or route'),
  s('jakub', 'better-ui', 'Build', 'ref', [], 'Surfaces, radius, shadows and icons', [REF]),
  s('jakub', 'better-typography', 'Build', 'ref', [], 'Setting or reviewing text', [REF]),
  s('jakub', 'better-colors', 'Build', 'ref', [], 'Token names and contrast', [REF, 'Never generate a new palette under token lock.']),
  s('jakub', 'better-layout', 'Build', 'ref', [], 'Grouping, alignment and responsive structure', [REF]),
  s('jakub', 'better-writing', 'Build', 'ref', [], 'Labels, errors and empty states', [REF]),
  s('emil', 'animate', 'Motion', 'step', ['moves'], 'Any single animation. Owns motion feel', [EMIL_WINS]),
  s('emil', 'choreograph', 'Motion', 'step', ['together'], 'Several elements move together', [EMIL_WINS]),
  s('emil', 'gestures', 'Motion', 'step', ['finger'], 'Something the finger drives: drag, swipe, sheet',
    [EMIL_WINS, 'Load apple-design beside it for the reasoning on springs, momentum, sheets, materials and depth.', 'Then run references/gesture-checklist.md.']),
  s('emil', 'apple-design', 'Motion', 'ref', ['finger'], 'Springs, momentum, sheets, materials and depth, beside /gestures', [REF, "Adds reasoning. Never sets values against Emil's tables."]),
  s('jakub', 'better-motion', 'Motion', 'ref', ['moves'], 'Icon swaps, shared layout, animated height, first-render skips',
    [REF, "Only for recipes Emil doesn't spell out: icon cross-fades, shared layoutId, animated height, AnimatePresence mode, skipping state animation on first render.", "Write them with Emil's values: press 0.97 not 0.96, stagger 30 to 80ms not 100ms, bounce 0.2 not 0."]),
  s('emil', 'break-ui', 'Break and states', 'step', ['breaks'], 'Every build. Worst-case data behind a dev-only toggle',
    ['Owns the fixes: this build is the "fix" it asks for. A break that is really a design decision goes to Harshit instead.']),
  s('jakub', 'break', 'Break and states', 'step', ['scenarios'], 'One component needs every scenario side by side',
    ['Harness page only. Report, and fix only when asked. Findings go to the owner it names, and fixes follow /break-ui.']),
  s('jakub', 'state-machine', 'Break and states', 'step', ['states'], 'A component with many states'),
  s('emil', 'interrupt-ui', 'Motion audit', 'step', ['opens'], 'Every build with anything that opens and closes'),
  s('emil', 'animation-performance', 'Motion audit', 'step', ['stutters'], 'An animation stutters or drops frames'),
  s('emil', 'review-animations', 'Motion audit', 'step', ['moves'], 'Every build with motion. Loops until Approve',
    ['The only motion judge. It settles every motion value.', 'Finish with `done review-animations --verdict approve|block`. Three blocks in a row stop the run.']),
  s('emil', 'fix-layout-shift', 'Layout', 'step', ['jumps'], 'Every build, at 390px and 1440px'),
  s('jakub', 'viewport-audit', 'Layout', 'step', ['widths'], 'Every build, for every width between 390 and 1440'),
  s('emil', 'mobile-native', 'Layout', 'step', ['phone'], 'It runs in a phone browser'),
  s('jakub', 'better-interface', 'Review', 'step', ['whole'], 'Audit of a whole screen, flow or app',
    ['One ranked report, read only: "is this well made".', 'Motion findings go to /review-animations.']),
  s('jakub', 'interface-review', 'Review', 'step', [], 'Gate on the branch diff before /learn-taste',
    ['The diff only. Motion findings go to /review-animations.', 'It borrows severity and the verdict from better-interface, and domain rules from better-*. Load better-interface beside it, then one domain skill at a time.']),
  s('jakub', 'better-accessibility', 'Review', 'step', ['a11y'], 'Keyboard, focus, ARIA and forms against WCAG 2.2'),
  s('agentation', 'agentation', 'Feedback', 'step', ['annotates'], 'Harshit annotates the running UI',
    ['Only Harshit annotates. Install the toolbar from source only when he asks.', 'Re-run /interface-review after the fixes.']),
  s('emil', 'learn-taste', 'Learn', 'step', [], 'After each Paper round and every build',
    ['Only rules Harshit expressed, each with its why. Small edits he made by hand in Paper are silent edits.', 'Propose each with `rule`. Nothing is written before G3.',
      'Destinations: DESIGN.md for this product, the profile only when he says it applies everywhere, a lint check when code can catch it, the taste when it changes a :root value or a header rule (then /refine-taste makes the version).']),
  s('emil', 'emil-design-eng', 'Reference', 'ref', [], 'Polish details no narrower skill covers, and the whole-app polish pass', [REF]),
  s('emil', 'ask-emil', 'Reference', 'ref', [], "Harshit asks which of Emil's skills fits", [REF]),
  s('ibelick', 'improve-ui', 'Maintenance', 'step', ['drift'], '"Does this still follow our system?" A whole surface against its own DESIGN.md',
    ['Read only. At most 3 findings, and plans only for the ones Harshit picks.']),
  s('emil', 'remove-animations', 'Maintenance', 'step', ['over-animated'], 'After ship, the app feels slow or over-animated'),
  s('emil', 'improve-animations', 'Maintenance', 'step', ['motion-work'], 'After ship, motion across the app needs work', ['Read-only plans.']),
  s('emil', 'find-animation-opportunities', 'Maintenance', 'step', ['static'], 'After ship, the app feels static', ['Read only. Build what Harshit accepts with /animate.']),
  s('jakub', 'upskill', 'Maintenance', 'step', ['sessions'], 'After several sessions, to propose skills, hooks and automations', ['Propose only.']),
  s('jakub', 'afk', 'Away', 'step', [], 'Harshit says he is stepping away',
    ['Local branch, and a report at the end.', 'G4 outranks its commit step: leave each change uncommitted and listed in the report, unless Harshit asked for commits when he left.']),
  s('emil', 'animate-expo', 'Native', 'step', ['expo'], 'React Native or Expo'),
  s('emil', 'write-swift', 'Native', 'step', ['swift'], 'Swift or SwiftUI'),
];
export const skill = name => SKILLS.find(x => x.name === name);

export const GATES = {
  G0: { name: 'References', when: 'After the reference search', rule: 'Harshit picks 1 to 3 references, or a library taste. Kanso proposes, never picks.' },
  G1: { name: 'Taste and direction', when: 'After refine-taste, and after /prototype or /variant', rule: 'Harshit picks one taste, and a direction when the screen was undecided.' },
  G2: { name: 'System', when: 'After the Paper proof screen rounds', rule: 'Only Harshit can approve the system. Kanso never calls it approved. Nothing beyond the proof screen is built before G2.' },
  G3: { name: 'Rules', when: 'After /learn-taste', rule: 'Harshit approves each rule and where it goes: DESIGN.md, the taste, the profile, or a lint check.' },
  G4: { name: 'Ship', when: 'End of run', rule: "Kanso stops. Don't commit until Harshit says pr flow." },
};

// A route is the order of work. '?' runs only when one of the skill's signals is on. '!' always runs.
// '@' is an action that is not a skill. A skill that is in no slot of the route is out of it.
const BUILD = ['stageshow?', 'pick-ui-library?', 'ask-sonner?', '!build-design', 'fixing-metadata?', 'animate?', 'choreograph?', 'gestures?',
  '!break-ui', 'break?', 'state-machine?', 'interrupt-ui?', 'animation-performance?', 'review-animations?',
  '!fix-layout-shift', '!viewport-audit', 'mobile-native?', '!interface-review', 'better-accessibility?', 'agentation?', '!learn-taste', 'G3', 'G4'];
const REFS = ['!Mobbin', '!ui-research', 'explain-interface?', 'refero-design?'];
const TASTE = ['!extract-taste', '!refine-taste', 'animation-vocabulary?', 'prototype?', 'variant?', 'G1'];
const PAPER = ['!Paper', 'G2'];
export const ROUTES = {
  'new-product': { title: 'New product from a PRD', job: 'A product that has no look yet', order: [...REFS, 'G0', ...TASTE, ...PAPER, '!create-design-md', '@library', ...BUILD] },
  'new-screen': { title: 'New screen or feature in a product that has a system', job: 'The product has a DESIGN.md or tokens', order: [...REFS, 'G0', 'animation-vocabulary?', 'prototype?', 'variant?', 'G1?', ...PAPER, 'create-design-md?', ...BUILD] },
  redesign: { title: 'Redesign', job: 'Rework something that ships today', lock: true,
    // ':record' is the first of two visits: write down what ships today, before anything changes.
    order: ['!create-design-md:record', '!extract-taste:record', '@lock', ...REFS, 'G0', 'animation-vocabulary?', 'prototype?', 'variant?', 'G1?', ...PAPER, '!create-design-md', '@library', ...BUILD],
    note: 'Token lock on. References may change layout, density, hierarchy and motion only.' },
  polish: { title: 'Polish or fix', job: 'One thing is off in UI that exists', noSignal: "No references, taste or Paper. Straight to the check that fits.",
    order: ['variant?', 'G1?', 'animate?', 'choreograph?', 'gestures?', 'break-ui?', 'break?', 'state-machine?', 'interrupt-ui?', 'animation-performance?', 'review-animations?', 'fix-layout-shift?', 'viewport-audit?', 'mobile-native?', '@fix', '!interface-review', 'better-accessibility?', 'agentation?', '!learn-taste', 'G3', 'G4'] },
  audit: { title: 'Audit only', job: 'Report, no edits', readOnly: true,
    order: ['improve-ui?', 'review-animations?', 'better-interface?', 'interface-review?', '!fix-layout-shift', '!viewport-audit', 'better-accessibility?', 'learn-taste?', 'G3?', 'G4'] },
  landing: { title: 'Landing page or hero visual', job: 'A marketing page or visual', order: ['Taste Search?', ...REFS, 'G0', ...TASTE, ...PAPER, '!create-design-md', '@library', ...BUILD] },
  maintenance: { title: 'Maintenance, after ship', job: 'A shipped app needs upkeep',
    order: ['improve-ui?', 'remove-animations?', 'improve-animations?', 'find-animation-opportunities?', 'animate?', 'animation-performance?', 'review-animations?', 'upskill?', '!learn-taste', 'G3', 'G4'] },
  away: { title: 'Away', job: 'Harshit says he is stepping away', order: ['!afk', 'learn-taste?', 'G3?', 'G4'] },
  native: { title: 'Native app', job: 'React Native, Expo or Swift', noSignal: "The web checks don't run.", order: ['animate-expo?', 'write-swift?', '!learn-taste', 'G3', 'G4'] },
};

// Signals that fire a skill only on some routes, because the route's own words say so.
const ROUTE_ON = {
  audit: { 'improve-ui': ['whole', 'drift'], 'interface-review': ['!whole'], 'learn-taste': ['corrected'] },
  away: { 'learn-taste': ['corrected'] },
  // The finder or the fixer has to build something before /animate and the motion judge run.
  maintenance: { animate: ['static', 'motion-work', 'stutters'], 'review-animations': ['static', 'motion-work', 'stutters'] },
};
const REFS_LANES = ['Build', 'Motion', 'Reference'];

// Which signals decide anything on this route. Only these are asked.
export function askable(route) {
  const ids = new Set();
  for (const slot of ROUTES[route].order) {
    const name = slot.replace(/[!?]|:.*/g, ''), sk = skill(name);
    if (sk && slot.endsWith('?')) for (const x of ROUTE_ON[route]?.[name] ?? sk.on) ids.add(x.replace('!', ''));
  }
  return Object.keys(SIGNALS).filter(x => ids.has(x));
}

// The plan: every step and gate in order, and a reason for every skill that will not run.
export function plan(route, on, { libraryTaste = false, saveTaste = false } = {}) {
  const r = ROUTES[route], has = x => x.startsWith('!') ? !on.has(x.slice(1)) : on.has(x);
  let steps = [], skipped = [];
  for (const slot of r.order) {
    const id = slot.replace(/[!?@]/g, ''), name = id.split(':')[0], sk = skill(name);
    if (slot.startsWith('@')) { steps.push({ id: name, action: true, lane: name === 'fix' ? 'Build' : 'Codify' }); continue; }
    if (/^G\d$/.test(name)) {
      const optional = slot.endsWith('?');
      const need = name === 'G1' ? on.has('undecided') || on.has('options') : on.has('corrected');
      if (!optional || need) steps.push({ id: name, gate: true });
      continue;
    }
    const fire = ROUTE_ON[route]?.[name] ?? sk.on;
    if (slot.startsWith('!') || fire.some(has)) steps.push({ id, skill: name, lane: sk.lane });
    else skipped.push({ skill: name, why: `its signal is off: ${fire.map(x => `${x} (${SIGNALS[x.replace('!', '')] ?? LATE_SIGNALS[x]})`).join(', ')}` });
  }
  if (libraryTaste) {
    const gone = ['Mobbin', 'ui-research', 'explain-interface', 'refero-design', 'Taste Search', 'extract-taste', 'refine-taste'];
    skipped.push(...steps.filter(x => gone.includes(x.id)).map(x => ({ skill: x.id, why: 'Harshit picked a library taste at G0, so references, extract and refine are skipped' })));
    steps = steps.filter(x => !gone.includes(x.id));
    if (!on.has('undecided') && !on.has('options')) steps = steps.filter(x => x.id !== 'G1');
    if (!saveTaste) steps = steps.filter(x => x.id !== 'library'); // it is already there, and unchanged
  }
  // A rule or a screen that moved the taste owes DESIGN.md and the library an update, whatever the route.
  const late = [];
  if (on.has('tokens-changed') && !r.readOnly && !steps.some(x => x.id === 'create-design-md')) late.push({ id: 'create-design-md', skill: 'create-design-md', lane: 'Codify' });
  if (saveTaste && !steps.some(x => x.id === 'library')) late.push({ id: 'library', action: true, lane: 'Codify' });
  if (late.length) { steps.splice(steps.length - 1, 0, ...late); skipped = skipped.filter(x => !late.some(y => y.id === x.skill)); }
  for (const sk of SKILLS) {
    if (steps.some(x => x.skill === sk.name) || skipped.some(x => x.skill === sk.name)) continue;
    if (sk.kind === 'ref' && refOpen(route, sk, on)) continue; // on call, settled at the end of the run
    skipped.push({ skill: sk.name, why: `the ${sk.lane} lane is not part of "${r.title}"` });
  }
  return { steps, skipped };
}
export const refOpen = (route, sk, on) => sk.kind === 'ref' && !['away', 'native'].includes(route) && REFS_LANES.includes(sk.lane) && (!sk.on.length || sk.on.some(x => on.has(x)));
// Skills a step may pull in beside itself although they are not steps of the route.
export const COMPANIONS = { 'interface-review': ['better-interface', 'better-accessibility'], 'better-interface': ['better-accessibility'], gestures: ['apple-design'] };
