"use strict";
/* ---------- Christmas and New Year ----------
   Switches itself on and off by the date of the device, every year: 16–27 December Christmas (snow, baubles on the
   garland and the trees), 28 December – 2 January New Year (rockets, fireworks). Nothing is saved or sent.
   Preview in the browser: ?saison=weihnachten, ?saison=silvester or ?saison=aus. */
const SEASON_PREVIEW = (() => {
  const m = WEB && String(location.search || "").match(/[?&]saison=(weihnachten|silvester|aus)\b/);
  return m ? { weihnachten: "xmas", silvester: "newyear", aus: "" }[m[1]] : null;
})();
function seasonOn(d) {
  const k = (d.getMonth() + 1) * 100 + d.getDate();
  return k >= 1216 && k <= 1227 ? "xmas" : k >= 1228 || k <= 102 ? "newyear" : "";
}
const seasonNow = () => SEASON_PREVIEW === null ? seasonOn(new Date()) : SEASON_PREVIEW;

const SEASON_HELLO = {
  xmas: { en: "Merry Christmas!", fr: "Joyeux Noël !", es: "¡Feliz Navidad!", it: "Buon Natale!", pt: "Feliz Natal!", hr: "Sretan Božić!", da: "Glædelig jul!", tr: "Mutlu Noeller!", nl: "Vrolijk kerstfeest!", nb: "God jul!", af: "Geseënde Kersfees!", ru: "С Рождеством!", ar: "عيد ميلاد مجيد!\u200F" },
  newyear: { en: "Happy New Year!", fr: "Bonne année !", es: "¡Feliz Año Nuevo!", it: "Buon anno!", pt: "Feliz Ano Novo!", hr: "Sretna Nova godina!", da: "Godt nytår!", tr: "Mutlu yıllar!", nl: "Gelukkig nieuwjaar!", nb: "Godt nytt år!", af: "Gelukkige Nuwejaar!", ru: "С Новым годом!", ar: "سنة جديدة سعيدة!\u200F" },
};
function seasonLines(s = seasonNow(), d = new Date()) {
  const day = d.getDate();
  if (s === "xmas") return [day < 23 ? "Bald ist Weihnachten!" : day === 23 ? "Morgen ist Heiligabend!" : day === 24 ? "Heute ist Heiligabend!" : day < 27 ? "Frohe Weihnachten!" : "Schöne Feiertage!",
    SEASON_HELLO.xmas[CODE], "Ho, ho, ho!", "Juhu, es schneit!", "Erst lernen, dann Plätzchen!", "Ich wünsch mir neue Wörter!"].filter(Boolean);
  if (s === "newyear") return [d.getMonth() === 0 ? "Frohes neues Jahr!" : day === 31 ? "Heute ist Silvester!" : "Guten Rutsch!",
    SEASON_HELLO.newyear[CODE], "3 … 2 … 1 … los!", "Oh, ein Feuerwerk!", "Neues Jahr, neue Wörter!", "Erst lernen, dann feiern!"].filter(Boolean);
  return [];
}
// On the path the line stands in the bubble beside the fox, a tap on the fox brings the next one.
function seasonSayHTML() {
  const lines = seasonLines();
  return lines.length ? `<span class="season-say">${esc(lines[(ui.foxSay || 0) % lines.length])}</span>` : "";
}
function seasonCheerHTML() {
  const s = seasonNow();
  return s ? `<span class="fox-say">${esc(SEASON_HELLO[s][CODE] || seasonLines()[0])}</span>` : "";
}
const seasonSadText = () => ({ xmas: "Kopf hoch! Erst mal ein Plätzchen.", newyear: "Kopf hoch! Neues Jahr, neues Glück." })[seasonNow()] || "Kopf hoch!";

const bauble = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .28}" fill="#FFFFFF" opacity=".75"/>`;
function treeBaubles(kind) {
  if (seasonNow() !== "xmas") return "";
  const spots = kind.fir ? [[38, 27], [31, 41], [46, 43], [24, 60], [39, 57], [52, 62]] : [[27, 19], [45, 24], [20, 39], [36, 38], [54, 42]];
  return spots.map(([x, y], i) => bauble(x, y, 3.6, ["#E5484D", "#F0A20E", "#3B82F6"][i % 3])).join("");
}
function garlandHTML() {
  const s = seasonNow();
  if (!s) return "";
  const star = "M30 11l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z";
  const tile = s === "xmas"
    ? `<path d="M0 3Q30 19 60 3Q90 19 120 3" fill="none" stroke="#2E6B45" stroke-width="6"/><path d="M0 3Q30 19 60 3Q90 19 120 3" fill="none" stroke="#5FA06F" stroke-width="6" stroke-dasharray="2 4"/>
      <path d="M30 13v5M90 13v5" stroke="#B98A2A" stroke-width="1.5"/>${bauble(30, 23, 6.5, "#E5484D")}${bauble(90, 23, 6.5, "#F0A20E")}${bauble(60, 9, 4.5, "#3B82F6")}`
    : `<path d="M0 2Q30 14 60 2Q90 14 120 2" fill="none" stroke="#C88A10" stroke-width="2"/><path d="${star}" fill="#F0A20E"/>
      <path d="M90 8v4" stroke="#C88A10" stroke-width="1.5"/><path d="M93 24v9" stroke="#8A5A34" stroke-width="1.5"/><path d="M85 17l5-7 5 7z" fill="#F0A20E"/><rect x="86" y="17" width="8" height="11" rx="1.5" fill="#E5484D"/><path d="M86 21h8" stroke="#FFFFFF" stroke-width="2"/>
      <circle cx="60" cy="9" r="3.5" fill="#3B82F6"/>`;
  return `<svg class="garland" width="100%" height="34" aria-hidden="true"><defs><pattern id="garland-${s}" width="120" height="34" patternUnits="userSpaceOnUse">${tile}</pattern></defs><rect width="100%" height="34" fill="url(#garland-${s})"/></svg>`;
}

