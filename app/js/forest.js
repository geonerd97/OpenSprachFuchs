"use strict";
/* ---------- The forest: trees, the forest trail of the path, the word forest ----------
   Every lesson is a tree beside a trail through the woods: a seed while locked, a sapling with the fox next to it
   while it is the next lesson, a grown tree once it is done. All trees of a unit are of one kind; the kinds go round
   unit by unit (green, light green, yellow, brown, snowy fir). Plain SVG, so it costs a few bytes and fits dark mode. */
const TREE_KINDS = [
  { id: "green", name: "grün", c1: "#3F7F3A", c2: "#63A34F" },
  { id: "light", name: "hellgrün", c1: "#7DB24A", c2: "#A6D36B" },
  { id: "yellow", name: "gelb", c1: "#D9A521", c2: "#F2CC4E" },
  { id: "brown", name: "braun", c1: "#8A5A34", c2: "#B07A4C" },
  { id: "snow", name: "verschneit", fir: true },
];
const treeKind = ui_ => TREE_KINDS[((ui_ % TREE_KINDS.length) + TREE_KINDS.length) % TREE_KINDS.length];

const FIR_ART = `<rect x="35" y="64" width="6" height="15" rx="2" fill="#6B4428"/>
    <path d="M38 4L54 28Q47 27 44 28L60 48Q51 47 47 48L64 68Q38 62 12 68L29 48Q25 47 16 48L32 28Q29 27 22 28Z" fill="#2E6B45"/>
    <path d="M38 4V64Q24 64 12 68L29 48Q25 47 16 48L32 28Q29 27 22 28Z" fill="#4C8C5C"/>`;
const treeArt = kind => kind.fir ? `${FIR_ART}<path d="M38 4L47 17Q42 15 38 18Q34 15 29 17Z M30 31Q38 27 46 31L50 37Q44 34 38 37Q32 34 26 37Z M23 51Q38 46 53 51L57 56Q47 53 38 56Q29 53 19 56Z" fill="#FFFFFF"/>`
  : `<path d="M38 78V48M38 62l-8-7M38 58l7-6" stroke="#6B4428" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle cx="38" cy="30" r="23" fill="${kind.c1}"/><circle cx="24" cy="40" r="14" fill="${kind.c1}"/><circle cx="52" cy="40" r="14" fill="${kind.c1}"/>
    <circle cx="32" cy="25" r="13" fill="${kind.c2}"/><circle cx="21" cy="38" r="7" fill="${kind.c2}"/>`;
const svgBox = (w, h, inner) => `<svg width="${w}" height="${h}" viewBox="0 0 76 84" aria-hidden="true">${inner}</svg>`;
function treeSVG(kind, w = 76, h = 84, ground = true) {
  return svgBox(w, h, `${ground ? `<ellipse cx="38" cy="80" rx="22" ry="4" style="fill:var(--shade)"/>` : ""}${treeArt(kind)}${ground ? treeBaubles(kind) : ""}`);
}
const sproutSVG = (w = 76, h = 84) => svgBox(w, h, `<circle cx="38" cy="48" r="33" style="fill:var(--surface);stroke:var(--energy)" stroke-width="4"/>
  <path d="M38 72V44" stroke="#5E8C3A" stroke-width="5" stroke-linecap="round"/><path d="M38 52c-12 0-16-8-16-14 9 0 16 4 16 14zM38 46c10 0 15-7 15-13-8 0-15 4-15 13z" fill="#7FB04B"/>
  <ellipse cx="38" cy="73" rx="14" ry="4" fill="#A98A63"/>`);
const seedSVG = (w = 76, h = 84) => svgBox(w, h, `<ellipse cx="38" cy="70" rx="24" ry="11" style="fill:var(--seed)"/><path d="M38 60v-8" style="stroke:var(--seed-2)" stroke-width="3" stroke-linecap="round"/><ellipse cx="38" cy="66" rx="6" ry="4" style="fill:var(--seed-2)"/>`);
// The fox's den is the bonus station of a unit.
const denSVG = (state, w = 76, h = 84) => svgBox(w, h, `<ellipse cx="38" cy="78" rx="30" ry="5" style="fill:var(--shade)"/>
  <path d="M6 76Q12 30 38 28Q64 30 70 76Z" style="fill:${state === "locked" ? "var(--seed)" : "var(--wood)"}"/>
  <path d="M24 76Q26 52 38 50Q50 52 52 76Z" style="fill:${state === "locked" ? "var(--seed-2)" : "#2A1C12"}"/>
  ${state === "done" ? `<path d="M38 8l3.5 7.2 7.9 1.1-5.7 5.6 1.3 7.8L38 26l-7 3.7 1.3-7.8-5.7-5.6 7.9-1.1z" fill="#F0A20E"/>` : ""}`);
