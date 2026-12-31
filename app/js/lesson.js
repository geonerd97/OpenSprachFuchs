"use strict";
/* ---------- Lesson flow ----------
   Every round (lesson, practice, test, blitz, dialogue, mastery) runs through beginLesson() and ends in finish(). */
/* ---------- Lesson flow ---------- */
let view = "home", L = null, ui = { pop: null, modal: null, shake: null, tab: "path" }, result = null;
/* Options for the next round, set just before it starts: whether it runs without sound (quiet: no listening, no
   speaking, those tasks become reading and typing). beginLesson takes them. */
let nextOpts = {};
function startLesson(ui_, li) {
  syncHearts();
  if (st.settings.hearts && st.hearts <= 0) { ui.modal = "hearts"; render(); return; }
  const u = UNITS[ui_];
  if (C.quiz) { startQuizLesson(ui_, li); return; }
  const { pool, fresh } = lessonWords(u.words, newPerLesson(u));
  const p = { words: pool, sentences: u.sentences, used: new Set(), prefer: new Set([...cs().mistakes, ...fresh.map(w => "w:" + w.id)]) };
  Object.assign(p, { focus: new Set(fresh.map(w => "w:" + w.id)), repeat: WORD_REPEAT, count: {} });
  const queue = withIntros(lessonsFor(u)[li].plan.map(k => generate(k, p)).filter(Boolean), u.sentences);
  beginLesson({ kind: "lesson", unit: ui_, lesson: li, queue });
}
/* Known words of the current unit (todayUnit in views.js); with fewer than four, the known words of the open units before it join. */
function unitWords(ui_) {
  const u = UNITS[ui_], known = u.words.filter(wordKnown);
  const pool = known.length >= 4 ? known : known.concat(openUnits().filter(x => x !== u).reverse().flatMap(x => x.words.filter(wordKnown)));
  return pool.length >= 4 ? pool : u.words;
}
function startTraining(vocab, refill, unit) {
  if (C.quiz) { startQuizTraining(unit, refill); return; }
  const open = UNITS.filter((u, i) => unitUnlocked(i) && (done(u.id) > 0 || i === 0));
  const due = dueWords().map(w => "w:" + w.id);
  const words = unit === undefined ? knownOr(open.flatMap(u => u.words)) : unitWords(unit);
  const p = { words, sentences: unit === undefined ? open.flatMap(u => u.sentences) : UNITS[unit].sentences, used: new Set(), prefer: new Set([...cs().mistakes, ...due]) };
  const kinds = refill ? REFILL_PLAN : vocab ? VOCAB_PLAN : shuffle(MIX_PLAN);
  beginLesson({ kind: "training", vocab: !!vocab || !!refill, refill: !!refill, queue: withIntros(kinds.map(k => generate(k, p)).filter(Boolean), p.sentences) });
}
const PLACEMENT_PLAN = ["bank", "typeSent", "listenWord", "bankRev", "gap", "type", "listen", "choiceRev", "typeSent", "bankRev", "type", "bank"];
const PLACEMENT_MAX = 3;
function placementRange(target) {
  let first = UNITS.findIndex(u => done(u.id) < lessonsOf(u));
  if (first < 0 || first > target) first = target;
  return [first, target];
}
function startPlacement(target) {
  const [first] = placementRange(target), units = UNITS.slice(first, target + 1);
  if (C.quiz) { beginLesson({ kind: "placement", unit: target, queue: quizPlacementQueue(units) }); return; }
  // Lean towards the target unit: it is in the pool twice as often as the ones before it.
  const words = units.flatMap(u => u.words).concat(UNITS[target].words), sentences = units.flatMap(u => u.sentences).concat(UNITS[target].sentences);
  const p = { words, sentences, used: new Set(), prefer: new Set() };
  beginLesson({ kind: "placement", unit: target, queue: PLACEMENT_PLAN.map(k => generate(k, p)).filter(Boolean) });
}
/* Blitz round: 60 seconds of quick word tasks, one tap answers, the next task follows at once. */
const BLITZ_MS = 60 * 1000, BLITZ_KINDS = ["choice", "choiceRev", "choice", "choiceRev", "pic"];
let blitzTimer = 0;
function startBlitz(unit) {
  const open = openUnits();
  const p = { words: unit === undefined ? knownOr(open.flatMap(u => u.words)) : unitWords(unit), sentences: [], used: new Set(), prefer: new Set(dueWords().map(w => "w:" + w.id)) };
  beginLesson({ kind: "blitz", pool: p, queue: [blitzTask(p)], score: 0, endsAt: Date.now() + BLITZ_MS });
  clearInterval(blitzTimer);
  blitzTimer = setInterval(blitzTick, 250);
}
function blitzTask(p) { if (p.used.size > p.words.length * .8) p.used.clear(); return generate(pick(BLITZ_KINDS), p); }
function blitzTick() {
  if (!L || L.kind !== "blitz" || view !== "lesson") { clearInterval(blitzTimer); return; }
  const left = Math.max(0, L.endsAt - Date.now());
  const bar = document.getElementById("blitzBar"), time = document.getElementById("blitzTime");
  if (bar) bar.style.width = `${100 * left / BLITZ_MS}%`;
  if (time) time.textContent = `${Math.ceil(left / 1000)} s`;
  if (!left && !ui.modal) { clearInterval(blitzTimer); finish(); }
}
function blitzAnswer(i) {
  if (!L || L.checked) return;
  const ex = L.cur; L.sel = i;
  const ok = i === ex.ans;
  noteBefore(ex);
  L.checked = true; L.res = { ok, given: givenText(ex) };
  trackAnswer(ex, ok);
  if (ok) { L.score++; L.done++; L.right++; sfx("good"); srsUpdate(ex.key, true); comboHit(ex); }
  else { L.mistakes++; L.combo = 0; sfx("bad"); srsUpdate(ex.key, false); }
  render();
  setTimeout(() => {
    if (!L || L.kind !== "blitz" || L.cur !== ex || view !== "lesson") return;
    L.queue.push(blitzTask(L.pool)); nextExercise(); render();
  }, ok ? 350 : 1100);
}
/* Mini dialogues: a partner speaks, you pick the fitting reply out of three. Wrong picks show what they mean. */
const dialogsFor = code => (COURSES[code] && COURSES[code].dialogs) || [];
function startDialog(id) {
  const scene = dialogsFor(CODE).find(d => d.id === id);
  if (!scene) return;
  beginLesson({ kind: "dialog", scene, queue: [{ type: "dialog", key: "d:" + id }] });
  L.total = scene.turns.length; render();
}
function startDialogTurns() {
  const sc = L.scene;
  L.dlg = { turn: 0, log: [{ who: "p", line: sc.turns[0].p }], order: shuffle([0, 1, 2]), wrong: [] };
  if (!listenPaused()) setTimeout(() => { if (L && L.dlg) speak(L.dlg.log[0].line.t); }, 400);
}
function dialogPick(i) {
  if (!L || !L.dlg || L.checked) return;
  const d = L.dlg, sc = L.scene, turn = sc.turns[d.turn], idx = d.order[i];
  if (d.wrong.includes(i)) return;
  if (idx !== 0) { d.wrong.push(i); L.mistakes++; L.combo = 0; sfx("bad"); render(); return; }
  sfx("good"); L.right++; L.done++; comboHit(L.cur);
  const mine = turn.a[0];
  d.log.push({ who: "me", line: mine });
  if (!listenPaused()) speak(mine.t);
  d.turn++; d.wrong = [];
  if (d.turn < sc.turns.length) {
    d.log.push({ who: "p", line: sc.turns[d.turn].p });
    d.order = shuffle([0, 1, 2]);
    const next = d.log[d.log.length - 1].line.t;
    if (!listenPaused()) speak(next, false, true); // after your own line, not on top of it
  } else { L.checked = true; L.res = { ok: true, given: "" }; }
  save(); render();
}

