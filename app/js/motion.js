"use strict";
/* ---------- Motion ----------
   Small reactions when something happens. render() redraws the whole screen, so CSS transitions never see an old value:
   fxBefore() measures the old screen, fxAfter() compares it with the new one and plays what changed.
   Rules: nothing waits for an animation and nothing blocks a tap (the next render simply cuts it off), only transform and
   opacity move (except the small progress bar), and "Bewegung reduzieren" switches all of it off. */
const still = () => typeof matchMedia !== "function" || !document.body || !document.body.animate || matchMedia("(prefers-reduced-motion: reduce)").matches;
const POP = "cubic-bezier(.3, 1.6, .5, 1)";
const move = (e, frames, duration, o = {}) => e ? e.animate(frames, Object.assign({ duration, easing: "ease-out" }, o)) : null;
const popFx = (e, delay = 0, from = .6) => move(e, [{ transform: `scale(${from})` }, { transform: "scale(1)" }], 320, { easing: POP, delay, fill: "backwards" });
const bounceFx = (e, delay = 0) => move(e, [{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }], 320, { delay });
const liftFx = (e, delay = 0) => move(e, [{ transform: "translateY(0)" }, { transform: "translateY(-8px)" }, { transform: "translateY(0)" }], 300, { delay });
const shakeFx = e => move(e, [0, -6, 6, -4, 4, 0].map(x => ({ transform: `translateX(${x}px)` })), 320);

