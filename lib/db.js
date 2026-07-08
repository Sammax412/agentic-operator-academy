import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.join(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new Database(path.join(DATA_DIR, 'academy.db'));
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS progress (
    subunit_id   TEXT PRIMARY KEY,
    read_done    INTEGER NOT NULL DEFAULT 0,
    quiz_score   REAL,
    practice_done TEXT NOT NULL DEFAULT '[]',
    completed    INTEGER NOT NULL DEFAULT 0,
    completed_at TEXT
  );

  -- one row per calendar day with any learning activity; powers streaks
  CREATE TABLE IF NOT EXISTS activity_log (
    day TEXT PRIMARY KEY
  );
`);

function logActivityToday() {
  const day = new Date().toISOString().slice(0, 10);
  db.prepare('INSERT OR IGNORE INTO activity_log (day) VALUES (?)').run(day);
}

export function getAllProgress() {
  const rows = db.prepare('SELECT * FROM progress').all();
  const map = {};
  for (const row of rows) {
    map[row.subunit_id] = { ...row, practice_done: JSON.parse(row.practice_done) };
  }
  return map;
}

export function getProgress(subunitId) {
  const row = db.prepare('SELECT * FROM progress WHERE subunit_id = ?').get(subunitId);
  if (!row) return { subunit_id: subunitId, read_done: 0, quiz_score: null, practice_done: [], completed: 0, completed_at: null };
  return { ...row, practice_done: JSON.parse(row.practice_done) };
}

function upsert(subunitId, fields) {
  const current = getProgress(subunitId);
  const next = { ...current, ...fields };
  db.prepare(`
    INSERT INTO progress (subunit_id, read_done, quiz_score, practice_done, completed, completed_at)
    VALUES (@subunit_id, @read_done, @quiz_score, @practice_done, @completed, @completed_at)
    ON CONFLICT(subunit_id) DO UPDATE SET
      read_done = @read_done, quiz_score = @quiz_score, practice_done = @practice_done,
      completed = @completed, completed_at = @completed_at
  `).run({ ...next, practice_done: JSON.stringify(next.practice_done) });
  logActivityToday();
  return next;
}

export function setReadDone(subunitId, done) {
  return upsert(subunitId, { read_done: done ? 1 : 0 });
}

export function togglePracticeItem(subunitId, index) {
  const { practice_done } = getProgress(subunitId);
  const set = new Set(practice_done);
  set.has(index) ? set.delete(index) : set.add(index);
  return upsert(subunitId, { practice_done: [...set].sort((a, b) => a - b) });
}

// A subunit is complete when the read is done and every practice item is checked.
// (Quiz gating arrives with the quiz engine in session 2.)
export function recomputeCompletion(subunitId, practiceCount) {
  const p = getProgress(subunitId);
  const complete = p.read_done === 1 && p.practice_done.length >= practiceCount;
  return upsert(subunitId, {
    completed: complete ? 1 : 0,
    completed_at: complete ? (p.completed_at ?? new Date().toISOString()) : null,
  });
}

export function getStreak() {
  const days = db.prepare('SELECT day FROM activity_log ORDER BY day DESC').all().map(r => r.day);
  if (days.length === 0) return 0;
  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  // streak survives if the most recent activity was today or yesterday
  if (days[0] !== today && days[0] !== yesterday) return 0;
  let streak = 1;
  for (let i = 1; i < days.length; i++) {
    const prev = new Date(days[i - 1] + 'T00:00:00Z').getTime();
    const cur = new Date(days[i] + 'T00:00:00Z').getTime();
    if (prev - cur === 86400000) streak++;
    else break;
  }
  return streak;
}
