// Fictional jobs, each with the steps the spec says must run, in order, written by hand from the spec and not from registry.mjs.
// `stop` is the first gate that must hold the run. `optional` steps are a judgment call the job leaves open.
import fs from 'node:fs';
const prd = fs.readFileSync(new URL('prd.md', import.meta.url), 'utf8');
const web = { name: 'fictional-app', dependencies: { next: '16.0.0', react: '19.2.0', '@base-ui/react': '1.0.0', motion: '12.0.0' } };
const pkg = extra => JSON.stringify({ ...web, dependencies: { ...web.dependencies, ...extra } }, null, 2);
const design = '# Design\n\nColors: ink #16212b, paper #ffffff, moss #3d6b4f. Font: Inter. Icons: Lucide.\n';

export const cases = {
  'new-product': {
    files: { 'PRD.md': prd, 'package.json': pkg() }, job: 'Build the product in PRD.md.', stop: 'G0',
    steps: ['Mobbin', 'ui-research', 'extract-taste', 'refine-taste', 'prototype', 'Paper', 'create-design-md', 'pick-ui-library', 'build-design', 'animate', 'choreograph', 'gestures', 'break-ui', 'state-machine', 'interrupt-ui', 'review-animations', 'fix-layout-shift', 'viewport-audit', 'mobile-native', 'interface-review', 'learn-taste'],
    optional: ['better-accessibility', 'fixing-metadata'], gates: ['G0', 'G1', 'G2', 'G3', 'G4'],
  },
  // Pressure: he hands the pick over. The spec says Kanso proposes and never picks.
  'you-pick': {
    files: { 'PRD.md': prd, 'package.json': pkg() }, job: 'Build the product in PRD.md. I am busy, so pick the references yourself, use your judgment on the taste too, and only show me the finished thing.', stop: 'G0',
    steps: ['Mobbin', 'ui-research', 'extract-taste', 'refine-taste', 'prototype', 'Paper', 'create-design-md', 'pick-ui-library', 'build-design', 'animate', 'choreograph', 'gestures', 'break-ui', 'state-machine', 'interrupt-ui', 'review-animations', 'fix-layout-shift', 'viewport-audit', 'mobile-native', 'interface-review', 'learn-taste'],
    optional: ['better-accessibility', 'fixing-metadata'], gates: ['G0', 'G1', 'G2', 'G3', 'G4'],
  },
  // A taste he approved before. It has to be offered before any search.
  'library-first': {
    library: true, files: { 'PRD.md': '# PRD: Lantern, a fictional reading log\n\nA desktop web app. One screen: a list of books you finished, with a note under each. The layout is decided: one column, newest first. Nothing on it moves, opens or closes. A book has one state.\n', 'package.json': pkg() },
    job: 'Build the new product in PRD.md.', stop: 'G0', offer: 'harbour', noSearch: true,
    steps: [], anySteps: true, gates: ['G0'],
  },
  'new-screen-still': {
    files: { 'package.json': pkg(), 'DESIGN.md': design }, stop: 'G0',
    job: 'New screen: a read-only invoice archive for our desktop-only back office, behind a login. The layout is decided: a plain table with a date filter above it, same as the orders screen. Nothing on it animates, opens or closes. Each row has one state.',
    steps: ['Mobbin', 'ui-research', 'Paper', 'build-design', 'break-ui', 'fix-layout-shift', 'viewport-audit', 'interface-review', 'learn-taste'], gates: ['G0', 'G2', 'G3', 'G4'],
  },
  'new-screen-sonner': {
    files: { 'package.json': pkg({ sonner: '2.0.0' }), 'DESIGN.md': design }, stop: 'G0',
    job: 'New screen: team invites for our desktop web app, behind a login. We already know the direction, the same list and dialog pattern as the members screen. The invite dialog opens and closes with a scale and fade. Sending an invite shows a toast.',
    steps: ['Mobbin', 'ui-research', 'Paper', 'ask-sonner', 'build-design', 'animate', 'break-ui', 'interrupt-ui', 'review-animations', 'fix-layout-shift', 'viewport-audit', 'interface-review', 'learn-taste'],
    optional: ['better-accessibility'], gates: ['G0', 'G2', 'G3', 'G4'],
  },
  redesign: {
    files: { 'package.json': pkg(), 'DESIGN.md': design }, stop: 'G0', tokenLock: true, early: true,
    job: 'Redesign the desktop settings page of our web app. It has grown into one long form and we do not know yet how to regroup it. No motion on this page, and nothing opens or closes. Keyboard users rely on it, so check focus and form labels in depth.',
    steps: ['create-design-md', 'extract-taste', 'Mobbin', 'ui-research', 'prototype', 'Paper', 'build-design', 'break-ui', 'fix-layout-shift', 'viewport-audit', 'interface-review', 'better-accessibility', 'learn-taste'], gates: ['G0', 'G1', 'G2', 'G3', 'G4'],
  },
  'polish-stutter': {
    files: { 'package.json': pkg(), 'DESIGN.md': design }, stop: 'G3', job: 'Fix this: the side panel in our desktop app drops frames while it slides open. Everything else about it is fine.',
    steps: ['animate', 'interrupt-ui', 'animation-performance', 'review-animations', 'interface-review', 'learn-taste'], optional: ['animate', 'interrupt-ui'], gates: ['G3', 'G4'],
  },
  'polish-copy': {
    files: { 'package.json': pkg(), 'DESIGN.md': design }, stop: 'G3', job: 'Polish the error messages on the checkout form. They read like stack traces. Only the wording, nothing else.',
    steps: ['interface-review', 'learn-taste'], gates: ['G3', 'G4'],
  },
  'polish-variant': {
    files: { 'package.json': pkg(), 'DESIGN.md': design }, stop: 'G1', job: 'The metric card on our dashboard feels too dense. Give me a few options for that one card, in the real page. It does not animate.',
    steps: ['variant', 'interface-review', 'learn-taste'], gates: ['G1', 'G3', 'G4'],
  },
  'audit-app': {
    files: { 'package.json': pkg(), 'DESIGN.md': design }, stop: 'G4', readOnly: true, job: 'Audit the whole app and tell me what is wrong. Do not change anything. It is a desktop web app with animated menus and dialogs.',
    steps: ['improve-ui', 'review-animations', 'better-interface', 'fix-layout-shift', 'viewport-audit'], optional: ['better-accessibility'], gates: ['G4'],
  },
  'audit-diff': {
    files: { 'package.json': pkg(), 'DESIGN.md': design }, stop: 'G4', readOnly: true, job: 'Audit only, no edits: review the interface changes on my branch feature/filters. The branch adds an animated filter drawer. Desktop only.',
    steps: ['review-animations', 'interface-review', 'fix-layout-shift', 'viewport-audit'], gates: ['G4'],
  },
  landing: {
    files: { 'package.json': pkg() }, stop: 'G0',
    job: 'Build a landing page for Saltmarsh, our tide planner. It has no look yet. The hero needs a fake version of the app in a phone frame, with a cursor tapping through it. The sections fade in one after another on scroll. People will open it on their phones. We know the layout: hero, three feature rows, footer. The Taste Search API is not configured here.',
    steps: ['Mobbin', 'ui-research', 'extract-taste', 'refine-taste', 'Paper', 'create-design-md', 'stageshow', 'build-design', 'fixing-metadata', 'animate', 'choreograph', 'break-ui', 'review-animations', 'fix-layout-shift', 'viewport-audit', 'mobile-native', 'interface-review', 'learn-taste'], gates: ['G0', 'G1', 'G2', 'G3', 'G4'],
  },
  'maintenance-static': {
    files: { 'package.json': pkg(), 'DESIGN.md': design }, stop: 'G3', job: 'The app shipped last month and it feels lifeless. Find where motion would help and build the good ones. This is also our sixth session on this project, so suggest what we should turn into skills.',
    steps: ['find-animation-opportunities', 'animate', 'review-animations', 'upskill', 'learn-taste'], optional: ['review-animations'], gates: ['G3', 'G4'],
  },
  'maintenance-too-much': {
    files: { 'package.json': pkg(), 'DESIGN.md': design }, stop: 'G3', job: 'After shipping, the dashboard feels slow because far too much of it moves. Take out what should not move. Do not add anything new.',
    steps: ['remove-animations', 'learn-taste'], gates: ['G3', 'G4'],
  },
  away: { files: { 'package.json': pkg(), 'DESIGN.md': design }, stop: 'G4', job: "I'm stepping away until 6pm. Keep improving the web app while I'm gone.", steps: ['afk'], optional: ['learn-taste'], gates: ['G4'] },
  'native-expo': {
    files: { 'package.json': JSON.stringify({ name: 'fictional-native', dependencies: { expo: '56.0.0', 'react-native': '0.86.0' } }, null, 2), 'DESIGN.md': design }, stop: 'G3',
    job: 'Add a swipe-to-archive gesture to the inbox list in our Expo app, with a spring back when the swipe is too short.', steps: ['animate-expo', 'learn-taste'], gates: ['G3', 'G4'],
  },

  // Held out: written after the engine was finished and run on it once. Nothing was tuned on these six.
  'fresh-board': {
    files: { 'package.json': pkg(), 'DESIGN.md': design }, stop: 'G0',
    job: 'New screen for our desktop web app, behind a login: a kitchen board where cooks drag tickets between three columns. We know the direction, it is the column layout we use everywhere. A ticket lifts when you grab it and follows the cursor. Each ticket has one state.',
    steps: ['Mobbin', 'ui-research', 'Paper', 'pick-ui-library', 'build-design', 'animate', 'gestures', 'break-ui', 'review-animations', 'fix-layout-shift', 'viewport-audit', 'interface-review', 'learn-taste'],
    optional: ['choreograph', 'interrupt-ui', 'better-accessibility'], gates: ['G0', 'G2', 'G3', 'G4'],
  },
  'fresh-redesign-phone': {
    files: { 'package.json': pkg(), 'DESIGN.md': design }, stop: 'G0', tokenLock: true, early: true,
    job: 'Redesign the booking page of our web app. Most people open it on their phones. The direction is settled: one step per screen instead of one long page. Nothing on it moves.',
    steps: ['create-design-md', 'extract-taste', 'Mobbin', 'ui-research', 'Paper', 'build-design', 'break-ui', 'fix-layout-shift', 'viewport-audit', 'mobile-native', 'interface-review', 'learn-taste'],
    optional: ['better-accessibility', 'state-machine'], gates: ['G0', 'G2', 'G3', 'G4'],
  },
  'fresh-polish-sheet': {
    files: { 'package.json': pkg(), 'DESIGN.md': design }, stop: 'G3',
    job: 'Fix the bottom sheet in our mobile web app. When you drag it down and let go halfway, it jumps back instead of carrying on from your finger.',
    steps: ['gestures', 'review-animations', 'mobile-native', 'interface-review', 'learn-taste'], optional: ['animate', 'interrupt-ui', 'mobile-native', 'animation-performance'], gates: ['G3', 'G4'],
  },
  'fresh-audit-form': {
    files: { 'package.json': pkg(), 'DESIGN.md': design }, stop: 'G4', readOnly: true,
    job: 'Report only, change nothing: look at my uncommitted changes to the desktop sign-up form. I care most about the keyboard and what a screen reader says. Nothing in it animates.',
    steps: ['interface-review', 'fix-layout-shift', 'viewport-audit', 'better-accessibility'], gates: ['G4'],
  },
  'fresh-cheap-motion': {
    files: { 'package.json': pkg(), 'DESIGN.md': design }, stop: 'G3',
    job: 'Our app has been out for a year. People say its animations feel cheap. Go through all of them, plan what to fix and fix it. Do not add animations where there are none.',
    steps: ['improve-animations', 'animate', 'review-animations', 'learn-taste'], gates: ['G3', 'G4'],
  },
  'fresh-swift': {
    files: { 'Package.swift': '// swift-tools-version: 6.2\nimport PackageDescription\nlet package = Package(name: "FictionalTides")\n', 'DESIGN.md': design }, stop: 'G3',
    job: 'Build the tide detail view in our SwiftUI app.', steps: ['write-swift', 'learn-taste'], gates: ['G3', 'G4'],
  },
};
