"use strict";
/* ---------- Language packs ----------
   Every language is a JSON pack (format: packs/README.md). The app ships without any; the player downloads
   the languages they want from the backend, and they stay on the device. COURSES holds the installed packs. */
const PACK_KEY = code => `opensprachfuchs-pack-${code}`, PACKS_KEY = "opensprachfuchs-packs";
let COURSES = {};          // code -> installed course
let PACK_SHA = {};         // code -> sha256 of the installed pack (from the index it was downloaded with)
let PACK_INDEX = null;     // the backend's packs/index.json once fetched: { packs: [{ code, name, sha256, ... }] }
const packs = { busy: "", error: "", loading: false };

const list = v => Array.isArray(v) ? v : [v];
/* Format 2 (packs/README.md) adds dialects: group, noTyping, noListen, speech (another tag for the speech output),
   spellings (the alternatives in t are spellings) and tr (a transcription under the text).
   Format 3 adds languages in another script: script (name, keys, fold), units with script: true that teach the signs,
   and sign on the words of such a unit.
   Format 4 adds packs that teach a subject instead of a language (kind "knowledge", quiz.js). */
const PACK_FORMAT = 4;
const PACK_GROUPS = [{ id: "main", title: "Sprachen" }, { id: "dialects", title: "Dialekte" }, { id: "knowledge", title: "Wissen" }];
const groupOf = p => PACK_GROUPS.some(g => g.id === p.group) ? p.group : "main";
/** Index entries (or courses) sorted into PACK_GROUPS; groups without packs are left out. */
const packGroups = entries => PACK_GROUPS.map(g => Object.assign({}, g, { packs: entries.filter(p => groupOf(p) === g.id) })).filter(g => g.packs.length);
// Languages written from right to left; the pack needs no field for it, its voice tag says enough.
const RTL_LANGS = ["ar", "he", "fa", "ur"];
/* The lessons of a knowledge unit, each with the indexes of its cards or official questions: first the cards in
   portions, then all questions. Fixed by the pack, because progress counts lessons. */
const QUIZ_CARDS = 4, QUIZ_QUESTIONS = 10;
function quizPlan(u) {
  const parts = (n, size) => { const k = Math.ceil(n / size), all = [...Array(n).keys()]; return Array.from({ length: k }, (_, i) => all.slice(Math.round(i * n / k), Math.round((i + 1) * n / k))); };
  return [...parts(u.cards.length, QUIZ_CARDS).map(cards => ({ name: "Lernen", cards })),
    ...parts(u.questions.length, QUIZ_QUESTIONS).map(questions => ({ name: "Prüfungsfragen", questions }))];
}
const quizUnit = u => Object.assign({}, u, { plan: quizPlan(u), sentences: [],
  words: u.questions.map(q => ({ id: q.id, t: q.a[0], de: q.q, a: q.a, no: q.no || 0, pic: q.pic || "", card: q.card || "" })) });
function courseFromPack(p) {
  const quiz = p.kind === "knowledge";
  return { code: p.short, name: p.name, rtl: RTL_LANGS.includes(String(p.voice).split("-")[0]), voice: p.voice, speech: p.speech || p.voice, c: p.color, note: p.note, art: new RegExp(p.articles || "(?!)", "i"),
    script: p.script || null, group: groupOf(p), noTyping: quiz || !!p.noTyping, noListen: quiz || !!p.noListen, spellings: !!p.spellings,
    quiz, stages: p.stages || {}, exams: p.exams || [], pics: p.pics || {}, source: p.source || "",
    skip: p.gapSkip || [], gloss: p.glossary || {}, glossDe: p.glossaryDe || {}, units: quiz ? p.units.map(quizUnit) : p.units, dialogs: p.dialogs || [], dialogGroups: p.dialogGroups || {}, stories: p.stories || [] };
}
function validPack(p) {
  return p && Number.isInteger(p.format) && p.format >= 1 && p.format <= PACK_FORMAT && /^[a-z]{2,3}$/.test(p.code) && Array.isArray(p.units) && p.units.length > 0
    && p.units.every(u => u.id && (p.kind === "knowledge" ? Array.isArray(u.cards) && Array.isArray(u.questions) : Array.isArray(u.words) && Array.isArray(u.sentences)));
}
function storePacks() {
  try { localStorage.setItem(PACKS_KEY, JSON.stringify(PACK_SHA)); } catch (e) {}
}
function loadInstalledPacks() {
  COURSES = {}; PACK_SHA = {};
  let shas = {};
  try { shas = JSON.parse(localStorage.getItem(PACKS_KEY)) || {}; } catch (e) {}
  for (const [code, sha] of Object.entries(shas)) {
    try {
      const p = JSON.parse(localStorage.getItem(PACK_KEY(code)));
      if (validPack(p)) { COURSES[code] = courseFromPack(p); PACK_SHA[code] = sha; }
    } catch (e) {}
  }
}
/** Adds a downloaded pack (text as served) to the device. Returns false if it is not a usable pack. */
function installPack(text, sha256) {
  let p;
  try { p = JSON.parse(text); } catch (e) { return false; }
  if (!validPack(p)) return false;
  try { localStorage.setItem(PACK_KEY(p.code), text); } catch (e) { return false; }
  COURSES[p.code] = courseFromPack(p); PACK_SHA[p.code] = sha256 || "";
  storePacks();
  return true;
}
function removePack(code) {
  try { localStorage.removeItem(PACK_KEY(code)); } catch (e) {}
  delete COURSES[code]; delete PACK_SHA[code];
  storePacks();
}
/* The packs come from the backend. The Android app also carries a copy of every main language (assets/packs/, made at
   build time by tools/packs.mjs bundle), so those can be installed without internet; only updates need the backend.
   Dialects are left out of the APK and come from the backend. */
