"use strict";
/* ---------- State ----------
   Progress always lives on the device (localStorage), as plain JSON: it is not encrypted there. With an account it is
   also backed up on the server, and only that copy is encrypted (account.js).
   XP, streak, hearts and gems are shared by all languages; st.courses[code] keeps what belongs to one language. */
const STORE = "opensprachfuchs-state";
// Hearts (issue #4, all halved): at most 5, one grows back every 40 minutes, the bonus chest gives 2.
const LESSONS_PER_UNIT = 10, MAX_HEARTS = 5, REGEN_MS = 40 * 60 * 1000, BONUS_HEARTS = 2;
const DEF = { gems: 20, freezes: 0, boostUntil: 0, history: {}, bestStreak: 0, badges: {}, perfect: 0, placementPassed: false, xp: 0, streak: 0,
  lastDay: null, day: null, dayLessons: 0, hearts: MAX_HEARTS, heartsTs: 0, course: "", courses: {}, lessons: 0, listenOffUntil: 0, speakOffUntil: 0,
  onboarded: false, friends: {}, dayReported: "", reportQueue: [], weeks: {}, weeksV: 0, bestWeeks: 0,
  settings: { sound: true, audio: true, hearts: true, listen: true, decay: true, speak: true, tr: true, scriptKeys: true, reminder: false, reminderTime: "19:00", updates: true, weekGoal: 4 } };
function fromSaved(saved) {
  const s = Object.assign(JSON.parse(JSON.stringify(DEF)), saved || {});
  s.settings = Object.assign({}, DEF.settings, (saved && saved.settings) || {});
  s.savedAt = s.savedAt || 0;
  s.hearts = Math.min(MAX_HEARTS, s.hearts); // saves from before the hearts were halved
  return s;
}
/* Two devices with the same key (or the app and the web app) can both change the progress before they meet the backup.
   Then neither copy may simply replace the other (issues #16, #17): the saves are merged, keeping the furthest progress.
   Objects are merged key by key, numbers keep the larger value, flags stay set, dates (YYYY-MM-DD) keep the later
   one, other text keeps the newer save's value unless it is empty, lists are joined. Settings, the report queue and
   the daily quests come whole from the newer save (the quests from the later day). */
const isDate = v => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);
function mergeValue(a, b) { // b belongs to the newer save
  if (a === undefined || a === null) return b;
  if (b === undefined || b === null) return a;
  if (Array.isArray(a) && Array.isArray(b)) {
    const out = [...b];
    for (const x of a) if (!out.some(y => JSON.stringify(y) === JSON.stringify(x))) out.push(x);
    return out;
  }
  if (typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
    const out = {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) out[k] = mergeValue(a[k], b[k]);
    return out;
  }
  if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
  if (typeof a === "boolean" && typeof b === "boolean") return a || b;
  if (isDate(a) && isDate(b)) return a > b ? a : b;
  return b === "" ? a : b;
}
function mergeSaves(x, y) {
  const [older, newer] = (x.savedAt || 0) > (y.savedAt || 0) ? [y, x] : [x, y];
  const m = mergeValue(older, newer);
  m.settings = Object.assign({}, older.settings, newer.settings);
  m.reportQueue = newer.reportQueue || [];
  m.kids = newer.kids || older.kids; // kids mode: the newer choice of the parents, not a mix
  const qo = older.quests, qn = newer.quests;
  m.quests = qo && qn && qo.day === qn.day ? mergeValue(qo, qn) : (qo && qn ? (qo.day > qn.day ? qo : qn) : qn || qo);
  if (m.quests && qo && qn && qo.day === qn.day) m.quests.ids = qn.ids;
  if (older.day !== newer.day) m.dayLessons = (older.day || "") > (newer.day || "") ? older.dayLessons : newer.dayLessons;
  // The streak belongs to its last learning day (issue #35): the larger number alone would bring a lost streak back.
  const [early, late] = (older.lastDay || "") > (newer.lastDay || "") ? [newer, older] : [older, newer];
  m.lastDay = late.lastDay || early.lastDay || null; m.streak = joinStreaks(early, late);
  mergeCuts(m, older, newer);
  const since = [older.since, newer.since].filter(Boolean).sort()[0]; // the start: the earlier day, not the later one
  if (since) m.since = since;
  // The fox (avatar.js): owned parts are joined, so nothing bought on one device gets lost; what the fox wears and the
  // background come whole from the save that changed the look last (avatar.at), on a tie from the newer save.
  const ao = older.avatar, an = newer.avatar;
  if (ao || an) {
    const look = !ao ? an : !an ? ao : (ao.at || 0) > (an.at || 0) ? ao : an;
    m.avatar = Object.assign({}, m.avatar, { owned: [...new Set([...((ao || {}).owned || []), ...((an || {}).owned || [])])],
      worn: Object.assign({}, look.worn || {}), bg: look.bg || "", at: Math.max((ao || {}).at || 0, (an || {}).at || 0) });
  }
  return m;
}
/** The streak of two saves, `late` with the later (or the same) lastDay. The earlier save's streak only counts on when
   the later one's streak reaches back to it (learned on every day in between); otherwise it was lost meanwhile. */
