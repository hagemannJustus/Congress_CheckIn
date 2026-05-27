// Sample data for the concierge check-in app.
// All times use a fixed "now" so the demo always shows past / live / upcoming.

const NOW_HOUR = 10;     // 10:15 AM on demo day
const NOW_MINUTE = 15;
const DEMO_DATE = 'Tuesday, 26 May 2026';

const CONGRESSES = [
  {
    id: 'esmo26',
    name: 'ESMO Congress 2026',
    subtitle: 'European Society for Medical Oncology',
    location: 'Messe Wien, Vienna',
    dates: '24 – 28 May 2026',
    days: 'Day 3 of 5',
    rooms: 18,
    sessions: 142,
    active: true,
    color: '#1E3A8A',
  },
  {
    id: 'eha26',
    name: 'EHA Annual Meeting',
    subtitle: 'European Hematology Association',
    location: 'Fiera Milano, Milan',
    dates: '11 – 14 Jun 2026',
    days: 'Starts in 16 days',
    rooms: 22,
    sessions: 198,
    active: false,
    color: '#7C2D12',
  },
  {
    id: 'ascb26',
    name: 'ASCB | EMBO 2026',
    subtitle: 'Cell Biology International',
    location: 'San Diego Convention Center',
    dates: '5 – 9 Dec 2026',
    days: 'Starts in 193 days',
    rooms: 14,
    sessions: 96,
    active: false,
    color: '#0F766E',
  },
  {
    id: 'ers26',
    name: 'ERS International Congress',
    subtitle: 'European Respiratory Society',
    location: 'RAI Amsterdam',
    dates: '12 – 16 Sep 2026',
    days: 'Starts in 109 days',
    rooms: 26,
    sessions: 240,
    active: false,
    color: '#4338CA',
  },
];

// Rooms for the active congress (ESMO26).
const ROOMS = [
  { id: 'r-hall-a', name: 'Hall A',        floor: 'Level 0', capacity: 1200, wing: 'Main Auditoria' },
  { id: 'r-hall-b', name: 'Hall B',        floor: 'Level 0', capacity: 800,  wing: 'Main Auditoria' },
  { id: 'r-hall-c', name: 'Hall C',        floor: 'Level 0', capacity: 600,  wing: 'Main Auditoria' },
  { id: 'r-vienna', name: 'Vienna Room',   floor: 'Level 1', capacity: 220,  wing: 'Industry Wing' },
  { id: 'r-mozart', name: 'Mozart Room',   floor: 'Level 1', capacity: 180,  wing: 'Industry Wing' },
  { id: 'r-strauss',name: 'Strauss Room',  floor: 'Level 1', capacity: 140,  wing: 'Industry Wing' },
  { id: 'r-haydn',  name: 'Haydn Room',    floor: 'Level 1', capacity: 110,  wing: 'Industry Wing' },
  { id: 'r-schub',  name: 'Schubert Room', floor: 'Level 2', capacity: 80,   wing: 'Satellite Suites' },
  { id: 'r-mahler', name: 'Mahler Room',   floor: 'Level 2', capacity: 60,   wing: 'Satellite Suites' },
  { id: 'r-berg',   name: 'Berg Room',     floor: 'Level 2', capacity: 60,   wing: 'Satellite Suites' },
  { id: 'r-webern', name: 'Webern Room',   floor: 'Level 2', capacity: 40,   wing: 'Satellite Suites' },
  { id: 'r-board1', name: 'Boardroom 1',   floor: 'Level 3', capacity: 24,   wing: 'Executive' },
  { id: 'r-board2', name: 'Boardroom 2',   floor: 'Level 3', capacity: 24,   wing: 'Executive' },
];