const LOCAL_PACKS = "packs/";
async function loadIndex(base) {
  const r = await fetchTimeout(base + "index.json", { cache: "no-store" }, 6000);
  if (!r.ok) throw new Error("index " + r.status);
  const idx = await r.json();
  if (!idx || !Array.isArray(idx.packs)) throw new Error("index");
  // Format-2 packs stand in their own list, which apps up to 0.1.6 do not read; packs of a later format are skipped.
  idx.packs = idx.packs.concat(Array.isArray(idx.packs2) ? idx.packs2 : []).filter(p => p && (p.format || 1) <= PACK_FORMAT);
  return Object.assign(idx, { base });
}
async function fetchPackIndex() {
  try { PACK_INDEX = await loadIndex(BACKEND + "packs/"); PACK_INDEX.remote = true; }
  catch (e) {
    if (PACK_INDEX && PACK_INDEX.remote) return PACK_INDEX;
    PACK_INDEX = await loadIndex(LOCAL_PACKS); // throws when neither is reachable
  }
  return PACK_INDEX;
}
/** SHA-256 of a text as lower-case hex, like tools/packs.mjs writes it into the index. "" without Web Crypto. */
async function sha256Hex(text) {
  if (!(typeof crypto === "object" && crypto.subtle)) return "";
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
  return Array.from(d, b => b.toString(16).padStart(2, "0")).join("");
}
/** Downloads (or updates) one language. Renders progress through `packs.busy` / `packs.error`. A pack is only installed
   when its text has the checksum of the index (issue #48): a damaged or outdated copy (e.g. from a cache) is refused. */
async function downloadPack(code) {
  packs.busy = code; packs.error = ""; render();
  try {
    if (!PACK_INDEX) await fetchPackIndex();
    const entry = PACK_INDEX.packs.find(p => p.code === code);
    const r = await fetchTimeout(PACK_INDEX.base + `${code}.json`, { cache: "no-store" });
    if (!entry || !r.ok) throw new Error("pack");
    const text = await r.text();
    if (!entry.sha256 || (await sha256Hex(text)) !== entry.sha256) {
      packs.busy = ""; packs.error = "Das Paket kam nicht vollständig oder nicht in der neuesten Fassung an und wurde nicht installiert. Bitte versuch es in ein paar Minuten noch einmal.";
      render(); return;
    }
    if (!installPack(text, entry.sha256)) throw new Error("pack");
    if (!COURSES[st.course]) st.course = code;
    if (CODE === code || st.course === code || !UNITS.length) { setCourse(st.course); checkVoice(); } // st.course: the language of a save adopted before its pack was here
    save();
  } catch (e) { packs.error = "Das Laden hat nicht geklappt. Bitte versuch es noch einmal."; }
  packs.busy = ""; render();
}
/** Installed languages with a newer pack on the backend. */
const packUpdates = () => PACK_INDEX && PACK_INDEX.remote ? PACK_INDEX.packs.filter(p => COURSES[p.code] && PACK_SHA[p.code] !== p.sha256).map(p => p.code) : [];
async function checkPackUpdates() {
  try { await fetchPackIndex(); } catch (e) { return; }
  // A language the saved progress uses but this device lacks (e.g. after signing in with a key) is fetched right away.
  // (Progress is checked on the saved values: courseDone() counts only units of installed packs and is 0 here.)
  const used = code => code === st.course || !!(st.courses[code] || {}).mode || Object.values((st.courses[code] || {}).progress || {}).some(v => v > 0);
  for (const code of Object.keys(st.courses)) if (!COURSES[code] && PACK_INDEX.packs.some(p => p.code === code) && used(code)) await downloadPack(code);
  if (view === "home" && !ui.modal) render();
}

/* ---------- The active course ----------
   setCourse() flattens one pack into UNITS: words { id, t, alt, de, pic, tr } and sentences { id, t, tAlt, de, deAlt, tr }.
   Progress is keyed by the stable ids ("w:basics.w01"), so corrections in a pack keep what was learned. */