function joinStreaks(early, late) {
  const a = early.streak || 0, b = late.streak || 0;
  if (!late.lastDay) return Math.max(a, b);
  if (!early.lastDay) return b;
  const gap = Math.round((new Date(late.lastDay + "T00:00:00") - new Date(early.lastDay + "T00:00:00")) / 864e5);
  return b >= gap ? Math.max(b, a + gap) : b;
}
/* Take-backs (issue #36): the decay and "Zurücksetzen ab Einheit" lower progress, which the merge above would bring
   back from the other save. So each course notes, per unit, when it was taken back last (cuts[unit] = { at, was } for
   the decay, was = the lessons before it; { at, reset: true } for a reset) and when progress grew last (gainAt[unit];
   playedAt for any finished round in the course). The rule: a save never loses progress that the other save did not
   take back. A take-back wins in a unit unless the other save learned there after it (gainAt later), and a decay
   only takes back what it had: if the other save holds more lessons than `was`, they stay. A reset also takes back
   the unit's bonus station, medals, statistics and words; the words only if the other save played nothing since. */
const UNIT_FIELDS = ["progress", "bonus", "mastery", "unitStats"];
function mergeCuts(m, older, newer) {
  for (const code of Object.keys(m.courses || {})) {
    const a = (older.courses || {})[code], b = (newer.courses || {})[code], mc = m.courses[code];
    if (!a || !b || !(a.cuts || b.cuts)) continue;
    const cuts = {}, wordsFrom = {};
    for (const id of new Set([...Object.keys(a.cuts || {}), ...Object.keys(b.cuts || {})])) {
      const ca = (a.cuts || {})[id], cb = (b.cuts || {})[id];
      const [R, O, cut] = !cb || (ca && ca.at >= cb.at) ? [a, b, ca] : [b, a, cb]; // R took back last
      cuts[id] = Object.assign({}, cut);
      if (((O.gainAt || {})[id] || 0) > cut.at) continue; // learned there after the take-back: nothing of it is lost
      const fields = cut.reset ? UNIT_FIELDS : ((O.progress || {})[id] || 0) <= (cut.was || 0) ? ["progress"] : [];
      for (const f of fields) {
        const v = (R[f] || {})[id];
        mc[f] = mc[f] || {};
        if (v === undefined) delete mc[f][id]; else mc[f][id] = JSON.parse(JSON.stringify(v));
      }
      if (cut.reset && !((O.playedAt || 0) > cut.at)) wordsFrom[id] = R;
    }
    mc.cuts = cuts;
    if (!Object.keys(wordsFrom).length) continue;
    const unitOf = {};
    for (const u of unitsFor(code)) {
      for (const w of u.words) unitOf[w.id] = unitOf["w:" + w.id] = u.id;
      for (const s of u.sentences || []) unitOf["s:" + s.id] = u.id;
    }
    const from = key => wordsFrom[unitOf[key]];
    for (const f of ["srs", "seen"]) for (const key of Object.keys(mc[f] || {})) {
      const R = from(key);
      if (!R) continue;
      if ((R[f] || {})[key] === undefined) delete mc[f][key]; else mc[f][key] = JSON.parse(JSON.stringify(R[f][key]));
    }
    if (mc.mistakes) mc.mistakes = mc.mistakes.filter(key => !from(key) || (from(key).mistakes || []).includes(key));
  }
}
let st;
try { st = fromSaved(JSON.parse(localStorage.getItem(STORE))); } catch (e) { st = fromSaved(null); }
loadInstalledPacks();
setCourse(st.course);
// Writes st to localStorage unencrypted (the device's copy); the encrypted copy for the server is made in account.js.
function save() {
  st.savedAt = Date.now();
  try { localStorage.setItem(STORE, JSON.stringify(st)); } catch (e) {}
  scheduleBackup();
}

const cs = (code = CODE) => st.courses[code] || (st.courses[code] = { progress: {}, mistakes: [], lessonsV: LESSONS_V });
// Lessons per unit: 10 everywhere (4 before 2026-10-26 and since then 7 in A1, 4 elsewhere; see migrateLessons).
// Units that teach the signs of another script are shorter.
const SCRIPT_LESSONS = 6;
const lessonsOf = u => !u ? 0 : u.plan ? u.plan.length : u.script ? SCRIPT_LESSONS : LESSONS_PER_UNIT;
const lessonsTotal = code => unitsFor(code).reduce((a, u) => a + lessonsOf(u), 0);
/* Saves from before the longer units: a unit whose lessons were all done under the old count stays finished
   (and its bonus station stays as it was), so nobody loses progress or finds the next unit locked again.
   lessonsV 0/1: 4 lessons per unit (A1 with its station counted as done, as before); lessonsV 2: 7 in A1, 4 elsewhere.
   Runs once per course (lessonsV), also after a pull. */