// Realistic-looking attendee pool.
const PEOPLE = [
  { id: 'p01', name: 'Dr. Amara Okafor',         role: 'Medical Oncologist',         org: 'Charité Berlin',                 country: 'DE', badge: 'A-2041' },
  { id: 'p02', name: 'Prof. Henrik Sørensen',    role: 'Head of Clinical Research',  org: 'Rigshospitalet',                 country: 'DK', badge: 'A-2052' },
  { id: 'p03', name: 'Dr. Mei Lin Chen',         role: 'Translational Researcher',   org: 'Karolinska Institutet',          country: 'SE', badge: 'A-2104' },
  { id: 'p04', name: 'Dr. Rafael Moreno',        role: 'Thoracic Oncology Fellow',   org: 'Hospital Clínic Barcelona',      country: 'ES', badge: 'B-1188' },
  { id: 'p05', name: 'Dr. Priya Raman',          role: 'Principal Investigator',     org: 'Tata Memorial Centre',           country: 'IN', badge: 'B-1190' },
  { id: 'p06', name: 'Prof. Caterina Bianchi',   role: 'Chair, Breast Cancer Unit',  org: 'Istituto Europeo di Oncologia',  country: 'IT', badge: 'A-2210' },
  { id: 'p07', name: 'Dr. Jonas Vermeulen',      role: 'Medical Oncologist',         org: 'UZ Leuven',                      country: 'BE', badge: 'C-3041' },
  { id: 'p08', name: 'Dr. Aiko Tanaka',          role: 'Clinical Pharmacologist',    org: 'National Cancer Center Tokyo',   country: 'JP', badge: 'A-2305' },
  { id: 'p09', name: 'Dr. Lars Möller',          role: 'Radiation Oncologist',       org: 'University Hospital Zurich',     country: 'CH', badge: 'B-1230' },
  { id: 'p10', name: 'Dr. Élodie Marchand',      role: 'Medical Affairs Lead',       org: 'Gustave Roussy',                 country: 'FR', badge: 'C-3110' },
  { id: 'p11', name: 'Prof. Tomáš Novák',        role: 'Head of GI Oncology',        org: 'Masaryk Memorial Cancer Inst.',  country: 'CZ', badge: 'A-2418' },
  { id: 'p12', name: 'Dr. Sara Halvorsen',       role: 'Clinical Trial Coordinator', org: 'Oslo University Hospital',       country: 'NO', badge: 'C-3142' },
  { id: 'p13', name: 'Dr. Kwame Asante',         role: 'Hematology-Oncology',        org: 'Korle-Bu Teaching Hospital',     country: 'GH', badge: 'B-1305' },
  { id: 'p14', name: 'Dr. Anna Kowalska',        role: 'Genitourinary Oncologist',   org: 'Maria Skłodowska-Curie Inst.',   country: 'PL', badge: 'A-2502' },
  { id: 'p15', name: 'Dr. Mateus Carvalho',      role: 'Medical Oncologist',         org: 'IPO Porto',                      country: 'PT', badge: 'B-1340' },
  { id: 'p16', name: 'Dr. Ji-woo Park',          role: 'Translational Researcher',   org: 'Asan Medical Center',            country: 'KR', badge: 'C-3208' },
  { id: 'p17', name: 'Dr. Noah Brennan',         role: 'Oncology Fellow',            org: 'Trinity College Dublin',         country: 'IE', badge: 'A-2611' },
  { id: 'p18', name: 'Prof. Helena Vasquez',     role: 'Head of Lung Cancer Unit',   org: 'Hospital Universitario 12 Oct.', country: 'ES', badge: 'A-2640' },
  { id: 'p19', name: 'Dr. Idris Yılmaz',         role: 'Medical Oncologist',         org: 'Acıbadem Hospital Istanbul',     country: 'TR', badge: 'B-1410' },
  { id: 'p20', name: 'Dr. Mariana Costa',        role: 'Clinical Research Manager',  org: 'A.C. Camargo Cancer Center',     country: 'BR', badge: 'C-3340' },
  { id: 'p21', name: 'Dr. Linnea Bergström',     role: 'Head of Phase I Trials',     org: 'Sahlgrenska University Hosp.',   country: 'SE', badge: 'A-2715' },
  { id: 'p22', name: 'Dr. Hassan Al-Sayed',      role: 'Medical Oncologist',         org: 'King Hussein Cancer Center',     country: 'JO', badge: 'B-1488' },
  { id: 'p23', name: 'Dr. Beatrice Laurent',     role: 'Hematologist',               org: 'Institut Curie',                 country: 'FR', badge: 'C-3411' },
  { id: 'p24', name: 'Dr. Stefan Krieger',       role: 'Surgical Oncologist',        org: 'Medical University of Vienna',   country: 'AT', badge: 'A-2820' },
  { id: 'p25', name: 'Dr. Olivia Whitfield',     role: 'Drug Development Lead',      org: 'The Royal Marsden',              country: 'GB', badge: 'B-1502' },
  { id: 'p26', name: 'Dr. Ravi Subramanian',     role: 'Medical Oncologist',         org: 'Apollo Cancer Centre',           country: 'IN', badge: 'C-3501' },
  { id: 'p27', name: 'Dr. Charlotte Bauer',      role: 'Sarcoma Specialist',         org: 'Heidelberg University Hosp.',    country: 'DE', badge: 'A-2911' },
  { id: 'p28', name: 'Dr. Felipe Aguirre',       role: 'Medical Affairs Director',   org: 'Genentech',                      country: 'US', badge: 'B-1610' },
  { id: 'p29', name: 'Prof. Ingrid Lindqvist',   role: 'Chair, GU Oncology',         org: 'Uppsala University',             country: 'SE', badge: 'A-3010' },
  { id: 'p30', name: 'Dr. Yusuf Demir',          role: 'Medical Oncologist',         org: 'Memorial Şişli Hospital',        country: 'TR', badge: 'C-3580' },

  // Internal participants (sponsor / organisation staff).
  { id: 'p31', kind: 'internal', name: 'Sophie Renaud',  func: 'Medical Affairs',  countryName: 'France',         jobRole: 'Director',           badge: 'I-0014' },
  { id: 'p32', kind: 'internal', name: 'Marcus Brandt',  func: 'Clinical Operations', countryName: 'Germany',     jobRole: 'Senior Manager',     badge: 'I-0027' },
  { id: 'p33', kind: 'internal', name: 'Priya Shah',     func: 'Medical Affairs',  countryName: 'United Kingdom', jobRole: 'Lead, Oncology',     badge: 'I-0031' },
  { id: 'p34', kind: 'internal', name: 'Daniel Ortega',  func: 'Market Access',    countryName: 'Spain',          jobRole: 'Country Manager',    badge: 'I-0042' },
  { id: 'p35', kind: 'internal', name: 'Ingrid Halvorsen', func: 'Regulatory',     countryName: 'Norway',         jobRole: 'Associate Director', badge: 'I-0058' },
  { id: 'p36', kind: 'internal', name: 'Yuki Nakamura',  func: 'Medical Science Liaison', countryName: 'Japan',  jobRole: 'MSL',                badge: 'I-0063' },
];

