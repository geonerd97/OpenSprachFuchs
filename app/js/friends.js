"use strict";
/* ---------- Friends ----------
   Friends find each other by their public friend code (not the secret key). A request becomes a friendship once
   the other side accepts it. Each friendship has its own shared streak: days on which both finished a round.
   Once a day you can send each friend a free gift of GIFT_GEMS gems. Names for friends are chosen locally and
   stored only inside the encrypted save (st.friends), never readable on the server. */
const MAX_FRIENDS = 100, GIFT_GEMS = 5;
const friends = { list: [], gifts: 0, loaded: false, busy: false, note: "" };

async function loadFriends() {
  if (acct.status !== "ok") return;
  const r = await api("GET", "friends");
  if (r.status !== 200) return;
  friends.list = r.data.friends || []; friends.gifts = r.data.gifts || 0; friends.loaded = true;
  // Names of friendships that ended are dropped from the save.
  const ids = new Set(friends.list.map(f => String(f.id)));
  let changed = false;
  for (const id of Object.keys(st.friends || {})) if (!ids.has(id)) { delete st.friends[id]; changed = true; }
  if (changed) save();
  if (view === "home" && !ui.modal) render();
}
const friendName = f => (st.friends || {})[f.id] || `Code ${f.code}`;
const formatFriendCode = s => { const c = String(s || "").toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1").replace(/[^0-9A-Z]/g, ""); return c.length === 8 ? c.slice(0, 4) + "-" + c.slice(4) : ""; };
/** The shared streak as it stands today: it lasts while the last shared day is today or yesterday. */
const pairStreak = f => f.streakDay === dayStr() || f.streakDay === yesterday() ? f.streak || 0 : 0;
const friendLearnedToday = f => f.lastDay === dayStr();

async function friendCall(method, path, body, okNote) {
  friends.busy = true; friends.note = ""; render();
  const r = await api(method, path, body);
  friends.busy = false;
  const msg = { not_found: "Zu diesem Code gibt es niemanden. Stimmt er?", self: "Das ist dein eigener Code.", exists: "Ihr seid schon befreundet oder es gibt schon eine Anfrage.",
    limit: `Mehr als ${MAX_FRIENDS} Freunde gehen nicht, bei dir oder deinem Gegenüber.`, already_sent: "Heute hast du schon ein Geschenk geschickt.", rate_limited: "Zu viele Versuche. Warte bitte eine Minute." };
  if (r.status === 0) friends.note = "Keine Verbindung.";
  else if (r.status >= 400) friends.note = msg[r.data.error] || "Das hat nicht geklappt.";
  else friends.note = okNote || "";
  await loadFriends();
  render();
  return r;
}
async function addFriend(codeInput, name) {
  const code = formatFriendCode(codeInput);
  if (!code) { friends.note = "Ein Freundescode hat 8 Zeichen, zum Beispiel 7KQM-X4D2."; render(); return false; }
  const r = await friendCall("POST", "friends", { code }, "");
  if (r.status !== 200) return false;
  st.friends = st.friends || {};
  if (name.trim()) st.friends[r.data.id] = name.trim().slice(0, 30);
  friends.note = r.data.status === "accepted" ? "Ihr seid jetzt befreundet." : "Anfrage geschickt.";
  save(); render();
  return true;
}
async function acceptFriend(id, name) {
  const r = await friendCall("POST", `friends/${id}/accept`, undefined, "Ihr seid jetzt befreundet.");
  if (r.status === 200 && name.trim()) { st.friends[id] = name.trim().slice(0, 30); save(); render(); }
}
const removeFriend = id => friendCall("DELETE", `friends/${id}`, undefined, "");
function renameFriend(id, name) {
  st.friends = st.friends || {};
  if (name.trim()) st.friends[id] = name.trim().slice(0, 30); else delete st.friends[id];
  save();
}
/* ---------- Friend link and QR code ----------
   Your own name (st.myName) stays on the device and in the encrypted save. It only leaves the phone inside your QR code
   or shared link: BACKEND + "f#CODE/Name". The part after "#" is never sent to any server; scanned with the camera,
   the link opens the app (Android App Link) with the code and name filled in, otherwise a small page from the Worker. */
const MAX_MY_NAME = 20; // keeps the QR code small enough to scan easily
const cleanName = (s, max) => String(s || "").replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
function setMyName(name) { st.myName = cleanName(name, MAX_MY_NAME); save(); }
const friendLink = () => acct.friendCode ? `${BACKEND}f#${acct.friendCode}${st.myName ? "/" + encodeURIComponent(st.myName) : ""}` : "";
/** Reads a friend link ("…/f#7KQM-X4D2/Anna" or, from the web page's app button, "…/f?c=7KQM-X4D2&n=Anna"). */
function parseFriendLink(url) {
  let u;
  try { u = new URL(String(url)); } catch (e) { return null; }
  if (!/\/f\/?$/.test(u.pathname)) return null;
  let code = u.searchParams.get("c") || "", name = u.searchParams.get("n") || "";
  if (!code && u.hash) { const [c, ...n] = u.hash.slice(1).split("/"); code = c; name = n.join("/"); }
  try { name = name && !u.searchParams.get("n") ? decodeURIComponent(name) : name; } catch (e) { name = ""; }
  code = formatFriendCode(code);
  return code ? { code, name: cleanName(name, 30) } : null;
}
/** Called when the app is opened through a friend link: shows "Freund hinzufügen" with code and name filled in. */
function handleFriendLink(url) {
  const f = parseFriendLink(url);
  if (!f || kidsFriendsOff()) return false;
  ui.addPrefill = f; ui.pendingFriend = true;
  openPendingFriend();
  return true;
}
function openPendingFriend() {
  if (!ui.pendingFriend || view !== "home") return; // during the welcome screens it waits until the path shows
  ui.pendingFriend = false; friends.note = "";
  if (acct.friendCode && formatFriendCode(acct.friendCode) === ui.addPrefill.code) { ui.addPrefill = null; friends.note = "Das ist dein eigener QR-Code."; ui.tab = "friends"; render(); return; }
  ui.tab = "friends"; ui.modal = "addfriend"; render();
}
const sendGift = id => friendCall("POST", `friends/${id}/gift`, undefined, `Geschenk verschickt: ${GIFT_GEMS} 💎.`);
/* Opening gifts is a small show (modal "gift" in views.js): the box wobbles while the server counts, then the lid
   flies off and the gems burst out. The wobble lasts at least GIFT_SHAKE_MS so a fast answer does not skip it. */
const GIFT_SHAKE_MS = 700;
async function claimGifts() {
  const t0 = Date.now();
  ui.gift = { state: "shake", n: friends.gifts || 1, gems: 0 }; ui.modal = "gift"; render();
  const r = await friendCall("POST", "gifts/claim", undefined, "");
  if (!(r.status === 200 && r.data.gifts > 0)) { if (ui.modal === "gift") ui.modal = null; render(); return; }
  const n = r.data.gifts, gems = n * GIFT_GEMS;
  st.gems = (st.gems || 0) + gems; save();
  friends.note = `🎁 ${n} ${n === 1 ? "Geschenk" : "Geschenke"} geöffnet: +${gems} 💎`;
  const show = () => { if (ui.modal !== "gift") return; ui.gift = { state: "open", n, gems }; sfx("win"); render(); };
  const left = GIFT_SHAKE_MS - (Date.now() - t0);
  if (left > 0) setTimeout(show, left); else show();
}