/* Mastery: finished units can be replayed for bronze, silver and gold. Harder tasks, no word hints, fewer mistakes allowed. */
const MEDALS = ["", "🥉", "🥈", "🥇"], MEDAL_NAMES = ["", "Bronze", "Silber", "Gold"], MASTER_ALLOWED = [2, 1, 0];
const masteryOf = id => ((cs().mastery || {})[id]) || 0;
function startMaster(u) {
  const unit = UNITS[u], replay = masteryOf(unit.id) >= 3, level = Math.min(masteryOf(unit.id), 2);
  const p = { words: unit.words, sentences: unit.sentences, used: new Set(), prefer: new Set() };
  beginLesson({ kind: "master", unit: u, level, replay, queue: C.quiz ? quizMasterQueue(unit) : MASTER_PLAN.map(k => generate(k, p)).filter(Boolean) });
}
// Cards to read: nothing to answer, not counted in the progress bar.
const isInfo = ex => ex.type === "intro" || ex.type === "card";
function beginLesson(o) {
  ui.pop = null; ui.modal = null;
  L = Object.assign(o, { total: o.queue.filter(x => !isInfo(x)).length, done: 0, right: 0, mistakes: 0, startedAt: Date.now(), cur: null, checked: false, res: null,
    quiet: !!nextOpts.quiet, before: {}, rated: {}, conf: 1 });
  nextOpts = {};
  if (L.quiet) L.queue = L.queue.map(quietTask);
  nextExercise(); view = "lesson"; render(); window.scrollTo(0, 0);
}
function nextExercise() {
  L.cur = L.queue.shift(); L.checked = false; L.res = null; L.sel = null; L.picked = []; L.typed = ""; L.hint = null; L.mic = ""; L.heard = null; L.conf = 1;
  if (L.quiet) L.cur = quietTask(L.cur);
  if (L.cur && L.cur.type === "speak" && !canSpeak()) L.cur = degradeSpeak(L.cur);
  if (L.cur && L.cur.type === "dialog") startDialogTurns();
  if (L.cur && L.cur.type === "match") {
    const n = L.cur.pairs.length;
    L.m = { left: shuffle([...Array(n).keys()]), right: shuffle([...Array(n).keys()]), done: new Set(), hit: new Set(), missed: false, l: null, r: null, flash: null, okFlash: null };
  }
  if (L.cur && L.cur.type === "intro") { seenWords()[L.cur.item.id] = 1; L.checked = true; L.res = { ok: true, given: "" }; save(); }
  if (L.cur && L.cur.type === "card") { L.checked = true; L.res = { ok: true, given: "" }; }
  if (listenPaused() || noVoice()) L.cur = degradeAudio(L.cur);
  else if (L.cur && (L.cur.type === "intro" || L.cur.type === "listen" || L.cur.audio)) {
    // Spoken a moment later, but only if the task is still on screen: after a quick "Weiter" or "Beenden" it would
    // otherwise read the next task (and give away its answer) or fail on an ended round.
    const ex = L.cur, text = ex.type === "listen" ? ex.text : ex.item.t;
    setTimeout(() => { if (L && L.cur === ex) speak(text); }, 350);
  }
}
function answerReady() {
  const ex = L.cur;
  if (!ex) return false;
  if (ex.type === "quiz" || ex.type === "choice" || ex.type === "pic" || ex.type === "gap") return L.sel !== null;
  if (ex.type === "bank" || ex.type === "listen") return L.picked.length > 0;
  if (ex.type === "type") { const t = document.getElementById("typeInput"); return !!(t && t.value.trim()); }
  if (ex.type === "speak") return !!(L.heard && L.heard.length);
  return false;
}
function evaluate(ex) {
  if (ex.type === "speak") return speechMatch(L.heard || [], ex.answers);
  if (ex.type === "quiz" || ex.type === "choice" || ex.type === "pic" || ex.type === "gap") return { ok: L.sel === ex.ans };
  if (ex.type === "bank" || ex.type === "listen") {
    const said = norm(L.picked.map(id => ex.tiles[id].t).join(ex.spell ? "" : " "));
    return { ok: ex.answers.some(a => norm(a) === said) };
  }
  if (ex.type === "type") {
    const prep = s => { s = norm(s); return ex.word ? bare(s) : s; };
    const v = prep(document.getElementById("typeInput").value);
    if (!v) return { ok: false };
    if (ex.answers.some(a => prep(a) === v)) return { ok: true };
    if (ex.answers.some(a => plain(prep(a)) === plain(v))) return { ok: true, accents: true };
    for (const a of ex.answers) { const t = plain(prep(a)), d = lev(plain(v), t); if ((t.length >= 5 && d <= 1) || (t.length >= 12 && d <= 2)) return { ok: true, typo: true }; }
    return { ok: false };
  }
  return { ok: false };
}
function correctText(ex) {
  if (ex.mode) return `${ex.item.t} = ${ex.item.tr}`;
  if (ex.type === "choice") return ex.rev ? `${ex.item.t} = ${ex.item.de}` : `${ex.item.de} = ${ex.item.t}`;
  if (ex.type === "pic") return `${ex.item.de} = ${ex.item.t}`;
  if (ex.type === "gap") return ex.full;
  return ex.target;
}
/* Sentences with tappable words: known words (longest phrase first, up to five words) show a translation.
   A phrase never reaches across a comma or the end of a sentence (closing quotes still belong to it). */
