"use strict";
/* ---------- Icons ---------- */
const I = {
  flame: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3.5 5.5 6 5.5 11a5.5 5.5 0 0 1-11 0c0-2.4 1.3-4.1 2.5-5 .1 1.6.9 2.8 2 3.2C11 8.6 11.6 5 12 2Z"/></svg>`,
  bolt: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 2 4 14h6.5L9.5 22 20 9.5h-6.6L13.5 2Z"/></svg>`,
  heart: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-8-5.1-8-11.2A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8 3.2C20 15.9 12 21 12 21Z"/></svg>`,
  speaker: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,
  mic: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>`,
  speakerOff: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>`,
  x: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
  check: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  star: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9L12 2.8Z"/></svg>`,
  lock: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7.5a5 5 0 0 1 10 0V10h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h1Zm2.5 0h5V7.5a2.5 2.5 0 0 0-5 0V10Z"/></svg>`,
  trophy: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3V3Zm10 4v3a2 2 0 0 0 1-1.7V7h-1ZM6 7v1.3A2 2 0 0 0 7 10V7H6Z"/></svg>`,
  gear: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>`,
  chev: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
  today: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="3.5"/></svg>`,
  route: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="5" r="2.2"/><circle cx="18" cy="19" r="2.2"/><path d="M8.2 5H15a3.5 3.5 0 0 1 0 7H9a3.5 3.5 0 0 0 0 7h6.8"/></svg>`,
  repeat: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11V9a4 4 0 0 1 4-4h11M16 2l3 3-3 3M20 13v2a4 4 0 0 1-4 4H5M8 22l-3-3 3-3"/></svg>`,
  users: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/></svg>`,
  user: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`,
  quiet: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0 1 13.7-5.6M20 12v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M3 3l18 18"/></svg>`,
  tree: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-6"/><path d="M12 15c-4.4 0-7-2.3-7-5.5S8 3 12 3s7 3.3 7 6.5-2.6 5.5-7 5.5Z"/></svg>`,
  bag: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 12H6Z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>`,
  list: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/></svg>`,
  flag: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4h13l-3 4.5L18 13H5"/></svg>`,
  stats: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M5 20v-7M12 20V5M19 20v-10"/></svg>`,
  key: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4.5"/><path d="M11.5 11.5 20 3M16.5 6.5l3 3"/></svg>`,
  gem: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10l5 6-10 12L2 9z" fill="#2F7FD0"/><path d="M2 9h20M7 3l5 18M17 3l-5 18" stroke="#BFDDF7" stroke-width="1.2" fill="none"/></svg>`,
  cal: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>`,
  play: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.4-6.5a1 1 0 0 0 0-1.8L9.5 4.6A1 1 0 0 0 8 5.5Z"/></svg>`,
};

/* ---------- Rendering ---------- */
const app = document.getElementById("app");
/* Entry animations play once per change, not on every render (the whole screen is redrawn after each tap):
   changed(key, value) is true the first time a screen part shows a new value. */
const shownOnce = {};
const changed = (key, value) => { const c = shownOnce[key] !== value; shownOnce[key] = value; return c; };
/* Focus (issue #52). Every render replaces the whole screen, so the focused control would be lost each time. It is
   remembered by what identifies it (its id or its data-* attributes) and focused again afterwards. A dialog gets its
   heading as name; when it opens it takes the focus, and when it closes the control that opened it gets it back. */
