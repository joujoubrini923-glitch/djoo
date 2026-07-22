/* ============================================================
   abdelmajid CP — data layer
   ============================================================ */

const STORAGE_KEY = 'apexjudge_data_v1';

const TIERS = [
  { name: 'Newcomer',    min: 0,    color: '#8A8F98' },
  { name: 'Apprentice',  min: 800,  color: '#3DA35D' },
  { name: 'Specialist',  min: 1200, color: '#23A6B5' },
  { name: 'Expert',      min: 1600, color: '#3B6FD6' },
  { name: 'Master',      min: 2000, color: '#9457E0' },
  { name: 'Grandmaster', min: 2400, color: '#E8892C' },
  { name: 'Legend',      min: 2800, color: '#E1483D' },
];

function tierFor(score) {
  let t = TIERS[0];
  for (const tier of TIERS) if (score >= tier.min) t = tier;
  return t;
}

const SEED = {
  settings: {
    problemCode: 'cp123' // Default password for problems
  },
  coach: {
    name: 'Coach Name',
    title: 'Head Coach, abdelmajid CP',
    bio: "I train students for ICPC, IOI and rated online judges. Replace this bio from the Admin page.",
    photo: '',
    email: 'coach@example.com',
    stats: { years: 6, alumni: 54, medals: 12 },
  },
  groups: [
    { id: 'g1', name: 'Foundations', description: 'New members — syntax, loops, arrays, basic math.' },
    { id: 'g2', name: 'Intermediate', description: 'Data structures, greedy, graphs, DP fundamentals.' },
    { id: 'g3', name: 'Advanced', description: 'ICPC / IOI track — advanced DP, flows, geometry, number theory.' },
  ],
  students: [
    { id: 's1', name: 'Aiden Cole', photo: '', groupId: 'g3', score: 2450, solved: 2, solvedList: ['p4', 'p5'], handle: 'aidenc' },
    { id: 's2', name: 'Maya Torres', photo: '', groupId: 'g3', score: 2180, solved: 1, solvedList: ['p4'], handle: 'maya_t' },
    { id: 's3', name: 'Liam Chen', photo: '', groupId: 'g2', score: 1540, solved: 0, solvedList: [], handle: 'liamc' },
    { id: 's4', name: 'Sofia Reyes', photo: '', groupId: 'g2', score: 1310, solved: 0, solvedList: [], handle: 'sofiar' },
    { id: 's5', name: 'Noah Park', photo: '', groupId: 'g1', score: 840, solved: 0, solvedList: [], handle: 'noahp' },
  ],
  contests: [
    {
      id: 'c1', name: 'Winter Qualifier 2026', date: '2026-01-18',
      leaderboard: [
        { studentId: 's1', rank: 1 },
        { studentId: 's2', rank: 2 },
        { studentId: 's3', rank: 3 },
        { studentId: 's4', rank: 4 },
        { studentId: 's5', rank: 5 },
      ],
    }
  ],
  problems: [
    { id: 'p1', title: 'Two Pointers Warm-up', link: 'https://codeforces.com/problemset', difficulty: 'Easy', category: 'Arrays', groupId: 'g1' },
    { id: 'p2', title: 'Binary Search on Answer', link: 'https://codeforces.com/problemset', difficulty: 'Medium', category: 'Binary Search', groupId: 'g2' },
    { id: 'p3', title: 'Shortest Path Variants', link: 'https://codeforces.com/problemset', difficulty: 'Medium', category: 'Graphs', groupId: 'g2' },
    { id: 'p4', title: 'Digit DP Practice', link: 'https://codeforces.com/problemset', difficulty: 'Hard', category: 'Dynamic Programming', groupId: 'g3' },
    { id: 'p5', title: 'Max-Flow Min-Cut Set', link: 'https://codeforces.com/problemset', difficulty: 'Hard', category: 'Flows', groupId: 'g3' },
  ],
};

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) { saveDataLocal(SEED); return structuredClone(SEED); }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Data load failed, falling back to seed', e);
    return structuredClone(SEED);
  }
}

function saveDataLocal(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

async function loadAppData() {
  return { data: loadData(), source: 'local-only', cloudError: null };
}

async function saveAppData(data) {
  saveDataLocal(data);
  return { synced: true };
}

function uid(prefix) {
  return prefix + '_' + Math.random().toString(36).slice(2, 9);
}

function groupName(data, groupId) {
  const g = data.groups.find(g => g.id === groupId);
  return g ? g.name : 'Unassigned';
}

function studentById(data, id) {
  return data.students.find(s => s.id === id);
}

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
}
