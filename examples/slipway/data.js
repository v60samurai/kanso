// Everything is fictional. Add ?data=demo to the address to switch between the sets. The switch never shows without it.
const FACTS = { yard: 'Corran Boatyard', day: 'Thursday 14 May', now: '09:12', sill: 2.0, keel: 0.3, clearBefore: 150, tides: [['04:15', 4.1], ['10:25', 0.9], ['16:40', 4.2], ['22:50', 0.8], ['29:05', 4.0]] };
const done = (...jobs) => jobs.map(j => [j, true]), left = (...jobs) => jobs.map(j => [j, false]);
const DEMO = { ...FACTS, bays: [
  { boat: 'Marigold', length: 9.4, draft: 1.6, work: 'Antifoul, anodes', who: 'Tomas Reyk', state: 'ready', jobs: done('Pressure wash', 'Two coats of antifoul', 'Replace three anodes', 'Check the seacocks') },
  { boat: 'Second Wind of Ardmore', length: 12.1, draft: 2.1, work: 'Rudder bearing', who: 'Lena Osei', state: 'in work', note: 'Work runs to Friday', jobs: [...done('Drop the rudder'), ...left('Press in the new bearing', 'Refit and check for play')] },
  { state: 'free' },
  { boat: 'Petrel', length: 7.8, draft: 1.1, work: 'Pressure wash', who: 'Tomas Reyk', state: 'washing', jobs: left('Pressure wash') },
  { boat: 'Grey Heron', length: 10.6, draft: 1.9, work: 'Osmosis survey', who: 'Priya Nand', state: 'held', note: 'Waiting on the surveyor', jobs: left('Moisture readings', 'Surveyor signs the report') },
  { boat: 'Kittiwake', length: 8.9, draft: 1.4, work: 'Engine mounts', who: 'Lena Osei', state: 'in work', note: 'Work runs to Friday', jobs: [...done('Lift the engine'), ...left('Fit four mounts', 'Align the shaft')] },
] };
const SETS = {
  demo: DEMO,
  worst: { ...FACTS, yard: 'Corran Boatyard and Marine Engineering', bays: [
    { boat: 'Aleksandra Wiśniewska-Kowalczyk of Port Glasgow', length: 24.35, draft: 2.65, work: 'Osmosis survey, keel bolts, standing rigging and a new stern gland', who: 'Bartholomew Fitzgerald-Okonkwo', state: 'in work', note: 'Work runs to Wednesday 30 September', jobs: Array.from({ length: 30 }, (_, i) => [`${i + 1}. ${['Grind back the keel joint', 'Moisture reading at frame', 'Torque keel bolt and witness-mark it before the yard manager signs'][i % 3]}`, i < 11]) },
    { boat: 'Jo', length: 4, draft: 0.2, work: 'Wash', who: 'Bo', state: 'ready', jobs: [] },
    { boat: 'Llanfairpwllgwyngyllgogerychwyrndrobwll', length: 11.9, draft: 1.9, who: '', state: 'held', note: 'Waiting on a part from Świnoujście, no date from the supplier yet', jobs: left('Fit the part') },
    { boat: '⚓ Salty', length: 8, draft: 1.95, work: 'Pressure wash', who: 'Nguyễn Thị Ánh Tuyết', state: 'washing', jobs: left('Pressure wash') },
    { state: 'free' }, { state: 'free' } ] },
  empty: { ...FACTS, bays: Array.from({ length: 6 }, () => ({ state: 'free' })) },
  one: { ...FACTS, bays: [DEMO.bays[0], ...Array.from({ length: 5 }, () => ({ state: 'free' }))] },
};