// Pick N people deterministically (so the demo is stable on reload).
function pickPeople(seed, count) {
  const out = [];
  let s = seed;
  for (let i = 0; i < count; i++) {
    s = (s * 9301 + 49297) % 233280;
    const idx = (Math.floor((s / 233280) * PEOPLE.length) + i) % PEOPLE.length;
    if (!out.find(p => p.id === PEOPLE[idx].id)) out.push(PEOPLE[idx]);
  }
  return out;
}

// Generate today's schedule. Times are minutes-since-midnight for easy math.
const t = (h, m = 0) => h * 60 + m;
const NOW = t(NOW_HOUR, NOW_MINUTE);

const MEETINGS = [
  {
    id: 'm-101',
    title: 'Advisory Board — Lung Cancer Pipeline',
    sponsor: 'Aventra Therapeutics',
    type: 'Advisory Board',
    roomId: 'r-mozart',
    start: t(8, 0),  end: t(9, 30),
    expected: pickPeople(11, 14),
    walkInsAllowed: true,
    checkedIn: ['p01', 'p05', 'p06', 'p08', 'p11', 'p18', 'p21', 'p24', 'p33', 'p36'],
    walkIns: [PEOPLE.find(p => p.id === 'p33'), PEOPLE.find(p => p.id === 'p36')],
  },
  {
    id: 'm-102',
    title: 'Investigator Meeting — KEYNOTE-B47',
    sponsor: 'Halicor Oncology',
    type: 'Investigator Meeting',
    roomId: 'r-vienna',
    start: t(8, 30), end: t(10, 0),
    expected: pickPeople(23, 18),
    walkInsAllowed: false,
    checkedIn: ['p02', 'p07', 'p09', 'p12', 'p15', 'p17', 'p19', 'p23', 'p25', 'p27', 'p29'],
  },
  {
    id: 'm-103',
    title: 'Steering Committee — TRINITY-3 Trial',
    sponsor: 'Nordica Bio',
    type: 'Steering Committee',
    roomId: 'r-strauss',
    start: t(9, 30), end: t(11, 0),
    expected: pickPeople(34, 9),
    walkInsAllowed: true,
    checkedIn: ['p03', 'p10', 'p14', 'p20', 'p31'],
    walkIns: [PEOPLE.find(p => p.id === 'p31')],
  },
  {
    id: 'm-104',
    title: 'KOL Roundtable — HER2-low Breast Cancer',
    sponsor: 'Mediplex Group',
    type: 'Roundtable',
    roomId: 'r-haydn',
    start: t(10, 0),  end: t(11, 30),
    expected: pickPeople(47, 12),
    walkInsAllowed: true,
    checkedIn: ['p06', 'p10', 'p18'],
  },
  {
    id: 'm-105',
    title: 'Satellite Symposium — Antibody-Drug Conjugates',
    sponsor: 'Polaris Pharma',
    type: 'Symposium',
    roomId: 'r-mozart',
    start: t(10, 30), end: t(12, 0),
    expected: pickPeople(59, 22),
    walkInsAllowed: true,
    checkedIn: [],
  },
  {
    id: 'm-106',
    title: 'Working Lunch — Trial Operations',
    sponsor: 'Halicor Oncology',
    type: 'Working Lunch',
    roomId: 'r-vienna',
    start: t(12, 0),  end: t(13, 30),
    expected: pickPeople(62, 16),
    walkInsAllowed: false,
    checkedIn: [],
  },
  {
    id: 'm-107',
    title: 'Investigator Briefing — IMPRINT-2',
    sponsor: 'Aventra Therapeutics',
    type: 'Investigator Meeting',
    roomId: 'r-strauss',
    start: t(13, 0), end: t(14, 30),
    expected: pickPeople(71, 11),
    walkInsAllowed: true,
    checkedIn: [],
  },
  {
    id: 'm-108',
    title: 'Ad Board — GU Oncology Landscape 2027',
    sponsor: 'Nordica Bio',
    type: 'Advisory Board',
    roomId: 'r-haydn',
    start: t(14, 0), end: t(15, 30),
    expected: pickPeople(83, 13),
    walkInsAllowed: true,
    checkedIn: [],
  },
  {
    id: 'm-110',
    title: 'Closed Session — Phase I Combinations',
    sponsor: 'Mediplex Group',
    type: 'Closed Session',
    roomId: 'r-vienna',
    start: t(15, 0), end: t(16, 30),
    expected: pickPeople(91, 10),
    walkInsAllowed: false,
    checkedIn: [],
  },
  {
    id: 'm-111',
    title: 'Reception — Investigators of Record',
    sponsor: 'Aventra Therapeutics',
    type: 'Reception',
    roomId: 'r-strauss',
    start: t(17, 0), end: t(18, 30),
    expected: pickPeople(105, 28),
    walkInsAllowed: true,
    checkedIn: [],
  },
];

