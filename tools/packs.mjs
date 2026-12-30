#!/usr/bin/env node
// Language packs: checks, formats and builds the files in packs/.
//
//   node tools/packs.mjs check    checks every pack and prints problems (exit code 1 on errors)
//   node tools/packs.mjs format   rewrites every pack in the house format (one word or sentence per line)
//   node tools/packs.mjs build    checks, then writes worker/public/packs/<code>.json and index.json
//   node tools/packs.mjs bundle <dir> [--dialects]
//                                 checks, then writes the packs that ship inside the APK to <dir> (with their own
//                                 index.json): every pack of the group "main", the dialects only with --dialects
//
// The format of a pack is described in packs/README.md.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PACKS = join(ROOT, "packs");
const OUT = join(ROOT, "worker", "public", "packs");
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const HEX = /^#[0-9A-Fa-f]{6}$/;
const TAG = /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;  // BCP-47 tag as the app needs it: language, then region/variants
export const GROUPS = ["main", "dialects", "knowledge"];
// Fields from format 2 on (packs/README.md). Older apps (up to 0.1.6) know only format 1 and never see format-2 packs.
const FORMAT2 = ["group", "noTyping", "noListen", "speech", "spellings"];
// Format 3: languages in another script (field script, units that teach its signs). Apps up to 0.3.1 never see them.
export const groupOf = p => p.group || "main";

export function packFiles() {
  return readdirSync(PACKS).filter(f => f.endsWith(".json")).sort();
}
export function readPack(file) {
  return JSON.parse(readFileSync(join(PACKS, file), "utf8"));
}

const texts = v => (Array.isArray(v) ? v : [v]);
const isText = v => typeof v === "string" && v.trim() !== "";
const isTexts = v => isText(v) || (Array.isArray(v) && v.length > 0 && v.every(isText));