/* Leaves and rising texts fly in their own layer beside #app, so a redraw doesn't cut them off. */
const FX_MAX = 48;
function fxLayer() {
  let box = document.getElementById("fx");
  if (!box) { box = document.createElement("div"); box.id = "fx"; box.setAttribute("aria-hidden", "true"); document.body.appendChild(box); }
  return box;
}
function flyAway(e, frames, duration) {
  const box = fxLayer();
  if (box.childElementCount >= FX_MAX) return;
  box.appendChild(e);
  e.animate(frames, { duration, easing: "ease-out", fill: "forwards" }).onfinish = () => e.remove();
}
function leafColors() {
  const u = L && L.unit !== undefined ? L.unit : UNITS.length ? todayUnit() : 0, k = treeKind(u);
  return k.fir ? ["#2E6B45", "#5FA06F", "#9CC3D9"] : [k.c1, k.c2];
}
const GOLD = ["#F0A20E", "#F2CC4E", "#FFE08A"];
function burst(target, n = 8, colors = leafColors()) {
  const r = target && target.getBoundingClientRect();
  if (!r || !r.width || r.bottom < 0 || r.top > innerHeight) return;
  for (let i = 0; i < n; i++) {
    const e = document.createElement("i"), size = rnd(8, 13), dx = rnd(-75, 75), up = rnd(30, 85), turn = rnd(-220, 220);
    e.style.cssText = `left:${r.left + r.width * rnd(.25, .75)}px;top:${r.top + r.height * .4}px;width:${size}px;height:${size}px;background:${pick(colors)}`;
    flyAway(e, [{ transform: "translate(0, 0) rotate(0deg) scale(.4)", opacity: 1 },
      { transform: `translate(${dx * .65}px, ${-up}px) rotate(${turn * .5}deg) scale(1)`, opacity: 1, offset: .4 },
      { transform: `translate(${dx}px, ${rnd(5, 45)}px) rotate(${turn}deg) scale(.8)`, opacity: 0 }], rnd(600, 900));
  }
}
function floatText(r, text, { down = false, big = false } = {}) {
  if (!r || (!r.width && !r.height)) return;
  const e = document.createElement("b"), y = down ? 46 : big ? -110 : -34;
  e.textContent = text; if (big) e.className = "big";
  e.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px`;
  flyAway(e, [{ transform: "translate(-50%, -50%) scale(.6)", opacity: 0 }, { transform: `translate(-50%, calc(-50% + ${y * .4}px)) scale(1.15)`, opacity: 1, offset: .3 },
    { transform: `translate(-50%, calc(-50% + ${y}px)) scale(1)`, opacity: 0 }], big ? 1000 : 850);
}
/* The real value is already in the page, only the display runs up to it: a cut-off count never shows a wrong number. */
function countUp(e, from, to, ms = 600) {
  if (!e || from === to) return;
  const t0 = performance.now();
  e.textContent = from;
  (function step(t) {
    if (!e.isConnected) return;
    const k = Math.min(1, Math.max(0, (t - t0) / ms));
    e.textContent = Math.round(from + (to - from) * (1 - (1 - k) ** 3));
    if (k < 1) requestAnimationFrame(step);
  })(t0);
}

const seen = { round: null, ex: null, checked: false, pct: 0, hearts: NaN, msgs: 0, wrong: [], game: null, gems: null, homeHearts: null, result: null };
let fxQueue = [];
/** Plays fn after the next render, when the new screen stands. */
const fxSoon = fn => { fxQueue.push(fn); };

function tileSpots() {
  const spots = {};
  for (const e of app.querySelectorAll('.bank [data-act="pick"], .answer [data-act="unpick"]')) {
    const id = e.dataset.id;
    if (!spots[id] || e.dataset.act === "unpick") spots[id] = { e, r: e.getBoundingClientRect() };
  }
  return spots;
}
function fxBefore() {
  if (still()) return null;
  return view === "lesson" && L && L.cur && L.cur === seen.ex && !L.checked && L.cur.tiles ? tileSpots() : null;
}
function fxAfter(before) {
  const queue = fxQueue; fxQueue = [];
  if (still()) { ui.grown = null; return; }
  try {
    if (view === "lesson" && L) lessonFx(before);
    else if (view === "result" && result && seen.result !== result) { seen.result = result; resultFx(); }
    else if (view === "home") homeFx();
    for (const fn of queue) fn();
  } catch (e) {} // decoration only: it must never stop a lesson
}

/* ---------- Lessons ---------- */
function lessonFx(before) {
  const ex = L.cur, sameRound = seen.round === L, sameEx = sameRound && seen.ex === ex;
  if (before) {
    const now = tileSpots();
    for (const id in now) {
      const a = before[id], b = now[id];
      if (!a) continue;
      const dx = a.r.left - b.r.left, dy = a.r.top - b.r.top;
      if (Math.abs(dx) + Math.abs(dy) > 2) move(b.e, [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0, 0)" }], 170);
    }
  }
  const answered = L.checked && !(sameEx && seen.checked);
  const pct = Math.max(3, Math.round(100 * L.done / Math.max(1, L.total)));
  const bar = app.querySelector(".l-top .bar:not(.blitz) > i"), fox = app.querySelector(".barfox");
  if (bar && fox && sameRound && pct !== seen.pct) {
    const dx = (seen.pct - pct) / 100 * bar.parentElement.clientWidth, turn = L.comboNow ? 360 : 0;
    move(bar, [{ width: seen.pct + "%" }, { width: pct + "%" }], 450);
    move(fox, [{ transform: `translate(${dx}px, 0) rotate(0deg)` }, { transform: `translate(${dx / 2}px, -10px) rotate(${turn ? 180 : -10}deg)` }, { transform: `translate(0, 0) rotate(${turn}deg)` }], 450);
  } else if (fox && answered && L.res && !L.res.ok) shakeFx(fox);

  const heart = app.querySelector(".l-top .stat.heart"), hearts = heart ? parseInt(heart.textContent, 10) : NaN;
  if (sameRound && hearts < seen.hearts) { shakeFx(heart); floatText(heart.getBoundingClientRect(), "💔", { down: true }); }

  if (ex && answered && L.res && !["intro", "card", "match", "dialog", "game"].includes(ex.type)) answerFx(ex, L.res.ok);
  if (ex && answered && ["match", "dialog", "game"].includes(ex.type)) burst(app.querySelector(".l-foot .ico") || app.querySelector(".l-foot"), 12);

  const msgs = [...app.querySelectorAll(".msg")];
  if (sameEx && msgs.length > seen.msgs) msgs.slice(seen.msgs).forEach((e, i) =>
    move(e, [{ transform: `translateX(${e.classList.contains("me") ? 24 : -24}px)`, opacity: 0 }, { transform: "translateX(0)", opacity: 1 }], 220, { delay: i * 120, fill: "backwards" }));
  const wrong = ex && (ex.type === "dialog" || ex.type === "game") ? [...app.querySelectorAll(".choice.wrong")] : [];
  if (sameEx) wrong.filter(e => !seen.wrong.includes(e.dataset.i)).forEach(shakeFx);

  const g = L.game || null, was = seen.game && seen.game.g === g ? seen.game : null;
  if (g && was) gameFx(g, was);
  Object.assign(seen, { round: L, ex, checked: L.checked, pct, hearts, msgs: msgs.length, wrong: wrong.map(e => e.dataset.i), game: g && gameState(g) });
}
function answerFx(ex, ok) {
  const at = ex.type === "choice" || ex.type === "pic" || ex.type === "quiz" ? app.querySelector(ok ? ".choice.right, .pic.right" : ".choice.wrong, .pic.wrong")
    : app.querySelector(ex.type === "gap" ? ".slot" : ex.type === "type" ? "textarea.type" : ".answer");
  if (!ok) { shakeFx(at); return; }
  if (ex.type === "bank" || ex.type === "listen") app.querySelectorAll(".answer .tile").forEach((e, i) => liftFx(e, i * 35));
  else if (ex.type !== "type") move(at, [{ transform: "scale(1)" }, { transform: "scale(1.04)" }, { transform: "scale(1)" }], 280);
  if (L.kind !== "blitz") burst(ex.type === "type" || !at ? app.querySelector(".l-foot .ico") : at, Math.min(14, 6 + (L.combo || 0)));
  const combo = app.querySelector(".combo");
  if (combo && L.comboNow) floatText(combo.getBoundingClientRect(), `+${L.comboNow} XP`, { down: true });
  else if (combo && L.combo === 3) popFx(combo, 0, .3);
}

/* ---------- Mini games ---------- */
const cardsUp = g => g.kind === "memory" ? g.cards.map((c, i) => i).filter(i => g.open.includes(i) || g.found.has(g.cards[i].p)) : [];
const gameState = g => ({ g, i: g.i || 0, q: g.q || 0, picked: g.picked ? g.picked.length : 0, found: g.found ? g.found.size : 0, up: cardsUp(g),
  letters: g.guessed ? new Set(g.guessed) : null, lives: g.lives, reveal: !!g.reveal });
function gameFx(g, was) {
  const now = gameState(g);
  if (g.kind === "scramble") {
    if (now.i > was.i) {
      burst(app.querySelector(".scr-answer"), 10);
      if (!L.checked) app.querySelectorAll(".bank .tile").forEach((e, i) => popFx(e, i * 25));
    } else if (now.picked > was.picked) popFx(app.querySelectorAll(".scr-slot")[now.picked - 1]);
  }
  if (g.kind === "wordsearch" && now.found > was.found) {
    const cells = g.words[[...g.found].pop()].cells.map(([r, c]) => app.querySelector(`[data-act="ws"][data-r="${r}"][data-c="${c}"]`));
    cells.forEach((e, i) => bounceFx(e, i * 45));
    burst(cells[Math.floor(cells.length / 2)], 8);
  }
  if (g.kind === "memory") {
    const cards = app.querySelectorAll(".mem-card");
    const turned = [...now.up.filter(i => !was.up.includes(i)), ...was.up.filter(i => !now.up.includes(i))];
    for (const i of turned) move(cards[i], [{ transform: "perspective(500px) rotateY(90deg)" }, { transform: "perspective(500px) rotateY(0deg)" }], 200);
    if (now.found > was.found) { const p = [...g.found].pop(); g.cards.forEach((c, i) => { if (c.p === p) burst(cards[i], 5); }); }
  }
  if (g.kind === "guess" && now.i === was.i) {
    const slots = app.querySelectorAll(".guess-word .scr-slot");
    [...g.words[g.i].word].forEach((ch, i) => { if (!was.letters.has(ch) && !was.reveal && (g.guessed.has(ch) || g.reveal)) popFx(slots[i], i * 25); });
    if (now.lives < was.lives) shakeFx(app.querySelector(".guess-word"));
    if (now.reveal && !was.reveal && now.lives > 0) burst(app.querySelector(".guess-word"), 10);
  }
  if (g.kind === "story" && now.q > was.q && !L.checked) burst(app.querySelector(".l-main .tag"), 8);
}

/* ---------- Result ---------- */
function resultFx() {
  for (const e of app.querySelectorAll("[data-count]")) countUp(e, 0, +e.dataset.count, 700);
}

/* ---------- Home ---------- */
function homeFx() {
  const gem = app.querySelector(".topbar .stat.gem"), heart = app.querySelector(".topbar .stat.heart");
  if (gem) {
    if (seen.gems !== null && seen.gems !== st.gems) { bounceFx(gem.querySelector("svg")); countUp(gem.querySelector(".n"), seen.gems, st.gems); }
    seen.gems = st.gems;
  }
  if (heart) {
    if (seen.homeHearts !== null && seen.homeHearts !== st.hearts && st.settings.hearts) bounceFx(heart.querySelector("svg"));
    seen.homeHearts = st.hearts;
  }
  if (app.querySelector(".home.enter.tab-practice")) app.querySelectorAll(".wforest i").forEach((e, i) => {
    e.style.transformOrigin = "50% 100%";
    move(e, [{ transform: "scale(.2)" }, { transform: "scale(1)" }], 320, { easing: POP, delay: Math.min(i * 18, 400), fill: "backwards" });
  });
  if (ui.grown && ui.tab === "path") {
    const g = ui.grown; ui.grown = null;
    if (g.code === CODE && !ui.modal) growFx(g);
  }
}
/* Back on the path after a finished station: its tree grows, the fox walks on to the next one. After the den the whole
   row of trees sways once. */
function growFx(g) {
  const node = app.querySelector(`.node[data-id="${g.id}"]`), grove = node && node.closest(".grove");
  const next = app.querySelector(".tree-node.current"), fox = app.querySelector(".trail-fox");
  if (next) popFx(next.firstElementChild, 450, .6);
  if (!node) return;
  if (grove) { grove.querySelectorAll(".node > svg").forEach((e, i) => liftFx(e, i * 50)); setTimeout(() => { if (grove.isConnected) burst(grove, 14); }, 350); return; }
  const tree = node.firstElementChild;
  tree.style.transformOrigin = "50% 95%";
  move(tree, [{ transform: "scale(.2)" }, { transform: "scale(.95, 1.12)", offset: .6 }, { transform: "scale(1.05, .96)", offset: .8 }, { transform: "scale(1)" }], 650);
  setTimeout(() => { if (node.isConnected) burst(tree, 9); }, 350);
  if (!fox || !next) return;
  const from = node.closest(".tnode"), to = next.closest(".tnode"), trail = node.closest(".trail");
  if (!from || !to || to.closest(".trail") !== trail) return;
  // Where the fox stood beside the old station: same offsets as in trailHTML (forest.js).
  const oldLeft = from.offsetLeft + (from.offsetLeft < trail.clientWidth / 2 ? 38 : -94);
  const dx = oldLeft - fox.offsetLeft, dy = from.offsetTop - to.offsetTop, HOPS = 4, steps = HOPS * 2;
  move(fox, Array.from({ length: steps + 1 }, (_, i) => {
    const k = 1 - i / steps, up = i % 2;
    return { transform: `translate(${dx * k}px, ${dy * k - (up ? 14 : 0)}px) rotate(${up ? (dx > 0 ? -7 : 7) : 0}deg)` };
  }), 800, { easing: "linear", delay: 200, fill: "backwards" });
}

/* ---------- Shop and gifts ---------- */
function partFx() {
  const fox = app.querySelector(".av-stage .fox-av");
  move(fox, [{ transform: "translateY(0) rotate(0deg)" }, { transform: "translateY(-30px) rotate(180deg)" }, { transform: "translateY(0) rotate(360deg)" }], 650);
  burst(fox, 14, GOLD);
}
function boughtFx(id) {
  const item = [...app.querySelectorAll('.item [data-act="buy"]')].find(e => e.dataset.id === id), em = item && item.closest(".item").querySelector(".em");
  bounceFx(em); burst(em, 10, GOLD);
}
/** The gift flies up from the button it was sent with; r is measured before the button disappears. */
const giftRect = id => { if (still()) return null; const b = [...app.querySelectorAll('[data-act="gift"]')].find(e => e.dataset.id === id); return b ? b.getBoundingClientRect() : null; };
const giftFx = r => { if (r && !still()) floatText(r, "🎁", { big: true }); };