/* Small stages for single words (word forest in "Üben"): seed, sprout, young tree, full tree by SRS level. */
function wordTreeSVG(level, kind) {
  if (level <= 0) return `<svg width="30" height="34" viewBox="0 0 30 34" aria-hidden="true"><ellipse cx="15" cy="30" rx="10" ry="4" style="fill:var(--seed)"/></svg>`;
  if (level <= 1) return `<svg width="30" height="34" viewBox="0 0 30 34" aria-hidden="true"><ellipse cx="15" cy="31" rx="9" ry="3" style="fill:var(--seed)"/><path d="M15 31V21" stroke="#5E8C3A" stroke-width="2.5" stroke-linecap="round"/><path d="M15 24c-6 0-7-4-7-6 4 0 7 2 7 6zM15 22c5 0 6-3 6-5-4 0-6 2-6 5z" fill="#7FB04B"/></svg>`;
  if (kind.fir) return `<svg width="30" height="34" viewBox="0 0 76 84" aria-hidden="true" style="transform:scale(${level <= 3 ? .7 : 1});transform-origin:50% 100%"><rect x="35" y="64" width="6" height="15" rx="2" fill="#6B4428"/><path d="M38 4L54 28Q47 27 44 28L60 48Q51 47 47 48L64 68Q38 62 12 68L29 48Q25 47 16 48L32 28Q29 27 22 28Z" fill="#2E6B45"/><path d="M38 4L47 17Q42 15 38 18Q34 15 29 17Z" fill="#FFFFFF"/></svg>`;
  if (level <= 3) return `<svg width="30" height="34" viewBox="0 0 30 34" aria-hidden="true"><path d="M15 32V20" stroke="#6B4428" stroke-width="3" stroke-linecap="round"/><circle cx="15" cy="15" r="9" fill="${kind.c2}"/></svg>`;
  return `<svg width="30" height="34" viewBox="0 0 30 34" aria-hidden="true"><path d="M15 33V20" stroke="#6B4428" stroke-width="3" stroke-linecap="round"/><circle cx="15" cy="12" r="10" fill="${kind.c1}"/><circle cx="8" cy="17" r="6" fill="${kind.c1}"/><circle cx="22" cy="17" r="6" fill="${kind.c1}"/><circle cx="12" cy="10" r="5" fill="${kind.c2}"/></svg>`;
}

/* ---------- The path (tab "Lernweg") ----------
   The unit being learned comes first: the landscape with its name and the button for the next lesson, below it a winding
   trail with its lessons as trees in a zigzag, then the den (bonus station) and, once all is done, the trophy (mastery,
   optional). The other units follow as lines: finished ones with a row of small trees, locked ones with a lock and the
   test, so a level of 25 units stays short. Positions are fixed numbers, nothing is measured. */