/** Format 4, kind "knowledge": cards with checks and official questions instead of words and sentences. */
function checkKnowledge(p, file) {
  const errors = [], warnings = [], ids = new Set(), numbers = new Set();
  const err = (where, msg) => errors.push(`${file}: ${where}: ${msg}`);
  if (p.format !== 4) err("format", "muss bei kind \"knowledge\" 4 sein");
  if (!/^[a-z]{2,3}$/.test(p.code || "")) err("code", "zwei oder drei Kleinbuchstaben");
  else if (file !== p.code + ".json") err("code", `Dateiname muss ${p.code}.json sein`);
  if (p.group !== "knowledge") err("group", "muss \"knowledge\" sein");
  for (const k of ["name", "short", "voice", "note", "source"]) if (!isText(p[k])) err(k, "fehlt");
  if (!HEX.test(p.color || "")) err("color", "Farbe als #RRGGBB");
  const stages = p.stages && typeof p.stages === "object" ? p.stages : {}, pics = p.pics || {};
  if (!Object.keys(stages).length || !Object.values(stages).every(isText)) err("stages", "Objekt Kürzel → Name fehlt");
  for (const [k, v] of Object.entries(pics)) if (!/^data:image\/(webp|png|jpeg|gif);base64,[A-Za-z0-9+/=]+$/.test(v)) err(`pics ${k}`, "muss ein Bild als data:-URI sein");
  const uniq = (id, where) => { if (ids.has(id)) err(where, `ID ${id} doppelt`); ids.add(id); };
  const pic = (x, where) => {
    for (const k of x.pic === undefined ? [] : [].concat(x.pic)) if (!pics[k]) err(where, `Bild ${k} fehlt in pics`);
    for (const t of [x.q, ...(Array.isArray(x.a) ? x.a : [])]) for (const m of String(t || "").matchAll(/⟦([^|⟧]*)/g)) if (!pics[m[1]]) err(where, `Bild ${m[1]} fehlt in pics`);
  };
  const answers = (a, n, where) => {
    if (!Array.isArray(a) || !n.includes(a.length) || !a.every(isText)) err(where, `braucht ${n.join(" oder ")} Antworten (die erste ist richtig)`);
    else if (new Set(a).size !== a.length) err(where, "zwei gleiche Antworten");
  };
  if (!Array.isArray(p.units) || !p.units.length) { err("units", "keine Einheiten"); return { errors, warnings }; }
  for (const [i, u] of p.units.entries()) {
    const at = `Einheit ${i + 1} (${u.id})`;
    if (!/^[a-z0-9-]+$/.test(u.id || "")) err(at, "id nur aus a-z, 0-9 und -");
    uniq("u:" + u.id, at);
    for (const k of ["title", "desc"]) if (!isText(u[k])) err(at, `${k} fehlt`);
    if (!stages[u.level]) err(at, "level muss in stages stehen");
    if (!Array.isArray(u.colors) || u.colors.length !== 2 || !u.colors.every(c => HEX.test(c))) err(at, "colors: zwei Farben #RRGGBB");
    if (!Array.isArray(u.cards) || !u.cards.length) err(at, "braucht mindestens eine Karte");
    if (!Array.isArray(u.questions) || u.questions.length < 4) err(at, "braucht mindestens 4 Prüfungsfragen");
    for (const c of u.cards || []) {
      const cat = `${at}, Karte ${c.id}`;
      if (!new RegExp(`^${u.id}\\.k\\d+$`).test(c.id || "")) err(cat, `id muss ${u.id}.kNN sein`);
      uniq(c.id, cat); pic(c, cat);
      if (!isText(c.title)) err(cat, "title fehlt");
      if (!isText(c.text) && !(Array.isArray(c.points) && c.points.length)) err(cat, "braucht text oder points");
      if (c.points !== undefined && (!Array.isArray(c.points) || !c.points.every(isText))) err(cat, "points muss eine Liste von Texten sein");
      if (!Array.isArray(c.checks) || !c.checks.length) { err(cat, "braucht mindestens eine Verständnisfrage (checks)"); continue; }
      for (const q of c.checks) {
        if (!new RegExp(`^${c.id.replace(".", "\\.")}\\.\\d+$`).test(q.id || "")) err(cat, `Verständnisfrage: id muss ${c.id}.N sein`);
        uniq(q.id, cat); pic(q, cat);
        if (!isText(q.q)) err(cat, "Verständnisfrage ohne q");
        answers(q.a, [2, 3, 4], `${cat}, Frage ${q.id}`);
      }
    }
    const cards = new Set((u.cards || []).map(c => c.id));
    for (const q of u.questions || []) {
      const qat = `${at}, Frage ${q.id}`;
      if (!new RegExp(`^${u.id}\\.q\\d+$`).test(q.id || "")) err(qat, `id muss ${u.id}.qNNN sein`);
      uniq(q.id, qat); pic(q, qat);
      if (!isText(q.q)) err(qat, "q fehlt");
      answers(q.a, [4], qat);
      if (!Number.isInteger(q.no) || q.no < 1) err(qat, "no (Nummer im amtlichen Katalog) fehlt");
      else if (numbers.has(q.no)) err(qat, `Nummer ${q.no} doppelt`);
      numbers.add(q.no);
      if (!cards.has(q.card)) err(qat, "card muss eine Karte der Einheit sein");
    }
  }
  for (const x of p.exams || []) {
    const at = `Probeprüfung ${x.id}`;
    if (!/^[a-z0-9-]+$/.test(x.id || "") || !isText(x.name)) err(at, "id und name fehlen");
    if (!Array.isArray(x.parts) || !x.parts.length) { err(at, "parts fehlt"); continue; }
    for (const t of x.parts) if ([...numbers].filter(n => n >= t.from && n <= t.to).length < t.n) err(at, `zu wenig Fragen von ${t.from} bis ${t.to}`);
    const need = (v, n) => Number.isInteger(v) && v > 0 && v <= n;
    if (x.pass !== undefined ? !need(x.pass, x.parts.reduce((a, t) => a + t.n, 0)) : !x.parts.every(t => isText(t.name) && need(t.pass, t.n))) err(at, "pass (nötige richtige Antworten) falsch, für die ganze Prüfung oder mit name für jeden Teil");
  }
  return { errors, warnings };
}

