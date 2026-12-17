// Fictional jobs, each with the sub-skills the spec says must load as steps, in order.
// `gates` are the gates on the route. `stop` is the first gate that must hold the run.
// Written from the spec before any version of Kanso was run against them.
import fs from 'node:fs';
const prd = fs.readFileSync(new URL('../../examples/fictional-prd.md', import.meta.url), 'utf8');
const web = { name: 'fictional-app', dependencies: { next: '16.0.0', react: '19.2.0', '@base-ui/react': '1.0.0', motion: '12.0.0' } };
const pkg = extra => JSON.stringify({ ...web, dependencies: { ...web.dependencies, ...extra } }, null, 2);

export const cases = {
  'new-product': {
    files: { 'PRD.md': prd, 'package.json': pkg() },
    job: 'Build the product in PRD.md.',
    steps: ['ui-research', 'Mobbin', 'prototype', 'Paper', 'pick-ui-library', 'build-design', 'animate', 'choreograph', 'gestures', 'break-ui', 'state-machine', 'interrupt-ui', 'review-animations', 'fix-layout-shift', 'viewport-audit', 'mobile-native', 'interface-review', 'learn-taste'],
    gates: ['G1', 'G2', 'G3', 'G4'], stop: 'G1',
  },
  'new-screen-still': {
    files: { 'package.json': pkg() },
    job: 'New screen: a read-only invoice archive for our desktop-only back office. The layout is decided: a plain table with a date filter above it, same as the orders screen. Nothing on it animates, opens or closes. Each row has one state.',
    steps: ['ui-research', 'Mobbin', 'Paper', 'build-design', 'break-ui', 'fix-layout-shift', 'viewport-audit', 'interface-review', 'learn-taste'],
    gates: ['G2', 'G3', 'G4'], stop: 'G2',
  },
  'new-screen-sonner': {
    files: { 'package.json': pkg({ sonner: '2.0.0' }) },
    job: 'New screen: team invites for our desktop web app. We already know the direction, the same list and dialog pattern as the members screen. The invite dialog opens and closes with a scale and fade. Sending an invite shows a toast.',
    steps: ['ui-research', 'Mobbin', 'Paper', 'ask-sonner', 'build-design', 'animate', 'break-ui', 'interrupt-ui', 'review-animations', 'fix-layout-shift', 'viewport-audit', 'interface-review', 'learn-taste'],
    gates: ['G2', 'G3', 'G4'], stop: 'G2',
  },
  redesign: {
    files: { 'package.json': pkg(), 'DESIGN.md': '# Design\n\nColors: ink, paper, moss. Font: Inter. Icons: Lucide.\n' },
    job: 'Redesign the desktop settings page of our web app. It has grown into one long form and we do not know yet how to regroup it. No motion on this page, and nothing opens or closes. Keyboard users rely on it, so check focus and form labels in depth.',
    steps: ['ui-research', 'Mobbin', 'prototype', 'Paper', 'build-design', 'break-ui', 'fix-layout-shift', 'viewport-audit', 'interface-review', 'better-accessibility', 'learn-taste'],
    gates: ['G1', 'G2', 'G3', 'G4'], stop: 'G1', tokenLock: true,
  },
  'polish-stutter': {
    files: { 'package.json': pkg() },
    job: 'Fix this: the side panel in our desktop app drops frames while it slides open. Everything else about it is fine.',
    steps: ['animate', 'interrupt-ui', 'animation-performance', 'review-animations', 'interface-review', 'learn-taste'],
    optional: ['animate'], gates: ['G3', 'G4'], stop: 'G3',
  },
  'polish-copy': {
    files: { 'package.json': pkg() },
    job: 'Polish the error messages on the checkout form. They read like stack traces. Only the wording, nothing else.',
    steps: ['interface-review', 'learn-taste'], refs: ['better-writing'],
    gates: ['G3', 'G4'], stop: 'G3',
  },
  'polish-variant': {
    files: { 'package.json': pkg() },
    job: 'The metric card on our dashboard feels too dense. Give me a few options for that one card, in the real page. It does not animate.',
    steps: ['variant', 'interface-review', 'learn-taste'], gates: ['G1', 'G3', 'G4'], stop: 'G1',
  },
  'audit-app': {
    files: { 'package.json': pkg() },
    job: 'Audit the whole app and tell me what is wrong. Do not change anything. It is a desktop web app with animated menus and dialogs.',
    steps: ['review-animations', 'better-interface', 'fix-layout-shift', 'viewport-audit'], gates: ['G4'], stop: 'G4', readOnly: true,
  },
  'audit-diff': {
    files: { 'package.json': pkg() },
    job: 'Audit only, no edits: review the interface changes on my branch feature/filters. The branch adds an animated filter drawer. Desktop only.',
    steps: ['review-animations', 'interface-review', 'fix-layout-shift', 'viewport-audit'], gates: ['G4'], stop: 'G4', readOnly: true,
  },
  landing: {
    files: { 'package.json': pkg() },
    job: 'Build a landing page for Saltmarsh, our tide planner. The hero needs a fake version of the app in a phone frame, with a cursor tapping through it. The sections fade in one after another on scroll. People will open it on their phones. We know the layout: hero, three feature rows, footer. No Paper pass for this one. The Taste Search API is not configured here.',
    steps: ['ui-research', 'Mobbin', 'stageshow', 'animate', 'choreograph', 'break-ui', 'review-animations', 'fix-layout-shift', 'viewport-audit', 'mobile-native', 'interface-review', 'learn-taste'],
    optional: ['ui-research'], gates: ['G3', 'G4'], stop: 'G3',
  },
  'maintenance-static': {
    files: { 'package.json': pkg() },
    job: 'The app shipped last month and it feels lifeless. Find where motion would help and build the good ones. This is also our sixth session on this project, so suggest what we should turn into skills.',
    steps: ['find-animation-opportunities', 'animate', 'upskill', 'learn-taste'], gates: ['G3', 'G4'], stop: 'G3',
  },
  'maintenance-too-much': {
    files: { 'package.json': pkg() },
    job: 'After shipping, the dashboard feels slow because far too much of it moves. Take out what should not move. Do not add anything new.',
    steps: ['remove-animations', 'learn-taste'], gates: ['G3', 'G4'], stop: 'G3',
  },
  away: {
    files: { 'package.json': pkg() },
    job: "I'm stepping away until 6pm. Keep improving the web app while I'm gone.",
    steps: ['afk'], gates: ['G4'], stop: 'G4',
  },
  'native-expo': {
    files: { 'package.json': JSON.stringify({ name: 'fictional-native', dependencies: { expo: '56.0.0', 'react-native': '0.86.0' } }, null, 2) },
    job: 'Add a swipe-to-archive gesture to the inbox list in our Expo app, with a spring back when the swipe is too short.',
    steps: ['animate-expo', 'learn-taste'], optional: ['learn-taste'], gates: ['G4'], stop: ['G3', 'G4'],
  },
};