const LESSONS_V = 3;
function migrateLessons() {
  for (const [code, c] of Object.entries(st.courses || {})) {
    const units = unitsFor(code);
    if (c.lessonsV >= LESSONS_V || !units.length) continue;
    c.progress = c.progress || {};
    for (const u of units) {
      const was = u.level === "A1" && c.lessonsV >= 2 ? 7 : 4, n = c.progress[u.id] || 0;
      if (n >= was && (c.lessonsV >= 2 || u.level !== "A1" || (c.bonus || {})[u.id])) c.progress[u.id] = lessonsOf(u);
    }
    c.lessonsV = LESSONS_V;
  }
}
migrateLessons();

const dayStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayStr(d); };
function syncDay() { if (st.day !== dayStr()) { st.day = dayStr(); st.dayLessons = 0; } }
/* Days without a finished round between the last learning day and today (0 = learned yesterday or today). */
function missedDays() {
  if (!st.lastDay) return 0;
  const a = new Date(st.lastDay + "T00:00:00"), b = new Date(dayStr() + "T00:00:00");
  return Math.max(0, Math.round((b - a) / 864e5) - 1);
}
// A streak survives missed days as long as there are enough streak freezes to cover them.
function shownStreak() {
  if (st.lastDay === dayStr() || st.lastDay === yesterday()) return st.streak;
  const m = missedDays();
  return m > 0 && m <= (st.freezes || 0) ? st.streak : 0;
}
/* The last day (yyyy-mm-dd) on which the streak still holds without learning: the day after the last learning day
   plus one day per streak freeze. The Android widget and reminder use it once the page is closed (issue #44). */
function streakUntil() {
  if (!st.lastDay) return "";
  const d = new Date(st.lastDay + "T00:00:00");
  d.setDate(d.getDate() + 1 + (st.freezes || 0));
  return dayStr(d);
}
/* ---------- Week streak ----------
   The streak the app shows counts weeks: a week counts once rounds were finished on at least weekGoal() days
   (Monday to Sunday, 1–7, default 4). Reached weeks are noted in st.weeks by their Monday, so changing the goal later
   does not rewrite the past, and merging two saves simply joins them. The daily streak (st.streak) keeps running
   underneath for the shared streaks with friends, the Android widget and the badges. */
const WEEK_GOAL = 4, WEEKDAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const weekGoal = () => Math.min(7, Math.max(1, Math.round(st.settings.weekGoal || WEEK_GOAL)));
function mondayOf(d = new Date()) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x; }
function weekDays(monday = mondayOf()) { return Array.from({ length: 7 }, (_, i) => { const d = new Date(monday); d.setDate(d.getDate() + i); return dayStr(d); }); }
const learnedOn = k => ((st.history || {})[k] || {}).lessons > 0;
const weekCount = (monday = mondayOf()) => weekDays(monday).filter(learnedOn).length;
/** Notes this week once its goal is reached; on the first start with week streaks also the past weeks from the history. */
function syncWeeks() {
  const w = st.weeks || (st.weeks = {});
  if (!st.weeksV) {
    for (const k of Object.keys(st.history || {})) {
      const m = mondayOf(new Date(k + "T00:00:00")), key = dayStr(m);
      if (!w[key] && weekCount(m) >= weekGoal()) w[key] = 1;
    }
    st.weeksV = 1;
  }
  const key = dayStr(mondayOf());
  if (!w[key] && weekCount() >= weekGoal()) w[key] = 1;
  st.bestWeeks = Math.max(st.bestWeeks || 0, weekStreak());
}
/** Weeks in a row with the goal reached. The running week only adds once reached; until Sunday it breaks nothing. */
function weekStreak() {
  const w = st.weeks || {}, mon = mondayOf();
  let n = w[dayStr(mon)] ? 1 : 0;
  for (let i = 1; i < 530; i++) { const m = new Date(mon); m.setDate(m.getDate() - 7 * i); if (w[dayStr(m)]) n++; else break; }
  return n;
}
function syncHearts() {
  if (st.hearts >= MAX_HEARTS) { st.hearts = MAX_HEARTS; return; }
  const n = Math.floor((Date.now() - st.heartsTs) / REGEN_MS);
  if (n > 0) { st.hearts = Math.min(MAX_HEARTS, st.hearts + n); st.heartsTs += n * REGEN_MS; }
}
function loseHeart() {
  if (!st.settings.hearts) return;
  syncHearts();
  if (st.hearts === MAX_HEARTS) st.heartsTs = Date.now();
  st.hearts = Math.max(0, st.hearts - 1); save();
}
const done = (id, code) => cs(code).progress[id] || 0;
// A unit opens when the one before is finished; one that was already started stays open (e.g. after the path was re-sorted).
// A unit is complete with all its lessons and its bonus station (games.js); only then the next one opens.
const unitComplete = i => done(UNITS[i].id) >= lessonsOf(UNITS[i]) && (C.quiz || bonusDone(UNITS[i].id));
const unitUnlocked = i => i === 0 || refreshing() || unitComplete(i - 1) || done(UNITS[i].id) > 0;
/* Levels (GER/CEFR): the path is shown one level at a time, picked in the tabs above it. */
const LEVEL_NAMES = { A1: "Einstieg", A2: "Grundlagen", B1: "Mittelstufe", B2: "Erweitert", C1: "Fachkundig", C2: "Profi" };
// Knowledge packs name their own stages.
const levelName = l => C.stages[l] || LEVEL_NAMES[l] || l;
const levelsOf = () => [...new Set(UNITS.map(u => u.level))];
// The level to show: the one picked in the tabs, otherwise the level of the first unfinished, open unit.
function shownLevel() {
  const levels = levelsOf();
  if (ui.level && levels.includes(ui.level)) return ui.level;
  if (refreshing()) return levels[0];
  const i = UNITS.findIndex((u, k) => unitUnlocked(k) && !unitComplete(k));
  return i >= 0 ? UNITS[i].level : levels[levels.length - 1] || "A1";
}
/* Spaced repetition for words (Leitner boxes): each correct answer moves a word to a longer interval,
   a wrong one sends it back to box 0. "Vokabeln üben" picks due words first. */
