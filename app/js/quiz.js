"use strict";
/* ---------- Knowledge packs (pack format 4, kind "knowledge") ----------
   Courses that teach a subject instead of a language, e.g. for the German boating licences. A unit has cards (a short
   text with its key points and one or more checks) and official questions (four answers, the first one is right).
   courseFromPack() turns the questions into the unit's "words", so the word memory (srs), repetition, statistics and
   merging work unchanged; the lesson plan of a unit is made by quizPlan() in content.js.
   Two ways to use a course, chosen once and switchable at any time (cs().mode): "learn" is the path with cards first
   and the official questions at the end of each unit; "refresh" opens everything and only asks questions. */
const quizMode = () => C.quiz ? cs().mode || "" : "";
const refreshing = () => quizMode() === "refresh";
function setQuizMode(mode) {
  const c = cs();
  c.mode = mode; c.quiz = true; // quiz: tells the languages apart from other courses even without the pack (isLanguage)
  c.last = Math.max(c.last || 0, Date.now()); // a time of refreshing is no break on the path
  ui.pop = null; ui.level = null; save();
}

/* ---------- Tasks ---------- */
const quizOptions = (a, keep) => { const opts = keep ? a.map((t, i) => i) : shuffle(a.map((t, i) => i)); return { opts: opts.map(i => a[i]), ans: opts.indexOf(0) }; };
const questionTask = w => Object.assign({ type: "quiz", official: true, item: w, src: w.de, target: w.t, answers: [w.t], pic: w.pic, card: w.card, no: w.no, key: "w:" + w.id }, quizOptions(w.a));
const checkTask = (c, card) => Object.assign({ type: "quiz", src: c.q, target: c.a[0], answers: [c.a[0]], why: c.why || "", pic: c.pic || "", card: card.id, key: "c:" + c.id }, quizOptions(c.a));
const cardTask = card => ({ type: "card", card, key: "k:" + card.id });
const againTask = ex => { const right = ex.opts[ex.ans], opts = shuffle(ex.opts); return Object.assign({}, ex, { opts, ans: opts.indexOf(right) }); };
const quizCard = id => UNITS.flatMap(u => u.cards || []).find(c => c.id === id) || null;

/* A learning lesson: every card is followed by its first check, further checks and some of the lesson before come at
   the end. The last lessons of a unit are its official questions, all of them. */
function quizLessonQueue(u, li) {
  const step = u.plan[li];
  if (step.questions) return shuffle(step.questions.map(i => questionTask(u.words[i])));
  const cards = step.cards.map(i => u.cards[i]), later = [], queue = [];
  for (const card of cards) {
    queue.push(cardTask(card));
    card.checks.forEach((c, i) => (i ? later : queue).push(checkTask(c, card)));
  }
  const before = li > 0 && u.plan[li - 1].cards ? u.plan[li - 1].cards.flatMap(i => u.cards[i].checks.map(c => checkTask(c, u.cards[i]))) : [];
  return queue.concat(shuffle(later.concat(sample(before, 2))));
}
function startQuizLesson(ui_, li) { beginLesson({ kind: "lesson", unit: ui_, lesson: li, queue: quizLessonQueue(UNITS[ui_], li) }); }

/* Practice: open mistakes first, then due questions, then new ones (only when refreshing), then the least sure. */
const QUIZ_ROUND = 15, QUIZ_SURE = 3;
const questionSure = w => (srs()["w:" + w.id] || {}).box >= QUIZ_SURE;
function quizPick(words, n) {
  const all = srs(), now = Date.now(), wrong = new Set(cs().mistakes);
  const rank = w => { const e = all["w:" + w.id]; return wrong.has("w:" + w.id) ? 0 : e && e.due <= now ? 1 : !e ? 2 : 3 + e.box; };
  return shuffle(words).sort((a, b) => rank(a) - rank(b)).slice(0, n);
}
function startQuizTraining(unit, refill) {
  const units = unit === undefined ? openUnits() : [UNITS[unit]];
  let words = units.flatMap(u => u.words);
  if (!refreshing()) { const known = words.filter(wordKnown); if (known.length) words = known; }
  beginLesson({ kind: "training", vocab: !refill, refill: !!refill, queue: shuffle(quizPick(words, QUIZ_ROUND)).map(questionTask) });
}
/* Who refreshes knows most of it already: a question right at the first try is sure at once instead of coming back tomorrow. */
function quizMemory(ex, ok) {
  if (!ex.official) return;
  const first = !srs()[ex.key];
  srsUpdate(ex.key, ok);
  const e = srs()[ex.key];
  if (ok && first && refreshing() && e) { e.box = QUIZ_SURE; e.due = Date.now() + SRS_DAYS[QUIZ_SURE] * 864e5; }
}
const PLACEMENT_QUESTIONS = 12;
const quizPlacementQueue = units => sample(units.flatMap(u => u.words), PLACEMENT_QUESTIONS).map(questionTask);
const quizMasterQueue = u => sample(u.words, 12).map(questionTask);