// The den (after the ten lessons) stands near the edge, so the bubble beside it has room for its longer text.
const TRAIL_X = [30, 68, 34, 70, 28, 66, 36, 72, 30, 64, 22, 50];
const TRAIL_ROW = 100, TRAIL_CUR = 136;
function nodePopHTML(id, x, y, inner) {
  return ui.pop === id ? `<div class="node-pop tpop" role="dialog" style="top:${y + 46}px;left:clamp(8px, calc(${x}% - 115px), calc(100% - 238px))">${inner}</div>` : "";
}
function lessonPopInner(ui_, li, lesson, state) {
  return `<h3>${esc(lesson.name)}</h3><p>Lektion ${li + 1} von ${lessonsOf(UNITS[ui_])}</p>
    <button class="btn wide" data-act="start" data-u="${ui_}" data-l="${li}">${state === "done" ? "Wiederholen" : "Starten"}</button>`;
}
function trailHTML(u, ui_) {
  const kind = treeKind(ui_), d = done(u.id), ls = lessonsFor(u), n = ls.length;
  const bonusReady = d >= n, fin = bonusDone(u.id), bonusId = `${ui_}-b`, bk = bonusKind(ui_), info = GAME_INFO[bk];
  const items = ls.map((lesson, li) => ({ li, lesson, state: li > d ? "locked" : li === d ? "current" : "done" }));
  if (!C.quiz) items.push({ bonus: true, state: !bonusReady ? "locked" : fin ? "done" : "current" });
  if (bonusReady && (fin || C.quiz)) items.push({ master: true, state: "open" });
  let y = 0;
  const pts = items.map((it, i) => { const h = it.state === "current" ? TRAIL_CUR : TRAIL_ROW; const p = [TRAIL_X[Math.min(i, TRAIL_X.length - 1)], y + h / 2]; it.h = h; it.y = y; y += h; return p; });
  const H = y, cur = items.findIndex(it => it.state === "current");
  const trail = trailBandSVG(pts, H, cur);
  const nodes = items.map((it, i) => {
    const [x, cy] = pts[i], pos = `left:${x}%;top:${cy}px`;
    if (it.master) {
      const m = masteryOf(u.id), t = Math.min(m + 1, 3), [c, cd] = MASTER_COLORS[t];
      return `<div class="tnode" style="${pos}"><button class="node mnode tmaster" style="--c:${c};--cd:${cd}" data-act="master" data-u="${ui_}" title="Einheit meistern: ${MEDAL_NAMES[t]} (freiwillig)"
        aria-label="${esc(u.title)}: ${MEDAL_NAMES[t]} ${m >= 3 ? "wiederholen" : "erreichen"}, freiwillig">${I.trophy(26)}</button></div>`;
    }
    if (it.bonus) {
      const label = bk === "story" ? "Geschichte" : info.name;
      const pop = nodePopHTML(bonusId, x, cy, `<h3>${info.em} ${bk === "story" ? esc(storyFor(u.id).title) : info.name}</h3><p>${info.desc}</p>
        <button class="btn wide" data-act="bonus" data-u="${ui_}">${fin ? "Nochmal spielen" : "Spielen"}</button>`);
      return `<div class="tnode" style="${pos}"><button class="node tree-node bonus-node ${it.state} ${it.state === "current" ? "current" : ""} ${ui.shake === bonusId ? "shake" : ""}" data-act="node" data-id="${bonusId}" data-state="${it.state === "locked" ? "locked" : "open"}"
        aria-label="${esc(u.title)}, Sonderstation: ${label}${it.state === "locked" ? ", gesperrt" : fin ? ", geschafft" : ""}">${denSVG(it.state)}<span class="tlabel">${label}</span></button></div>${pop}`;
    }
    const id = `${ui_}-${it.li}`, label = `${esc(u.title)}, ${it.lesson.name}, Lektion ${it.li + 1}`;
    const art = it.state === "done" ? treeSVG(kind) : it.state === "current" ? sproutSVG() : seedSVG();
    const node = `<button class="node tree-node ${it.state} ${ui.shake === id ? "shake" : ""}" data-id="${id}" data-act="${it.state === "current" ? "start" : "node"}" ${it.state === "current" ? `data-u="${ui_}" data-l="${it.li}"` : `data-state="${it.state}"`}
      aria-label="${label}${it.state === "locked" ? ", gesperrt" : it.state === "done" ? ", geschafft" : ", starten"}">${art}<span class="tnum">${it.li + 1}</span></button>`;
    return `<div class="tnode" style="${pos}">${node}</div>${it.state === "done" ? nodePopHTML(id, x, cy, lessonPopInner(ui_, it.li, it.lesson, "done")) : ""}`;
  }).join("");
  // The fox stands beside the station to do next, the bubble names it and starts it.
  let fox = "";
  if (cur >= 0) {
    const it = items[cur], [x, cy] = pts[cur], right = x < 50;
    const what = it.bonus ? `Sonderstation · ${bk === "story" ? esc(storyFor(u.id).title) : info.name}` : `Lektion ${it.li + 1} · ${esc(it.lesson.name)}`;
    const go = it.bonus ? `<button class="btn wide" data-act="bonus" data-u="${ui_}">Spielen</button>` : `<button class="btn wide" data-act="start" data-u="${ui_}" data-l="${it.li}">Start</button>`;
    fox = `<button class="path-fox trail-fox ${Date.now() < (ui.foxHopUntil || 0) ? `hop t${((ui.foxSay || 1) - 1) % 4}` : ""}" style="top:${cy}px;left:calc(${x}% ${right ? "+ 38px" : "- 94px"})" data-act="fox" aria-label="Fuchs">${foxFigureHTML(56)}</button>
      <div class="tbubble" style="top:${cy}px;${right ? `left:calc(${x}% + 94px);right:0` : `left:0;right:calc(${100 - x}% + 94px)`}">${seasonSayHTML()}<b>${what}</b>${go}</div>`;
  }
  return `<div class="trail" style="height:${H}px">${trail}${nodes}${fox}</div>`;
}
// A finished unit: a row of small trees (tap one to repeat its lesson), the den and the trophy.
function groveHTML(u, ui_) {
  const kind = treeKind(ui_), ls = lessonsFor(u), bk = bonusKind(ui_), info = GAME_INFO[bk], bonusId = `${ui_}-b`;
  const trees = ls.map((lesson, li) => `<button class="node gnode done ${ui.pop === `${ui_}-${li}` ? "on" : ""}" data-act="node" data-id="${ui_}-${li}" data-state="done" aria-label="${esc(u.title)}, ${lesson.name}, Lektion ${li + 1}, geschafft">${treeSVG(kind, 30, 34, false)}</button>`).join("");
  const m = masteryOf(u.id), t = Math.min(m + 1, 3), [c, cd] = MASTER_COLORS[t];
  const popLesson = ls.findIndex((_, li) => ui.pop === `${ui_}-${li}`);
  const pop = popLesson >= 0 ? `<div class="node-pop gpop" role="dialog">${lessonPopInner(ui_, popLesson, ls[popLesson], "done")}</div>`
    : ui.pop === bonusId ? `<div class="node-pop gpop" role="dialog"><h3>${info.em} ${bk === "story" ? esc(storyFor(u.id).title) : info.name}</h3><p>${info.desc}</p><button class="btn wide" data-act="bonus" data-u="${ui_}">Nochmal spielen</button></div>` : "";
  const den = C.quiz ? "" : `<button class="node gnode bonus-node done" data-act="node" data-id="${bonusId}" data-state="open" aria-label="${esc(u.title)}, Sonderstation, geschafft">${denSVG("done", 30, 34)}</button>`;
  return `<div class="grove">${trees}${den}
    <button class="node mnode gmaster" style="--c:${c};--cd:${cd}" data-act="master" data-u="${ui_}" title="Einheit meistern: ${MEDAL_NAMES[t]} (freiwillig)" aria-label="${esc(u.title)}: ${MEDAL_NAMES[t]} ${m >= 3 ? "wiederholen" : "erreichen"}, freiwillig">${I.trophy(18)}</button></div>${pop}`;
}
const medalHTML = u => masteryOf(u.id) ? `<span class="medal" title="Meisterschaft: ${MEDAL_NAMES[masteryOf(u.id)]}">${MEDALS[masteryOf(u.id)]}</span>` : "";
/** The unit in the landscape on top of a level: the one of the next lesson, otherwise the first that is open and unfinished. */
function heroUnit(level) {
  const s = nextStep();
  if (s && UNITS[s.u] && UNITS[s.u].level === level) return s.u;
  return UNITS.findIndex((u, i) => u.level === level && unitUnlocked(i) && !unitComplete(i));
}
function unitHeroHTML(u, ui_, nth, perLevel) {
  const d = Math.min(done(u.id), lessonsOf(u)), n = lessonsOf(u), words = `${u.words.length} ${C.quiz ? "Fragen" : "Wörter"}`;
  const go = d < n ? `<button class="btn" data-act="start" data-u="${ui_}" data-l="${d}">${I.play(18)} Lektion ${d + 1}</button>`
    : !C.quiz && !bonusDone(u.id) ? `<button class="btn" data-act="bonus" data-u="${ui_}">${I.play(18)} Sonderstation</button>` : "";
  return heroHTML(`<div class="hero-top"><span class="sign"><span class="eyebrow" title="${esc(C.name)}, ${esc(u.level)}, ${words}">Einheit ${nth} von ${perLevel}</span></span>${medalHTML(u)}</div>
    <span class="hero-fox" aria-hidden="true">${foxFigureHTML(88)}</span>
    <h2 class="display">${esc(u.title)}</h2><p class="hero-sub">${d} von ${n} Lektionen · ${words}</p>
    <div class="hero-acts">${go}<button class="roundbtn" data-act="words" data-u="${ui_}" aria-label="${C.quiz ? "Fragen" : "Wörter"} der Einheit">${I.list(20)}</button></div>`, { seed: .4 + ui_ % 5, cls: "hero-unit" });
}
function unitRowHTML(u, ui_, nth, perLevel, open, complete) {
  const d = Math.min(done(u.id), lessonsOf(u)), n = lessonsOf(u);
  const state = !open ? "gesperrt" : complete ? `<span class="ok">geschafft ✓</span>` : `${d} von ${n} Lektionen`;
  return `<div class="sign unit-row"><span class="art ${open ? "plain" : "off"}" aria-hidden="true">${open ? treeSVG(treeKind(ui_), 38, 42, false) : I.lock(20)}</span>
    <div><h2>${esc(u.title)}</h2><small>Einheit <span>${nth}</span> von ${perLevel} · ${state}</small></div>
    <div class="sign-side">${medalHTML(u)}${open ? `<button class="wordsbtn" data-act="words" data-u="${ui_}">${C.quiz ? "Fragen" : "Wörter"}</button>` : `<button class="wordsbtn test" data-act="placement" data-u="${ui_}" title="Test: Einheiten überspringen">Test</button>`}</div></div>`;
}
function pathUnitsHTML() {
  const level = shownLevel(), all = UNITS.map((u, i) => i).filter(i => UNITS[i].level === level), top = heroUnit(level);
  const rows = all.map((ui_, k) => {
    if (ui_ === top) return "";
    const u = UNITS[ui_], open = unitUnlocked(ui_), complete = open && unitComplete(ui_);
    return `<section class="unit ${open ? "" : "locked"} ${complete ? "complete" : ""}">${unitRowHTML(u, ui_, k + 1, all.length, open, complete)}${complete ? groveHTML(u, ui_) : open ? trailHTML(u, ui_) : ""}</section>`;
  }).join("");
  if (top < 0) return rows;
  const u = UNITS[top], left = lessonsOf(u) - Math.min(done(u.id), lessonsOf(u));
  return `<section class="unit">${unitHeroHTML(u, top, all.indexOf(top) + 1, all.length)}
    ${sectionHTML("Dein Weg", left ? `noch ${left} ${left === 1 ? "Lektion" : "Lektionen"}` : "")}${trailHTML(u, top)}</section>
    ${sectionHTML("Weitere Einheiten", `${all.length} in ${esc(C.quiz ? levelName(level) : level)}`)}<div class="unit-list">${rows}</div>`;
}