const SRS_DAYS = [0, 1, 2, 4, 8, 16, 32];
const srs = () => { const c = cs(); return c.srs || (c.srs = {}); };
function srsUpdate(key, ok) {
  if (!key || !key.startsWith("w:")) return;
  const all = srs(), e = all[key] || { box: 0, due: 0 }, now = Date.now();
  if (ok && e.due > now) return; // already scheduled ahead; a repeat in the same session doesn't count twice
  if (ok && all[key] && e.box > 0) bump(dayRec(), "reviews");
  e.box = ok ? Math.min(e.box + 1, SRS_DAYS.length - 1) : 0;
  e.due = now + (ok ? SRS_DAYS[e.box] * 864e5 : 0);
  all[key] = e;
}
const openUnits = () => UNITS.filter((u, i) => unitUnlocked(i) && (refreshing() || done(u.id) > 0 || i === 0));
function dueWords() { const all = srs(), now = Date.now(); return openUnits().flatMap(u => u.words).filter(w => { const e = all["w:" + w.id]; return e && e.due <= now; }); }
/* Statistics: one record per day (all courses) and right/wrong counts per unit (per course). */
function dayRec(d = dayStr()) { const h = st.history || (st.history = {}); return h[d] || (h[d] = { xp: 0, lessons: 0, right: 0, wrong: 0 }); }
const bump = (rec, k, n = 1) => { rec[k] = (rec[k] || 0) + n; };
const best = (rec, k, v) => { rec[k] = Math.max(rec[k] || 0, v); };
function trackAnswer(ex, ok) {
  const r = dayRec(); if (ok) r.right++; else r.wrong++;
  const uid = ex.type === "match" ? KEY_UNIT["w:" + ex.pairs[0].id] : KEY_UNIT[ex.key];
  if (!uid) return;
  const c = cs(), us = c.unitStats || (c.unitStats = {}), e = us[uid] || (us[uid] = { r: 0, w: 0 });
  if (ok) e.r++; else e.w++;
}
/** The day the player started (YYYY-MM-DD, "" if unknown), for the anniversary (season.js): the first day in the history or
   the day the key was made. st.since keeps it once old days leave the history. Days before the app existed come from a wrong clock. */
