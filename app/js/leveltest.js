"use strict";
/* ---------- Level test ----------
   Finds the level to start with, for every pack from its own content: level by level (first the script, if the pack
   teaches one) LEVEL_PLAN is asked until LEVEL_PASS answers are right (next level) or LEVEL_FAIL are wrong (the end).
   One of the two always happens within the plan. The result only suggests: nothing opens until the learner picks it. */
const LEVEL_PLAN = ["choiceRev", "bankRev", "gap", "listenWord", "bank", "type", "listen", "gap"];
const LEVEL_SCRIPT_PLAN = ["read", "choiceRev", "hear", "readRev", "read", "spell", "choiceRev", "readRev"];
const LEVEL_FAIL = 3, LEVEL_PASS = LEVEL_PLAN.length - LEVEL_FAIL + 1;

function levelSteps() {
  const steps = [];
  UNITS.forEach((u, i) => {
    const id = u.script ? "script" : u.level, cur = steps[steps.length - 1];
    if (cur && cur.id === id) { cur.last = i; return; }
    steps.push({ id, first: i, last: i, tag: u.script ? "Schrift" : u.level, right: 0, wrong: 0,
      name: u.script ? "Schrift" : LEVEL_NAMES[u.level] ? `${LEVEL_NAMES[u.level]} (${u.level})` : u.level });
  });
  return steps;
}
function levelQueue(step) {
  const units = UNITS.slice(step.first, step.last + 1);
  const p = { words: units.flatMap(u => u.words), sentences: units.flatMap(u => u.sentences), used: new Set(), prefer: new Set() };
  return (step.id === "script" ? LEVEL_SCRIPT_PLAN : LEVEL_PLAN).map(k => generate(k, p)).filter(Boolean);
}
function startLevelTest() {
  const steps = levelSteps();
  if (!steps.length) return;
  beginLesson({ kind: "level", steps, step: 0, queue: levelQueue(steps[0]) });
  L.total = steps.length * LEVEL_PLAN.length; render();
}
/* Unlike in lessons, answers leave the word memory alone: a word that was only guessed at here would otherwise count
   as known and never be introduced. */
function levelAnswer(ok) {
  const s = L.steps[L.step];
  bump(dayRec(), ok ? "right" : "wrong");
  L.done++;
  if (ok) { s.right++; L.right++; } else { s.wrong++; L.mistakes++; }
}
function levelAdvance() {
  const s = L.steps[L.step];
  if (s.wrong >= LEVEL_FAIL) { L.queue = []; return; }
  if (s.right < LEVEL_PASS) return;
  L.step++;
  L.done = L.step * LEVEL_PLAN.length;
  L.queue = L.step < L.steps.length ? levelQueue(L.steps[L.step]) : [];
}
function unlockThrough(last) {
  const c = cs(), now = Date.now();
  c.bonus = c.bonus || {}; c.gainAt = c.gainAt || {};
  for (let i = 0; i <= last; i++) { const u = UNITS[i]; c.progress[u.id] = lessonsOf(u); c.bonus[u.id] = true; c.gainAt[u.id] = now; }
}
function enterLevel(last) {
  if (!result || !result.level) return;
  unlockThrough(last); ui.level = null; save();
}
const openThrough = last => UNITS.slice(0, last + 1).every((u, i) => unitComplete(i));

const levelNoticeDue = () => !C.quiz && UNITS.length > 0 && !cs().levelAsked && courseDone(CODE) === 0;
const levelNoticeHTML = () => `<div class="panel notice"><h3>🧭 Schon Vorkenntnisse?</h3>
  <p class="muted">Der Einstufungstest zeigt, ab welcher Stufe du in ${esc(C.name)} einsteigen kannst.</p>
  <button class="btn wide" data-act="leveltest">Einstufungstest</button>
  <div class="row" style="justify-content:flex-end"><button class="linkbtn" data-act="levelhide">Ausblenden</button></div></div>`;
function levelModalHTML() {
  const steps = levelSteps();
  return modal(`Einstufungstest: ${esc(C.name)}`, `<p class="muted">${LEVEL_PASS} bis ${LEVEL_PLAN.length} Aufgaben pro Stufe, von leicht bis schwer: ${steps.map(s => esc(s.name)).join(", ")}.
      Nach ${LEVEL_FAIL} Fehlern in einer Stufe ist der Test zu Ende.</p>
    <p class="muted">Danach bekommst du eine Empfehlung und entscheidest selbst, wo du anfängst. Dein Fortschritt bleibt erhalten.</p>
    <button class="btn wide" data-act="startleveltest">Test starten</button><button class="btn ghost wide" data-act="closemodal">Abbrechen</button>`);
}
const levelTitle = r => r.passed === r.steps.length ? "Alle Stufen geschafft!" : `Dein Start: ${esc(r.steps[r.passed].name)}`;
function levelResultHTML(r) {
  const rows = r.steps.filter(s => s.right + s.wrong).map((s, i) => `<div class="lvrow"><b>${esc(s.name)}</b><span>${s.right} von ${s.right + s.wrong} richtig</span><span class="${i < r.passed ? "ok" : "no"}">${i < r.passed ? "✓ sicher" : "hier ansetzen"}</span></div>`).join("");
  return `<div class="lvrows">${rows}</div>${levelButtonsHTML(r)}`;
}
function levelButtonsHTML(r) {
  const all = r.passed === r.steps.length, last = all ? UNITS.length - 1 : r.steps[r.passed].first - 1;
  if (openThrough(last)) return `<button class="btn wide" id="contBtn" data-act="resultdone">Weiter</button>`;
  const easier = r.steps[r.passed - 1], before = easier.first - 1;
  return `<button class="btn wide" id="contBtn" data-act="enterlevel" data-u="${last}">${all ? "Alle Einheiten freischalten" : `Ab ${esc(r.steps[r.passed].name)} lernen`}</button>
    ${openThrough(before) ? "" : `<button class="btn ghost wide" data-act="enterlevel" data-u="${before}">Lieber ab ${esc(easier.name)}</button>`}
    <button class="btn ghost wide" data-act="resultdone">Nichts freischalten</button>`;
}