/* ---------- Mock exam ----------
   Draws as many questions from each part of the official catalogue as the real paper has (pack field exam). Like there,
   nothing is said about right or wrong until the end. */
function startExam(id) {
  const x = C.exams.find(e => e.id === id);
  if (!x) return;
  const words = ALL_WORDS.filter(w => w.no);
  const queue = x.parts.flatMap(p => sample(words.filter(w => w.no >= p.from && w.no <= p.to), p.n)).map(questionTask);
  beginLesson({ kind: "exam", exam: x, wrong: [], hits: [], queue });
}
function examAnswer(ok) {
  const ex = L.cur, c = cs();
  L.checked = true; L.res = { ok, given: givenText(ex) }; L.done++;
  trackAnswer(ex, ok); quizMemory(ex, ok);
  if (ok) { L.right++; L.hits.push(ex.no); c.mistakes = c.mistakes.filter(k => k !== ex.key); }
  else {
    L.mistakes++; L.wrong.push({ q: ex.src, given: L.res.given, a: ex.target, pic: ex.pic });
    if (!c.mistakes.includes(ex.key)) c.mistakes = [ex.key, ...c.mistakes].slice(0, 40);
  }
  sfx("tap"); save(); cont();
}
function examResult() {
  const c = cs(), x = L.exam;
  const parts = x.parts.map(p => ({ name: p.name, n: p.n, pass: p.pass || 0, right: L.hits.filter(no => no >= p.from && no <= p.to).length }));
  const passed = L.right >= (x.pass || 0) && parts.every(p => p.right >= p.pass), all = c.exams || (c.exams = {}), e = all[x.id] || (all[x.id] = { n: 0, passed: 0, best: 0 });
  e.n++; if (passed) e.passed++;
  e.best = Math.max(e.best, L.right);
  return { name: x.name, right: L.right, total: L.right + L.mistakes, pass: x.pass || 0, parts, passed, wrong: L.wrong };
}