function meetingStatus(m) {
  if (m.submitted) return m.occurred === false ? 'no-show' : 'done';
  if (NOW < m.start) return 'upcoming';
  if (NOW >= m.start && NOW < m.end) return 'live';
  return 'past';
}

// Format minutes-since-midnight as "9:30" / "14:05".
const fmt = (mins) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}:${String(m).padStart(2, '0')}`;
};

// Country code → flag emoji (ISO 3166-1 alpha-2 → regional indicators).
const flag = (cc) => {
  if (!cc || cc.length !== 2) return '';
  return String.fromCodePoint(...[...cc.toUpperCase()].map(c => 0x1f1a5 + c.charCodeAt(0)));
};

// Deterministic photo URL per person (seeded face photo).
const photoUrl = (id) => `https://i.pravatar.cc/160?u=${id}`;

// Check-in completion tone: red < 40% ≤ yellow < 70% ≤ green.
function checkinTone(checked, total) {
  if (total === 0) return 'neutral';
  const pct = checked / total;
  if (pct < 0.4) return 'low';
  if (pct < 0.7) return 'mid';
  return 'high';
}

// First given name (strips titles like Dr., Prof.)
const firstName = (name) => {
  const stripped = name.replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)\s+/i, '');
  return stripped.split(/\s+/)[0] || name;
};

// Display subtitle per participant kind.
//   external → "Specialty, Institute"
//   internal → "Function, Country, Role"
function personSubtitle(p) {
  if (p.kind === 'internal') {
    return [p.func, p.countryName, p.jobRole].filter(Boolean).join(', ');
  }
  return [p.role, p.org].filter(Boolean).join(', ');
}

// Initials from a full name, stripped of titles.
const initials = (name) => {
  const stripped = name.replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)\s+/i, '');
  const parts = stripped.split(/\s+/).filter(Boolean);
  return (parts[0]?.[0] || '') + (parts[parts.length - 1]?.[0] || '');
};

Object.assign(window, {
  CONGRESSES, ROOMS, PEOPLE, MEETINGS,
  NOW, NOW_HOUR, NOW_MINUTE, DEMO_DATE,
  meetingStatus, fmt, flag, initials, pickPeople,
  photoUrl, checkinTone, personSubtitle, firstName,
});