const HINT_PHRASE = 5;
function hintSpans(text, lang) {
  if (L && ["master", "placement", "level"].includes(L.kind)) return lang === "de" ? esc(text) : tt(text);
  const dict = lang === "de" ? HINT_DE : HINT_T, toks = String(text).split(" ").filter(Boolean), out = [];
  for (let i = 0; i < toks.length;) {
    let hit = null, max = 1;
    while (max < HINT_PHRASE && i + max < toks.length && !(/[,.;:!?…؟،؛]["“”»)]*$/.test(toks[i + max - 1]) && /\p{L}/u.test(toks[i + max]))) max++;
    for (let n = max; n >= 1 && !hit; n--) {
      const words = toks.slice(i, i + n).join(" "), h = dict[cleanKey(words)];
      if (h) hit = { words, n, h: h.join(" / ") };
    }
    if (hit) {
      const on = L && L.hint && L.hint.w === hit.words ? " on" : "";
      out.push(`<button class="hw${on}" data-act="hint" data-w="${esc(hit.words)}" data-h="${esc(hit.h)}" data-l="${lang}">${esc(hit.words)}</button>`);
      i += hit.n;
    } else { out.push(esc(toks[i])); i++; }
  }
  const html = out.join(" ");
  return C.rtl && lang !== "de" ? `<span class="rtl"${rtlAttr()}>${html}</span>` : html;
}
const hintBox = () => L && L.hint ? `<div class="hintbox" role="status"><b>${mixed(L.hint.w)}</b> = ${mixed(L.hint.h)}</div>` : "";
const correctHTML = ex => !C.rtl ? esc(correctText(ex)) : ex.type === "choice" && ex.rev ? `${tt(ex.item.t)} = ${esc(ex.item.de)}`
  : ex.type === "choice" || ex.type === "pic" ? `${esc(ex.item.de)} = ${tt(ex.item.t)}` : mixed(correctText(ex));
function targetOf(ex) {
  if (ex.type === "choice" || ex.type === "pic") return ex.item.t;
  if (ex.type === "gap") return ex.full;
  if (ex.type === "bank") return ex.srcLang === "de" ? ex.target : ex.src;
  if (ex.type === "listen" || ex.type === "type" || ex.type === "speak") return ex.target;
  return null;
}
function givenText(ex) {
  if (ex.mode === "read") return ex.opts[L.sel] ? ex.opts[L.sel].tr : "";
  if (ex.type === "choice") return ex.opts[L.sel] ? (ex.rev ? ex.opts[L.sel].de : ex.opts[L.sel].t) : "";
  if (ex.type === "pic") return ex.opts[L.sel] ? ex.opts[L.sel].t : "";
  if (ex.type === "gap" || ex.type === "quiz") return ex.opts[L.sel] || "";
  if (ex.type === "bank" || ex.type === "listen") return L.picked.map(id => ex.tiles[id].t).join(ex.spell ? "" : " ");
  if (ex.type === "type") { const t = document.getElementById("typeInput"); return t ? t.value : ""; }
  if (ex.type === "speak") return (L.heard || [])[0] || "";
  return "";
}
function promptText(ex) {
  if (ex.mode === "readRev") return ex.item.tr;
  if (ex.type === "choice") return ex.audio ? `(gehört) ${ex.item.t}` : ex.rev ? ex.item.t : ex.item.de;
  if (ex.type === "pic") return ex.item.de;
  if (ex.type === "gap") return `${ex.before} ___ ${ex.after} (${ex.de})`;
  if (ex.type === "listen") return `(gehört) ${ex.text}`;
  if (ex.type === "match") return ex.pairs.map(w => `${w.de} = ${w.t}`).join("; ");
  return ex.src;
}
/* Combo: right answers in a row. Every fifth one in a row gives +2 bonus XP (not in the blitz round, which scores itself). */
const COMBO_STEP = 5, COMBO_XP = 2;
function comboHit(ex) {
  L.combo = (L.combo || 0) + 1; L.bestCombo = Math.max(L.bestCombo || 0, L.combo); L.comboNow = 0;
  const rec = dayRec(); best(rec, "combo", L.combo);
  if (ex && (ex.type === "listen" || ex.audio)) bump(rec, "listenRight");
  if (L.kind !== "blitz" && L.combo % COMBO_STEP === 0) { L.bonus = (L.bonus || 0) + COMBO_XP; L.comboNow = COMBO_XP; }
}
const comboChip = () => L && L.combo >= 3 ? `<span class="combo ${L.comboNow ? "pop" : ""}" title="Richtige Antworten in Folge">🔥 ${L.combo}</span>` : "";
function check(skip) {
  if (!L || L.checked || !L.cur || L.cur.type === "match" || L.cur.type === "dialog") return;
  if (!skip && !answerReady()) return;
  const ex = L.cur, res = skip ? { ok: false } : evaluate(ex), c = cs();
  res.given = skip ? "(übersprungen)" : givenText(ex);
  if (L.kind === "exam") { noteBefore(ex); examAnswer(res.ok); return; }
  if (L.kind === "level") {
    L.checked = true; L.res = res; L.reported = false;
    levelAnswer(res.ok); sfx(res.ok ? "good" : "bad");
    const t = targetOf(ex); if (res.ok && t && ex.type !== "listen" && !listenPaused()) speak(t);
    save(); render(); return;
  }
  noteBefore(ex);
  L.checked = true; L.res = res; L.reported = false;
  trackAnswer(ex, res.ok);
  if (res.ok) {
    L.done++; L.right++; sfx("good"); if (ex.type === "quiz") quizMemory(ex, true); else srsUpdate(ex.key, true); comboHit(ex);
    c.mistakes = c.mistakes.filter(k => k !== ex.key);
    const t = targetOf(ex); if (t && ex.type !== "listen" && !listenPaused()) speak(t);
  } else {
    L.mistakes++; sfx("bad"); if (L.kind === "lesson") loseHeart(); srsUpdate(ex.key, false); L.combo = 0;
    if (ex.key !== "m" && !c.mistakes.includes(ex.key)) c.mistakes = [ex.key, ...c.mistakes].slice(0, 40);
    ex._tries = (ex._tries || 0) + 1;
    if (L.kind === "placement" || L.kind === "master") L.done++; // a test counts every answer once
    else if (ex._tries < 3) {
      const again = ex.type === "quiz" ? againTask(ex) : Object.assign({}, ex);
      if (again.tiles) again.tiles = shuffle(again.tiles.map(t => t.t)).map((t, id) => ({ id, t }));
      L.queue.push(again);
    } else L.done++;
  }
  save(); render();
}
/* ---------- What a round did to the memory ----------
   The box of each word before its first answer in the round, so the result can show which words grew and when they
   come back (the Leitner intervals made visible). */
function noteBefore(ex) {
  for (const w of exWords(ex)) { const k = "w:" + w.id; if (!(k in L.before)) L.before[k] = srs()[k] ? srs()[k].box : -1; }
}
function memoryResult() {
  const byKey = {};
  for (const w of ALL_WORDS) byKey["w:" + w.id] = w;
  const rows = Object.entries(L.before || {}).map(([k, b]) => { const e = srs()[k], w = byKey[k];
    return w && { t: C.quiz ? quizPlain(w.de) : w.t, b: Math.max(-1, b), a: e ? e.box : -1 }; }).filter(Boolean);
  const grown = rows.filter(r => r.a > r.b).sort((x, y) => y.a - x.a);
  return { grown: grown.length, rows: grown.concat(rows.filter(r => r.a <= r.b)).slice(0, 6) };
}
const whenText = d => d <= 0 ? "heute noch" : d === 1 ? "morgen" : `in ${d} Tagen`;
/* ---------- How sure were you? ----------
   After a right answer to a word that is asked from memory (typed in, or any word in a practice round) the learner can
   say how sure they were. "Weiter" keeps the normal step ("Überlegt", L.conf 1); picking "Geraten" brings the word back
   tomorrow, "Sofort" skips one step ahead, applied with "Weiter". The choice never sits where "Weiter" is, so a reflex
   tap there changes nothing. Each word is rated once per round. */
function confidenceAsked() {
  const ex = L && L.cur, r = L && L.res;
  if (!ex || !L.checked || !r || !r.ok || r.typo || !ex.key || !ex.key.startsWith("w:") || L.rated[ex.key]) return false;
  if (!["lesson", "training"].includes(L.kind)) return false;
  return (ex.type === "type" && ex.word) || (L.kind === "training" && (ex.type === "choice" || ex.type === "pic"));
}
function confidenceDays(c) {
  const e = srs()[L.cur.key];
  if (!e) return 1;
  const box = c === 0 ? 1 : c === 2 ? Math.min(e.box + 1, SRS_DAYS.length - 1) : e.box;
  return SRS_DAYS[box];
}
function rateConfidence(c = 1) {
  if (!confidenceAsked()) { cont(); return; }
  const key = L.cur.key, e = srs()[key];
  if (e && c !== 1) { e.box = c === 0 ? 1 : Math.min(e.box + 1, SRS_DAYS.length - 1); e.due = Date.now() + SRS_DAYS[e.box] * 864e5; }
  L.rated[key] = c; L.conf = 1; save(); cont();
}
/* ---------- A lesson without sound ----------
   Listening and speaking can be switched off for the current round only: what is left of them becomes reading and
   typing (the German sentence to type in the language; dialects without typing build it from tiles instead). */
function quietTask(ex) {
  if (!ex) return ex;
  if (ex.type === "listen" || ex.type === "speak") {
    if (!C.noTyping) return Object.assign({}, ex, { type: "type", word: false, src: ex.de, tiles: undefined });
    return ex.type === "speak" ? degradeSpeak(ex) : degradeAudio(ex);
  }
  return degradeAudio(ex);
}
function quietLesson(on) {
  if (!L) return;
  L.quiet = on;
  if (on) {
    stopSpeaking();
    try { if (APP && window.AndroidBridge.stopListening) window.AndroidBridge.stopListening(); } catch (e) {}
    L.queue = L.queue.map(quietTask);
    if (!L.checked) { L.cur = quietTask(L.cur); L.picked = []; L.sel = null; L.mic = ""; L.heard = null; }
  }
  render();
}
const quietNow = () => !!(L && L.quiet);
/* ---------- Why was it wrong? ----------
   Elaborated feedback for typed and built answers: the answer is compared word by word with the nearest solution, and
   only what can be told for sure is said: accents, a missing or extra ending, the article, the word order, one wrong,
   missing or extra word. Otherwise nothing (the solution alone is shown, as before). */
function explainAnswer(ex, res) {
  if (!ex || !res || !["type", "bank", "listen"].includes(ex.type)) return "";
  const given = res.given || "";
  if (!given.trim() || given === "(übersprungen)") return "";
  if (C.script && ex.type === "type" && /[a-z]/i.test(given) && !/[a-z]/i.test(ex.target)) return `Schreib in der Schrift „${C.script.name}“.`;
  const g = norm(given), sols = (ex.answers || []).map(norm);
  if (!sols.length) return "";
  const best = sols.reduce((a, b) => lev(plain(b), plain(g)) < lev(plain(a), plain(g)) ? b : a);
  const A = best.split(" "), G = g.split(" "), q = x => `„${x}“`;
  if (A.length === G.length) {
    const diff = A.map((x, i) => i).filter(i => A[i] !== G[i]);
    if (!diff.length) return "";
    if (diff.length > 1 && [...A].sort().join(" ") === [...G].sort().join(" ")) return "Die Wörter stimmen, nur die Reihenfolge nicht.";
    if (diff.every(i => plain(A[i]) === plain(G[i]))) return `Achte auf die ${C.rtl ? "Schreibweise" : "Akzente"}: ${diff.map(i => q(A[i])).join(", ")} statt ${diff.map(i => q(G[i])).join(", ")}.`;
    if (diff.length === 1) {
      const a = A[diff[0]], b = G[diff[0]];
      if (a.startsWith(b) && a.length - b.length <= 3) return `Die Endung fehlt: ${q(a)} statt ${q(b)}.`;
      if (b.startsWith(a) && b.length - a.length <= 3) return `Eine Endung zu viel: ${q(a)} statt ${q(b)}.`;
      const art = x => !!C.art && C.art.test(x + " ");
      if (art(a) && art(b)) return `Achte auf den Artikel: ${q(a)} statt ${q(b)}.`;
      if (a.length >= 4 && lev(plain(a), plain(b)) <= 2) return `Fast: Ein, zwei Buchstaben sind anders, ${q(a)} statt ${q(b)}.`;
      return `Ein Wort passt nicht: ${q(a)} statt ${q(b)}.`;
    }
  }
  const missing = A.filter(x => !G.includes(x)), extra = G.filter(x => !A.includes(x));
  if (G.length < A.length && !extra.length && missing.length <= 2) return `Es fehlt ${missing.map(q).join(" und ")}.`;
  if (G.length > A.length && !missing.length && extra.length <= 2) return `${extra.map(q).join(" und ")} gehört nicht in den Satz.`;
  return "";
}
function cont() {
  if (!L || !L.checked) return;
  if (st.settings.hearts && L.kind === "lesson" && st.hearts <= 0) { ui.fail = "hearts"; view = "fail"; render(); return; }
  if (L.kind === "placement" && L.mistakes >= PLACEMENT_MAX) { ui.fail = "placement"; view = "fail"; render(); return; }
  if (L.kind === "master" && L.mistakes > MASTER_ALLOWED[L.level]) { ui.fail = "master"; ui.mu = L.unit; ui.ml = L.level; view = "fail"; render(); return; }
  if (L.kind === "level") levelAdvance();
  if (!L.queue.length) { finish(); return; }
  nextExercise(); render();
}
function finish() {
  syncDay();
  const perfect = L.mistakes === 0, goalBefore = st.dayLessons >= 1;
  clearInterval(blitzTimer);
  const bonusFirst = L.kind === "bonus" && !bonusDone(UNITS[L.unit].id);
  let xp = L.kind === "bonus" ? (bonusFirst ? BONUS_XP : BONUS_REPLAY_XP) : L.kind === "blitz" ? Math.min(30, L.score) : L.kind === "placement" || L.kind === "master" || L.kind === "exam" ? 20 : L.kind === "training" || L.kind === "level" ? 10 : 10 + (perfect ? 5 : 0);
  const comboBonus = L.kind === "blitz" ? 0 : L.bonus || 0;
  xp += comboBonus;
  const boosted = Date.now() < (st.boostUntil || 0);
  if (boosted) xp *= 2;
  let gems = L.kind === "bonus" ? (bonusFirst ? BONUS_GEMS : 0) : L.kind === "lesson" ? 5 + (perfect ? 3 : 0) : L.kind === "placement" ? 10 : L.kind === "master" ? (L.replay ? 2 : 5 + 3 * L.level) : L.kind === "dialog" ? 4 : L.kind === "blitz" ? Math.floor(L.score / 5) : 2;
  st.xp += xp; st.dayLessons++; st.lessons++;
  const weeksBefore = weekStreak(), weekDaysBefore = weekCount();
  const rec = dayRec(); rec.xp += xp; rec.lessons++;
  syncWeeks();
  // Never move this back: a bought pause protection (shop) puts it into the future and must survive a round.
  cs().last = Math.max(cs().last || 0, Date.now());
  // When this course was played and where it grew, so that a merge keeps progress made after a take-back (mergeCuts).
  { const c = cs(), now = Date.now(), gain = c.gainAt || (c.gainAt = {}); c.playedAt = now;
    if (["lesson", "bonus", "master"].includes(L.kind) && UNITS[L.unit]) gain[UNITS[L.unit].id] = now; }
  if (perfect && L.kind === "lesson") { st.perfect = (st.perfect || 0) + 1; bump(rec, "perfect"); }
  let blitz = null;
  if (L.kind === "blitz") {
    const c = cs(), before = c.blitzBest || 0;
    c.blitzBest = Math.max(before, L.score); best(rec, "blitzBest", L.score);
    blitz = { score: L.score, best: c.blitzBest, record: L.score > before && L.score > 0 };
  }
  let master = null, dialog = "";
  if (L.kind === "master") {
    const c = cs(), id = UNITS[L.unit].id; c.mastery = c.mastery || {};
    if ((c.mastery[id] || 0) === L.level) c.mastery[id] = L.level + 1;
    master = { title: UNITS[L.unit].title, level: c.mastery[id] };
  }
  if (L.kind === "dialog") { const c = cs(); c.dialogs = c.dialogs || {}; c.dialogs[L.scene.id] = true; dialog = L.scene.title; }
  const exam = L.kind === "exam" ? examResult() : null;
  let bonus = "";
  if (L.kind === "bonus") { const c = cs(); c.bonus = c.bonus || {}; c.bonus[UNITS[L.unit].id] = true; bonus = bonusTitle(L.game); }
  if (L.kind === "placement") { unlockThrough(L.unit); st.placementPassed = true; }
  if (L.kind === "level") { cs().levelAsked = true; if (L.step > 0) st.placementPassed = true; }
  const before = shownStreak();
  let freezeUsed = 0;
  if (st.lastDay !== dayStr()) {
    const missed = missedDays();
    if (st.lastDay && missed === 0) st.streak++;
    else if (st.lastDay && missed <= (st.freezes || 0)) { st.freezes -= missed; freezeUsed = missed; st.streak++; }
    else st.streak = 1;
    st.lastDay = dayStr();
  }
  st.bestStreak = Math.max(st.bestStreak || 0, st.streak);
  pruneHistory();
  if (L.kind === "lesson") { const id = UNITS[L.unit].id; if (L.lesson === done(id)) { cs().progress[id] = done(id) + 1; ui.grown = { code: CODE, id: `${L.unit}-${L.lesson}` }; } }
  const fresh = checkBadges(); // after the progress, so that a badge for a lesson or unit comes with it
  gems += fresh.length * 10;
  st.gems = (st.gems || 0) + gems;
  if (bonusFirst) ui.grown = { code: CODE, id: `${L.unit}-b` }; // played on the path (motion.js)
  // Finishing the last unit of a level opens the next level's tab on the path.
  const nextUnit = UNITS[L.unit + 1];
  if ((L.kind === "lesson" || L.kind === "placement" || L.kind === "bonus") && nextUnit && unitComplete(L.unit) && nextUnit.level !== UNITS[L.unit].level) ui.level = nextUnit.level;
  let heartsGained = 0;
  if (L.kind === "training" && st.settings.hearts) {
    syncHearts();
    const before = st.hearts;
    st.hearts = Math.min(MAX_HEARTS, st.hearts + Math.floor(L.right / RIGHT_PER_HEART));
    if (st.hearts === MAX_HEARTS) st.heartsTs = 0;
    heartsGained = st.hearts - before;
  }
  const quests = claimQuests();
  const miles = checkMiles(); // after the quests, their XP count too
  gems += miles.length * MILE_GEMS; st.gems += miles.length * MILE_GEMS;
  const parts = checkAvatarMilestones(); // free parts for the fox (avatar.js), after the progress of this round counts
  save();
  const right = L.kind === "level" || L.kind === "exam" ? L.right : L.done, answered = right + L.mistakes;
  result = { xp, perfect, acc: Math.round(100 * right / Math.max(1, answered)), secs: Math.round((Date.now() - L.startedAt) / 1000),
    quizLearn: L.kind === "lesson" && C.quiz && !!UNITS[L.unit].plan[L.lesson].cards, streakUp: st.streak > before ? st.streak : 0, goal: !goalBefore, training: L.kind === "training", vocab: !!L.vocab, badges: fresh, miles, parts,
    placement: L.kind === "placement" ? UNITS[L.unit].title : "", refill: !!L.refill, heartsGained,
    level: L.kind === "level" ? { steps: L.steps, passed: L.step } : null,
    comboBonus, bestCombo: L.bestCombo || 0, blitz, quests, gems, boosted, freezeUsed, master, dialog, bonus, exam,
    unitDone: L.kind === "lesson" && done(UNITS[L.unit].id) >= lessonsOf(UNITS[L.unit]) && L.lesson === lessonsOf(UNITS[L.unit]) - 1,
    lesson: L.kind === "lesson" ? { u: L.unit, n: L.lesson + 1 } : null,
    memory: memoryResult(), newDay: weekCount() > weekDaysBefore, weekUp: weekStreak() > weeksBefore ? weekStreak() : 0 };
  const lost = exam && !exam.passed;
  sfx(lost ? "bad" : "win"); view = "result"; L = null; render(); if (!lost) confetti(); reportDay(); reportLearningDay();
}

/* A short burst of confetti; skipped when the viewer prefers reduced motion. */
function confetti() {
  try {
    if (typeof requestAnimationFrame !== "function" || !window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = document.createElement("canvas"), dpr = window.devicePixelRatio || 1, W = innerWidth, H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60";
    document.body.appendChild(cv);
    const g = cv.getContext("2d"); g.scale(dpr, dpr);
    const css = getComputedStyle(document.documentElement), cols = ["--accent", "--gold", "--good", "--heart", "--flame"].map(v => css.getPropertyValue(v).trim() || "#2456E8");
    const parts = Array.from({ length: 110 }, () => ({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .35, vx: (Math.random() - .5) * 9, vy: -Math.random() * 11 - 4,
      r: Math.random() * Math.PI, vr: (Math.random() - .5) * .3, w: 6 + Math.random() * 6, h: 4 + Math.random() * 4, c: cols[Math.floor(Math.random() * cols.length)] }));
    const t0 = performance.now();
    (function frame(t) {
      const k = (t - t0) / 1800; g.clearRect(0, 0, W, H);
      for (const p of parts) { p.x += p.vx; p.y += p.vy; p.vy += .32; p.vx *= .99; p.r += p.vr;
        g.save(); g.globalAlpha = Math.max(0, 1 - k); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore(); }
      if (k < 1) requestAnimationFrame(frame); else cv.remove();
    })(t0);
  } catch (e) {}
}