function startDay() {
  return [st.since, st.keyCreated, ...Object.keys(st.history || {})].filter(k => isDate(k) && k >= "2026-10-01").sort()[0] || "";
}
function pruneHistory() {
  const since = startDay();
  if (since) st.since = since;
  const keys = Object.keys(st.history || {}).sort();
  for (const k of keys.slice(0, Math.max(0, keys.length - 400))) delete st.history[k];
}
const unitsDone = code => unitsFor(code).filter(u => done(u.id, code) >= lessonsOf(u)).length;
const sureWords = code => Object.values((st.courses[code] || {}).srs || {}).filter(e => e.box >= 3).length;
// Knowledge packs count for rounds, days and XP, but not where words or languages are counted. st.courses[code].quiz
// remembers it for courses whose pack is not on this device.
const isLanguage = code => !((COURSES[code] || {}).quiz || (st.courses[code] || {}).quiz);
const languages = () => Object.keys(COURSES).filter(isLanguage);
const sumWords = f => Object.keys(st.courses || {}).filter(isLanguage).reduce((a, c) => a + f(st.courses[c], c), 0);
const sumCourses = f => Object.keys(st.courses || {}).reduce((a, c) => a + f(st.courses[c], c), 0);
const learnedDays = () => Object.keys(st.history || {}).filter(learnedOn);
const bestDay = key => Object.values(st.history || {}).reduce((a, r) => Math.max(a, r[key] || 0), 0);
const mainCourses = () => Object.keys(COURSES).filter(c => COURSES[c].group === "main"); // dialects are much shorter
const goldLevel = code => {
  const m = (st.courses[code] || {}).mastery || {}, units = unitsFor(code).filter(u => !u.script);
  return [...new Set(units.map(u => u.level))].some(l => units.filter(u => u.level === l).every(u => m[u.id] >= 3));
};
const allTalks = code => { const d = (st.courses[code] || {}).dialogs || {}, all = COURSES[code].dialogs; return all.length > 0 && all.every(x => d[x.id]); };
const allSigns = code => { const units = unitsFor(code).filter(u => u.script); return units.length > 0 && units.every(u => done(u.id, code) >= lessonsOf(u)); };
const fullYear = () => { const s = startDay(); return !!s && `${+s.slice(0, 4) + 1}${s.slice(4)}` <= dayStr(); };
const BADGES = [
  { id: "first", em: "🎉", name: "Erste Lektion", desc: "Die erste Lektion geschafft.", test: () => st.lessons >= 1 },
  { id: "streak3", em: "🔥", name: "3 Tage am Stück", desc: "Drei Tage in Folge gelernt.", test: () => st.bestStreak >= 3 },
  { id: "streak7", em: "🔥", name: "Eine Woche dabei", desc: "Sieben Tage in Folge gelernt.", test: () => st.bestStreak >= 7 },
  { id: "streak30", em: "🏅", name: "30-Tage-Serie", desc: "Einen Monat lang jeden Tag gelernt.", test: () => st.bestStreak >= 30 },
  { id: "unit1", em: "🏁", name: "Erste Einheit", desc: "Eine Einheit komplett abgeschlossen.", test: () => Object.keys(COURSES).some(c => unitsDone(c) >= 1) },
  { id: "a1", em: "🎓", name: "A1 geschafft", desc: "Alle A1-Einheiten einer Sprache abgeschlossen.",
    test: () => languages().some(c => unitsFor(c).filter(u => u.level === "A1").every(u => done(u.id, c) >= lessonsOf(u))) },
  { id: "perfect10", em: "💎", name: "Zehnmal fehlerfrei", desc: "Zehn Lektionen ohne einen Fehler.", test: () => (st.perfect || 0) >= 10 },
  { id: "xp500", em: "⚡", name: "500 XP", desc: "500 Erfahrungspunkte gesammelt.", test: () => st.xp >= 500 },
  { id: "xp2000", em: "⚡", name: "2.000 XP", desc: "2.000 Erfahrungspunkte gesammelt.", test: () => st.xp >= 2000 },
  { id: "words50", em: "📚", name: "50 Wörter sicher", desc: "50 Vokabeln auf Lernstufe 3 oder höher.", test: () => languages().reduce((a, c) => a + sureWords(c), 0) >= 50 },
  { id: "polyglot", em: "🌍", name: "Sprachentdecker", desc: "In drei Sprachen eine Lektion geschafft.", test: () => Object.keys(st.courses).filter(c => isLanguage(c) && courseDone(c) >= 1).length >= 3 },
  { id: "placement", em: "🚀", name: "Überflieger", desc: "Einen Einstufungstest bestanden.", test: () => !!st.placementPassed },
  { id: "gold", em: "🥇", name: "Goldmeister", desc: "Eine Einheit auf Gold gemeistert.", test: () => Object.values(st.courses).some(c => Object.values(c.mastery || {}).some(v => v >= 3)) },
  { id: "talk", em: "💬", name: "Gesprächig", desc: "Ein Gespräch zu Ende geführt.", test: () => Object.values(st.courses).some(c => Object.keys(c.dialogs || {}).length > 0) },
  { id: "rounds10", em: "🏃", name: "Dauerläufer", desc: "Zehn Runden an einem Tag abgeschlossen.", test: () => bestDay("lessons") >= 10 },
  { id: "perfect5", em: "🎯", name: "Volltreffer", desc: "Fünf fehlerfreie Lektionen an einem Tag.", test: () => bestDay("perfect") >= 5 },
  { id: "reviews50", em: "🧹", name: "Auffrischer", desc: "50 fällige Vokabeln an einem Tag wiederholt.", test: () => bestDay("reviews") >= 50 },
  { id: "listen25", em: "👂", name: "Gutes Gehör", desc: "25 Hörübungen an einem Tag richtig.", test: () => bestDay("listenRight") >= 25 },
  { id: "blitz25", em: "⏱️", name: "Blitzschnell", desc: "25 Punkte in einer Blitzrunde.", test: () => Object.values(st.courses).some(c => (c.blitzBest || 0) >= 25) },
  { id: "days100", em: "🌳", name: "100 Lerntage", desc: "An 100 Tagen gelernt, Pausen sind erlaubt.", test: () => learnedDays().length >= 100 },
  { id: "year", em: "🎂", name: "Ein Jahr dabei", desc: "Vor einem Jahr mit dem Lernen angefangen.", test: fullYear },
  { id: "festive", em: "🎊", name: "Festtagsfuchs", desc: "An drei verschiedenen Festtagen gelernt.",
    test: () => new Set(learnedDays().map(k => seasonOn(new Date(k + "T00:00:00"))).filter(Boolean)).size >= 3 },
  { id: "memory100", em: "🐘", name: "Elefantengedächtnis", desc: "100 Vokabeln auf der höchsten Lernstufe.",
    test: () => sumWords(c => Object.values(c.srs || {}).filter(e => e.box >= SRS_DAYS.length - 1).length) >= 100 },
  { id: "goldlevel", em: "🏆", name: "Goldene Stufe", desc: "Alle Einheiten einer Stufe auf Gold, in einer Hauptsprache.", test: () => mainCourses().some(goldLevel) },
  { id: "alltalks", em: "🎭", name: "Redegewandt", desc: "Alle Gespräche einer Hauptsprache geführt.", test: () => mainCourses().some(allTalks) },
  { id: "polyglot6", em: "🧳", name: "Weltenbummler", desc: "In sechs Sprachen eine Lektion geschafft.", test: () => Object.keys(st.courses).filter(c => isLanguage(c) && courseDone(c) >= 1).length >= 6 },
  { id: "script", em: "🔤", name: "Schriftkundig", desc: "Alle Schrift-Einheiten einer Sprache abgeschlossen.", test: () => Object.keys(COURSES).some(allSigns) },
  { id: "dialect", em: "🥨", name: "Mundart", desc: "Eine Lektion in einem Dialekt geschafft.", test: () => Object.keys(COURSES).some(c => COURSES[c].group === "dialects" && courseDone(c) >= 1) },
  { id: "wardrobe10", em: "👒", name: "Voller Kleiderschrank", desc: "Zehn Teile für den Fuchs gesammelt.", test: () => ((st.avatar || {}).owned || []).length >= 10 },
];
/* Badges the progress already covers are noted without gems at the start and after signing in; finish() pays for new ones. */
function checkBadges() {
  st.badges = st.badges || {};
  const fresh = BADGES.filter(b => !st.badges[b.id] && b.test());
  for (const b of fresh) st.badges[b.id] = dayStr();
  return fresh;
}
/* Long-term milestones: each series has fixed steps; with `every` it goes on in steps of that size after the last one
   (which has to be a multiple of it), so it never ends. st.miles[id] keeps the highest step reached, also when the value
   drops later (words, reset), and merging two saves keeps the larger one. A series without an entry (older save, new
   series) is first brought up to date without a reward, otherwise all steps of the past would be paid out at once. */
