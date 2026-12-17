// Everything is fictional. ?data=worst shows the hard cases. The switch for it never shows without ?data.
const NOW = '2026-05-16T10:24', LOAN_DAYS = 7;
const MEMBERS = { '0412': 'Ada Quill', '0388': 'Ben Oyelaran', '0517': 'Mirela Stan', '0105': 'Jonas Feld' };
const DEMO = [
  { no: 'T-0731', name: 'Orbital sander, 125 mm', shelf: 'B14', state: 'shelf', parts: 'Dust bag, 120 grit', care: 'Taped cord. Tested 3 May' },
  { no: 'T-0188', name: 'Tile cutter, 600 mm', shelf: 'C03', state: 'out', who: 'Ada Quill', due: '2026-05-13', parts: 'Guide rail, water tray', care: 'Chipped scoring wheel' },
  { no: 'T-0042', name: 'Cordless drill, 18 V', label: 'yellow label', shelf: 'A07', state: 'out', who: 'Ben Oyelaran', due: '2026-05-16', parts: 'Two batteries, charger' },
  { no: 'T-0043', name: 'Cordless drill, 18 V', label: 'blue label', shelf: 'A08', state: 'out', who: 'Mirela Stan', due: '2026-05-16', parts: 'Two batteries, charger' },
  { no: 'T-0256', name: 'Pipe bender, 22 mm', shelf: 'D20', state: 'shelf', back: { who: 'Jonas Feld', at: '09:50' } },
  { no: 'T-0555', name: 'Heat gun, 2 kW', shelf: 'A11', state: 'repair', why: 'Cuts out when it gets hot', who: 'Olu Hart', since: '2026-05-09' },
  { no: 'T-0610', name: 'Spirit level, 1200 mm', shelf: 'B02', state: 'shelf' },
  { no: 'T-0290', name: 'Jigsaw', shelf: 'C18', state: 'out', who: 'Jonas Feld', due: '2026-05-21', parts: 'Four blades' },
];
const SETS = {
  demo: DEMO,
  worst: [
    { no: 'T-1004', name: 'Reciprocating saw with variable speed, anti-vibration grip and a spare set of demolition blades', shelf: 'D16', state: 'out', who: 'Aleksandra Wiśniewska-Kowalczyk', due: '2025-12-27', parts: 'Two batteries, charger, six demolition blades, hard case with the broken left catch, ear defenders', care: 'Pulls to the left. Do not lend it to anyone who has not used one before, and say so out loud' },
    { no: 'T-0001', name: 'Awl', shelf: 'A01', state: 'shelf' },
    { no: 'T-0777', name: 'Schlagbohrmaschinenzubehörkoffer', shelf: 'C20', state: 'repair', why: '', who: '', since: '2026-05-16' },
    { no: 'T-0778', name: 'Đục gỗ, bộ 6 chiếc', shelf: 'B05', state: 'out', who: 'Nguyễn Thị Ánh Tuyết', due: '2026-05-16' },
    ...Array.from({ length: 76 }, (_, i) => ({ no: `T-2${String(i).padStart(3, '0')}`, name: 'G clamp, 150 mm', label: `pair ${i + 1}`, shelf: `${'ABCD'[i % 4]}${String(i % 20 + 1).padStart(2, '0')}`, state: 'shelf' })),
  ],
  empty: DEMO.filter(t => t.state === 'repair'),
};