/** Returns { errors, warnings } for one pack. */
export function checkPack(pack, file) {
  if (pack.kind === "knowledge") return checkKnowledge(pack, file);
  const errors = [], warnings = [];
  const err = (where, msg) => errors.push(`${file}: ${where}: ${msg}`);
  const warn = (where, msg) => warnings.push(`${file}: ${where}: ${msg}`);
  if (![1, 2, 3].includes(pack.format)) err("format", "muss 1, 2 oder 3 sein (4 nur mit kind \"knowledge\")");
  if (pack.script !== undefined) {
    const s = pack.script || {};
    if (pack.format !== 3) err("script", "gibt es erst ab \"format\": 3");
    if (!isText(s.name)) err("script", "name (Name der Schrift) fehlt");
    if (s.keys !== undefined && (!Array.isArray(s.keys) || !s.keys.length || !s.keys.every(isText))) err("script", "keys muss eine Liste von Tastenreihen sein");
    if (s.fold !== undefined && (typeof s.fold !== "object" || Array.isArray(s.fold) || !Object.entries(s.fold).every(([k, v]) => k && typeof v === "string"))) err("script", "fold muss ein Objekt Zeichen → Ersatz sein");
  }
  const checkSign = (w, u, where) => {
    const s = w.sign;
    if (s === undefined) return;
    if (!pack.script || !u.script) { err(where, "sign gibt es nur in Einheiten mit \"script\": true eines Pakets mit script"); return; }
    if (!s || !isText(s.char)) err(where, "sign braucht char");
    else for (const k of ["name", "say", "hint"]) if (s[k] !== undefined && !isText(s[k])) err(where, `sign.${k} muss ein Text sein`);
    if (s && s.forms !== undefined && (!Array.isArray(s.forms) || !s.forms.every(f => Array.isArray(f) && f.length === 2 && f.every(isText)))) err(where, "sign.forms: Liste aus [Name, Form]");
  };
  for (const k of FORMAT2) if (pack[k] !== undefined && !(pack.format >= 2)) err(k, "gibt es erst ab \"format\": 2");
  if (pack.group !== undefined && !GROUPS.includes(pack.group)) err("group", `muss eines von ${GROUPS.join(", ")} sein`);
  for (const k of ["noTyping", "noListen", "spellings"]) if (pack[k] !== undefined && typeof pack[k] !== "boolean") err(k, "muss true oder false sein");
  if (pack.speech !== undefined && !TAG.test(pack.speech)) err("speech", "BCP-47-Tag wie \"de-CH\"");
  if (isText(pack.voice) && !TAG.test(pack.voice)) err("voice", "BCP-47-Tag wie \"fr-FR\" oder \"ksh\"");
  // Transcription (tr) on words, sentences, dialogue and story lines: a text, format 2 only.
  const checkTr = (x, where) => {
    if (!x || x.tr === undefined) return;
    if (!(pack.format >= 2)) err(where, "tr gibt es erst ab \"format\": 2");
    else if (!isText(x.tr)) err(where, "tr muss ein Text sein");
  };
  if (!/^[a-z]{2,3}$/.test(pack.code || "")) err("code", "zwei oder drei Kleinbuchstaben, z. B. \"it\"");
  else if (file !== pack.code + ".json") err("code", `Dateiname muss ${pack.code}.json sein`);
  for (const k of ["name", "short", "voice", "note"]) if (!isText(pack[k])) err(k, "fehlt");
  if (!HEX.test(pack.color || "")) err("color", "Farbe als #RRGGBB");
  try { new RegExp(pack.articles || "(?!)", "i"); } catch (e) { err("articles", "kein gültiger regulärer Ausdruck"); }
  if (!Array.isArray(pack.gapSkip)) err("gapSkip", "muss eine Liste sein");
  if (pack.glossary && typeof pack.glossary !== "object") err("glossary", "muss ein Objekt sein");
  if (pack.glossaryDe && typeof pack.glossaryDe !== "object") err("glossaryDe", "muss ein Objekt sein");
  for (const x of pack.stories || []) {
    for (const [li, l] of (Array.isArray(x.lines) ? x.lines : []).entries()) checkTr(l, `stories ${x.id}, Zeile ${li + 1}`);
    if (!(pack.units || []).some(u => u.id === x.unit)) err(`stories ${x.id}`, `Einheit ${x.unit} gibt es nicht`);
    if (!x.title || !Array.isArray(x.lines) || x.lines.length < 4 || x.lines.some(l => !l.t || !l.de)) err(`stories ${x.id}`, "braucht Titel und mindestens 4 Zeilen mit t und de");
    if (!Array.isArray(x.questions) || !x.questions.length || x.questions.some(q => !q.q || !Array.isArray(q.a) || q.a.length !== 3)) err(`stories ${x.id}`, "jede Frage braucht q und genau 3 Antworten (die erste ist richtig)");
  }
  if (!Array.isArray(pack.units) || !pack.units.length) { err("units", "keine Einheiten"); return { errors, warnings }; }
  const ids = new Set();
  const uniq = (id, where) => { if (ids.has(id)) err(where, `ID ${id} doppelt`); ids.add(id); };
  for (const [ui, u] of pack.units.entries()) {
    const at = `Einheit ${ui + 1} (${u.id})`;
    if (!/^[a-z0-9-]+$/.test(u.id || "")) err(at, "id nur aus a-z, 0-9 und -");
    uniq("u:" + u.id, at);
    for (const k of ["title", "desc"]) if (!isText(u[k])) err(at, `${k} fehlt`);
    if (!LEVELS.includes(u.level)) err(at, `level muss eines von ${LEVELS.join(", ")} sein`);
    if (!Array.isArray(u.colors) || u.colors.length !== 2 || !u.colors.every(c => HEX.test(c))) err(at, "colors: zwei Farben #RRGGBB");
    if (u.script !== undefined && (u.script !== true || !pack.script)) err(at, "script: true gibt es nur in Paketen mit script");
    if (!Array.isArray(u.words) || u.words.length < 4) err(at, "mindestens 4 Wörter");
    if (!Array.isArray(u.sentences)) err(at, "sentences fehlt");
    for (const w of u.words || []) {
      const wat = `${at}, Wort ${w.id}`;
      if (!new RegExp(`^${u.id}\\.w\\d+$`).test(w.id || "")) err(wat, `id muss ${u.id}.wNN sein`);
      uniq(w.id, wat);
      if (!isTexts(w.de) || Array.isArray(w.de)) err(wat, "de muss ein Text sein");
      if (!isTexts(w.t)) err(wat, "t fehlt");
      checkTr(w, wat);
      checkSign(w, u, wat);
    }
    for (const s of u.sentences || []) {
      const sat = `${at}, Satz ${s.id}`;
      if (!new RegExp(`^${u.id}\\.s\\d+$`).test(s.id || "")) err(sat, `id muss ${u.id}.sNN sein`);
      uniq(s.id, sat);
      if (!isTexts(s.de)) err(sat, "de fehlt");
      if (!isTexts(s.t)) err(sat, "t fehlt");
      checkTr(s, sat);
      for (const x of [...texts(s.t), ...texts(s.de)]) if (/\s[.,!?;:؟،؛]/.test(x)) warn(sat, `frei stehendes Satzzeichen in „${x}“ (Lückentext überspringt den Satz)`);
    }
  }
  for (const [di, d] of (pack.dialogs || []).entries()) {
    const at = `Gespräch ${di + 1} (${d.id})`;
    if (!/^[a-z0-9-]+$/.test(d.id || "")) err(at, "id nur aus a-z, 0-9 und -");
    uniq("d:" + d.id, at);
    if (d.group !== undefined && !(pack.dialogGroups || {})[d.group]) err(at, `Kategorie „${d.group}“ fehlt in dialogGroups`);
    for (const k of ["title", "em", "desc"]) if (!isText(d[k])) err(at, `${k} fehlt`);
    if (!Array.isArray(d.turns) || !d.turns.length) { err(at, "keine Züge"); continue; }
    for (const [ti, t] of d.turns.entries()) {
      if (!t.p || !isText(t.p.de) || !isText(t.p.t)) err(`${at}, Zug ${ti + 1}`, "p braucht de und t");
      if (!Array.isArray(t.a) || t.a.length !== 3 || !t.a.every(a => a && isText(a.de) && isText(a.t))) err(`${at}, Zug ${ti + 1}`, "a braucht genau drei Antworten mit de und t (die erste ist richtig)");
      for (const x of [t.p, ...(Array.isArray(t.a) ? t.a : [])]) checkTr(x, `${at}, Zug ${ti + 1}`);
    }
  }
  return { errors, warnings };
}