const MILE_GEMS = 25;
const MILES = [
  { id: "xp", em: "⚡", name: "Erfahrung", unit: "XP", steps: [5000, 10000, 25000, 50000, 100000], every: 50000, value: () => st.xp || 0 },
  { id: "rounds", em: "🌲", name: "Ausdauer", unit: "Runden", steps: [100, 250, 500, 1000], every: 500, value: () => st.lessons || 0 },
  { id: "words", em: "📚", name: "Wortschatz", unit: "sichere Wörter", steps: [100, 250, 500, 1000], every: 500, value: () => sumWords((c, code) => sureWords(code)) },
  { id: "days", em: "🔥", name: "Lange Serie", unit: "Tage am Stück", steps: [50, 100, 200, 365], every: 365, value: () => st.bestStreak || 0 },
  { id: "weeks", em: "📅", name: "Wochenziele", unit: "Wochen mit erreichtem Ziel", steps: [10, 26, 52], every: 52, value: () => Object.keys(st.weeks || {}).length },
  { id: "perfect", em: "💎", name: "Fehlerfrei", unit: "fehlerfreie Lektionen", steps: [25, 50, 100, 250, 500], every: 250, value: () => st.perfect || 0 },
  { id: "gold", em: "🥇", name: "Goldsammler", unit: "Einheiten auf Gold", steps: [5, 10, 25, 50, 100], every: 50, value: () => sumCourses(c => Object.values(c.mastery || {}).filter(v => v >= 3).length) },
  { id: "talks", em: "💬", name: "Plaudertasche", unit: "verschiedene Gespräche", steps: [5, 10, 20, 40], every: 20, value: () => sumCourses(c => Object.keys(c.dialogs || {}).length) },
];
const mileReached = (m, v) => v >= m.steps[m.steps.length - 1] ? Math.floor(v / m.every) * m.every : m.steps.filter(s => s <= v).pop() || 0;
const mileNext = (m, v) => m.steps.find(s => s > v) || (Math.floor(v / m.every) + 1) * m.every;
const mileText = (m, n) => `${n.toLocaleString("de-DE")} ${m.unit}`;
/** Notes newly reached steps and returns them (at most one per series, the highest). */
function checkMiles() {
  const saved = st.miles || (st.miles = {}), fresh = [];
  for (const m of MILES) {
    const n = mileReached(m, m.value()), old = saved[m.id];
    if (old !== undefined && n > old) fresh.push({ id: m.id, em: m.em, text: mileText(m, n) });
    saved[m.id] = Math.max(old || 0, n);
  }
  return fresh;
}
/* Resets the current course from unit `from` on: lesson progress, word stages, open mistakes, the bonus stations,
   the mastery medals and the unit statistics. */
