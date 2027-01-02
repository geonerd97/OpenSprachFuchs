"use strict";
/* ---------- Scenery: the evening landscape, the forest band and the blocks built from them ----------
   Look "Waldlicht": colours and sizes come from theme.css. Everything is plain SVG and computed once per variant. */
const r1 = v => Math.round(v * 10) / 10;
/** Smooth curve through points (Catmull-Rom), without the leading M. */
function smoothPath(pts) {
  let d = "";
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, pts.length - 1)];
    d += "C" + [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]].map(r1).join(" ");
  }
  return d;
}
const areaPath = (top, bottom) => `M${r1(top[0][0])} ${r1(top[0][1])}${smoothPath(top)}L${bottom[bottom.length - 1].map(r1).join(" ")}${smoothPath(bottom.slice().reverse())}Z`;

/* Sky, sun, two ribbons of evening light and five hills with trees. `base` is the height of the rearmost hill (0 = top);
   the picture fills its box and is cropped from above, so the dark front hills always lie under the text. */
const landscapes = {};
function landscapeSVG(seed = 0, base = .29) {
  const key = `${seed}-${base}`;
  if (landscapes[key]) return landscapes[key];
  const w = 402, h = 336, N = 12, id = "sky" + Object.keys(landscapes).length, X = i => -12 + (w + 24) * i / N, sin = Math.sin, T = 2 * Math.PI;
  const sx = w * .66, sy = h * (base - .1);
  let o = `<defs><linearGradient id="${id}" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky-1)"/><stop offset=".62" style="stop-color:var(--sky-2)"/></linearGradient>
    <radialGradient id="${id}g"><stop offset=".2" style="stop-color:var(--glow-2)"/><stop offset="1" style="stop-color:var(--glow-2);stop-opacity:0"/></radialGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#${id})"/><circle cx="${sx}" cy="${sy}" r="105" fill="url(#${id}g)"/><circle cx="${sx}" cy="${sy}" r="25" style="fill:var(--sun)"/>`;
  for (let m = 0; m < 2; m++) {
    const top = [], bottom = [];
    for (let i = 0; i <= N; i++) {
      const x = X(i), c = h * (base - .16 + .09 * m) + h * .035 * sin(T * x / (w * .9) + seed + m * 2), q = h * (.018 + .014 * sin(T * x / (w * .7) + seed * 2 + m));
      top.push([x, c - q]); bottom.push([x, c + q]);
    }
    o += `<path d="${areaPath(top, bottom)}" opacity=".62" style="fill:var(--glow-${m + 1})"/>`;
  }
  const SIZE = [0, .3, .44, .62], SPOTS = [[], [.07, .15, .9], [.04, .8, .93], [.02, .98]];
  for (let m = 0; m < 5; m++) {
    const y = x => h * (base + .095 * m) + h * .045 * sin(T * x / (w * (.78 + .17 * ((m * 2) % 3))) + seed + m * 1.9);
    const pts = Array.from({ length: N + 1 }, (_, i) => [X(i), y(X(i))]), d = `M${pts[0].map(r1).join(" ")}${smoothPath(pts)}`;
    for (const q of SPOTS[m] || []) {
      const x = w * q, s = SIZE[m];
      o += `<g transform="translate(${r1(x - 38 * s)} ${r1(y(x) - 78 * s)}) scale(${s})">${(Math.round(q * 100) + m) % 2 ? FIR_ART : treeArt(TREE_KINDS[0])}</g>`;
    }
    o += `<path d="${d}L${w + 12} ${h}L-12 ${h}Z" style="fill:var(--hill-${m + 1})"/>${m < 3 ? `<path d="${d}" fill="none" style="stroke:var(--hill-crest)"/>` : ""}`;
  }
  return landscapes[key] = `<svg class="land" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${o}</svg>`;
}
const heroHTML = (inner, { seed = 0, base = .29, cls = "" } = {}) => `<div class="hero on-hill ${cls}">${landscapeSVG(seed, base)}<div class="hero-in">${inner}</div></div>`;
/** A whole screen (result, start, locked): landscape with picture and heading on top, the rest on a sheet below. */
const sceneHTML = (art, title, body, { seed = 2.3, cls = "" } = {}) => `<div class="scene ${cls}"><div class="scene-top on-hill">${landscapeSVG(seed, .36)}<div class="scene-in">${art}<h1>${title}</h1></div></div>
  <div class="card">${body}</div></div>`;