/* ---------- Views ---------- */
// Only pictures inside the pack (data: URIs of real images) reach the page.
const PIC_URI = /^data:image\/(webp|png|jpeg|gif);base64,[A-Za-z0-9+/=]+$/;
const picImg = (key, alt, cls = "") => { const p = C.pics[key]; return p && PIC_URI.test(p) ? `<img${cls} src="${p}" alt="${esc(alt)}">` : ""; };
function quizPic(key, alt = "Abbildung zur Frage") {
  const imgs = [].concat(key || []).map(k => picImg(k, alt)).join("");
  return imgs ? `<span class="qpic">${imgs}</span>` : "";
}
// The catalogue has small pictures in the middle of its texts (sound signals): ⟦picture|description⟧.
const PIC_MARK = /⟦([^|⟧]+)(?:\|([^⟧]*))?⟧/g;
const quizText = s => esc(s).replace(PIC_MARK, (m, key, alt) => picImg(key, "", ' class="qinline"').replace('alt=""', `alt="${alt || "Zeichen"}"`));
const quizPlain = s => String(s).replace(PIC_MARK, (m, key, alt) => alt ? `(${alt})` : "");
const cardBodyHTML = c => `${quizPic(c.pic, c.title)}${c.text ? `<p>${esc(c.text)}</p>` : ""}${c.points && c.points.length ? `<ul>${c.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}`;
const cardHTML = c => `<div class="tag">Wissen</div><h2>${esc(c.title)}</h2><div class="kcard">${cardBodyHTML(c)}</div>`;
function quizHTML(ex) {
  return `<div class="tag">${ex.official ? `Prüfungsfrage ${ex.no || ""}` : "Verstanden?"}</div><h2 class="qtext">${quizText(ex.src)}</h2>${quizPic(ex.pic)}
    <div class="choices qchoices">${ex.opts.map((o, i) => `<button class="choice ${optClass(i, ex)}" data-act="sel" data-i="${i}"><span class="num">${i + 1}</span><span>${quizText(o)}</span></button>`).join("")}</div>`;
}
/* After a wrong answer: the reason, or the card that explains it, to read on the spot. */
function quizWhyHTML(ex, ok) {
  if (ex.why) return `<p class="why">${esc(ex.why)}</p>`;
  const card = ok ? null : quizCard(ex.card);
  return card ? `<details class="qread"><summary>Nachlesen: ${esc(card.title)}</summary><div class="kcard">${cardBodyHTML(card)}</div></details>` : "";
}
const sureCount = words => words.filter(questionSure).length;
const modeSwitchHTML = () => `<div class="modeswitch"><span class="seg" role="group" aria-label="Lernart">${[["learn", "Neu lernen"], ["refresh", "Auffrischen"]].map(([v, n]) =>
  `<button class="${quizMode() === v ? "on" : ""}" data-act="quizmode" data-v="${v}" aria-pressed="${quizMode() === v}">${n}</button>`).join("")}</span></div>`;
const modeAskHTML = () => `<div class="panel"><h3>${esc(C.name)}: Wie möchtest du lernen?</h3>
  <button class="btn wide" data-act="quizmode" data-v="learn">Neu lernen</button>
  <p class="muted">Schritt für Schritt: erst die Inhalte, am Ende jeder Einheit die amtlichen Prüfungsfragen.</p>
  <button class="btn ghost wide" data-act="quizmode" data-v="refresh">Nur auffrischen</button>
  <p class="muted">Ich habe den Schein schon. Alles ist offen, es kommen gleich Prüfungsfragen, und was du sicher kannst, kommt seltener.</p>
  <p class="muted">Du kannst jederzeit wechseln.</p></div>`;
function examPanelHTML() {
  const done_ = cs().exams || {};
  return C.exams.length ? `<div class="panel"><h3>Probeprüfung</h3>${C.exams.map(x => { const e = done_[x.id], n = x.parts.reduce((a, p) => a + p.n, 0);
    return `<button class="btn ghost wide" data-act="exam" data-id="${esc(x.id)}">${esc(x.name)}</button>
      <p class="muted">${n} Fragen. Zum Bestehen: ${x.pass ? `${x.pass} richtige insgesamt` : x.parts.map(p => `${p.pass} von ${p.n} ${esc(p.name)}`).join(", ")}.${e ? ` Bisher ${e.passed} von ${e.n} bestanden, Bestwert ${e.best}.` : ""}</p>${x.note ? `<p class="muted">${esc(x.note)}</p>` : ""}`; }).join("")}</div>` : "";
}
const sourceHTML = () => C.source ? `<p class="muted qsource">${esc(C.source)}</p>` : "";
/* The "Lernweg" tab while refreshing: one button for a mixed round, below every unit with its state. */
function refreshHTML() {
  const sure = sureCount(ALL_WORDS), wrong = cs().mistakes.filter(k => k.startsWith("w:")).length, level = shownLevel();
  const rows = UNITS.map((u, i) => { if (u.level !== level) return ""; const s = sureCount(u.words);
    return `<div class="runit"><div><b>${esc(u.title)}</b><small>${s} von ${u.words.length} sicher</small></div>
      <span class="meter"><i style="width:${100 * s / Math.max(1, u.words.length)}%"></i></span>
      <div class="ractions"><button class="btn ghost" data-act="quizcards" data-u="${i}">Nachlesen</button><button class="btn" data-act="quizunit" data-u="${i}">Fragen</button></div></div>`; }).join("");
  return `<div class="panel"><h3>${sure} von ${ALL_WORDS.length} Fragen sicher</h3>
      ${wrong ? `<p class="muted">${wrong} zuletzt falsch, die kommen zuerst.</p>` : ""}
      <button class="btn wide" data-act="train">Auffrischen starten</button></div>
    ${examPanelHTML()}${levelsHTML()}<div class="panel runits">${rows}</div>${sourceHTML()}`;
}
const quizPathHTML = () => !quizMode() ? modeAskHTML() + sourceHTML()
  : refreshing() ? modeSwitchHTML() + refreshHTML()
  : `${modeSwitchHTML()}${levelsHTML()}<div class="path">${pathUnitsHTML()}</div>${sourceHTML()}`;
const quizCardsModalHTML = u => modal(esc(u.title), `<div class="kcards">${u.cards.map(c => `<details class="qread"><summary>${esc(c.title)}</summary><div class="kcard">${cardBodyHTML(c)}</div></details>`).join("")}</div>
  <button class="btn wide" data-act="closemodal">Schließen</button>`);
function examResultHTML(x) {
  return `<p class="muted" style="font-size:1.05rem">${x.right} von ${x.total} richtig${x.pass ? `, nötig sind ${x.pass}` : ""}.</p>
    ${x.pass ? "" : `<ul class="qparts">${x.parts.map(p => `<li><span class="${p.right >= p.pass ? "ok" : "no"}">${p.right >= p.pass ? "✓" : "✗"}</span> ${esc(p.name)}: ${p.right} von ${p.n}, nötig ${p.pass}</li>`).join("")}</ul>`}
    ${x.wrong.length ? `<details class="qread"><summary>${x.wrong.length} Fehler ansehen</summary>${x.wrong.map(w => `<div class="qwrong"><b>${quizText(w.q)}</b>${quizPic(w.pic)}
      <span class="no">✗ ${quizText(w.given || "keine Antwort")}</span><span class="ok">✓ ${quizText(w.a)}</span></div>`).join("")}</details>` : ""}`;
}