let modalOpener = null, dialogNo = 0;
function focusKey(e) {
  if (!e || !e.getAttribute || typeof document.body === "undefined" || e === document.body || !app.contains || !app.contains(e)) return null;
  const q = v => (typeof CSS !== "undefined" && CSS.escape ? CSS.escape(v) : String(v).replace(/["\\]/g, "\\$&"));
  if (e.id) return "#" + q(e.id);
  const attrs = [...(e.attributes || [])].filter(a => a.name.startsWith("data-")).map(a => `[${a.name}="${q(a.value)}"]`);
  return attrs.length ? e.tagName.toLowerCase() + attrs.join("") : null;
}
function focusFrom(key, caret) {
  const e = key && app.querySelector ? app.querySelector(key) : null;
  if (!e || !e.focus) return false;
  e.focus({ preventScroll: true });
  if (caret != null && e.setSelectionRange) try { e.setSelectionRange(caret, caret); } catch (x) {}
  return true;
}
function render() {
  if (ui.pendingFriend && view === "home" && !ui.modal && UNITS.length) return openPendingFriend(); // opened through a friend's QR code
  const active = typeof document.activeElement !== "undefined" ? document.activeElement : null;
  const focused = focusKey(active), caret = active && typeof active.selectionStart === "number" ? active.selectionStart : null;
  const modalBefore = shownOnce.modal || null;
  const fxOld = fxBefore();
  syncHearts(); syncDay();
  if (view === "home" && !UNITS.length) view = "langs";
  syncSeason();
  // Packs without speech output and rounds without sound (quietLesson): no speaker buttons.
  if (app.classList) app.classList.toggle("nolisten", !!C.noListen || quietNow());
  // Light by default; dark follows the system unless chosen in the settings (docs/farben-und-darkmode.md).
  try { const th = st.settings.theme; if (th === "light" || th === "dark") document.documentElement.setAttribute("data-theme", th); else document.documentElement.removeAttribute("data-theme"); } catch (e) {}
  const lock = (view === "home" || view === "stats") && UNITS.length ? kidsLock() : "";
  if (lock) app.innerHTML = kidsLockHTML(lock);
  else if (view === "home") app.innerHTML = homeHTML();
  else if (view === "welcome") app.innerHTML = welcomeHTML();
  else if (view === "newkey") app.innerHTML = newKeyHTML();
  else if (view === "signin") app.innerHTML = signInHTML();
  else if (view === "langs") app.innerHTML = langsHTML();
  else if (view === "lesson") app.innerHTML = lessonHTML();
  else if (view === "result") app.innerHTML = resultHTML();
  else if (view === "streak") app.innerHTML = streakHTML();
  else if (view === "fail") app.innerHTML = failHTML();
  else if (view === "stats") app.innerHTML = statsHTML();
  if (ui.modal) { const html = modalHTML(); app.insertAdjacentHTML("beforeend", changed("modal", ui.modal) ? html : html.replace('class="scrim"', 'class="scrim still"')); }
  else changed("modal", null);
  restoreFocus(focused, caret, modalBefore);
  if (view === "lesson" && L.cur && L.cur.type === "type" && !L.checked) {
    const t = document.getElementById("typeInput"); if (t) { t.value = L.typed || ""; t.focus(); }
  }
  fxAfter(fxOld);
}
function restoreFocus(focused, caret, modalBefore) {
  if (!app.querySelectorAll || typeof document.activeElement === "undefined") return; // not in a browser (tests)
  for (const d of app.querySelectorAll('[role="dialog"]')) {
    const h = d.querySelector("h2, h3");
    if (h && !d.hasAttribute("aria-labelledby") && !d.hasAttribute("aria-label")) {
      if (!h.id) h.id = "dlg-title-" + ++dialogNo;
      d.setAttribute("aria-labelledby", h.id);
    }
  }
  const modal = app.querySelector('.modal[role="dialog"]');
  if (ui.modal && ui.modal !== modalBefore) {
    if (!modalBefore) modalOpener = focused; // a dialog over a dialog keeps the first opener
    if (modal) { modal.setAttribute("tabindex", "-1"); modal.focus({ preventScroll: true }); }
    return;
  }
  if (!ui.modal && modalBefore) { const opener = modalOpener; modalOpener = null; if (focusFrom(opener)) return; }
  if (modal && modal.hasAttribute && !modal.hasAttribute("tabindex")) modal.setAttribute("tabindex", "-1");
  if (!focusFrom(focused, caret) && modal && !modal.contains(document.activeElement)) modal.focus({ preventScroll: true });
}
// Colours from a pack go into style attributes, where esc() is not enough: only #rgb … #rrggbbaa (issue #32).
const cssColor = (v, fallback = "#2456E8") => /^#[0-9a-f]{3,8}$/i.test(String(v)) ? v : fallback;
const MASTER_COLORS = [null, ["#C9803F", "#8F5A24"], ["#AEB8C6", "#7C8798"], ["var(--gold)", "var(--gold-deep)"]];
function heartsLabel() { return st.settings.hearts ? st.hearts : "∞"; }
function ring(reached) {
  const r = 26, c = 2 * Math.PI * r;
  return `<svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--line)" stroke-width="8"/>
    <circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--gold)" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${reached ? 0 : c}" transform="rotate(-90 32 32)"/>
    <g transform="translate(20 20)" style="color:var(--gold)">${reached ? I.check(24) : I.star(24)}</g></svg>`;
}
/* Words due for repetition, from all open units. Fixed above the tab bar, because the path scrolls to the current lesson. */
function dueBarHTML() {
  const n = dueWords().length;
  return n ? `<button class="duebar" data-act="review"><span class="art" aria-hidden="true">${wordTreeSVG(3, TREE_KINDS[0])}</span><span>${n} ${C.quiz ? (n === 1 ? "Frage" : "Fragen") : n === 1 ? "Vokabel" : "Vokabeln"} fällig</span><b>Wiederholen ${I.play(16)}</b></button>` : "";
}
function homeHTML() {
  const mistakes = cs().mistakes.length, ws = weekStreak();
  const due = ui.tab === "path" ? dueBarHTML() : "";
  let nextH = "";
  if (st.settings.hearts && st.hearts < MAX_HEARTS) { const m = Math.ceil((REGEN_MS - (Date.now() - st.heartsTs)) / 60000); nextH = `Nächstes Herz in ${Math.max(1, m)} Min.`; }
  return `<header class="topbar"><div class="topbar-in">
      <button class="langchip" data-act="courses" title="Du lernst ${esc(C.name)}. Sprache wechseln" aria-label="Sprache wechseln, aktuell ${esc(C.name)}"><span class="lang-code">${esc(C.code)}</span><span class="lang-name">${esc(C.name)}</span></button>
      <div class="stats">
        <button class="stat week statbtn" data-act="week" title="Diese Woche ${weekCount()} von ${weekGoal()} Lerntagen, ${ws} ${ws === 1 ? "Woche" : "Wochen"} in Folge" aria-label="Woche: ${weekCount()} von ${weekGoal()} Lerntagen, ${ws} ${ws === 1 ? "Woche" : "Wochen"} in Folge">${I.cal(18)}${weekCount()}/${weekGoal()}</button>
        <button class="stat gem statbtn" data-act="shop" title="Edelsteine und Shop" aria-label="Shop, ${st.gems} Edelsteine">${I.gem(18)}<span class="n">${st.gems}</span></button>
        <button class="stat heart statbtn" data-act="hearts" title="Herzen" aria-label="Herzen: ${heartsLabel()}">${I.heart(18)}${heartsLabel()}</button></div></div>${garlandHTML()}</header>
    <main class="home tab-${ui.tab}${due ? " has-due" : ""}${changed("tab", ui.tab) ? " enter" : ""}">${tabHTML(ui.tab, { mistakes, nextH })}</main>
    <div class="dock">${due}<nav class="tabbar" aria-label="Bereiche"><div class="tabbar-in">${TABS.filter(t => t.id !== "friends" || !kidsFriendsOff()).map(t => `<button class="tab ${ui.tab === t.id ? "on" : ""}" data-act="tab" data-tab="${t.id}" ${ui.tab === t.id ? 'aria-current="page"' : ""}>
      <span class="tab-ico" aria-hidden="true">${t.ico(24)}</span><span>${t.name}</span>${t.badge() ? `<i class="tab-dot" aria-label="neu"></i>` : ""}</button>`).join("")}</div></nav></div>`;
}
/* Home is split into tabs, switched in the bar at the bottom, so no page gets too long. The shop opens from the gems. */
const TABS = [
  { id: "path", ico: I.tree, name: "Lernweg", badge: () => false }, // updates show as a notice on the path itself
  { id: "practice", ico: I.repeat, name: "Üben", badge: () => false },
  { id: "friends", ico: I.users, name: "Freunde", badge: () => friends.gifts > 0 || friends.list.some(f => f.status === "incoming") },
  { id: "shop", ico: I.bag, name: "Shop", badge: () => false },
  { id: "profile", ico: I.user, name: "Profil", badge: () => acct.status === "gone" },
];
/* ---------- The week (dialog from the calendar in the top bar) ---------- */
function weekHTML() {
  const goal = weekGoal(), days = weekDays(), today = dayStr(), cnt = weekCount(), ws = weekStreak(), reached = cnt >= goal;
  const left = days.slice(days.indexOf(today)).filter(k => !learnedOn(k)).length;
  const cells = days.map((k, i) => `<span class="wd ${learnedOn(k) ? "on" : ""} ${k === today ? "today" : ""}"><i aria-hidden="true">${learnedOn(k) ? I.check(14) : ""}</i><small>${WEEKDAYS[i]}</small></span>`).join("");
  const line = reached ? "Wochenziel geschafft ✓" : cnt + left < goal ? "Am Montag geht es neu los." : `${cnt} von ${goal} Tagen`;
  return `<div class="panel week" aria-label="Wochen-Serie: ${ws} ${ws === 1 ? "Woche" : "Wochen"}, diese Woche ${cnt} von ${goal} Tagen">
    <div class="week-head"><span class="week-flame ${ws ? "" : "off"}" aria-hidden="true">${I.flame(34)}<b>${ws}</b></span>
      <div><h3>${ws === 1 ? "1 Woche" : `${ws} Wochen`} in Folge</h3><p class="muted">${line}</p></div></div>
    <div class="wdays" aria-hidden="true">${cells}</div></div>`;
}
/* Vocabulary and the blitz round in "Üben" use the words of the current unit (the one of the next lesson). */
const todayUnit = () => { const s = nextStep(); return s ? s.u : Math.max(0, UNITS.length - 1); };
/* "Üben" starts with the word forest of the current unit: one little tree per word, grown as far as it sits. */
function wordForestPanelHTML() {
  const mi = todayUnit(), mu = UNITS[mi];
  if (!mu) return "";
  const due = unitDue(mu).length, learned = unitLearned(mu), fresh = mu.words.filter(w => !wordKnown(w)).length;
  return heroHTML(`<div class="hero-top"><span class="sign"><span class="eyebrow">${C.quiz ? "Fragenwald" : "Wortwald"}</span></span><button class="roundbtn" data-act="words" data-u="${mi}" aria-label="Alle ${C.quiz ? "Fragen" : "Wörter"} der Einheit">${I.list(20)}</button></div>
    ${wordForestHTML(mu, mi)}<h2 class="display">${esc(mu.title)}</h2>
    <div class="memstats"><span><b>${learned}</b> gelernt</span><span class="${due ? "due" : ""}"><b>${due}</b> zum Wiederholen</span><span><b>${fresh}</b> neu</span></div>
    <div class="memacts"><button class="btn" data-act="vocab">${C.quiz ? "Fragen" : "Vokabeln"} üben</button>
      ${C.quiz ? "" : `<button class="btn ghost" data-act="blitz">${I.bolt(18)} Blitzrunde${cs().blitzBest ? ` · ${cs().blitzBest}` : ""}</button>`}</div>`, { seed: 3.6, base: .24, cls: "memory" });
}
/* The top of the profile: the fox as it is dressed, the key numbers and the forest grown so far. */
function profileHeadHTML() {
  const words = Object.keys(cs().srs || {}).length, badges = Object.keys(st.badges || {}).length;
  return `${heroHTML(`<div class="hero-top"><span class="sign"><span class="eyebrow">${esc(C.name)}</span></span></div>
      <div class="profile-head"><div><h1 class="display">${st.myName ? esc(st.myName) : "Dein Fuchs"}</h1>
      <p class="hero-sub">${courseDone(CODE)} von ${lessonsTotal(CODE)} Lektionen</p>
      <button class="btn" data-act="shop">Fuchs anziehen</button></div>${foxFigureHTML(116)}</div>`, { seed: 4.2, base: .24 })}
    <div class="pstats"><div><b>${st.xp}</b><small>XP</small></div><div><b>${weekStreak()}</b><small>${weekStreak() === 1 ? "Woche" : "Wochen"}</small></div>
      <div><b>${words}</b><small>${C.quiz ? "Fragen" : "Wörter"}</small></div><div><b>${badges}</b><small>Abzeichen</small></div></div>
    <div class="panel"><h3>Dein Wald</h3>${courseForestHTML()}</div>`;
}
function tabHTML(tab, { mistakes, nextH }) {
  if (tab === "practice") return `${pageHeadHTML("Üben", esc(C.name))}${wordForestPanelHTML()}
    <div class="panel"><h3>Tagesaufgaben${st.freezes ? ` <small class="muted" style="font-weight:600">· 🧊 ${st.freezes} Serienschutz</small>` : ""}${Date.now() < (st.boostUntil || 0) ? ` <small style="color:var(--gold-deep)">· ⚡ Doppel-XP</small>` : ""}</h3><div class="quests">${todaysQuests().map(q => { const v = Math.min(questValue(q), q.goal), ok = st.quests.claimed.includes(q.id);
      return `<div class="quest ${ok ? "done" : ""}"><span>${esc(q.text)}<small class="reward">+10 XP & 5 💎</small></span><small>${ok ? "✓ erledigt" : `${v} / ${q.goal}`}</small><span class="meter"><i style="width:${100 * v / q.goal}%"></i></span></div>`; }).join("")}</div>
      <p class="muted">3/3: +20 XP, 15 💎 und ${BONUS_HEARTS} Herzen.${st.quests.bonus ? " ✓" : ""}</p></div>
    <div class="rows">${sectionHTML("Weiter üben", [dueWords().length ? `${dueWords().length} fällig` : "", mistakes ? `${mistakes} Fehler offen` : ""].filter(Boolean).join(" · "))}
      ${rowButton('data-act="train"', I.repeat(24), "sun", "Gemischt üben", "fällige Wörter und Fehler aus allen Einheiten")}
      ${st.settings.hearts && st.hearts < MAX_HEARTS ? rowButton('data-act="refill"', I.heart(24), "heart", "Herzen auffüllen", `${st.hearts} von ${MAX_HEARTS}${nextH ? ` · ${nextH}` : ""}`) : ""}
      ${rowButton('data-act="words" data-u="-1"', I.list(24), "moss", `Alle ${C.quiz ? "Fragen" : "Wörter"}`, "aus allen offenen Einheiten, mit Suche")}
      ${C.quiz ? "" : rowButton('data-act="leveltest"', I.flag(24), "wood", "Einstufungstest", "findet die passende Stufe")}
      ${Date.now() < (st.listenOffUntil || 0) ? `<p class="muted">Hören ist bis ${pauseUntilText()} Uhr pausiert. <button class="linkbtn" data-act="resumelisten">Wieder einschalten</button></p>` : ""}
      ${Date.now() < (st.speakOffUntil || 0) ? `<p class="muted">Sprechen ist bis ${clockText(st.speakOffUntil)} Uhr pausiert. <button class="linkbtn" data-act="resumespeak">Wieder einschalten</button></p>` : ""}</div>
    ${C.quiz ? examPanelHTML() : dialogsHTML()}`;
  if (tab === "friends" && !kidsFriendsOff()) return friendsPanelHTML();
  if (tab === "shop") return `${pageHeadHTML("Shop", `${st.gems} Edelsteine`)}${avatarShopHTML()}<div class="panel"><h3>Helfer</h3>${shopHTML()}</div>`;
  if (tab === "profile") return `${profileHeadHTML()}
    <div class="panel"><h3>Dein Name</h3>
      <div class="row"><input id="myName" class="search" value="${esc(st.myName || "")}" placeholder="z. B. Anna" maxlength="${MAX_MY_NAME}" autocomplete="off" aria-label="Dein Name">
      <button class="btn ghost" data-act="savename">Speichern</button></div>${ui.nameSaved ? `<p class="muted" role="status">Gespeichert.</p>` : ""}</div>
    <div class="rows">${sectionHTML("Mehr")}
      ${rowButton('data-act="stats"', I.stats(24), "sun", "Statistik", "XP, Themen, Meilensteine, Abzeichen")}
      ${rowButton('data-act="account"', I.key(24), "wood", "Konto", "Schlüssel, Sicherung, Abmelden")}
      ${rowButton('data-act="settings"', I.gear(24), "moss", "Einstellungen", "Ton, Herzen, Darstellung, Kindermodus")}
      ${kidsOn() ? `<p class="muted">👧 Kindermodus an${kidsMinutesLeft() !== null ? ` · noch ${kidsMinutesLeft()} Min.` : ""}</p>` : ""}</div>`;
  return `${noticesHTML()}
    ${ui.decay && ui.decay.length ? `<div class="panel" role="status" style="border-color:var(--gold)"><h3>Lange nicht geübt</h3>
      ${ui.decay.map(n => `<p class="muted">${esc((COURSES[n.code] || { name: n.code }).name)}: ${n.lost === 1 ? "eine Lektion" : n.lost + " Lektionen"} zurück</p>`).join("")}
      <button class="btn ghost wide" data-act="dismissdecay">OK</button></div>` : ""}
    ${C.quiz ? quizPathHTML() : `${levelsHTML()}
    <div class="path">${pathUnitsHTML()}</div>`}`;
}

// Transcription of a word or sentence (pack field tr, format 2): a reading aid under the text, e.g. for dialects.
// It can be switched off in the settings; word cards, which introduce a word, always show it.
const trHTML = (tr, always) => tr && (always || st.settings.tr !== false) ? `<small class="umschrift">${esc(tr)}</small>` : "";
// Alternatives of a word: in packs with `spellings` they are other ways to write it.
const altHTML = (w, sep = "") => w.alt.length ? `${sep}${C.spellings ? "auch geschrieben" : "auch"}: ${w.alt.map(tt).join(", ")}` : "";
function bubble(text, lang, tr) {
  const target = lang !== "de";
  return `<div class="bubble"><span class="who">${target ? esc(C.code) : "DE"}</span><div class="say">${target ? `<button class="speak sm" data-act="say" data-t="${esc(text)}" aria-label="Vorlesen">${I.speaker(18)}</button>` : ""}<span>${hintSpans(text, target ? "t" : "de")}${target ? trHTML(tr) : ""}</span></div></div>${hintBox()}`;
}
/* Keys of another script under the text field (pack field script.keys). The phone's own keyboard stays closed
   (inputmode="none") unless the learner prefers it. */
const scriptKeys = () => (C.script && C.script.keys) || null;
const ownKeyboard = () => !!scriptKeys() && st.settings.scriptKeys !== false;
function keyboardHTML() {
  if (!scriptKeys() || L.checked) return "";
  const swap = `<button class="linkbtn" data-act="keyswap">${ownKeyboard() ? "Eigene Tastatur benutzen" : `Tasten für ${esc(C.script.name)} zeigen`}</button>`;
  if (!ownKeyboard()) return swap;
  const rows = scriptKeys().map((r, i, all) => `<div class="krow">${signsOf(r).map(ch => `<button class="tkey" data-act="key" data-ch="${esc(ch)}">${esc(ch)}</button>`).join("")}${i === all.length - 1 ? `<button class="tkey wide" data-act="key" data-ch="back" aria-label="Löschen">⌫</button>` : ""}</div>`).join("");
  return `<div class="keys" lang="${esc(CODE)}">${rows}<div class="krow"><button class="tkey space" data-act="key" data-ch=" ">Leerzeichen</button></div></div>${swap}`;
}
function typeKey(ch) {
  const t = document.getElementById("typeInput"); if (!t || !L || L.checked) return;
  const a = t.selectionStart ?? t.value.length, b = t.selectionEnd ?? a;
  const cut = ch === "back" ? (a === b ? (signsOf(t.value.slice(0, a)).pop() || "").length : 0) : 0, add = ch === "back" ? "" : ch;
  t.value = t.value.slice(0, a - cut) + add + t.value.slice(b);
  L.typed = t.value; t.focus(); if (t.setSelectionRange) t.setSelectionRange(a - cut + add.length, a - cut + add.length);
  updateCheckBtn();
}
function signCardHTML(w) {
  const s = w.sign;
  return `<div class="tag">Neues Zeichen</div><h2>Das ist neu für dich</h2>
    <div class="intro signcard"><button class="speak" data-act="say" data-t="${esc(w.t)}" aria-label="Vorlesen">${I.speaker(22)}</button>
      <div><b lang="${esc(CODE)}">${esc(w.t)}</b><span>${esc(w.de)}</span>${s.name ? `<small>Name: ${esc(s.name)}</small>` : ""}</div></div>
    ${s.hint ? `<p class="hint">${esc(s.hint)}</p>` : ""}
    ${s.forms && s.forms.length ? `<div class="forms">${s.forms.map(([n, f]) => `<span><b lang="${esc(CODE)}">${esc(f)}</b><small>${esc(n)}</small></span>`).join("")}</div>` : ""}`;
}
function tilesHTML(ex) {
  const picked = L.picked.map(id => `<button class="tile" data-act="unpick" data-id="${id}">${mixed(ex.tiles[id].t)}</button>`).join("");
  const bank = ex.tiles.map(t => `<button class="tile ${L.picked.includes(t.id) ? "ghost" : ""}" data-act="pick" data-id="${t.id}" ${L.picked.includes(t.id) ? 'tabindex="-1" aria-hidden="true"' : ""}>${mixed(t.t)}</button>`).join("");
  const dir = ex.type === "listen" || ex.srcLang === "de" ? rtlAttr() : "";
  // Tiles show single letters; the word above them shows how Arabic letters join.
  const joined = C.rtl && ex.spell ? `<p class="readword" lang="${esc(CODE)}"${dir}>${esc(L.picked.map(id => ex.tiles[id].t).join("")) || "&nbsp;"}</p>` : "";
  return `${joined}<div class="answer"${dir} aria-label="Deine Antwort">${picked}</div><div class="bank"${dir}>${bank}</div>`;
}
function optClass(i, ex) {
  if (!L.checked) return L.sel === i ? "sel" : "";
  if (i === ex.ans) return "right";
  return L.sel === i ? "wrong" : "";
}
function exerciseHTML(ex) {
  switch (ex.type) {
    case "choice": {
      const q = ex.rev || ex.audio ? ex.item.t : ex.item.de;
      if (ex.mode) {
        const read = ex.mode === "read";
        return `<div class="tag">Lesen</div><h2>${read ? "Wie liest man das?" : `Welches Wort ist „${esc(ex.item.tr)}“?`}</h2>
          ${read ? `<p class="readword" lang="${esc(CODE)}"${rtlAttr()}>${esc(ex.item.t)}</p>` : ""}
          <div class="choices">${ex.opts.map((o, i) => `<button class="choice ${optClass(i, ex)}" data-act="sel" data-i="${i}"><span class="num">${i + 1}</span><span>${read ? esc(o.tr) : tt(o.t)}</span></button>`).join("")}</div>`;
      }
      if (ex.audio) return `<div class="tag">Hören</div><h2>${ex.rev ? "Was bedeutet das Wort?" : ex.item.sign ? "Welches Zeichen hörst du?" : "Welches Wort hörst du?"}</h2><div class="listen-row">
        <button class="speak big" data-act="say" data-t="${esc(q)}" aria-label="Abspielen">${I.speaker(44)}</button>
        <button class="speak slow" data-act="say" data-slow="1" data-t="${esc(q)}" aria-label="Langsam abspielen">0,6×</button></div>
        <div class="choices">${ex.opts.map((o, i) => `<button class="choice ${optClass(i, ex)}" data-act="sel" data-i="${i}"><span class="num">${i + 1}</span><span>${ex.rev ? esc(o.de) : tt(o.t)}</span></button>`).join("")}</div>
        <div class="row" style="justify-content:center"><button class="btn ghost" data-act="nolisten">Kann gerade nicht hören</button></div>`;
      const head = ex.item.sign ? (ex.rev ? `Welcher Laut ist „${tt(q)}“?` : `Welches Zeichen steht für „${esc(q)}“?`) : ex.rev ? `Was bedeutet „${tt(q)}“?` : `Wie sagt man „${esc(q)}“?`;
      return `<div class="tag">Wortschatz</div><h2>${head}</h2>${ex.rev ? trHTML(ex.item.tr) : ""}
        ${ex.rev ? `<div class="row" style="align-items:center"><button class="speak" data-act="say" data-t="${esc(q)}" aria-label="Vorlesen">${I.speaker(22)}</button></div>` : ""}
        <div class="choices">${ex.opts.map((o, i) => `<button class="choice ${optClass(i, ex)}" data-act="sel" data-i="${i}"${ex.rev ? "" : ` data-say="${esc(o.t)}"`}><span class="num">${i + 1}</span><span>${ex.rev ? esc(o.de) : tt(o.t)}</span></button>`).join("")}</div>`;
    }
    case "pic":
      return `<div class="tag">Bilder</div><h2>Welches Bild ist „${esc(ex.item.de)}“?</h2>
        <div class="pics">${ex.opts.map((o, i) => `<button class="pic ${optClass(i, ex)}" data-act="sel" data-i="${i}" data-say="${esc(o.t)}"><span class="em" aria-hidden="true">${esc(o.pic)}</span><span>${tt(o.t)}</span></button>`).join("")}</div>`;
    case "type":
      return `<div class="tag">Selbst schreiben</div><h2>${ex.word ? `Schreib das auf ${esc(C.name)}` : `Übersetze ins ${esc(C.name)}e`}</h2>${bubble(ex.src, "de")}
        <textarea id="typeInput" class="type"${C.rtl ? ' dir="rtl"' : ""} lang="${esc(CODE)}" placeholder="Auf ${esc(C.name)} tippen" autocomplete="off" autocapitalize="off" spellcheck="false" ${ownKeyboard() ? 'inputmode="none"' : ""} ${L.checked ? "disabled" : ""}></textarea>${keyboardHTML()}`;
    case "bank":
      if (ex.spell) return `<div class="tag">Buchstabieren</div><h2>Schreib „${esc(ex.src)}“</h2>${trHTML(ex.tr, true)}${tilesHTML(ex)}`;
      return `<div class="tag">Satz bauen</div><h2>${ex.srcLang === "de" ? "Übersetze diesen Satz" : "Übersetze ins Deutsche"}</h2>${bubble(ex.src, ex.srcLang, ex.tr)}${tilesHTML(ex)}`;
    case "listen":
      return `<div class="tag">Hören</div><h2>Was hörst du?</h2><div class="listen-row">
        <button class="speak big" data-act="say" data-t="${esc(ex.text)}" aria-label="Abspielen">${I.speaker(44)}</button>
        <button class="speak slow" data-act="say" data-slow="1" data-t="${esc(ex.text)}" aria-label="Langsam abspielen">0,6×</button></div>${tilesHTML(ex)}
        <div class="row" style="justify-content:center"><button class="btn ghost" data-act="nolisten">Kann gerade nicht hören</button></div>`;
    case "gap":
      return `<div class="tag">Lückentext</div><h2>Fülle die Lücke</h2>
        <p class="gap-sent"${rtlAttr()}>${hintSpans(ex.before, "t")}${ex.before && !/[¿¡]$/.test(ex.before) ? " " : ""}<span class="slot">${L.sel !== null ? tt(ex.opts[L.sel]) : "&nbsp;"}</span>${hintSpans(ex.after, "t")}</p>
        ${hintBox()}<p class="hint">${esc(ex.de)}</p>
        <div class="bank">${ex.opts.map((o, i) => `<button class="tile ${L.sel === i ? "sel" : ""}" data-act="sel" data-i="${i}">${tt(o)}</button>`).join("")}</div>`;
    case "speak": {
      const state = L.mic || "idle";
      const msg = state === "listening" ? "Ich höre zu … sprich jetzt." : state === "error" ? micErrText(L.micErr) : "Tippe aufs Mikrofon und sprich den Satz nach.";
      return `<div class="tag">Sprechen</div><h2>Sprich diesen Satz</h2>${bubble(ex.text, CODE)}<p class="hint">${esc(ex.de)}</p>
        <div class="listen-row"><button class="speak big mic ${state === "listening" ? "on" : ""}" data-act="mic" aria-label="Aufnahme starten">${I.mic(44)}</button></div>
        <p class="muted" style="text-align:center;margin:0" role="status">${msg}</p>
        <div class="row" style="justify-content:center"><button class="btn ghost" data-act="nospeak">Kann gerade nicht sprechen</button></div>`;
    }
    case "dialog": {
      const d = L.dlg, sc = L.scene, turn = sc.turns[d.turn];
      const bubbles = d.log.map(x => `<div class="msg ${x.who}"><div class="say">${x.who === "p" ? `<button class="speak sm" data-act="say" data-t="${esc(x.line.t)}" aria-label="Vorlesen">${I.speaker(16)}</button>` : ""}
        <span>${hintSpans(x.line.t, "t")}${trHTML(x.line.tr)}<details><summary>Übersetzung</summary>${esc(x.line.de)}</details></span></div></div>`).join("");
      const opts = !L.checked && turn ? `<div class="choices">${d.order.map((idx, i) => { const l = turn.a[idx], wrong = d.wrong.includes(i);
        return `<button class="choice ${wrong ? "wrong" : ""}" data-act="dlg" data-i="${i}" ${wrong ? "disabled" : ""}><span class="num">${i + 1}</span><span>${tt(l.t)}${wrong ? `<small class="tr">„${esc(l.de)}“ passt hier nicht.</small>` : ""}</span></button>`; }).join("")}</div>` : "";
      return `<div class="tag">Gespräch</div><h2>${esc(sc.em || "")} ${esc(sc.title)}</h2><div class="chat">${bubbles}</div>${hintBox()}${opts}`;
    }
    case "intro": {
      const w = ex.item, z = ex.sent;
      if (w.sign) return signCardHTML(w);
      return `<div class="tag">Neues Wort</div><h2>Das ist neu für dich</h2>
        <div class="intro">${w.pic ? `<span class="em" aria-hidden="true">${esc(w.pic)}</span>` : ""}
          <button class="speak" data-act="say" data-t="${esc(w.t)}" aria-label="Vorlesen">${I.speaker(22)}</button>
          <div><b lang="${esc(CODE)}">${tt(w.t)}</b>${trHTML(w.tr, true)}<span>${esc(w.de)}</span>${w.alt.length ? `<small>${altHTML(w)}</small>` : ""}</div></div>
        ${z ? `<p class="muted" style="margin:0">${z.form ? `So kommt „${tt(z.form)}“ im Satz vor:` : "So kommt es im Satz vor:"}</p>${bubble(z.t, CODE, z.tr)}<details class="hint"><summary>Übersetzung</summary>${esc(z.de)}</details>` : ""}`;
    }
    case "card": return cardHTML(ex.card);
    case "quiz": return quizHTML(ex);
    case "game": return gameHTML();
    case "match": {
      const m = L.m, cls = (side, i) => m.done.has(i) ? "done" : (m.flash && m.flash[side] === i) ? "flash" : (m.okFlash === i) ? "ok" : (m[side] === i ? "sel" : "");
      return `<div class="tag">Paare</div><h2>Finde die Paare</h2><div class="match">
        <div class="col">${m.left.map(i => `<button class="mt ${cls("l", i)}" data-act="ml" data-i="${i}">${esc(ex.pairs[i].de)}</button>`).join("")}</div>
        <div class="col">${m.right.map(i => `<button class="mt ${cls("r", i)}" data-act="mr" data-i="${i}">${tt(ex.pairs[i].t)}</button>`).join("")}</div></div>`;
    }
  }
  return "";
}
function footerHTML() {
  const ex = L.cur;
  if (ex && ex.type === "game") return gameFooterHTML();
  if (ex && ex.type === "dialog") return L.checked
    ? `<footer class="l-foot ok"><div class="l-foot-in"><div class="fb" role="status"><span class="ico">${I.check(32)}</span><div><h3>Gespräch geschafft!</h3>${L.combo >= 3 ? `<p class="combo-note">🔥 ${L.combo} in Folge</p>` : ""}</div></div>
      <button class="btn good" id="contBtn" data-act="cont">Weiter</button></div></footer>`
    : `<footer class="l-foot"><div class="l-foot-in"><p class="muted" style="margin:0">Wähle die passende Antwort.</p></div></footer>`;
  if (ex && isInfo(ex)) return `<footer class="l-foot"><div class="l-foot-in"><span></span>
    <button class="btn good" id="contBtn" data-act="cont">Weiter</button></div></footer>`;
  if (L.kind === "blitz") return `<footer class="l-foot ${L.checked ? (L.res.ok ? "ok" : "bad") : ""}"><div class="l-foot-in"><p style="margin:0;font-weight:800">Punkte: ${L.score}
    <span class="muted" style="font-weight:600">· Rekord in ${esc(C.name)}: ${cs().blitzBest || 0}</span></p>
    ${L.checked && !L.res.ok ? `<p style="margin:0;font-weight:700">${esc(correctText(ex))}</p>` : ""}</div></footer>`;
  if (!L.checked) {
    if (ex.type === "match") return `<footer class="l-foot"><div class="l-foot-in"><p class="muted">Finde die Paare.</p></div></footer>`;
    return `<footer class="l-foot"><div class="l-foot-in"><button class="btn ghost" data-act="skip">${L.kind === "level" ? "Weiß ich nicht" : "Überspringen"}</button>
      <button class="btn good" id="checkBtn" data-act="check" ${answerReady() ? "" : "disabled"}>${L.kind === "exam" ? "Weiter" : "Prüfen"}</button></div></footer>`;
  }
  const r = L.res;
  const praise = pick(["Super!", "Richtig!", "Gut gemacht!", "Genau!", "Klasse!", "Perfekt!"]);
  const head = r.accents ? `Richtig! Achte auf die ${C.rtl ? "Schreibweise" : "Akzente"}` : r.typo ? "Fast! Kleiner Tippfehler" : praise;
  const heard = ex.type === "speak" && r.given ? `<p>Verstanden: „${mixed(r.given)}“</p>` : "";
  const combo = r.ok && L.combo >= 3 ? `<p class="combo-note">🔥 ${L.combo} in Folge${L.comboNow ? ` · Combo-Bonus +${L.comboNow} XP` : ""}</p>` : "";
  const why = explainAnswer(ex, r);
  const whyHTML = ex.type === "quiz" ? quizWhyHTML(ex, r.ok) : why ? `<p class="why"><b>Warum?</b> ${esc(why)}</p>` : "";
  // After a word recalled from memory: how sure? Optional, next to the answer, applied with "Weiter" (rateConfidence in lesson.js).
  const conf = confidenceAsked() ? `<div class="conf" role="group" aria-label="Wie sicher warst du?"><span class="conf-q">Wie sicher?</span>
      ${[[0, "Geraten"], [2, "Sofort gewusst"]].map(([c, n]) => `<button class="chip ${L.conf === c ? "on" : ""}" data-act="conf" data-c="${c}" aria-pressed="${L.conf === c}">${n}</button>`).join("")}
      <small class="conf-when">${L.conf === 0 ? "Kommt morgen wieder" : L.conf === 2 ? `Kommt ${whenText(confidenceDays(2))} wieder` : ""}</small></div>` : "";
  const body = r.ok ? `<h3>${head}</h3>${r.typo || r.accents || ex.type === "listen" || ex.type === "choice" || ex.type === "pic" ? `<p>${correctHTML(ex)}</p>` : ""}${heard}${whyHTML}${combo}${conf}`
    : `<h3>Richtige Lösung:</h3><p>${correctHTML(ex)}</p>${heard}${whyHTML}`;
  const t = targetOf(ex);
  const next = `<button class="btn ${r.ok ? "good" : "bad"}" id="contBtn" data-act="cont">Weiter</button>`;
  return `<footer class="l-foot ${r.ok ? "ok" : "bad"}"><div class="l-foot-in"><div class="fb" role="status"><span class="ico">${r.ok ? I.check(32) : I.x(30)}</span><div>${body}</div>
    ${t ? `<button class="iconbtn" data-act="say" data-t="${esc(t)}" aria-label="Lösung vorlesen">${I.speaker(22)}</button>` : ""}
    ${L.reported ? `<span class="muted">Gemeldet, danke!</span>` : `<button class="linkbtn" data-act="report">Fehler melden</button>`}</div>
    ${next}</div></footer>`;
}
function lessonHTML() {
  const pct = Math.round(100 * L.done / Math.max(1, L.total));
  const left = L.kind === "blitz" ? Math.max(0, L.endsAt - Date.now()) : 0;
  const bar = L.kind === "blitz"
    ? `<div class="barwrap"><div class="bar blitz" role="timer" aria-label="Verbleibende Zeit"><i id="blitzBar" style="width:${100 * left / BLITZ_MS}%"></i></div></div><span class="combo-slot">${comboChip()}</span><span class="timer" id="blitzTime">${Math.ceil(left / 1000)} s</span>`
    : `<div class="barwrap"><div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.max(pct, 3)}%"></i></div><span class="barfox" style="left:${Math.max(pct, 3)}%" aria-hidden="true">${foxFigureHTML(30)}</span></div><span class="combo-slot">${comboChip()}</span>`;
  return `<div class="lesson"><div class="l-top"><button class="iconbtn" data-act="quit" aria-label="Lektion beenden">${I.x(26)}</button>
      ${bar}
      ${!C.noListen && L.kind !== "blitz" && !(L.cur && L.cur.type === "game") ? `<button class="iconbtn quietbtn ${L.quiet ? "on" : ""}" data-act="quiet" aria-pressed="${L.quiet}"
        title="${L.quiet ? "Ton für diese Lektion wieder einschalten" : "Ton für diese Lektion aus: nur lesen und tippen"}" aria-label="Ohne Ton: nur lesen und tippen">${L.quiet ? I.quiet(22) : I.speaker(22)}<span>${L.quiet ? "Ohne Ton" : ""}</span></button>` : ""}
      ${L.kind === "exam" ? `<span class="stat" style="font-weight:800" title="Frage">${Math.min(L.done + 1, L.total)}/${L.total}</span>` : L.kind === "level" ? `<span class="stat" style="font-weight:800" title="Stufe im Test">${esc(L.steps[Math.min(L.step, L.steps.length - 1)].tag)}</span>` : `<span class="stat heart" style="font-weight:800" title="${L.kind === "placement" ? "Erlaubte Fehler" : "Herzen"}">${I.heart(24)}${L.kind === "placement" ? PLACEMENT_MAX - L.mistakes : L.kind === "master" ? Math.max(0, MASTER_ALLOWED[L.level] - L.mistakes + 1) : L.kind === "lesson" ? heartsLabel() : "∞"}</span>`}</div>
    <main class="l-main${changed("ex", L.cur) ? " enter" : ""}">${fromUnitHTML(L.cur)}${exerciseHTML(L.cur)}</main>${changed("foot", L.checked ? L.cur : null) && L.checked ? footerHTML().replace('class="l-foot', 'class="l-foot enter') : footerHTML()}</div>`;
}
/* Practice rounds mix the units (interleaving): each task says which unit it comes from. */
function fromUnitHTML(ex) {
  if (!ex || !L || L.kind !== "training" || ex.type === "intro") return "";
  const key = ex.type === "match" ? "w:" + ex.pairs[0].id : ex.key, u = UNITS.find(x => x.id === KEY_UNIT[key]);
  return u ? `<span class="from" style="--c:${cssColor(u.c[0])}">aus „${esc(u.title)}“</span>` : "";
}
const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
function resultHTML() {
  const r = result;
  const line = r.weekUp ? `<strong style="color:var(--flame-ink)">Wochenziel geschafft!</strong> ${r.weekUp} ${r.weekUp === 1 ? "Woche" : "Wochen"} in Folge.`
    : r.newDay ? `Lerntag ${weekCount()} von ${weekGoal()} diese Woche.` : "";
  const head = r.lesson && UNITS[r.lesson.u] ? `<div class="result-tree" aria-hidden="true">${treeSVG(treeKind(r.lesson.u), 150, 166, true)}<span class="rt-fox">${seasonCheerHTML()}${foxFigureHTML(92)}</span></div>`
    : r.exam && !r.exam.passed ? foxSadHTML() : foxCheerHTML(r.perfect || !!r.master || !!(r.blitz && r.blitz.record));
  const title = `${r.exam ? `${esc(r.exam.name)} ${r.exam.passed ? "bestanden!" : "nicht bestanden"}` : r.level ? levelTitle(r.level) : r.master ? `${MEDALS[r.master.level]} ${MEDAL_NAMES[r.master.level]} für „${esc(r.master.title)}“!` : r.dialog ? "Gespräch geschafft!" : r.bonus ? `${esc(r.bonus)} geschafft!` : r.blitz ? `Blitzrunde: ${r.blitz.score} richtig!` : r.placement ? "Test bestanden!" : r.refill ? "Herzen aufgeladen!" : r.vocab ? (C.quiz ? "Fragen geübt!" : "Vokabeln geübt!") : r.training ? "Training geschafft!" : r.unitDone ? "Einheit abgeschlossen!" : r.lesson ? `Lektion ${r.lesson.n} geschafft${r.perfect ? ", fehlerfrei" : ""}!` : r.perfect ? "Fehlerfrei!" : "Lektion geschafft!"}`;
  return sceneHTML(head, title, `
    ${r.heartsGained ? `<p class="stat heart" style="font-size:1.15rem;justify-content:center;font-weight:800">${I.heart(24)} +${r.heartsGained} ${r.heartsGained === 1 ? "Herz" : "Herzen"}</p>`
      : r.refill && st.settings.hearts && st.hearts < MAX_HEARTS ? `<p class="muted">Für ein Herz braucht es ${RIGHT_PER_HEART} richtige Antworten. Versuch es gleich noch einmal!</p>` : ""}
    ${r.level ? levelResultHTML(r.level) : ""}${r.exam ? examResultHTML(r.exam) : ""}
    ${r.placement ? `<p class="muted" style="font-size:1.05rem">Alle Einheiten bis „${esc(r.placement)}“ sind jetzt freigeschaltet.</p>` : ""}
    ${line ? `<p class="muted" style="font-size:1.05rem">${line}</p>` : ""}
    ${r.blitz ? `<p class="muted" style="font-size:1.05rem">${r.blitz.record ? `<strong style="color:var(--gold-deep)">Neuer Rekord in ${esc(C.name)}!</strong>` : `Dein Rekord in ${esc(C.name)}: ${r.blitz.best}`}</p>` : ""}
    ${r.comboBonus ? `<p class="combo-note">🔥 Beste Serie: ${r.bestCombo} in Folge · Combo-Bonus +${r.comboBonus} XP</p>` : r.bestCombo >= 5 ? `<p class="combo-note">🔥 Beste Serie: ${r.bestCombo} in Folge</p>` : ""}
    <p class="stat gem" style="font-size:1.15rem;justify-content:center"><span>💎 +<span data-count="${r.gems}">${r.gems}</span> ${r.gems === 1 ? "Edelstein" : "Edelsteine"}</span>${r.boosted ? ` · <span style="color:var(--gold-deep)">Doppel-XP aktiv</span>` : ""}</p>
    ${r.freezeUsed ? `<p class="muted">🧊 ${r.freezeUsed === 1 ? "Ein Serienschutz hat" : r.freezeUsed + " Serienschutze haben"} deine Serie gerettet.</p>` : ""}
    ${r.quests && r.quests.length ? `<div class="rewards">${r.quests.map(m => `<span>${esc(m)}</span>`).join("")}</div>` : ""}
    ${r.badges && r.badges.length ? `<div class="badge-new">${r.badges.map(b => `<span>${b.em} Neues Abzeichen: ${esc(b.name)}</span>`).join("")}</div>` : ""}
    ${r.miles && r.miles.length ? `<div class="badge-new">${r.miles.map(m => `<span>${m.em} Meilenstein: ${esc(m.text)} · +${MILE_GEMS} 💎</span>`).join("")}</div>` : ""}
    ${r.parts && r.parts.length ? `<div class="badge-new">${r.parts.map(it => `<span>🦊 Geschenk für deinen Fuchs: ${esc(it.name)} <button class="linkbtn" data-act="avshow" data-cat="${it.cat}">Anprobieren</button></span>`).join("")}</div>` : ""}
    ${r.exam || r.quizLearn ? "" : memoryGrowHTML(r.memory)}
    <div class="tiles3"><div class="st" style="--c:var(--gold)"><small>XP</small><b>${I.bolt(20)}<span>+<span data-count="${r.xp}">${r.xp}</span></span></b></div>
      <div class="st" style="--c:var(--good)"><small>Genauigkeit</small><b>${r.acc}&nbsp;%</b></div>
      <div class="st" style="--c:var(--accent)"><small>Zeit</small><b>${fmtTime(r.secs)}</b></div></div>
    ${r.level ? "" : `<button class="btn wide" id="contBtn" data-act="resultdone">Weiter</button>`}
    ${r.blitz ? `<button class="btn gold wide" data-act="blitz">Noch eine Blitzrunde</button>` : ""}
    ${r.refill && st.settings.hearts && st.hearts < MAX_HEARTS ? `<button class="btn heartbtn wide" data-act="refill">Weiter auffüllen (${st.hearts} von ${MAX_HEARTS})</button>` : ""}`);
}
/* Which words grew in this round and when they come back: the spaced repetition made visible. */
function memoryGrowHTML(m) {
  if (!m || !m.rows.length) return "";
  const seg = (b, a) => [0, 1, 2, 3, 4, 5].map(i => `<i class="${i < b + 1 ? "was" : i < a + 1 ? "new" : ""}"></i>`).join("");
  return `<div class="memgrow"><h3>${m.grown ? `${m.grown} ${C.quiz ? (m.grown === 1 ? "Frage" : "Fragen") : m.grown === 1 ? "Vokabel" : "Vokabeln"} gelernt` : C.quiz ? "Fragen" : "Vokabeln"}</h3>
    ${m.rows.map(x => `<div class="mrow"><b>${tt(x.t)}</b><span class="segs" aria-label="Lernstufe ${Math.max(0, x.b + 1)} → ${Math.max(0, x.a + 1)} von 6">${seg(x.b, x.a)}</span></div>`).join("")}</div>`;
}
/* ---------- The week screen ----------
   After the first finished round of a day the week grows by one learning day. That gets its own small screen: the
   flame comes up and the number rolls on (days of this week, or the weeks in a row once the week goal is reached),
   with the week's days below and the shared daily streaks with friends that are running. Shown when the round added a
   learning day (result.newDay); the animations stop under "Bewegung reduzieren" like all the others. */
function streakHTML() {
  const goal = weekGoal(), cnt = weekCount(), ws = weekStreak(), up = !!(result && result.weekUp);
  const n = up ? ws : Math.max(1, cnt), days = weekDays(), today = dayStr();
  const line = up ? (ws === 1 ? "Die erste Woche mit Wochenziel. Weiter so!" : "Dein Rhythmus hält. Stark!")
    : cnt >= goal ? "Wochenziel schon erreicht, heute ist ein Bonustag."
    : `Noch ${goal - cnt} ${goal - cnt === 1 ? "Lerntag" : "Lerntage"} bis zum Wochenziel.`;
  const pairs = friends.list.filter(f => f.status === "accepted" && pairStreak(f) > 0).sort((a, b) => pairStreak(b) - pairStreak(a));
  const shown = pairs.slice(0, 5);
  return sceneHTML(`<div class="flame-show">
      <span class="flame-ring" aria-hidden="true"></span>
      <span class="flame-big" aria-hidden="true">${I.flame(150)}</span>
      <span class="roll" aria-hidden="true">${n > 1 ? `<i class="old">${n - 1}</i>` : ""}<i class="new">${n}</i></span>
      <span class="spark s1" aria-hidden="true">✨</span><span class="spark s2" aria-hidden="true">⭐</span><span class="spark s3" aria-hidden="true">✨</span>
    </div>`, `${up ? `${ws} ${ws === 1 ? "Woche" : "Wochen"} in Folge!` : `Lerntag ${cnt} von ${goal} diese Woche`}`, `<p class="muted" style="font-size:1.05rem">${line}</p>
    <div class="wdays big" aria-hidden="true">${days.map((k, i) => `<span class="wd ${learnedOn(k) ? "on" : ""} ${k === today ? "today" : ""}"><i>${learnedOn(k) ? I.check(14) : ""}</i><small>${WEEKDAYS[i]}</small></span>`).join("")}</div>
    ${shown.length ? `<div class="pairs"><h3>Gemeinsam mit Freunden</h3><div class="friends">${shown.map(f => `<div class="friend">
      <span><b>${esc(friendName(f))}</b><small>${friendLearnedToday(f) ? "hat heute auch gelernt ✓" : "heute noch nicht"}</small></span>
      <span class="pair-streak">🔥 ${pairStreak(f)} ${pairStreak(f) === 1 ? "Tag" : "Tage"}</span></div>`).join("")}</div>
      ${pairs.length > shown.length ? `<p class="muted">und ${pairs.length - shown.length} weitere</p>` : ""}</div>` : ""}
    <button class="btn wide" id="contBtn" data-act="home">Weiter</button>`, { seed: 1.1 });
}
function milesHTML() {
  return MILES.map(m => {
    const v = m.value(), got = Math.max((st.miles || {})[m.id] || 0, mileReached(m, v)), next = mileNext(m, Math.max(v, got));
    return `<div class="quest"><span>${m.em} ${esc(m.name)}<small class="mile-sub">${esc(m.unit)}${got ? ` · ✓&nbsp;${got.toLocaleString("de-DE")}` : ""}</small></span>
      <small>${v.toLocaleString("de-DE")} / ${next.toLocaleString("de-DE")}</small><span class="meter"><i style="width:${Math.min(100, 100 * v / next)}%"></i></span></div>`;
  }).join("");
}
function statsHTML() {
  const h = st.history || {}, days = [];
  for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = dayStr(d); days.push({ k, d, r: h[k] || { xp: 0, lessons: 0, right: 0, wrong: 0 } }); }
  const max = Math.max(10, ...days.map(x => x.r.xp)), top = Math.ceil(max / 10) * 10;
  const wd = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
  const label = x => `${wd[x.d.getDay()]} ${x.d.getDate()}.${x.d.getMonth() + 1}.: ${x.r.xp} XP, ${x.r.lessons} ${x.r.lessons === 1 ? "Lektion" : "Lektionen"}`;
  const bars = days.map((x, i) => `<button class="barcol ${i === 13 ? "today" : ""} ${(ui.bar ?? 13) === i ? "sel" : ""}" data-act="bar" data-i="${i}" aria-label="${label(x)}"><i style="bottom:${4 + 88 * x.r.xp / top}%"></i></button>`).join("");
  const xl = days.map((x, i) => `<span>${i % 2 === 1 || i === 13 ? (i === 13 ? "heute" : wd[x.d.getDay()]) : ""}</span>`).join("");
  const sum = Object.values(h).reduce((a, r) => ({ right: a.right + r.right, wrong: a.wrong + r.wrong }), { right: 0, wrong: 0 });
  const acc = sum.right + sum.wrong ? Math.round(100 * sum.right / (sum.right + sum.wrong)) + " %" : "–";
  const week = days.slice(7).reduce((a, x) => a + x.r.xp, 0);
  const langs = Object.entries(COURSES).map(([code, c]) => { const s = (st.courses[code] || {}).srs || {}, v = Object.values(s);
    return `<div class="lang" style="--c:${cssColor(c.c)}"><div class="row" style="align-items:center"><span class="code">${esc(c.code)}</span><b>${esc(c.name)}</b></div><dl>
      <dt>Lektionen</dt><dd>${courseDone(code)} / ${lessonsTotal(code)}</dd><dt>${c.quiz ? "Fragen" : "Wörter"} geübt</dt><dd>${v.filter(e => e.box >= 1).length}</dd>
      <dt>${c.quiz ? "Fragen" : "Wörter"} sicher</dt><dd>${v.filter(e => e.box >= 3).length}</dd></dl></div>`; }).join("");
  const us = cs().unitStats || {};
  const ranked = UNITS.map(u => ({ u, e: us[u.id] })).filter(x => x.e && x.e.r + x.e.w >= 5).map(x => ({ ...x, a: x.e.r / (x.e.r + x.e.w) })).sort((a, b) => b.a - a.a);
  const row = x => `<div class="uacc"><span>${esc(x.u.title)}</span><span class="meter"><i style="width:${Math.round(100 * x.a)}%"></i></span><b>${Math.round(100 * x.a)} %</b></div>`;
  const unitsBlock = ranked.length < 2 ? `<p class="muted">Noch zu wenig geübt.</p>`
    : `<h3 style="font-size:1rem">Am sichersten</h3><div class="units-acc">${ranked.slice(0, 3).map(row).join("")}</div>
       <h3 style="font-size:1rem">Mehr üben</h3><div class="units-acc">${ranked.slice(-3).reverse().filter(x => !ranked.slice(0, 3).includes(x)).map(row).join("") || `<p class="muted">Alles im grünen Bereich.</p>`}</div>`;
  const badges = BADGES.map(b => `<div class="bdg ${st.badges && st.badges[b.id] ? "" : "off"}"><span class="em" aria-hidden="true">${b.em}</span><b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`).join("");
  const sel = ui.bar != null ? days[ui.bar] : days[13];
  return `<main class="stats-page"><div class="stats-head"><button class="roundbtn" data-act="home" aria-label="Zurück"><span class="back" aria-hidden="true">${I.chev(20)}</span></button><h1>Statistik</h1></div>
    <section class="chart"><div class="chart-head"><span class="sign"><span class="eyebrow">XP in 7 Tagen</span></span><small>Kurve: 14 Tage, bis ${top} XP</small></div><p class="figure">${week} <small>XP</small></p>
      <div class="plot">${xpHillsSVG(days.map(x => x.r.xp), top)}${bars}</div><div class="xlabels" aria-hidden="true">${xl}</div><p class="chart-note" aria-live="polite">${label(sel)}</p></section>
    <div class="kpis"><div class="kpi"><small>Gesamt-XP</small><b>${st.xp}</b></div><div class="kpi"><small>Lektionen</small><b>${st.lessons}</b></div>
      <div class="kpi"><small>Wochen-Serie (Rekord)</small><b>${weekStreak()} (${Math.max(st.bestWeeks || 0, weekStreak())})</b></div>
      <div class="kpi"><small>Tage am Stück (Rekord)</small><b>${shownStreak()} (${Math.max(st.bestStreak || 0, shownStreak())})</b></div><div class="kpi"><small>Genauigkeit</small><b>${acc}</b></div></div>
    <section class="rows">${sectionHTML("Kurse")}<div class="langs">${langs}</div></section>
    <section class="rows">${sectionHTML("Themen", esc(C.name))}<div class="panel">${unitsBlock}</div></section>
    <section class="rows">${sectionHTML("Meilensteine", `je Stufe ${MILE_GEMS} 💎`)}<div class="panel"><div class="quests">${milesHTML()}</div></div></section>
    <section class="rows">${sectionHTML("Abzeichen", `${Object.keys(st.badges || {}).length} von ${BADGES.length}`)}<div class="badges">${badges}</div></section></main>`;
}
function failHTML() {
  if (ui.fail === "master") return sceneHTML(foxSadHTML(), "Noch nicht gemeistert", `<p class="muted">Für ${MEDAL_NAMES[ui.ml + 1]} ${MASTER_ALLOWED[ui.ml] === 0 ? "ist kein einziger Fehler" : `sind höchstens ${MASTER_ALLOWED[ui.ml]} Fehler`} erlaubt.</p>
    <button class="btn gold wide" data-act="startmaster" data-u="${ui.mu}">Noch einmal</button><button class="btn ghost wide" data-act="home">Zurück</button>`);
  if (ui.fail === "placement") return sceneHTML(foxSadHTML(), "Test nicht bestanden", `<p class="muted">${PLACEMENT_MAX} Fehler. Versuch es später noch einmal.</p>
    <button class="btn wide" data-act="home">Zurück</button>`);
  return sceneHTML(foxSadHTML(), "Keine Herzen mehr", `<p class="muted">+1 Herz pro ${RIGHT_PER_HEART} richtige Antworten beim Üben.</p>
    <button class="btn heartbtn wide" data-act="refill">Herzen auffüllen</button><button class="btn ghost wide" data-act="home">Zurück</button>`);
}
function modalHTML() {
  if (ui.modal === "pin") return pinModalHTML();
  if (ui.modal === "kids") return kidsModalHTML();
  if (ui.modal === "words") {
    const all = srs(), whole = ui.wu < 0, units = whole ? openUnits() : [UNITS[ui.wu]];
    const rows = units.flatMap(u => u.words.map(w => ({ w, u }))).map(({ w, u }) => { const e = all["w:" + w.id], box = e ? e.box : -1;
      const dots = [1, 2, 3, 4, 5].map(i => `<i class="${box >= i ? "on" : ""}"></i>`).join("");
      const q = quizPlain([w.t, w.de, ...w.alt].join(" ")).toLowerCase();
      if (C.quiz) return `<div class="wrow quizrow" data-q="${esc(q)}"><span><b>${quizText(w.de)}</b>${quizPic(w.pic)}<small>${quizText(w.t)}</small></span><span class="dots">${dots}</span></div>`;
      return `<div class="wrow" data-q="${esc(q)}"><button class="speak sm" data-act="say" data-t="${esc(w.t)}" aria-label="${esc(w.t)} vorlesen">${I.speaker(16)}</button>
        <span><b>${tt(w.t)}</b>${trHTML(w.tr)}<small>${esc(w.de)}${altHTML(w, " · ")}</small>${whole ? `<small class="unit">${esc(u.title)}</small>` : ""}</span>
        <span class="dots" title="${box < 0 ? "noch nicht geübt" : "Lernstand " + Math.min(box, 5) + " von 5"}">${dots}</span></div>`; }).join("");
    return `<div class="scrim" data-act="closemodal"><div class="modal" role="dialog" aria-modal="true"><h2>${whole ? `Alle ${C.quiz ? "Fragen" : "Wörter"} (${esc(C.name)})` : esc(units[0].title)}</h2>
      <input id="wordSearch" class="search" type="search" placeholder="${C.quiz ? "Suchen" : `Suchen, auf Deutsch oder ${esc(C.name)}`}" autocomplete="off" aria-label="Liste durchsuchen">
      <div class="wlist">${rows || `<p class="muted">Noch keine Einheit freigeschaltet.</p>`}</div><p class="muted" id="wordNone" hidden>Nichts gefunden.</p>
      <button class="btn wide" data-act="closemodal">Schließen</button></div></div>`;
  }
  if (ui.modal === "leveltest") return levelModalHTML();
  if (ui.modal === "quizcards" && C.quiz && UNITS[ui.qu]) return quizCardsModalHTML(UNITS[ui.qu]);
  if (ui.modal === "placement") {
    const [first, target] = placementRange(ui.pu), a = UNITS[first], b = UNITS[target];
    return `<div class="scrim" data-act="closemodal"><div class="modal" role="dialog" aria-modal="true"><h2>Einheiten überspringen</h2>
      <p class="muted">${PLACEMENT_PLAN.length} Aufgaben, höchstens ${PLACEMENT_MAX - 1} Fehler. Danach ist alles bis „${esc(b.title)}“ offen.</p>
      <button class="btn wide" data-act="startplacement">Test starten</button><button class="btn ghost wide" data-act="closemodal">Abbrechen</button></div></div>`;
  }
  if (ui.modal === "report") {
    const ex = L.cur;
    return `<div class="scrim" data-act="closemodal"><div class="modal" role="dialog" aria-modal="true"><h2>Fehler melden</h2>
      <p class="muted">Wird öffentlich auf GitHub gesammelt, ohne Bezug zu deinem Konto. Bitte nichts Persönliches schreiben.</p>
      <div class="wlist"><div><small class="muted">Aufgabe</small><b style="display:block">${mixed(promptText(ex))}</b></div>
        <div><small class="muted">Erwartet</small><b style="display:block">${correctHTML(ex)}</b></div>
        ${L.res.given ? `<div><small class="muted">Deine Antwort</small><b style="display:block">${mixed(L.res.given)}</b></div>` : ""}</div>
      <textarea id="reportNote" class="type" style="min-height:5rem;font-size:1rem" placeholder="Was stimmt nicht? (optional)" aria-label="Anmerkung"></textarea>
      <button class="btn wide" data-act="sendreport">Melden</button><button class="btn ghost wide" data-act="closemodal">Abbrechen</button></div></div>`;
  }
  if (ui.modal === "resetcourse") {
    const rows = UNITS.map((u, i) => { const d = done(u.id), state = d >= lessonsOf(u) ? "fertig" : d ? `${d} von ${lessonsOf(u)} Lektionen` : "noch nicht begonnen";
      return `<div class="wrow" style="grid-template-columns:minmax(0,1fr) auto"><span><b>${i + 1}. ${esc(u.title)}</b><small>${state}</small></span>
        <button class="btn ghost" style="padding:.5rem .8rem;font-size:.75rem" data-act="resetfrom" data-u="${i}">Ab hier</button></div>`; }).join("");
    return `<div class="scrim" data-act="closemodal"><div class="modal" role="dialog" aria-modal="true"><h2>${esc(C.name)} zurücksetzen</h2>
      <p class="muted">Ab welcher Einheit?</p>
      <div class="wlist">${rows}</div><button class="btn ghost wide" data-act="closemodal">Abbrechen</button></div></div>`;
  }
  if (ui.modal === "resetfrom") {
    const u = UNITS[ui.ru];
    return `<div class="scrim" data-act="closemodal"><div class="modal" role="dialog" aria-modal="true"><h2>Ab „${esc(u.title)}“ zurücksetzen?</h2>
      <p class="muted">${ui.ru === 0 ? `Dein ganzer Fortschritt in ${esc(C.name)}` : `Einheit ${ui.ru + 1} und alle Einheiten danach in ${esc(C.name)}`} werden zurückgesetzt. XP, Serie und andere Sprachen bleiben.</p>
      <button class="btn bad wide" data-act="doresetfrom">Zurücksetzen</button><button class="btn ghost wide" data-act="resetcourse">Andere Einheit wählen</button></div></div>`;
  }
  if (ui.modal === "master") {
    const u = UNITS[ui.mu], lvl = Math.min(masteryOf(u.id), 2), replay = masteryOf(u.id) >= 3;
    return `<div class="scrim" data-act="closemodal"><div class="modal" role="dialog" aria-modal="true"><h2>${MEDALS[lvl + 1]} ${MEDAL_NAMES[lvl + 1]}: ${esc(u.title)}</h2>
      <p class="muted">${C.quiz ? `${Math.min(12, u.words.length)} Prüfungsfragen` : "12 schwere Aufgaben"}, ${MASTER_ALLOWED[lvl] === 0 ? "kein Fehler" : `höchstens ${MASTER_ALLOWED[lvl]} Fehler`} erlaubt.</p>
      <button class="btn gold wide" data-act="startmaster" data-u="${ui.mu}">Los geht's</button><button class="btn ghost wide" data-act="closemodal">Abbrechen</button></div></div>`;
  }
  if (ui.modal === "buypart") {
    const it = avatarItem(ui.buyId);
    if (!it) return "";
    const short = it.price - (st.gems || 0);
    return modal(`${esc(it.name)} kaufen?`, `<div class="av-stage">${foxFigureHTML(110, Object.assign(avatarLook(), { [it.cat]: it.id }))}</div>
      ${short > 0 ? `<p class="muted"><b>Dir fehlen noch 💎 ${short}.</b></p>` : ""}
      <button class="btn good wide" data-act="doavbuy" ${short > 0 || ownsPart(it.id) ? "disabled" : ""}>Für 💎 ${it.price} kaufen</button><button class="btn ghost wide" data-act="closemodal">Abbrechen</button>`);
  }
  if (ui.modal === "shop") return modal("Shop", `<p class="stat gem">💎 ${st.gems} Edelsteine</p>` + shopHTML() + `<button class="btn ghost wide" data-act="closemodal">Schließen</button>`);
  if (ui.modal === "courses") {
    const items = Object.entries(COURSES).map(([code, c]) => `<button class="course ${code === CODE ? "on" : ""}" data-act="pickcourse" data-c="${esc(code)}" style="--c:${cssColor(c.c)}">
      <span class="code">${esc(c.code)}</span><span><b>${esc(c.name)}</b><small>${courseDone(code)} von ${lessonsTotal(code)} Lektionen</small></span></button>`).join("");
    return modal("Kurs wählen", `<div class="courses">${items}</div>
      <button class="btn ghost wide" data-act="managepacks">Kurse verwalten</button>`);
  }
  if (ui.modal === "packs") return modal("Kurse verwalten", packListHTML());
  if (ui.modal === "appupdate" && ui.appUpdate) {
    const u = ui.appUpdate, current = APP && window.AndroidBridge.appVersion ? window.AndroidBridge.appVersion() : "";
    return modal(`🦊 Version ${esc(u.version)} ist da`, `<p class="muted">${current ? `Installiert: ${esc(current)}. ` : ""}Dein Fortschritt bleibt erhalten.</p>
      ${u.notes && u.notes.length ? `<div><b>Was ist neu</b><ul class="muted update-notes">${u.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul></div>` : ""}
      <button class="btn good wide" data-act="openupdate">Herunterladen${u.size ? ` · ${(u.size / 1048576).toFixed(1).replace(".", ",")} MB` : ""}</button>
      <button class="btn ghost wide" data-act="releasepage">Auf GitHub ansehen</button><button class="btn ghost wide" data-act="closemodal">Später</button>`);
  }
  if (ui.modal === "removepack") {
    const c = COURSES[ui.rp];
    return modal(`${esc(c.name)} entfernen?`, `<p class="muted">Dein Fortschritt bleibt erhalten.</p>
      <button class="btn bad wide" data-act="doremovepack">Entfernen</button><button class="btn ghost wide" data-act="managepacks">Abbrechen</button>`);
  }
  if (ui.modal === "account") {
    const ok = acct.key && acct.status !== "gone";
    return modal("Konto", `${ok ? `<div class="keybox"><small class="muted">Dein geheimer Schlüssel</small>
        <b class="key">${ui.showKey ? esc(acct.key) : "••••-••••-••••-••••"}</b>
        <div class="row"><button class="btn ghost" data-act="togglekey">${ui.showKey ? "Verbergen" : "Anzeigen"}</button><button class="btn ghost" data-act="copykey">Kopieren</button></div>
        <button class="linkbtn" data-act="toggleqr">${ui.showQR ? "QR-Code verbergen" : "Als QR-Code zeigen"}</button>${ui.showQR ? qrBox() : ""}
        <small class="muted">Gib ihn niemandem.</small></div>
      ${!st.keyChecked ? `<button class="btn ghost wide" data-act="keycheck">🔑 Prüfen, ob mein Schlüssel stimmt</button>` : `<p class="muted">🔑 Schlüssel geprüft und gesichert.</p>`}
      ${acct.friendCode ? `<div class="keybox"><small class="muted">Dein Freundescode</small><b class="key">${esc(acct.friendCode)}</b>
        <div class="row"><button class="btn ghost" data-act="sharecode">Teilen</button><button class="btn ghost" data-act="newcode">Neuer Code</button></div></div>` : ""}
      <p class="muted">${accountLine()}</p>` : `<p class="muted">${accountLine()}</p>
      <button class="btn wide" data-act="createaccount">Konto anlegen</button>`}
      ${acct.note ? `<p class="muted" role="status">${esc(acct.note)}</p>` : ""}
      <button class="btn ghost wide" data-act="gosignin">Mit Schlüssel anmelden</button>
      ${ok ? `<button class="btn ghost wide" data-act="signout">Abmelden</button><button class="btn ghost wide" data-act="deleteaccount">Konto löschen</button>` : ""}
      <button class="btn wide" data-act="closemodal">Schließen</button>`);
  }
  if (ui.modal === "keycheck") return modal("🔑 Schlüssel prüfen", st.keyChecked ? `<p role="status">${esc(ui.keyMsg || "Dein Schlüssel ist gesichert.")}</p><button class="btn wide" data-act="closemodal">Fertig</button>` : `
      <p class="muted">Die <b>letzten vier Zeichen</b> deines Schlüssels:</p>
      <input id="keyEnd" class="search key" maxlength="6" placeholder="z. B. H3TV" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Letzte vier Zeichen">
      ${ui.keyMsg ? `<p class="muted" role="status">${esc(ui.keyMsg)}</p>` : ""}
      <button class="btn wide" data-act="dokeycheck">Prüfen</button>
      <details><summary class="muted">Ich habe ihn nicht notiert</summary><div class="keybox" style="margin-top:.6rem"><b class="key">${esc(acct.key)}</b>
        <div class="row"><button class="btn ghost" data-act="copykey">Kopieren</button><button class="btn ghost" data-act="toggleqr">QR-Code</button></div>${ui.showQR ? qrBox() : ""}
        <small class="muted">Jetzt notieren, dann oben prüfen.</small></div></details>
      <button class="btn ghost wide" data-act="closemodal">Später</button>`);
  if (ui.modal === "signout") return modal("Abmelden?", `<p class="muted">Alles bleibt im Konto gesichert. Hast du deinen Schlüssel notiert?</p><button class="btn bad wide" data-act="dosignout">Abmelden</button><button class="btn ghost wide" data-act="account">Abbrechen</button>`);
  if (ui.modal === "deleteaccount") return modal("Konto löschen?", `<p class="muted">Sicherung und Freundschaften werden endgültig vom Server gelöscht.</p>${acct.note ? `<p class="muted" role="status">${esc(acct.note)}</p>` : ""}
      <button class="btn bad wide" data-act="dodeleteaccount">Endgültig löschen</button><button class="btn ghost wide" data-act="account">Abbrechen</button>`);
  if (ui.modal === "privacy") return modal("Datenschutz", PRIVACY_HTML + `<button class="btn wide" data-act="closemodal">Schließen</button>`);
  if (ui.modal === "addfriend") {
    const pre = ui.addPrefill || {};
    return modal("Freund hinzufügen", `${pre.code ? `<p class="muted">${pre.name ? `<b>${esc(pre.name)}</b> möchte` : "Jemand möchte"} mit dir lernen.</p>` : ""}
      <input id="friendCode" class="search" value="${esc(pre.code || "")}" placeholder="Freundescode, z. B. 7KQM-X4D2" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12" aria-label="Freundescode">
      <input id="friendName" class="search" value="${esc(pre.name || "")}" placeholder="Name (nur auf deinen Geräten)" autocomplete="off" maxlength="30" aria-label="Name">
      ${!acct.key || acct.status === "gone" ? `<button class="btn wide" data-act="account">Konto anlegen</button>`
        : acct.status !== "ok" ? `<p class="muted">Keine Verbindung.</p>` : ""}
      ${friends.note ? `<p class="muted" role="status">${esc(friends.note)}</p>` : ""}
      <button class="btn wide" data-act="doaddfriend" ${friends.busy || acct.status !== "ok" ? "disabled" : ""}>Anfrage schicken</button><button class="btn ghost wide" data-act="closemodal">Abbrechen</button>`);
  }
  if (ui.modal === "myqr") return modal("Mein QR-Code", `
      ${st.myName ? "" : `<div class="row"><input id="myName" class="search" placeholder="Dein Name (optional)" maxlength="${MAX_MY_NAME}" autocomplete="off" aria-label="Dein Name"><button class="btn ghost" data-act="savename">Übernehmen</button></div>`}
      <div class="qrbox">${qrSVG(friendLink(), 240, "QR-Code mit deinem Freundescode")}<b>${st.myName ? esc(st.myName) + " · " : ""}${esc(acct.friendCode)}</b></div>
      <button class="btn ghost wide" data-act="sharecode">Link teilen</button>
      <button class="btn wide" data-act="closemodal">Schließen</button>`);
  if (ui.modal === "friend") {
    const f = friends.list.find(x => String(x.id) === String(ui.fid));
    if (!f) return modal("Freund", `<p class="muted">Diese Freundschaft gibt es nicht mehr.</p><button class="btn wide" data-act="closemodal">Schließen</button>`);
    const incoming = f.status === "incoming";
    return modal(incoming ? "Freundschaftsanfrage" : esc(friendName(f)), `${incoming ? `<p class="muted">Code ${esc(f.code)} möchte mit dir lernen.</p>` : ""}
      ${f.status === "accepted" ? `<p>🔥 <b>${pairStreak(f)} ${pairStreak(f) === 1 ? "Tag" : "Tage"}</b> gemeinsame Serie</p>` : ""}
      ${f.status === "outgoing" ? `<p class="muted">Wartet auf Antwort.</p>` : ""}
      ${f.status !== "outgoing" ? `<input id="friendName" class="search" value="${esc((st.friends || {})[f.id] || "")}" placeholder="Name (nur auf deinen Geräten)" autocomplete="off" maxlength="30" aria-label="Name">` : ""}
      ${friends.note ? `<p class="muted" role="status">${esc(friends.note)}</p>` : ""}
      ${incoming ? `<button class="btn good wide" data-act="acceptfriend" data-id="${f.id}">Annehmen</button><button class="btn ghost wide" data-act="removefriend" data-id="${f.id}">Ablehnen</button>`
        : f.status === "accepted" ? `<button class="btn wide" data-act="renamefriend" data-id="${f.id}">Name speichern</button><button class="btn ghost wide" data-act="removefriend" data-id="${f.id}">Freundschaft beenden</button>`
        : `<button class="btn ghost wide" data-act="removefriend" data-id="${f.id}">Anfrage zurückziehen</button>`}
      <button class="btn ghost wide" data-act="closemodal">Schließen</button>`);
  }
  if (ui.modal === "quit") return `<div class="scrim" data-act="closemodal"><div class="modal" role="dialog" aria-modal="true"><h2>${L && L.kind === "level" ? "Test abbrechen?" : "Lektion beenden?"}</h2>
    <p class="muted">${L && L.kind === "level" ? "Der Test beginnt dann wieder von vorne." : "Dein Fortschritt in dieser Lektion geht verloren."}</p><button class="btn wide" data-act="closemodal">Weiterlernen</button>
    <button class="btn ghost wide" data-act="home">Beenden</button></div></div>`;
  if (ui.modal === "gift" && ui.gift) {
    const g = ui.gift, open = g.state === "open";
    const cnt = Math.min(8, 3 + g.n * 2);
    const gems = open ? Array.from({ length: cnt }, (_, i) => { const ang = -160 + 140 * i / (cnt - 1);
      return `<span class="gb-gem" style="--x:${Math.round(95 * Math.cos(ang * Math.PI / 180))}px;--y:${Math.round(85 * Math.sin(ang * Math.PI / 180) - 20)}px;--d:${i * 60}ms">💎</span>`; }).join("") : "";
    return `<div class="scrim" ${open ? 'data-act="closemodal"' : ""}><div class="modal giftmodal" role="dialog" aria-modal="true" aria-label="Geschenk öffnen">
      <div class="giftbox ${g.state}" aria-hidden="true">${gems}<span class="gb-lid"><i class="gb-bow"></i></span><span class="gb-box"></span></div>
      <h2 role="status">${open ? `+${g.gems} 💎` : g.n === 1 ? "Geschenk wird geöffnet …" : `${g.n} Geschenke werden geöffnet …`}</h2>
      ${open ? `<p class="muted">${g.n === 1 ? "Von einem Freund" : `Von ${g.n} Freunden`}</p><button class="btn gold wide" id="contBtn" data-act="closemodal">Super!</button>` : ""}</div></div>`;
  }
  if (ui.modal === "week") return `<div class="scrim" data-act="closemodal"><div class="modal weekmodal" role="dialog" aria-modal="true" aria-label="Lernwoche">${weekHTML()}
      <button class="btn wide" data-act="closemodal">Schließen</button><button class="linkbtn" data-act="settings">Wochenziel ändern</button></div></div>`;
  if (ui.modal === "hearts") {
    if (!st.settings.hearts) return `<div class="scrim" data-act="closemodal"><div class="modal" role="dialog" aria-modal="true"><h2>Herzen sind aus</h2>
      <p class="muted">Einschalten in den Einstellungen.</p><button class="btn wide" data-act="closemodal">Schließen</button></div></div>`;
    const m = st.hearts < MAX_HEARTS ? Math.max(1, Math.ceil((REGEN_MS - (Date.now() - st.heartsTs)) / 60000)) : 0;
    return `<div class="scrim" data-act="closemodal"><div class="modal" role="dialog" aria-modal="true"><h2>${st.hearts ? `Herzen: ${st.hearts} von ${MAX_HEARTS}` : "Keine Herzen mehr"}</h2>
      <p class="stat heart" style="font-size:1.3rem;gap:.15rem">${Array.from({ length: MAX_HEARTS }, (_, i) => `<span style="opacity:${i < st.hearts ? 1 : .25}">${I.heart(30)}</span>`).join("")}</p>
      ${m ? `<p class="muted">Nächstes Herz in ${m} Min.</p>` : ""}
      ${st.hearts < MAX_HEARTS ? `<button class="btn heartbtn wide" data-act="refill">Herzen auffüllen</button>` : ""}
      <button class="btn ghost wide" data-act="closemodal">${st.hearts < MAX_HEARTS ? "Später" : "Schließen"}</button></div></div>`;
  }
  if (ui.modal === "reset") return `<div class="scrim" data-act="closemodal"><div class="modal" role="dialog" aria-modal="true"><h2>Fortschritt löschen?</h2>
    <p class="muted">Alle Sprachen, auch in der Sicherung.</p>
    <button class="btn bad wide" data-act="doreset">Alles löschen</button><button class="btn ghost wide" data-act="closemodal">Abbrechen</button></div></div>`;
  const tg = (k, label, sub) => `<div class="toggle"><span>${label}${sub ? `<small>${sub}</small>` : ""}</span><button class="sw" role="switch" aria-checked="${st.settings[k]}" data-act="toggle" data-k="${k}" aria-label="${label}"></button></div>`;
  const theme = st.settings.theme || "", goal = weekGoal();
  return modal("Einstellungen", `<div>
    <div class="toggle"><span>Darstellung</span><span class="seg" role="group" aria-label="Darstellung">${[["", "System"], ["light", "Hell"], ["dark", "Dunkel"]].map(([v, n]) =>
      `<button class="${theme === v ? "on" : ""}" data-act="theme" data-v="${v}" aria-pressed="${theme === v}">${n}</button>`).join("")}</span></div>
    <div class="toggle"><span>Wochenziel<small>Lerntage pro Woche</small></span><span class="stepper"><button class="iconbtn" data-act="weekgoal" data-d="-1" aria-label="Ein Tag weniger" ${goal <= 1 ? "disabled" : ""}>−</button><b>${goal}</b><button class="iconbtn" data-act="weekgoal" data-d="1" aria-label="Ein Tag mehr" ${goal >= 7 ? "disabled" : ""}>+</button></span></div>
    ${tg("sound", "Soundeffekte")}
    ${tg("audio", "Vorlesen", hasTTS() ? "" : "Keine Sprachausgabe verfügbar")}
    ${tg("listen", "Hörübungen")}
    ${speechSupported() ? tg("speak", "Sprechübungen") : ""}
    ${APP && window.AndroidBridge.setReminder ? `${tg("reminder", "Tägliche Erinnerung")}
      ${st.settings.reminder ? `<div class="toggle"><span>Uhrzeit</span><input id="reminderTime" class="time-input" type="time" value="${esc(st.settings.reminderTime)}" aria-label="Uhrzeit der Erinnerung"></div>` : ""}
      ${ui.reminderNote ? `<small class="muted" role="status">${esc(ui.reminderNote)}</small>` : ""}` : ""}
    ${C.script ? tg("tr", "Umschrift", "Aussprache in lateinischen Buchstaben unter dem Text") : ""}
    ${tg("decay", "Rückstufung bei Pause", `Nach ${DECAY_DAYS} Tagen eine Lektion zurück`)}
    ${tg("hearts", "Herzen")}
    ${APP && CONFIG.GITHUB_REPO ? tg("updates", "Nach App-Updates suchen") : ""}</div>
    ${APP && CONFIG.GITHUB_REPO ? `<div style="display:grid;gap:.4rem">${ui.appUpdate ? `<button class="btn good wide" data-act="updateinfo">Version ${esc(ui.appUpdate.version)} herunterladen</button>`
      : `<button class="btn ghost wide" data-act="checkupdate">Jetzt nach Updates suchen</button>`}${ui.updateNote ? `<small class="muted" role="status">${esc(ui.updateNote)}</small>` : ""}</div>` : ""}
    <button class="btn wide" data-act="closemodal">Fertig</button>
    <button class="btn ghost wide" data-act="kidsettings">👧 Kindermodus${kidsOn() ? " (an)" : ""}</button>
    <button class="btn ghost wide" data-act="managepacks">Kurse verwalten</button>
    <div class="row" style="justify-content:space-between"><button class="linkbtn" data-act="resetcourse">${esc(C.name)} zurücksetzen</button><button class="linkbtn" data-act="reset">Alles zurücksetzen</button></div>
    <p class="muted" style="text-align:center">OpenSprachFuchs ${APP && window.AndroidBridge.appVersion ? esc(window.AndroidBridge.appVersion()) : ""} · <button class="linkbtn" data-act="privacy">Datenschutz</button></p>`);
}

/* ---------- Onboarding, languages, friends ---------- */
function shopHTML() {
  const rows = shopItems().map(it => `<div class="item"><span class="em" aria-hidden="true">${it.em}</span><span><b>${esc(it.name)}</b><small>${esc(it.desc)}</small>${it.note ? `<small>${esc(it.note)}</small>` : ""}</span>
    <button class="btn ${it.can && st.gems >= it.price ? "good" : ""}" data-act="buy" data-id="${it.id}" ${it.can && st.gems >= it.price ? "" : "disabled"}>💎 ${it.price}</button></div>`).join("");
  return `${ui.shopMsg ? `<p role="status" style="margin:0;font-weight:800;color:var(--good)">${esc(ui.shopMsg)}</p>` : ""}
    <div class="shop">${rows}</div>`;
}
/* The fox's wardrobe in the shop tab: a big fox shows what it wears plus what is being tried on (ui.avTry, not saved),
   below the categories and their parts. Tapping an owned part puts it on or takes it off; any other part is tried on first
   and bought after a confirmation (modal "buypart"). Milestone parts say what earns them. */
function avatarShopHTML() {
  const cat = AVATAR_CATS.some(c => c.id === ui.avCat) ? ui.avCat : AVATAR_CATS[0].id, look = avatarLook();
  const tryIt = ui.avTry && avatarItem(ui.avTry) && !ownsPart(ui.avTry) ? avatarItem(ui.avTry) : null;
  const shown = tryIt ? Object.assign({}, look, { [tryIt.cat]: tryIt.id }) : look;
  const cats = AVATAR_CATS.map(c => `<button class="av-cat ${c.id === cat ? "on" : ""}" role="tab" aria-selected="${c.id === cat}" data-act="avcat" data-cat="${c.id}"><span aria-hidden="true">${c.em}</span>${esc(c.name)}</button>`).join("");
  const items = AVATAR_ITEMS.filter(it => it.cat === cat).map(it => {
    const own = ownsPart(it.id), on = look[cat] === it.id, trying = tryIt && tryIt.id === it.id;
    const tag = on ? "Trägt er" : own ? "Anziehen" : it.free ? "🎁 Geschenk" : `💎 ${it.price}`;
    return `<button class="av-item ${on ? "on" : ""} ${trying ? "try" : ""} ${own ? "own" : ""}" data-act="avpick" data-id="${it.id}" aria-pressed="${on || !!trying}"
      aria-label="${esc(it.name)}: ${on ? "trägt er gerade, antippen zum Ausziehen" : own ? "gehört dir, antippen zum Anziehen" : it.free ? "Geschenk für einen Meilenstein, antippen zum Anprobieren" : `kostet ${it.price} Edelsteine, antippen zum Anprobieren`}">
      ${foxFigureHTML(52, { [cat]: it.id })}<b>${esc(it.name)}</b><small>${tag}</small></button>`;
  }).join("");
  let bar = "";
  if (tryIt) {
    const ms = tryIt.free && AVATAR_MILESTONES[tryIt.free];
    bar = `<div class="av-try" role="status"><span><b>Anprobe: ${esc(tryIt.name)}</b><small>${ms ? `Geschenk: ${esc(ms.text)}` : `Kostet 💎 ${tryIt.price}`}</small></span>
      ${ms ? "" : `<button class="btn good" data-act="avbuy" data-id="${tryIt.id}">Kaufen</button>`}<button class="btn ghost" data-act="avtryoff">Zurück</button></div>`;
  }
  return `<div class="avshop">${heroHTML(`<div class="hero-top"><span class="sign"><span class="eyebrow">Dein Fuchs</span></span></div>
    <div class="av-stage">${foxFigureHTML(132, shown)}</div>${bar}`, { seed: 1.1, base: .3 })}
    ${ui.avMsg ? `<p role="status" style="margin:0;font-weight:800;color:var(--good)">${esc(ui.avMsg)}</p>` : ""}
    <div class="av-cats" role="tablist" aria-label="Kategorien">${cats}</div>
    <div class="av-items">${items}</div>
    ${look[cat] ? `<button class="btn ghost wide" data-act="avoff" data-cat="${cat}">${cat === "bg" ? "Ohne Hintergrund" : `${esc(AVATAR_CATS.find(c => c.id === cat).name)} ausziehen`}</button>` : ""}</div>`;
}
/* The logo: the OpenSprachFuchs fox with the "O" (app/img/logo.webp; the launcher icon is cut out from the same picture). */
const logoHTML = () => `<img class="logo" src="img/logo.webp" alt="" width="34" height="34">`;
/* Tabs for the levels (A1, A2, B1, B2) above the path, each with its progress. */
function levelsHTML() {
  const cur = shownLevel();
  const tabs = levelsOf().map(l => {
    const idx = UNITS.map((u, i) => i).filter(i => UNITS[i].level === l), fin = idx.filter(i => refreshing() ? UNITS[i].words.every(questionSure) : unitComplete(i)).length;
    const locked = !unitUnlocked(idx[0]), all = fin === idx.length;
    return `<button class="level ${l === cur ? "on" : ""} ${locked ? "locked" : ""}" role="tab" aria-selected="${l === cur}" data-act="level" data-l="${esc(l)}"
      title="${esc(C.quiz ? levelName(l) : l)}: ${fin} von ${idx.length} Einheiten geschafft" aria-label="${esc(levelName(l))}, ${fin} von ${idx.length} Einheiten">
      <b><span>${esc(levelName(l))}</span>${all ? " ✓" : ""}</b>${locked ? `<span class="lock">${I.lock(12)}</span>` : `<span class="meter"><i style="width:${100 * fin / idx.length}%"></i></span>`}</button>`;
  }).join("");
  const first = UNITS.findIndex(u => u.level === cur);
  const hint = first > 0 && !unitUnlocked(first) ? `<p class="muted level-hint">Noch gesperrt. Mit „Test“ an einer Einheit springst du direkt hierher.${C.quiz ? "" : ` <button class="linkbtn" data-act="leveltest">Stufe bestimmen</button>`}</p>` : "";
  return `<div class="levels" role="tablist" aria-label="Niveaustufen">${tabs}</div>${hint}`;
}
/* Conversations, grouped by category (restaurant, taxi, ...): a row per category with its progress; tapping it shows its dialogues. */
function dialogsHTML() {
  const all = dialogsFor(CODE);
  if (!all.length) return "";
  const doneSet = cs().dialogs || {}, groups = C.dialogGroups || {}, order = [];
  for (const d of all) { const g = d.group || d.id; if (!order.includes(g)) order.push(g); }
  const rows = order.map(g => {
    const list = all.filter(d => (d.group || d.id) === g), fin = list.filter(d => doneSet[d.id]).length, open = ui.dgroup === g;
    const info = groups[g] || { title: list[0].title, em: list[0].em };
    const items = open ? `<div class="dlist">${list.map(d => `<button class="btn ghost wide dlg-item" data-act="dialog" data-id="${esc(d.id)}"><span>${esc(d.em || "")}&nbsp; ${esc(d.title)}<small>${esc(d.desc || "")}</small></span>${doneSet[d.id] ? "✓" : ""}</button>`).join("")}</div>` : "";
    return `<button class="dgroup ${open ? "on" : ""}" data-act="dgroup" data-g="${esc(g)}" aria-expanded="${open}"><span class="em" aria-hidden="true">${esc(info.em || "")}</span>
      <span><b>${esc(info.title)}</b><small>${fin} von ${list.length}${fin === list.length ? " ✓" : ""}</small></span>${I.chev(18)}</button>${items}`;
  }).join("");
  return `<div class="rows">${sectionHTML("Gespräche", `${all.filter(d => doneSet[d.id]).length} von ${all.length}`)}<div class="dgroups">${rows}</div></div>`;
}
/* The fox from the logo: beside the next station of the path (hops when tapped), cheering after a round, a bit sad when it did not work out. */
/* The fox wears the avatar (avatar.js): all its parts are layers inside .fox-av, the box that is animated. */
const foxCheerHTML = big => `<div class="fox-cheer ${big ? "flip" : ""}" aria-hidden="true">${seasonCheerHTML()}${foxFigureHTML(136)}
  <span class="spark s1">✨</span><span class="spark s2">${big ? "🌟" : "⭐"}</span><span class="spark s3">✨</span>${big ? `<span class="spark s4">🎉</span>` : ""}</div>`;
const foxSadHTML = () => `<div class="fox-sad" aria-hidden="true">${foxFigureHTML(120)}<span class="fox-say">${seasonSadText()}</span></div>`;
const qrBox = () => `<div class="qrbox">${qrSVG(acct.key, 200)}<small class="muted">Zeig den Code niemandem.</small></div>`;
const modal = (title, body) => `<div class="scrim" data-act="closemodal"><div class="modal" role="dialog" aria-modal="true"><h2>${title}</h2>${body}</div></div>`;
const brandHTML = () => `<div class="brand" style="justify-content:center"><span class="brand-mark">${logoHTML()}</span><span class="name">OpenSprachFuchs</span></div>`;
function welcomeHTML() {
  return sceneHTML(brandHTML(), "Sprachen lernen, frei und ohne Werbung", `<p class="muted" style="font-size:1.05rem">Kein Name, keine E-Mail, kein Passwort.</p>
    <button class="btn wide" data-act="createaccount">Los geht's</button>
    <button class="btn ghost wide" data-act="gosignin">Ich habe schon einen Schlüssel</button>
    <button class="linkbtn" data-act="localonly">Ohne Konto spielen</button>
    <button class="linkbtn" data-act="privacy">Datenschutz</button>`);
}
function newKeyHTML() {
  return sceneHTML(brandHTML(), "Dein Schlüssel", `<div class="keybox"><b class="key">${esc(acct.key)}</b><button class="btn ghost" data-act="copykey">Kopieren</button></div>
    <p class="muted">Schreib ihn auf. Ohne ihn ist dein Fortschritt auf einem neuen Handy verloren. Gib ihn niemandem.</p>
    ${acct.pending ? `<p class="muted">Wird angelegt, sobald du online bist.</p>` : ""}
    <button class="btn wide" data-act="keydone">Ich habe ihn notiert</button>`, { cls: "low" });
}
function signInHTML() {
  return sceneHTML(brandHTML(), "Mit Schlüssel anmelden", `<p class="muted">Ersetzt den Fortschritt auf diesem Gerät.</p>
    <input id="keyInput" class="search key" placeholder="XXXX-XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" aria-label="Schlüssel">
    ${acct.note ? `<p class="muted" role="status">${esc(acct.note)}</p>` : ""}
    <button class="btn wide" data-act="dosignin" ${acct.busy ? "disabled" : ""}>Anmelden</button>
    <button class="btn ghost wide" data-act="${st.onboarded ? "home" : "welcome"}">Zurück</button>`, { cls: "low" });
}
function packListHTML() {
  if (!PACK_INDEX) return `<p class="muted">${packs.error ? esc(packs.error) : "Lade die Liste der Sprachen …"}</p>
    <button class="btn ghost wide" data-act="reloadpacks">Noch einmal versuchen</button>${Object.keys(COURSES).length ? `<button class="btn ghost wide" data-act="closemodal">Schließen</button>` : ""}`;
  const row = p => { const have = !!COURSES[p.code], update = have && PACK_SHA[p.code] !== p.sha256, busy = packs.busy === p.code;
    const btn = busy ? `<button class="btn" disabled>Lädt …</button>`
      : !have ? `<button class="btn good" data-act="getpack" data-c="${esc(p.code)}">Laden · ${Math.max(1, Math.round(p.size / 1024))} KB</button>`
      : update ? `<button class="btn gold" data-act="getpack" data-c="${esc(p.code)}">Aktualisieren</button>`
      : `<button class="btn ghost" data-act="removepack" data-c="${esc(p.code)}" ${Object.keys(COURSES).length < 2 ? "disabled" : ""}>Entfernen</button>`;
    return `<div class="item"><span class="code" style="--c:${cssColor(p.color)}">${esc(p.short)}</span><span><b>${esc(p.name)}</b><small>${esc(p.units)} Einheiten</small>${have && !update ? "<small>✓ auf dem Gerät</small>" : ""}</span>${btn}</div>`; };
  // Main languages and dialects stand in their own groups (field group of the index, packs/README.md).
  const groups = packGroups(PACK_INDEX.packs).map(g => `<section class="packgroup" data-group="${g.id}"><h3>${esc(g.title)}</h3><div class="shop packs">${g.packs.map(row).join("")}</div></section>`).join("");
  return `${packs.error ? `<p class="muted" role="status">${esc(packs.error)}</p>` : ""}${groups}
    ${Object.keys(COURSES).length ? `<button class="btn ghost wide" data-act="closemodal">Schließen</button>` : ""}`;
}
function langsHTML() {
  if (!PACK_INDEX && !packs.loading && !packs.error) {
    packs.loading = true;
    fetchPackIndex().catch(() => { packs.error = "Keine Verbindung. Zum Herunterladen braucht es einmal Internet."; })
      .then(() => { packs.loading = false; render(); });
  }
  return sceneHTML(brandHTML(), "Was möchtest du lernen?", packListHTML(), { cls: "low" });
}
function noticesHTML() {
  const ups = packUpdates(), out = [];
  if (levelNoticeDue()) out.push(levelNoticeHTML());
  if (noVoice() && st.settings.audio && !(st.voiceHidden || {})[CODE]) out.push(`<div class="panel notice"><h3>🔇 Keine Stimme für ${esc(C.name)}</h3>
    <p class="muted">Hörübungen werden zu Leseübungen.${APP && voice.state !== "missing" ? " Tipp: „Speech Services by Google“ oder RHVoice." : ""}</p>
    ${APP ? `<button class="btn wide" data-act="installvoice">Stimme installieren</button>` : ""}
    <div class="row" style="justify-content:flex-end"><button class="linkbtn" data-act="voicehide">Ausblenden</button></div></div>`);
  if (WEB && !standalone() && !st.installHidden) out.push(`<div class="panel notice"><h3>📲 Als App installieren</h3>
    ${IOS ? `<p class="muted">Safari: „Teilen“ → „Zum Home-Bildschirm“. Sonst löscht Safari den Fortschritt nach 7 Tagen ohne Nutzung.</p>` : ui.installPrompt ? "" : `<p class="muted">Browser-Menü: „App installieren“</p>`}
    ${ui.installPrompt ? `<button class="btn wide" data-act="install">Installieren</button>` : ""}
    <div class="row" style="justify-content:flex-end"><button class="linkbtn" data-act="installhide">Ausblenden</button></div></div>`);
  if (ups.length) out.push(`<div class="panel notice"><h3>Neue Inhalte</h3>
    ${ups.map(c => `<button class="btn gold wide" data-act="getpack" data-c="${esc(c)}" ${packs.busy ? "disabled" : ""}>${packs.busy === c ? "Lädt …" : `${esc(COURSES[c].name)} aktualisieren`}</button>`).join("")}</div>`);
  if (ui.appUpdate && !ui.updateHidden) out.push(`<div class="panel notice"><h3>🦊 Neue App-Version ${esc(ui.appUpdate.version)}</h3>
    <button class="btn wide" data-act="openupdate">Herunterladen${ui.appUpdate.size ? ` · ${(ui.appUpdate.size / 1048576).toFixed(1).replace(".", ",")} MB` : ""}</button>
    <div class="row" style="justify-content:space-between"><button class="linkbtn" data-act="updateinfo">Was ist neu?</button><button class="linkbtn" data-act="dismissupdate">Später</button></div></div>`);
  if (keyReminderDue()) out.push(`<div class="panel notice"><h3>🔑 Schlüssel notiert?</h3>
    <button class="btn wide" data-act="keycheck">Jetzt prüfen</button><button class="linkbtn" data-act="keylater">In einer Woche erinnern</button></div>`);
  if (acct.status === "gone") out.push(`<div class="panel notice"><h3>Konto nicht gefunden</h3><p class="muted">${accountLine()}</p><button class="btn ghost wide" data-act="account">Konto</button></div>`);
  return out.join("");
}
function friendsPanelHTML() {
  if (acct.status === "none" || acct.status === "gone") return `${heroHTML(`<div class="hero-top"><span class="sign"><span class="eyebrow">Freunde</span></span></div><span class="hero-fox" aria-hidden="true">${foxFigureHTML(88)}</span>
    <h1 class="display">Zusammen lernen</h1><p class="hero-sub">Gemeinsame Serien und Geschenke. Braucht ein Konto.</p>
    <div class="hero-acts"><button class="btn" data-act="account">Konto anlegen</button></div>`, { seed: 5.1, base: .24 })}`;
  const rows = friends.list.map(f => {
    const name = esc(friendName(f));
    if (f.status === "incoming") return `<div class="friend"><span class="art plain" aria-hidden="true">👋</span><span><b>Anfrage</b><small>Code ${esc(f.code)}</small></span><button class="btn good" data-act="friend" data-id="${f.id}">Ansehen</button></div>`;
    if (f.status === "outgoing") return `<div class="friend"><span class="art plain" aria-hidden="true">${esc([...friendName(f)][0] || "?")}</span><span><b>${name}</b><small>wartet auf Antwort</small></span><button class="iconbtn" data-act="friend" data-id="${f.id}" aria-label="Details">…</button></div>`;
    const s = pairStreak(f), me = st.lastDay === dayStr(), them = friendLearnedToday(f);
    return `<div class="friend"><span class="art sun" aria-hidden="true">${esc([...friendName(f)][0] || "?")}</span><span><b>${name}</b><small>🔥 ${s} · ${them ? "heute ✓" : "heute noch nicht"}</small></span>
      ${f.canGift ? `<button class="btn gold" data-act="gift" data-id="${f.id}" title="${GIFT_GEMS} Edelsteine schenken">🎁</button>` : ""}
      <button class="iconbtn" data-act="friend" data-id="${f.id}" aria-label="Details zu ${name}">…</button></div>`;
  }).join("");
  const gifts = friends.gifts;
  return `${heroHTML(`<div class="hero-top"><span class="sign"><span class="eyebrow">${gifts ? "Für dich" : "Freunde"}</span></span></div><span class="hero-fox" aria-hidden="true">${foxFigureHTML(88)}</span>
    <h1 class="display">${gifts ? `${gifts} ${gifts === 1 ? "Geschenk" : "Geschenke"}` : "Zusammen lernen"}</h1><p class="hero-sub">${gifts ? `je ${GIFT_GEMS} Edelsteine` : "Gemeinsame Serien und jeden Tag ein Geschenk"}</p>
    ${gifts ? `<div class="hero-acts"><button class="btn" data-act="claimgifts">🎁 Öffnen</button></div>` : ""}`, { seed: 5.1, base: .24 })}
    <div class="rows">${sectionHTML("Gemeinsame Serien", friends.list.length ? `${friends.list.filter(f => f.status === "accepted").length} von ${MAX_FRIENDS}` : "")}
    ${rows ? `<div class="friends">${rows}</div>` : `<p class="muted">Noch keine Freunde.</p>`}
    ${friends.note && !ui.modal ? `<p class="muted" role="status">${esc(friends.note)}</p>` : ""}
    ${acct.friendCode ? `<button class="btn wide" data-act="myqr">📷 Mein QR-Code</button>` : ""}
    ${acct.status === "offline" ? `<p class="muted">Keine Verbindung.</p>` : ""}
    ${friends.list.length < MAX_FRIENDS ? `<button class="btn ghost wide" data-act="addfriend" ${acct.status !== "ok" ? "disabled" : ""}>Freund hinzufügen</button>` : ""}</div>`;
}
const PRIVACY_HTML = `<div class="privacy">
  <p>OpenSprachFuchs erhebt nur, was für Sicherung und Freunde nötig ist. Es gibt keine Werbung, kein Tracking und keine Analyse-Dienste.</p>
  <h3>Auf deinem Gerät</h3><p class="muted">Fortschritt, Einstellungen, heruntergeladene Sprachpakete und dein Schlüssel. Sie liegen unverschlüsselt im Speicher der App bzw. des Browsers; verschlüsselt ist nur die Sicherung auf dem Server.</p>
  <h3>Auf dem Server (nur mit Konto)</h3><ul class="muted">
    <li>eine Prüfsumme deines Zugangs (nicht der Schlüssel selbst)</li>
    <li>dein Spielstand, vor dem Hochladen verschlüsselt, und der Zeitpunkt des Speicherns; der Server kann ihn nicht lesen</li>
    <li>dein öffentlicher Freundescode, dein letzter und vorletzter Lerntag, Tag der Anlage und der letzten Nutzung</li>
    <li>Freundschaften: wer mit wem, ob angenommen, gemeinsame Serie, an welchem Tag zuletzt ein Geschenk verschickt wurde und wie viele noch ungeöffnet sind</li></ul>
  <p class="muted">Deine Freunde sehen deinen Freundescode, ob du heute gelernt hast und eure gemeinsame Serie. Dafür bekommt ihre App das Datum deines letzten Lerntags, aber nur, wenn es höchstens einen Tag von heute abweicht (wegen der Zeitzonen); ältere Daten schickt der Server nicht. Namen für Freunde vergibst du selbst; sie liegen nur in deinem Spielstand auf deinem Gerät und gehen nur verschlüsselt, in der Sicherung, an den Server.</p>
  <h3>Dein Name und QR-Code</h3><p class="muted">Deinen eigenen Namen kann der Server nicht lesen. Er steht nur in deinem Spielstand auf deinem Gerät, verschlüsselt in der Sicherung und in deinem QR-Code bzw. Link, also bei denen, die ihn von dir bekommen. Code und Name stehen im Link hinter „#“; dieser Teil wird nicht an den Server geschickt.</p>
  <h3>Fehlermeldungen</h3><p class="muted">„Fehler melden“ schickt Aufgabe, erwartete Lösung, deine Antwort und deine Notiz ohne Bezug zu deinem Konto. Die Meldungen werden als öffentliche Issues auf GitHub gesammelt. Schreib bitte nichts Persönliches hinein.</p>
  <h3>Technik</h3><p class="muted">Der Server läuft bei Cloudflare, das zur Auslieferung und gegen Missbrauch IP-Adressen verarbeitet; OpenSprachFuchs speichert sie nicht.${APP && CONFIG.GITHUB_REPO ? " Die Suche nach App-Updates fragt beim Start, höchstens alle 6 Stunden, bei GitHub an (abschaltbar)." : ""}${WEB ? " Im Browser lädt die App ihre Dateien vom selben Server und speichert sie für die Nutzung ohne Internet; es gibt keine Cookies. Dein Fortschritt liegt im Speicher des Browsers." : ""}</p>
  <h3>Löschen</h3><p class="muted">Unter Profil → Konto → „Konto löschen“ wird alles sofort vom Server entfernt. Konten, die 12 Monate nicht genutzt werden, löscht der Server von selbst.</p>
  ${CONFIG.OPERATOR ? `<h3>Verantwortlich</h3><p class="muted">${esc(CONFIG.OPERATOR)}</p>` : ""}</div>`;