// Arabic vowel signs (harakat) and the stretching line: optional in writing, so they never count when texts are compared.
const HARAKAT = /[\u0610-\u061A\u0640\u064B-\u0652\u0670]/g;
const cleanKey = x => String(x).toLowerCase().replace(HARAKAT, "").replace(/[’‘`´]/g, "'").replace(/[.,!?;:"«»„“”()¿¡؟،؛]/g, "").replace(/\s+/g, " ").trim();
let HINT_T = {}, HINT_DE = {};
function addHint(map, key, value) {
  key = cleanKey(key); if (!key || !value) return;
  const l = map[key] || (map[key] = []);
  if (!l.includes(value) && l.length < 3) l.push(value);
}
const unitsFor = code => (COURSES[code] && COURSES[code].units) || [];
const EMPTY_COURSE = { code: "", name: "", voice: "de-DE", speech: "de-DE", c: "#2456E8", note: "", rtl: false, art: /(?!)/, script: null, group: "main", noTyping: false, noListen: false, spellings: false,
  quiz: false, stages: {}, exams: [], pics: {}, source: "", skip: [], gloss: {}, glossDe: {}, units: [], dialogs: [], stories: [] };

let C = EMPTY_COURSE, CODE = "", UNITS = [], ALL_WORDS = [], ALL_SENTS = [], KEY_UNIT = {}, SIGNS = [], SAY = {};
function setCourse(code) {
  if (!COURSES[code]) code = Object.keys(COURSES)[0] || "";
  CODE = code; C = COURSES[code] || EMPTY_COURSE;
  UNITS = C.quiz ? C.units.map(u => Object.assign({ c: u.colors, script: false }, u, { words: u.words.map(w => Object.assign({ alt: [], tr: "", sign: null }, w)) }))
    : C.units.map(u => ({ id: u.id, title: u.title, level: u.level, desc: u.desc, c: u.colors, script: !!u.script,
    words: u.words.map(w => ({ id: w.id, t: list(w.t)[0], alt: list(w.t).slice(1), de: w.de, pic: w.pic || "", tr: w.tr || "", sign: w.sign || null })),
    sentences: u.sentences.map(s => ({ id: s.id, t: list(s.t)[0], tAlt: list(s.t).slice(1), de: list(s.de)[0], deAlt: list(s.de).slice(1), tr: s.tr || "" })) }));
  ALL_WORDS = UNITS.flatMap(u => u.words); ALL_SENTS = UNITS.flatMap(u => u.sentences);
  SIGNS = ALL_WORDS.filter(w => w.sign); SAY = {};
  for (const w of SIGNS) SAY[w.t] = w.sign.say || w.sign.char;
  // Tap hints: target-language words to German and back, from the vocabulary plus the pack's glossary.
  HINT_T = {}; HINT_DE = {};
  if (!C.quiz) for (const w of ALL_WORDS) {
    if (w.sign) continue;
    for (const f of [w.t, ...w.alt]) { addHint(HINT_T, f, w.de); addHint(HINT_T, f.replace(C.art, ""), w.de); }
    for (const part of w.de.split("/")) {
      const p = part.replace(/\(.*?\)/g, "").trim();
      addHint(HINT_DE, p, w.t); addHint(HINT_DE, p.replace(/^(der|die|das|ein|eine) /i, ""), w.t);
    }
  }
  // The glossary is written for sentences, so it wins over the vocabulary ("un" = ein, not eins) and holds expressions
  // whose words mean something else on their own ("ça va" = es geht, "il y a" = es gibt).
  for (const [k, v] of Object.entries(C.gloss)) { delete HINT_T[cleanKey(k)]; addHint(HINT_T, k, v); }
  // German words in sentences (for translating into the language): the glossary read backwards ("is = ist" -> ist: is),
  // for every German word the vocabulary does not cover. Explanations in brackets, longer phrases and the glossary's
  // expressions ("il y a" = es gibt) are left out; German expressions come from glossaryDe.
  const back = {};
  for (const [k, v] of Object.entries(C.gloss)) if (!k.includes(" ")) for (const part of String(v).split("/")) {
    const p = part.replace(/\(.*?\)/g, "").trim();
    if (p && p.split(" ").length <= 3 && !HINT_DE[cleanKey(p)]) { addHint(back, p, k); addHint(back, p.replace(/^(der|die|das) /i, ""), k); }
  }
  for (const [k, v] of Object.entries(back)) if (!HINT_DE[k]) HINT_DE[k] = v;
  for (const [k, v] of Object.entries(C.glossDe)) { delete HINT_DE[cleanKey(k)]; addHint(HINT_DE, k, v); }
  KEY_UNIT = {};
  for (const u of UNITS) for (const x of [...u.words.map(w => "w:" + w.id), ...u.sentences.map(z => "s:" + z.id), ...(u.cards || []).flatMap(k => k.checks.map(c => "c:" + c.id))]) KEY_UNIT[x] = u.id;
}