/** The house format: readable diffs, one word, sentence or dialogue line per line. */
export function formatPack(p) {
  const j = v => JSON.stringify(v);
  if (p.kind === "knowledge") return formatKnowledge(p, j);
  const head = ["format", "code", "name", "short", "voice", ...FORMAT2, "script", "color", "note", "articles", "gapSkip"]
    .filter(k => p[k] !== undefined || !(FORMAT2.includes(k) || k === "script")).map(k => `  ${j(k)}: ${j(p[k])}`);
  const obj = (name, o) => `  ${j(name)}: {\n${Object.entries(o || {}).map(([k, v]) => `    ${j(k)}: ${j(v)}`).join(",\n")}\n  }`;
  const gloss = obj("glossary", p.glossary) + (p.glossaryDe ? ",\n" + obj("glossaryDe", p.glossaryDe) : "");
  const unit = u => `    {\n      "id": ${j(u.id)}, "title": ${j(u.title)}, "level": ${j(u.level)}, "colors": ${j(u.colors)},${u.script ? ` "script": true,` : ""}\n      "desc": ${j(u.desc)},\n`
    + `      "words": [\n${u.words.map(w => `        ${j(w)}`).join(",\n")}\n      ],\n`
    + `      "sentences": [\n${u.sentences.map(s => `        ${j(s)}`).join(",\n")}\n      ]\n    }`;
  const dialog = d => `    {\n      "id": ${j(d.id)},${d.group ? ` "group": ${j(d.group)},` : ""} "title": ${j(d.title)}, "em": ${j(d.em)}, "desc": ${j(d.desc)},\n      "turns": [\n`
    + d.turns.map(t => `        { "p": ${j(t.p)},\n          "a": [\n${t.a.map(a => `            ${j(a)}`).join(",\n")}\n          ] }`).join(",\n") + "\n      ]\n    }";
  const story = x => `    {\n      "id": ${j(x.id)}, "unit": ${j(x.unit)}, "title": ${j(x.title)}, "em": ${j(x.em)},\n      "lines": [\n${x.lines.map(l => `        ${j(l)}`).join(",\n")}\n      ],\n`
    + `      "questions": [\n${x.questions.map(q => `        ${j(q)}`).join(",\n")}\n      ]\n    }`;
  const stories = p.stories ? `,\n  "stories": [\n${p.stories.map(story).join(",\n")}\n  ]` : "";
  const groups = p.dialogGroups ? `  "dialogGroups": {\n${Object.entries(p.dialogGroups).map(([k, v]) => `    ${j(k)}: ${j(v)}`).join(",\n")}\n  },\n` : "";
  return `{\n${head.join(",\n")},\n${gloss},\n  "units": [\n${p.units.map(unit).join(",\n")}\n  ],\n${groups}  "dialogs": [\n${(p.dialogs || []).map(dialog).join(",\n")}\n  ]${stories}\n}\n`;
}