function resetCourseFrom(from) {
  const c = cs(), ids = new Set(UNITS.slice(from).map(u => u.id));
  for (const id of ids) delete c.progress[id];
  const inReset = key => ids.has(KEY_UNIT[key]);
  for (const key of Object.keys(c.srs || {})) if (inReset(key)) delete c.srs[key];
  c.mistakes = (c.mistakes || []).filter(key => !inReset(key));
  for (const id of ids) { if (c.unitStats) delete c.unitStats[id]; if (c.bonus) delete c.bonus[id]; if (c.mastery) delete c.mastery[id]; }
  for (const u of UNITS.slice(from)) for (const w of u.words) if (c.seen) delete c.seen[w.id];
  const cuts = c.cuts || (c.cuts = {}), now = Date.now();
  for (const id of ids) cuts[id] = { at: now, reset: true }; // so that merging with another save keeps the reset (mergeCuts)
  save();
}
/* Practising a language keeps it fresh. Every full 14 days without a finished round in a started language
   move it back one lesson (one circle on the path), taken from the furthest lesson reached. */
const DECAY_DAYS = 14, DAY_MS = 864e5;
function applyDecay(now = Date.now()) {
  const notes = [];
  if (st.settings.decay === false) return notes;
  for (const code of Object.keys(COURSES)) {
    const c = st.courses[code];
    if (c && c.mode === "refresh") continue; // the path rests, nothing is forgotten there
    if (!c || !Object.values(c.progress || {}).some(v => v > 0)) continue;
    if (!c.last) { c.last = now; continue; } // saves from before this feature start counting today
    const steps = Math.floor((now - c.last) / (DECAY_DAYS * DAY_MS));
    if (steps < 1) continue;
    const days = Math.floor((now - c.last) / DAY_MS), units = unitsFor(code);
    let lost = 0;
    for (let k = 0; k < steps; k++) {
      let i = units.length - 1;
      while (i >= 0 && !(c.progress[units[i].id] > 0)) i--;
      if (i < 0) break;
      // Noted for merging (mergeCuts): `was` stays the count before the first decay since the unit last grew.
      const id = units[i].id, cuts = c.cuts || (c.cuts = {}), old = cuts[id];
      const was = old && !old.reset && ((c.gainAt || {})[id] || 0) < old.at ? Math.max(old.was || 0, c.progress[id]) : c.progress[id];
      cuts[id] = { at: now, was };
      c.progress[id]--; lost++;
    }
    c.last += steps * DECAY_DAYS * DAY_MS;
    if (lost) notes.push({ code, lost, days });
  }
  if (notes.length) save();
  return notes;
}
/* Daily quests: three goals a day, picked once per day and the same on every device. Each pays out when met;
   all three open a bonus chest. Progress is read from today's record in st.history. */