/* The word forest of a unit (tab "Üben"): one little tree per word, grown as far as the word sits in memory. */
function wordForestHTML(mu, mi) {
  const kind = treeKind(mi);
  return `<div class="wforest" role="img" aria-label="${mu.words.length} ${C.quiz ? "Fragen" : "Wörter"} der Einheit nach Lernstand">${mu.words.map(w => `<i title="${esc(C.quiz ? quizPlain(w.de) : w.t)}">${wordTreeSVG(memLevel(w), kind)}</i>`).join("")}</div>`;
}
// All trees grown in the current course (one per finished lesson), by unit: the forest in the profile.
function courseForestHTML() {
  const trees = [];
  UNITS.forEach((u, i) => { const k = treeKind(i), d = Math.min(done(u.id), lessonsOf(u)); for (let j = 0; j < d; j++) trees.push(k); });
  if (!trees.length) return `<p class="muted">Noch kein Baum. Mit jeder Lektion wächst einer.</p>`;
  const MAX = 60, shown = trees.slice(-MAX);
  return `<div class="cforest" aria-hidden="true">${shown.map(k => treeSVG(k, 24, 28, false)).join("")}</div>${trees.length > MAX ? `<p class="muted">und ${trees.length - MAX} weitere</p>` : ""}`;
}