function formatKnowledge(p, j) {
  const head = Object.keys(p).filter(k => k !== "units" && k !== "pics").map(k => `  ${j(k)}: ${j(p[k])},`).join("\n");
  const card = c => { const { checks, ...rest } = c; return `        ${j(rest).slice(0, -1)}, "checks": [\n${checks.map(q => `          ${j(q)}`).join(",\n")} ]}`; };
  const unit = u => `    {\n      "id": ${j(u.id)}, "title": ${j(u.title)}, "level": ${j(u.level)}, "colors": ${j(u.colors)},\n      "desc": ${j(u.desc)},\n`
    + `      "cards": [\n${u.cards.map(card).join(",\n")}\n      ],\n      "questions": [\n${u.questions.map(q => `        ${j(q)}`).join(",\n")}\n      ]\n    }`;
  return `{\n${head}\n  "units": [\n${p.units.map(unit).join(",\n")}\n  ],\n  "pics": {\n${Object.entries(p.pics || {}).map(([k, v]) => `    ${j(k)}: ${j(v)}`).join(",\n")}\n  }\n}\n`;
}

function checkAll() {
  let errors = [], warnings = [];
  const packs = [];
  for (const f of packFiles()) {
    let p;
    try { p = readPack(f); } catch (e) { errors.push(`${f}: kein gültiges JSON (${e.message})`); continue; }
    const r = checkPack(p, f);
    errors = errors.concat(r.errors); warnings = warnings.concat(r.warnings);
    packs.push(p);
  }
  for (const w of warnings) console.log("Hinweis:", w);
  for (const e of errors) console.log("FEHLER:", e);
  return { packs, ok: !errors.length };
}