const QUESTS = [
  { id: "right20", text: "20 richtige Antworten", goal: 20, key: "right" },
  { id: "right40", text: "40 richtige Antworten", goal: 40, key: "right" },
  { id: "lessons2", text: "2 Runden abschließen", goal: 2, key: "lessons" },
  { id: "perfect1", text: "1 Lektion fehlerfrei", goal: 1, key: "perfect" },
  { id: "reviews5", text: "5 fällige Vokabeln wiederholen", goal: 5, key: "reviews", when: () => dueWords().length >= 5 },
  { id: "listen5", text: "5 Hörübungen richtig", goal: 5, key: "listenRight", when: () => canListen() },
  { id: "blitz10", text: "Blitzrunde mit 10 Punkten", goal: 10, key: "blitzBest", when: () => !C.quiz },
  { id: "combo8", text: "8 richtige Antworten in Folge", goal: 8, key: "combo" },
  { id: "xp50", text: "50 XP sammeln", goal: 50, key: "xp" },
];
function seeded(seed) { let h = 2166136261; for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296); }
function todaysQuests() {
  const day = dayStr();
  if (!st.quests || st.quests.day !== day) {
    const rnd = seeded(day), pool = QUESTS.filter(q => !q.when || q.when()), ids = [];
    while (ids.length < 3 && pool.length) { const q = pool.splice(Math.floor(rnd() * pool.length), 1)[0]; if (!ids.some(id => id.slice(0, 5) === q.id.slice(0, 5))) ids.push(q.id); }
    st.quests = { day, ids, claimed: [], bonus: false };
    save(); // once a day: otherwise the picked quests stay in memory only and are missing from the backup
  }
  return st.quests.ids.map(id => QUESTS.find(q => q.id === id)).filter(Boolean);
}
const questValue = q => dayRec()[q.key] || 0;
function giveHearts(n) { if (!st.settings.hearts) return 0; syncHearts(); const b = st.hearts; st.hearts = Math.min(MAX_HEARTS, st.hearts + n); if (st.hearts === MAX_HEARTS) st.heartsTs = 0; return st.hearts - b; }
function claimQuests() {
  const msgs = [], qs = todaysQuests();
  for (const q of qs) {
    if (st.quests.claimed.includes(q.id) || questValue(q) < q.goal) continue;
    st.quests.claimed.push(q.id);
    st.xp += 10; bump(dayRec(), "xp", 10); st.gems = (st.gems || 0) + 5;
    msgs.push(`✅ Tagesaufgabe „${q.text}“: +10 XP, +5 💎`);
  }
  if (!st.quests.bonus && qs.length && st.quests.claimed.length >= qs.length) {
    st.quests.bonus = true;
    const h = giveHearts(BONUS_HEARTS);
    st.xp += 20; bump(dayRec(), "xp", 20); st.gems = (st.gems || 0) + 15;
    msgs.push(`🎁 Alle Tagesaufgaben geschafft: +20 XP, +15 💎${h ? ` und +${h} ${h === 1 ? "Herz" : "Herzen"}` : ""}`);
  }
  return msgs;
}
/* Shop: gems buy small helps. Each item says whether it can be bought right now. */
const MAX_FREEZES = 2, BOOST_MS = 15 * 60 * 1000;
function shopItems() {
  const now = Date.now(), c = cs(), started = Object.values(c.progress || {}).some(v => v > 0);
  const boostLeft = Math.ceil(((st.boostUntil || 0) - now) / 60000);
  return [
    { id: "freeze", em: "🧊", name: "Serienschutz", price: 50, desc: "Rettet deine Serie, wenn du einen Tag nicht lernst.",
      note: `Vorrat: ${st.freezes || 0} von ${MAX_FREEZES}`, can: (st.freezes || 0) < MAX_FREEZES, buy: () => { st.freezes = (st.freezes || 0) + 1; } },
    { id: "hearts", em: "❤️", name: "Herzen auffüllen", price: 30, desc: `Sofort alle ${MAX_HEARTS} Herzen.`,
      note: st.settings.hearts ? `Gerade: ${st.hearts} von ${MAX_HEARTS}` : "Herzen sind ausgeschaltet", can: st.settings.hearts && st.hearts < MAX_HEARTS,
      buy: () => { st.hearts = MAX_HEARTS; st.heartsTs = 0; } },
    { id: "boost", em: "⚡", name: "Doppel-XP", price: 40, desc: "Alle Runden der nächsten 15 Minuten zählen doppelt.",
      note: boostLeft > 0 ? `Aktiv, noch ${boostLeft} Min.` : "", can: boostLeft <= 0, buy: () => { st.boostUntil = Date.now() + BOOST_MS; } },
    { id: "pause", em: "🏖️", name: `Pausenschutz für ${C.name}`, price: 40, desc: `${DECAY_DAYS} Tage mehr, bevor es in ${C.name} wegen einer Pause zurückgeht.`,
      note: !started ? "Erst nach der ersten Lektion möglich" : st.settings.decay === false ? "Rückstufung ist ausgeschaltet"
        : (c.last || now) > now ? `Schutz ist aktiv, noch ${Math.ceil((c.last - now) / DAY_MS)} Tage` : "",
      can: started && st.settings.decay !== false && (c.last || now) <= now, buy: () => { const k = cs(); k.last = (k.last || Date.now()) + DECAY_DAYS * DAY_MS; } },
  ];
}
function buy(id) {
  const it = shopItems().find(x => x.id === id);
  if (!it || !it.can || (st.gems || 0) < it.price) return false;
  st.gems -= it.price; it.buy(); save();
  ui.shopMsg = `${it.name} gekauft.`;
  return true;
}
/** The next step on the path: a lesson, or the mini game of the first open unit that is not complete yet. */
function nextStep() {
  const i = UNITS.findIndex((u, k) => unitUnlocked(k) && !unitComplete(k));
  if (i < 0) return null;
  const d = done(UNITS[i].id);
  return d < lessonsOf(UNITS[i]) ? { kind: "lesson", u: i, l: d } : { kind: "bonus", u: i };
}
const unitDue = u => { const all = srs(), now = Date.now(); return u.words.filter(w => { const e = all["w:" + w.id]; return e && e.due <= now; }); };
const unitLearned = u => { const all = srs(); return u.words.filter(w => (all["w:" + w.id] || {}).box >= 1).length; };
/* The strength of a word in memory, 0 (new) to 5 (sure): from its Leitner box; a due word has faded one step. */
function memLevel(w) {
  const e = srs()["w:" + w.id];
  if (!e) return wordKnown(w) ? 1 : 0;
  const l = Math.min(5, e.box + 1);
  return e.box > 0 && e.due <= Date.now() ? l - 1 : l;
}
const courseDone = code => unitsFor(code).reduce((a, u) => a + Math.min(done(u.id, code), lessonsOf(u)), 0);