const sectionHTML = (title, meta = "") => `<div class="section"><h2>${title}</h2><i aria-hidden="true"></i>${meta ? `<small>${meta}</small>` : ""}</div>`;
const pageHeadHTML = (title, sub = "") => `<div class="phead">${sub ? `<p>${sub}</p>` : ""}<h1>${title}</h1></div>`;
/** A line to tap: coloured picture, title, explanation, arrow. `tone` is a class of .art in styles.css. */
const rowButton = (attrs, icon, tone, title, sub = "") => `<button class="rowbtn" ${attrs}><span class="art ${tone}" aria-hidden="true">${icon}</span><span><b>${title}</b>${sub ? `<small>${sub}</small>` : ""}</span><span class="go" aria-hidden="true">${I.chev(18)}</span></button>`;

/* The forest band of the path: three interwoven ribbons through the stations, coloured as far as it has been walked. */
function trailBandSVG(pts, H, cur) {
  const STEPS = 8, W = 370, P = pts.map(([x, y]) => [x / 100 * W, y]), dense = [];
  for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < STEPS; j++) {
    const t = j / STEPS, [x0, y0] = P[i], [x1, y1] = P[i + 1];
    dense.push([(x0 + x1) / 2 - (x1 - x0) / 2 * Math.cos(Math.PI * t), y0 + (y1 - y0) * t]);
  }
  dense.push(P[P.length - 1]);
  const ribbon = (from, to, k) => {
    const seg = dense.slice(from, to + 1), a = [], b = [];
    seg.forEach(([x, y], i) => {
      const p = seg[Math.max(i - 1, 0)], q = seg[Math.min(i + 1, seg.length - 1)], dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy) || 1;
      const s = (i + from) * .55, o = 6 * Math.sin(s + k * 2.1), t = 6.5 + 2.6 * Math.sin(s * .8 + k * 1.6), nx = -dy / len, ny = dx / len;
      a.push([x + nx * (o - t), y + ny * (o - t)]); b.push([x + nx * (o + t), y + ny * (o + t)]);
    });
    return areaPath(a, b);
  };
  const last = dense.length - 1, cut = cur < 0 ? last : Math.min(cur * STEPS, last), id = "tb" + Math.round(H) + "-" + cut, K = [0, 1, 2];
  const stops = s => [0, 1, 2, 3, 4].map(i => `<stop offset="${i / 4}" style="stop-color:var(--band-${Math.min(5, Math.max(1, i + 1 + s))})"/>`).join("");
  return `<svg class="trail-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
    <defs>${K.map(k => `<linearGradient id="${id}-${k}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${P[0][1]}" y2="${Math.max(P[0][1] + 1, dense[cut][1])}">${stops([0, 1, -1][k])}</linearGradient>`).join("")}</defs>
    ${cut < last ? K.map(k => `<path d="${ribbon(cut, last, k)}" style="fill:var(--track)"/>`).join("") : ""}
    ${cut > 0 ? K.map(k => `<path d="${ribbon(0, cut, k)}" fill="url(#${id}-${k})" opacity=".95"/>`).join("") : ""}</svg>`;
}

/* XP of the last days as three layers of hills; the columns on top (views.js) can be tapped. */
function xpHillsSVG(values, top) {
  const W = 280, H = 100, n = values.length, X = i => W * (i + .5) / n;
  const line = f => [[0, values[0]], ...values.map((v, i) => [X(i), v]), [W, values[n - 1]]].map(([x, v]) => [x, H - 4 - (H - 12) * v / top * f]);
  return `<svg class="xphills" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${[[1, 4], [.68, 3], [.38, 2]].map(([f, c]) => {
    const p = line(f); return `<path d="M${p[0].map(r1).join(" ")}${smoothPath(p)}L${W} ${H}L0 ${H}Z" style="fill:var(--band-${c})"/>`; }).join("")}</svg>`;
}