const rnd = (a, b) => a + Math.random() * (b - a);
function snowHTML() {
  return Array.from({ length: 28 }, () => {
    const size = rnd(4, 9), dur = rnd(9, 18);
    return `<i style="left:${rnd(0, 100).toFixed(1)}%;width:${size.toFixed(1)}px;height:${size.toFixed(1)}px;--dx:${rnd(-50, 50).toFixed(0)}px;animation-duration:${dur.toFixed(1)}s;animation-delay:-${rnd(0, dur).toFixed(1)}s"></i>`;
  }).join("");
}
/* Rockets rise from the lower edge and burst. Frames are only drawn while something flies, so the pauses cost nothing. */
const FIREWORK_COLORS = ["#F04E55", "#F5A623", "#3B82F6", "#A855F7", "#10A870", "#EC5FA0"];
let seasonShown = "", seasonTimer = 0;
function startFireworks(box) {
  if (typeof requestAnimationFrame !== "function" || !window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = box.querySelector("canvas"), g = cv.getContext("2d");
  if (!g) return;
  const GRAVITY = .1;
  let rockets = [], sparks = [], W = 0, H = 0, last = 0, running = false;
  const fit = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1), w = Math.round(innerWidth * dpr), h = Math.round(innerHeight * dpr);
    W = innerWidth; H = innerHeight;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const burst = r => {
    const n = 46, ring = Math.random() < .4, v = rnd(3.2, 4.8);
    for (let i = 0; i < n; i++) {
      const a = i / n * 2 * Math.PI, s = ring ? v : v * Math.sqrt(Math.random());
      sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, fade: rnd(.011, .02), size: rnd(1.5, 2.7), c: Math.random() < .2 ? "#FFD166" : r.c });
    }
  };
  const drawRocket = r => {
    g.save(); g.globalAlpha = 1; g.translate(r.x, r.y); g.rotate(Math.atan2(r.vx, -r.vy));
    g.fillStyle = "#8A5A34"; g.fillRect(-.8, 6, 1.6, 12);
    g.fillStyle = r.c; g.fillRect(-3, -6, 6, 13);
    g.fillStyle = "#FFFFFF"; g.fillRect(-3, -1, 6, 2.5);
    g.fillStyle = "#F5A623"; g.beginPath(); g.moveTo(-4.5, -6); g.lineTo(0, -13); g.lineTo(4.5, -6); g.closePath(); g.fill();
    g.restore();
  };
  const frame = t => {
    const k = Math.max(0, Math.min(3, (t - last) / 16.7)); last = t;
    g.clearRect(0, 0, W, H);
    for (const r of rockets) {
      r.x += r.vx * k; r.y += r.vy * k; r.vy += GRAVITY * k;
      if (r.vy >= -1) { r.gone = true; burst(r); continue; }
      sparks.push({ x: r.x, y: r.y + 14, vx: rnd(-.4, .4), vy: rnd(.5, 1.5), life: .7, fade: .03, size: 1.4, c: "#F5A623" });
      drawRocket(r);
    }
    rockets = rockets.filter(r => !r.gone);
    const drag = Math.pow(.975, k);
    for (const p of sparks) {
      p.x += p.vx * k; p.y += p.vy * k; p.vx *= drag; p.vy = p.vy * drag + .045 * k; p.life -= p.fade * k;
      if (p.life <= 0) continue;
      g.globalAlpha = p.life; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.size, 0, 2 * Math.PI); g.fill();
    }
    sparks = sparks.filter(p => p.life > 0); g.globalAlpha = 1;
    running = rockets.length > 0 || sparks.length > 0;
    if (running && cv.isConnected) requestAnimationFrame(frame); else g.clearRect(0, 0, W, H);
  };
  const launch = () => {
    if (!cv.isConnected) return;
    if (!document.hidden && rockets.length < 3) {
      fit();
      rockets.push({ x: rnd(.12, .88) * W, y: H + 10, vx: rnd(-.5, .5), vy: -Math.sqrt(2 * GRAVITY * H * rnd(.55, .88)), c: FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)] });
      if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
    }
    seasonTimer = setTimeout(launch, box.classList.contains("calm") ? rnd(6000, 10000) : rnd(1600, 4000));
  };
  launch();
}
/* The overlay lies beside #app, so rendering never restarts it. In lessons and forms it moves behind the content. */
function syncSeason() {
  if (!document.body || !document.body.appendChild) return; // not in a browser (tests)
  const s = seasonNow();
  if (s !== seasonShown) {
    clearTimeout(seasonTimer);
    const old = document.getElementById("season"); if (old) old.remove();
    seasonShown = s;
    if (s) document.documentElement.setAttribute("data-season", s); else document.documentElement.removeAttribute("data-season");
    if (s) {
      const box = document.createElement("div");
      box.id = "season"; box.className = s; box.setAttribute("aria-hidden", "true");
      box.innerHTML = s === "xmas" ? snowHTML() : "<canvas></canvas>";
      document.body.appendChild(box);
      if (s === "newyear") startFireworks(box);
    }
  }
  const box = s && document.getElementById("season");
  if (box) box.classList.toggle("calm", !["home", "result", "streak"].includes(view));
}