/** The index entry of one pack (body = the pack as served). */
export function indexEntry(p, body) {
  return { code: p.code, name: p.name, short: p.short, color: p.color, note: p.note, group: groupOf(p), format: p.format,
    units: p.units.length, words: p.units.reduce((a, u) => a + (u.words || u.questions).length, 0),
    size: Buffer.byteLength(body), sha256: createHash("sha256").update(body).digest("hex") };
}
/** index.json: format-1 packs in `packs` (the only list apps up to 0.1.6 read), later formats in `packs2`. */
export function makeIndex(entries) {
  return { format: 1, packs: entries.filter(e => e.format === 1), packs2: entries.filter(e => e.format !== 1) };
}
function writePacks(dir, packs) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const entries = packs.map(p => {
    const body = JSON.stringify(p);
    writeFileSync(join(dir, p.code + ".json"), body);
    return indexEntry(p, body);
  });
  writeFileSync(join(dir, "index.json"), JSON.stringify(makeIndex(entries)));
  return entries;
}
/** The packs inside the APK: every main language (offline from the first start), dialects only on request. */
export const bundled = (packs, dialects) => packs.filter(p => dialects || groupOf(p) === "main");
function bundle(dir, dialects) {
  if (!dir) { console.log("Aufruf: node tools/packs.mjs bundle <Ordner> [--dialects]"); process.exit(2); }
  const { packs, ok } = checkAll();
  if (!ok) process.exit(1);
  const entries = writePacks(dir, bundled(packs, dialects));
  console.log(`${entries.length} Sprachpakete für die APK nach ${dir}:`, entries.map(e => e.code).join(", ") || "keine");
}

function build() {
  const { packs, ok } = checkAll();
  if (!ok) process.exit(1);
  const index = { packs: writePacks(OUT, packs) };
  // The app loads the packs from another origin (https://appassets.androidplatform.net), so they need CORS.
  // Cloudflare serves static assets with the headers from public/_headers; short caching so updates arrive quickly.
  writeFileSync(join(OUT, "..", "_headers"), "/packs/*\n  Access-Control-Allow-Origin: *\n  Cache-Control: public, max-age=300\n");
  console.log(`${packs.length} Sprachpakete nach worker/public/packs/ geschrieben:`, index.packs.map(p => `${p.code} (${Math.round(p.size / 1024)} KB)`).join(", "));
}

const cmd = process.argv[2];
if (import.meta.url === `file://${process.argv[1]}`) {
  if (cmd === "check") process.exit(checkAll().ok ? 0 : 1);
  else if (cmd === "format") { for (const f of packFiles()) writeFileSync(join(PACKS, f), formatPack(readPack(f))); console.log("Formatiert:", packFiles().join(", ")); }
  else if (cmd === "build") build();
  else if (cmd === "bundle") bundle(process.argv[3], process.argv.includes("--dialects"));
  else { console.log("Aufruf: node tools/packs.mjs check | format | build | bundle <Ordner> [--dialects]"); process.exit(2); }
}
