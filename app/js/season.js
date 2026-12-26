"use strict";
/* ---------- Festive days ----------
   They switch themselves on and off by the date of the device, every year. Nothing is sent anywhere.
     14 February            valentine    hearts rise
     Easter Sat. – Mon.     easter       blossom falls, a bunny hops by, eggs hang in the trees
     Ascension Day          father       paper planes (the German Vatertag)
     2nd Sunday in May      mother       flowers fall
     31 October             halloween    bats and ghosts, pumpkins in the trees
     11 November            martin       lanterns pass by
     6 December             nikolaus     snow with nuts, mandarins and biscuits
     16–27 December         xmas         snow, baubles
     28 December – 2 Jan.   newyear      rockets, fireworks
     anniversary            the day the player started, from the first year on: balloons and confetti. It goes before
                            the others; the fox then has the lines of both.
   Preview in the browser: ?saison=<name below> or ?saison=aus. */
const SEASON_NAMES = { valentinstag: "valentine", ostern: "easter", vatertag: "father", muttertag: "mother", halloween: "halloween", martin: "martin",
  nikolaus: "nikolaus", weihnachten: "xmas", silvester: "newyear", jahrestag: "anniversary", aus: "" };
const SEASON_PREVIEW = (() => {
  const m = WEB && String(location.search || "").match(/[?&]saison=([a-z]+)/);
  return m && m[1] in SEASON_NAMES ? SEASON_NAMES[m[1]] : null;
})();
// Easter Sunday in the Gregorian calendar (Meeus/Jones/Butcher).
function easterSunday(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
  return new Date(y, Math.floor(n / 31) - 1, n % 31 + 1);
}
const FIXED_DAYS = { 214: "valentine", 1031: "halloween", 1111: "martin", 1206: "nikolaus" };
function seasonOn(d) {
  const k = (d.getMonth() + 1) * 100 + d.getDate();
  if (k >= 1216 && k <= 1227) return "xmas";
  if (k >= 1228 || k <= 102) return "newyear";
  if (FIXED_DAYS[k]) return FIXED_DAYS[k];
  const e = easterSunday(d.getFullYear()), day = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(e.getFullYear(), e.getMonth(), e.getDate())) / 864e5);
  if (day >= -1 && day <= 1) return "easter";
  if (day === 39) return "father";
  return d.getMonth() === 4 && d.getDay() === 0 && d.getDate() >= 8 && d.getDate() <= 14 ? "mother" : "";
}
/** Full years since the player started if today is the day, else 0. Who started on 29 February celebrates on the 28th in other years. */
function anniversaryYears(d = new Date()) {
  const since = startDay();
  if (!since) return 0;
  const [y, m, day] = since.split("-").map(Number), years = d.getFullYear() - y;
  const last = new Date(d.getFullYear(), m, 0).getDate();
  return years > 0 && d.getMonth() + 1 === m && d.getDate() === Math.min(day, last) ? years : 0;
}
const seasonNow = () => SEASON_PREVIEW !== null ? SEASON_PREVIEW : anniversaryYears() ? "anniversary" : seasonOn(new Date());

const SEASON_HELLO = {
  xmas: { en: "Merry Christmas!", fr: "Joyeux Noël !", es: "¡Feliz Navidad!", it: "Buon Natale!", pt: "Feliz Natal!", hr: "Sretan Božić!", da: "Glædelig jul!", tr: "Mutlu Noeller!", nl: "Vrolijk kerstfeest!", nb: "God jul!", af: "Geseënde Kersfees!", ru: "С Рождеством!", ar: "عيد ميلاد مجيد!\u200F" },
  newyear: { en: "Happy New Year!", fr: "Bonne année !", es: "¡Feliz Año Nuevo!", it: "Buon anno!", pt: "Feliz Ano Novo!", hr: "Sretna Nova godina!", da: "Godt nytår!", tr: "Mutlu yıllar!", nl: "Gelukkig nieuwjaar!", nb: "Godt nytt år!", af: "Gelukkige Nuwejaar!", ru: "С Новым годом!", ar: "سنة جديدة سعيدة!\u200F" },
  valentine: { en: "Happy Valentine's Day!", fr: "Bonne Saint-Valentin !", es: "¡Feliz San Valentín!", it: "Buon San Valentino!", pt: "Feliz Dia dos Namorados!", hr: "Sretno Valentinovo!", da: "Glædelig valentinsdag!", tr: "Sevgililer Günü kutlu olsun!", nl: "Fijne Valentijnsdag!", nb: "God valentinsdag!", af: "Gelukkige Valentynsdag!", ru: "С Днём святого Валентина!", ar: "عيد حب سعيد!\u200F" },
  easter: { en: "Happy Easter!", fr: "Joyeuses Pâques !", es: "¡Felices Pascuas!", it: "Buona Pasqua!", pt: "Feliz Páscoa!", hr: "Sretan Uskrs!", da: "God påske!", tr: "Mutlu Paskalyalar!", nl: "Vrolijk Pasen!", nb: "God påske!", af: "Geseënde Paasfees!", ru: "С Пасхой!", ar: "عيد فصح مجيد!\u200F" },
  father: { en: "Happy Father's Day!", fr: "Bonne fête des Pères !", es: "¡Feliz Día del Padre!", it: "Buona festa del papà!", pt: "Feliz Dia dos Pais!", hr: "Sretan Dan očeva!", da: "Glædelig fars dag!", tr: "Babalar Günü kutlu olsun!", nl: "Fijne Vaderdag!", nb: "Gratulerer med farsdagen!", af: "Gelukkige Vadersdag!", ru: "С Днём отца!", ar: "عيد أب سعيد!\u200F" },
  mother: { en: "Happy Mother's Day!", fr: "Bonne fête des Mères !", es: "¡Feliz Día de la Madre!", it: "Buona festa della mamma!", pt: "Feliz Dia das Mães!", hr: "Sretan Majčin dan!", da: "Glædelig mors dag!", tr: "Anneler Günü kutlu olsun!", nl: "Fijne Moederdag!", nb: "Gratulerer med morsdagen!", af: "Gelukkige Moedersdag!", ru: "С Днём матери!", ar: "عيد أم سعيد!\u200F" },
  halloween: { en: "Happy Halloween!", fr: "Joyeux Halloween !", es: "¡Feliz Halloween!", it: "Buon Halloween!", pt: "Feliz Halloween!", hr: "Sretna Noć vještica!", da: "Glædelig halloween!", tr: "Cadılar Bayramı kutlu olsun!", nl: "Fijne Halloween!", nb: "God halloween!", af: "Gelukkige Halloween!", ru: "С Хэллоуином!", ar: "هالوين سعيد!\u200F" },
  martin: { en: "Happy St Martin's Day!", fr: "Bonne Saint-Martin !", es: "¡Feliz San Martín!", it: "Buon San Martino!", pt: "Feliz Dia de São Martinho!", hr: "Sretno Martinje!", da: "God mortensdag!", tr: "Aziz Martin Günü kutlu olsun!", nl: "Fijne Sint-Maarten!", nb: "God mortensdag!", af: "Gelukkige Sint Maartensdag!", ru: "С Днём святого Мартина!", ar: "عيد القديس مارتن سعيد!\u200F" },
  nikolaus: { en: "Happy St Nicholas Day!", fr: "Bonne Saint-Nicolas !", es: "¡Feliz San Nicolás!", it: "Buon San Nicola!", pt: "Feliz Dia de São Nicolau!", hr: "Sretan Sveti Nikola!", da: "Glædelig Sankt Nikolaus!", tr: "Aziz Nikola Günü kutlu olsun!", nl: "Fijne Sint-Nicolaas!", nb: "God Sankt Nikolas-dag!", af: "Gelukkige Sint Nikolaasdag!", ru: "С Днём святого Николая!", ar: "عيد القديس نيقولاوس سعيد!\u200F" },
  anniversary: { en: "Happy anniversary!", fr: "Bon anniversaire !", es: "¡Feliz aniversario!", it: "Buon anniversario!", pt: "Feliz aniversário!", hr: "Sretna godišnjica!", da: "Tillykke med årsdagen!", tr: "Yıl dönümün kutlu olsun!", nl: "Gefeliciteerd!", nb: "Gratulerer med årsdagen!", af: "Veels geluk!", ru: "С годовщиной!", ar: "ذكرى سنوية سعيدة!\u200F" },
};
// The first line fits the day, then comes the greeting in the language being learned (seasonLines), then these.
const SEASON_LINES = {
  xmas: ["Ho, ho, ho!", "Juhu, es schneit!", "Erst lernen, dann Plätzchen!", "Ich wünsch mir neue Wörter!"],
  newyear: ["3 … 2 … 1 … los!", "Oh, ein Feuerwerk!", "Neues Jahr, neue Wörter!", "Erst lernen, dann feiern!"],
  valentine: ["Ich hab dich lieb!", "Ein Herz für neue Wörter!", "Sag heute etwas Nettes!", "Liebe klingt in jeder Sprache schön."],
  easter: ["Wer hat die Eier versteckt?", "Da hoppelt doch jemand!", "Erst lernen, dann Eier suchen!", "Ich hab ein Wort im Nest gefunden!"],
  father: ["Auf in die Natur!", "Papierflieger, Start frei!", "Erst lernen, dann Bollerwagen!", "Danke an alle Väter!"],
  mother: ["Ein Strauß voller Wörter!", "Es riecht nach Blumen!", "Sag heute mal Danke!", "Danke an alle Mütter!"],
  halloween: ["Süßes oder Saures?", "Buh! Erschrocken?", "Nur ein Fuchs, kein Gespenst!", "Keine Angst vor neuen Wörtern!"],
  martin: ["Laterne, Laterne!", "Teilen macht Freude!", "Ich geh mit meiner Laterne!", "Erst lernen, dann Weckmann!"],
  nikolaus: ["Stiefel geputzt?", "Oh, Nüsse und Mandarinen!", "Ich war das ganze Jahr brav!", "Ein Stiefel voller Wörter!"],
  anniversary: ["Schön, dass du da bist!", "Danke, dass du mit mir lernst!", "Auf das nächste Jahr!"],
};
const yearsText = n => `${n} ${n === 1 ? "Jahr" : "Jahren"}`;
function seasonFirstLine(s, d) {
  const day = d.getDate();
  if (s === "xmas") return day < 23 ? "Bald ist Weihnachten!" : day === 23 ? "Morgen ist Heiligabend!" : day === 24 ? "Heute ist Heiligabend!" : day < 27 ? "Frohe Weihnachten!" : "Schöne Feiertage!";
  if (s === "newyear") return d.getMonth() === 0 ? "Frohes neues Jahr!" : day === 31 ? "Heute ist Silvester!" : "Guten Rutsch!";
  if (s === "easter") return d.getDay() === 6 ? "Morgen ist Ostern!" : "Frohe Ostern!";
  if (s === "anniversary") return `Du lernst seit genau ${yearsText(anniversaryYears(d) || 1)}!`;
  return { valentine: "Alles Liebe zum Valentinstag!", father: "Heute ist Vatertag!", mother: "Heute ist Muttertag!", halloween: "Heute ist Halloween!", martin: "Heute ist St. Martin!", nikolaus: "Heute ist Nikolaus!" }[s];
}
function seasonLines(s = seasonNow(), d = new Date()) {
  if (!s) return [];
  const own = [seasonFirstLine(s, d), SEASON_HELLO[s][CODE], ...SEASON_LINES[s]].filter(Boolean);
  return s === "anniversary" ? [...own, ...seasonLines(seasonOn(d), d)] : own;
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
const seasonSadText = () => ({ xmas: "Kopf hoch! Erst mal ein Plätzchen.", newyear: "Kopf hoch! Neues Jahr, neues Glück.", valentine: "Kopf hoch! Ich hab dich trotzdem lieb.",
  easter: "Kopf hoch! Erst mal ein Schokoei.", halloween: "Kopf hoch! Erst mal was Süßes.", martin: "Kopf hoch! Ich leuchte dir.", nikolaus: "Kopf hoch! Erst mal eine Mandarine.",
  anniversary: "Kopf hoch! Du bist schon so weit gekommen." })[seasonNow()] || "Kopf hoch!";

/* ---------- Drawings ----------
   Each is drawn around 0 0 and about 24 units high; art() moves and scales it. Things that hang have their top at y = -12. */
const heartArt = c => `<path d="M0 11C-14 1-13-10-6-10Q-1.5-10 0-5Q1.5-10 6-10C13-10 14 1 0 11Z" fill="${c}"/><ellipse cx="-5.5" cy="-5" rx="2.4" ry="1.7" transform="rotate(-35 -5.5 -5)" fill="#FFFFFF" opacity=".6"/>`;
const eggArt = (c, c2) => `<path d="M0-12C6-12 9 -2 9 3A9 9 0 0 1-9 3C-9-2-6-12 0-12Z" fill="${c}"/><path d="M-8.6 0l2.9-2.6 2.9 2.6L0-2.6 2.9 0l2.9-2.6L8.6 0" fill="none" stroke="${c2}" stroke-width="2" stroke-linejoin="round"/><path d="M-7.5 6Q0 8.5 7.5 6" fill="none" stroke="#FFFFFF" stroke-width="2"/><ellipse cx="-3" cy="-6" rx="1.3" ry="2.2" transform="rotate(20 -3 -6)" fill="#FFFFFF" opacity=".7"/>`;
const flowerArt = (c, mid = "#F5B63A") => [0, 72, 144, 216, 288].map(r => `<ellipse cy="-6.5" rx="4.6" ry="5.8" transform="rotate(${r})" fill="${c}" stroke="#7A2E55" stroke-opacity=".22" stroke-width=".8"/>`).join("") + `<circle r="3.8" fill="${mid}"/>`;
const petalArt = c => `<path d="M0-9C7-5 7 5 0 9C-7 5-7-5 0-9Z" fill="${c}" stroke="#B4487E" stroke-opacity=".35"/><path d="M0-5V5" stroke="#FFFFFF" stroke-width="1.2" opacity=".7"/>`;
const pumpkinArt = `<path d="M0-8Q0-12 4-12" fill="none" stroke="#4C7A34" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="-6" cy="2" rx="6.5" ry="9" fill="#E07A1B"/><ellipse cx="6" cy="2" rx="6.5" ry="9" fill="#E07A1B"/><ellipse cy="2" rx="6" ry="9.5" fill="#F5942B"/><path d="M-7 0l2.8-4 2.8 4zM1.4 0l2.8-4L7 0zM-7 4Q0 11 7 4L4 5.5 2 4.5 0 6-2 4.5-4 5.5Z" fill="#4A2208"/>`;
const batArt = `<g class="flap"><path d="M0-2Q-6-10-18-7Q-15-4-15 1Q-11-2-8 2Q-4 0 0 6Q4 0 8 2Q11-2 15 1Q15-4 18-7Q6-10 0-2Z" fill="#4B3B66" stroke="#A48FCB" stroke-width=".9"/></g><path d="M-4-3l.5-6 2.5 3h2l2.5-3 .5 6Q4 6 0 7Q-4 6-4-3Z" fill="#4B3B66"/><circle cx="-1.6" cy="-1.5" r="1" fill="#FFD166"/><circle cx="1.6" cy="-1.5" r="1" fill="#FFD166"/>`;
const ghostArt = `<path d="M-9 11V-2A9 10 0 0 1 9-2V11L6 8 3 11 0 8-3 11-6 8Z" fill="#FFFFFF" stroke="#8D7FB0" stroke-width="1.2" stroke-linejoin="round"/><ellipse cx="-3.2" cy="-3" rx="1.5" ry="2.2" fill="#3A2F52"/><ellipse cx="3.2" cy="-3" rx="1.5" ry="2.2" fill="#3A2F52"/><ellipse cy="2.5" rx="1.8" ry="2.2" fill="#3A2F52"/>`;
const planeArt = c => `<path d="M16-8L-15-1-6 3Z" fill="#FFFFFF" stroke="${c}" stroke-width="1.2" stroke-linejoin="round"/><path d="M16-8L-6 3-4 10 0 5Z" fill="${c}" opacity=".55"/><path d="M16-8L0 5 8 9Z" fill="#FFFFFF" stroke="${c}" stroke-width="1.2" stroke-linejoin="round"/>`;
const tieArt = (c, c2) => `<path d="M-4-12H4L2.5-6H-2.5Z" fill="${c}"/><path d="M-2.5-6H2.5L6 7 0 13-6 7Z" fill="${c}"/><path d="M-3.6-1.5L3-4M-5 4L4.6 0M-3.5 9L6 5" stroke="${c2}" stroke-width="1.8"/>`;
const moustacheArt = `<path d="M0-3Q-4-8-9-4Q-12-1-16-4Q-15 5-7 4Q-2 3.5 0 0Q2 3.5 7 4Q15 5 16-4Q12-1 9-4Q4-8 0-3Z" fill="#7A4E2D"/>`;
const lanternArt = (c, c2) => `<circle r="14" cy="1" fill="#FFD166" opacity=".28"/><path d="M0-12V-8" stroke="#8A5A34" stroke-width="1.5"/><circle cy="1" r="9" fill="${c}"/><path d="M0-8Q-6 1 0 10M0-8Q6 1 0 10" stroke="${c2}" stroke-width="1.4" fill="none"/><rect x="-4" y="-9.5" width="8" height="2.6" rx="1" fill="#8A5A34"/><rect x="-4" y="9" width="8" height="2.6" rx="1" fill="#8A5A34"/><circle cy="1" r="2.6" fill="#FFF6D6"/>`;
const starLanternArt = `<circle r="14" cy="1" fill="#FFD166" opacity=".28"/><path d="M0-12V-8" stroke="#8A5A34" stroke-width="1.5"/><path d="M0-9l3 6.2 6.8.9-5 4.7 1.3 6.8L0 6.3l-6.1 3.3 1.3-6.8-5-4.7 6.8-.9z" fill="#F5B63A" stroke="#C88A10" stroke-linejoin="round"/><circle cy="1" r="2.4" fill="#FFF6D6"/>`;
const bootArt = `<path d="M-6-9H4V2Q11 3 11 9V11H-6Z" fill="#D8383E"/><rect x="-7.5" y="-12" width="13" height="5" rx="2.5" fill="#FFFFFF" stroke="#C9B8A8" stroke-width=".8"/><path d="M-6 11H11" stroke="#7E1F23" stroke-width="2"/>`;
const mandarinArt = `<circle cy="1" r="9" fill="#F58A1F"/><path d="M0-7Q4-13 8-10Q6-6 0-7Z" fill="#4C8135"/><ellipse cx="-3.5" cy="-3" rx="2.4" ry="1.6" transform="rotate(-35 -3.5 -3)" fill="#FFFFFF" opacity=".55"/>`;
const nutArt = `<path d="M0-10C8-9 9 3 0 11C-9 3-8-9 0-10Z" fill="#B07A4C"/><path d="M0-10V11M-4.5-4Q-2 0-4 4M4.5-4Q2 0 4 4" stroke="#7A4E2D" stroke-width="1.3" fill="none"/>`;
const biscuitArt = `<path d="M0-11l3.2 6.7 7.3 1-5.3 5.1 1.3 7.3L0 5.6l-6.5 3.5 1.3-7.3-5.3-5.1 7.3-1z" fill="#D99A55" stroke="#A86A2B" stroke-width="1.2" stroke-linejoin="round"/><circle cx="0" cy="-4" r="1.2" fill="#FFFFFF"/><circle cx="-3" cy="1" r="1.2" fill="#E5484D"/><circle cx="3" cy="1" r="1.2" fill="#4C8135"/>`;
const balloonArt = c => `<path d="M0 6Q3 10 0 14Q-3 18 0 22" stroke="#8A8F86" fill="none"/><ellipse cy="-3" rx="8.5" ry="10" fill="${c}"/><path d="M-2 8.5L0 6.5 2 8.5Z" fill="${c}"/><ellipse cx="-3" cy="-7" rx="1.8" ry="2.8" transform="rotate(25 -3 -7)" fill="#FFFFFF" opacity=".6"/>`;
const confettiArt = c => `<rect x="-4" y="-7" width="8" height="14" rx="1.5" fill="${c}"/>`;
const bunnyArt = `<ellipse cx="-13" cy="4" rx="4.5" ry="4" fill="#FFFFFF" stroke="#A98A63" stroke-width=".9"/><path d="M4-6Q-1-20 4-21Q8-20 8-7ZM9-6Q8-20 12-20Q16-18 12-5Z" fill="#C9A57C" stroke="#8A6642" stroke-width=".9"/><ellipse cx="-3" cy="4" rx="11" ry="8" fill="#C9A57C" stroke="#8A6642" stroke-width=".9"/><circle cx="9" cy="-2" r="6.5" fill="#C9A57C" stroke="#8A6642" stroke-width=".9"/><circle cx="11" cy="-3.5" r="1.2" fill="#2A1C12"/><circle cx="15.5" cy="-1" r="1.3" fill="#E58AA5"/><ellipse cx="-6" cy="11" rx="6" ry="2.5" fill="#B78F64"/><ellipse cx="6" cy="11" rx="4" ry="2.2" fill="#B78F64"/>`;
const art = (inner, x, y, k = 1, turn = 0) => `<g transform="translate(${x} ${y})${turn ? ` rotate(${turn})` : ""} scale(${k})">${inner}</g>`;
const pennant = (x, y, c, turn) => art(`<path d="M-9 0H9L0 19Z" fill="${c}"/>`, x, y, 1, turn);

const bauble = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .28}" fill="#FFFFFF" opacity=".75"/>`;
const LANTERNS = [lanternArt("#E5484D", "#F9A8A8"), starLanternArt, lanternArt("#3B82F6", "#A9CBFF")];
const EGGS = [eggArt("#E5607F", "#FFE08A"), eggArt("#3B82F6", "#FFE08A"), eggArt("#F0A20E", "#E5607F"), eggArt("#8B5CF6", "#BFF0C8")];
const PARTY = ["#E5484D", "#F0A20E", "#3B82F6", "#8B5CF6", "#10A870"];
// What hangs in the big trees: drawings (taken in turn) and their size.
const TREE_ART = {
  valentine: [["#E5486D", "#F58FB0", "#C2255C"].map(heartArt), .36], easter: [EGGS, .4], mother: [["#F28AB2", "#FFFFFF", "#B98AF0"].map(c => flowerArt(c)), .36],
  father: [[tieArt("#2563EB", "#BFD6FF"), tieArt("#C2410C", "#FFE0B8")], .42], halloween: [[pumpkinArt], .42], martin: [LANTERNS, .42],
  nikolaus: [[mandarinArt, biscuitArt, nutArt], .4], anniversary: [PARTY.map(c => balloonArt(c)), .4],
};
function treeBaubles(kind) {
  const s = seasonNow();
  if (s !== "xmas" && !TREE_ART[s]) return "";
  const spots = kind.fir ? [[38, 27], [31, 41], [46, 43], [24, 60], [39, 57], [52, 62]] : [[27, 19], [45, 24], [20, 39], [36, 38], [54, 42]];
  if (s === "xmas") return spots.map(([x, y], i) => bauble(x, y, 3.6, ["#E5484D", "#F0A20E", "#3B82F6"][i % 3])).join("");
  const [list, k] = TREE_ART[s];
  return spots.map(([x, y], i) => art(list[i % list.length], x, y, k)).join("");
}
// The garland under the top bar, one tile of 120 x 34 (two arcs of the string: lowest at x = 30 and 90, highest at 60).
const cord = c => `<path d="M0 2Q30 14 60 2Q90 14 120 2" fill="none" stroke="${c}" stroke-width="2"/>`;
const GARLAND = {
  xmas: () => `<path d="M0 3Q30 19 60 3Q90 19 120 3" fill="none" stroke="#2E6B45" stroke-width="6"/><path d="M0 3Q30 19 60 3Q90 19 120 3" fill="none" stroke="#5FA06F" stroke-width="6" stroke-dasharray="2 4"/>
      <path d="M30 13v5M90 13v5" stroke="#B98A2A" stroke-width="1.5"/>${bauble(30, 23, 6.5, "#E5484D")}${bauble(90, 23, 6.5, "#F0A20E")}${bauble(60, 9, 4.5, "#3B82F6")}`,
  newyear: () => `${cord("#C88A10")}<path d="M30 11l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill="#F0A20E"/>
      <path d="M90 8v4" stroke="#C88A10" stroke-width="1.5"/><path d="M93 24v9" stroke="#8A5A34" stroke-width="1.5"/><path d="M85 17l5-7 5 7z" fill="#F0A20E"/><rect x="86" y="17" width="8" height="11" rx="1.5" fill="#E5484D"/><path d="M86 21h8" stroke="#FFFFFF" stroke-width="2"/>
      <circle cx="60" cy="9" r="3.5" fill="#3B82F6"/>`,
  valentine: () => `${cord("#C2255C")}${art(heartArt("#E5486D"), 30, 18, .85)}${art(heartArt("#F58FB0"), 90, 18, .85)}${art(heartArt("#C2255C"), 60, 9, .45)}`,
  easter: () => `${cord("#6FA34E")}${art(EGGS[0], 30, 20, .9)}${art(EGGS[1], 90, 20, .9)}${art(flowerArt("#FFE08A", "#F0A20E"), 60, 9, .6)}`,
  father: () => `${cord("#4E5B47")}${art(tieArt("#2563EB", "#BFD6FF"), 30, 20, .95)}${art(tieArt("#C2410C", "#FFE0B8"), 90, 20, .95)}${art(moustacheArt, 60, 9, .7)}`,
  mother: () => `<path d="M0 2Q30 14 60 2Q90 14 120 2" fill="none" stroke="#6FA34E" stroke-width="3"/><path d="M12 6q-1 8 6 8q1-7-6-8M48 6q1 8-6 8q-1-7 6-8M72 6q-1 8 6 8q1-7-6-8M108 6q1 8-6 8q-1-7 6-8" fill="#7FB04B"/>
      ${art(flowerArt("#F28AB2"), 30, 16, .95)}${art(flowerArt("#B98AF0"), 90, 16, .95)}${art(flowerArt("#FFFFFF"), 60, 9, .6)}`,
  halloween: () => `${cord("#6B4A8C")}${art(pumpkinArt, 30, 20, .9)}${art(ghostArt, 90, 20, .85)}${art(batArt, 60, 11, .62)}`,
  martin: () => `${cord("#8A5A34")}${art(LANTERNS[0], 30, 20, .95)}${art(LANTERNS[1], 90, 20, .95)}${art(LANTERNS[2], 60, 13, .7)}`,
  nikolaus: () => `${cord("#B98A2A")}${art(bootArt, 29, 20, .95)}${art(biscuitArt, 90, 20, .95)}${art(mandarinArt, 60, 11, .6)}`,
  anniversary: () => `${cord("#8A5A34")}${pennant(12, 6, PARTY[0], 14)}${pennant(36, 8, PARTY[1], -4)}${pennant(84, 8, PARTY[2], 4)}${pennant(108, 6, PARTY[4], -14)}${pennant(60, 3, PARTY[3], 0)}`,
};
function garlandHTML() {
  const s = seasonNow();
  return s ? `<svg class="garland" width="100%" height="34" aria-hidden="true"><defs><pattern id="garland-${s}" width="120" height="34" patternUnits="userSpaceOnUse">${GARLAND[s]()}</pattern></defs><rect width="100%" height="34" fill="url(#garland-${s})"/></svg>` : "";
}

/* ---------- What moves over the page: plain CSS animations (styles.css), only New Year draws on a canvas ---------- */
const rnd = (a, b) => a + Math.random() * (b - a);
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
function snowHTML(n = 28) {
  return times(n, () => {
    const size = rnd(4, 9), dur = rnd(9, 18);
    return `<i class="flake" style="left:${rnd(0, 100).toFixed(1)}%;width:${size.toFixed(1)}px;height:${size.toFixed(1)}px;--dx:${rnd(-50, 50).toFixed(0)}px;animation-duration:${dur.toFixed(1)}s;animation-delay:-${rnd(0, dur).toFixed(1)}s"></i>`;
  });
}
/* n drawings, taken in turn. move: fall, rise (spread over the width) or cross (spread over the height `from`–`to` in
   percent, every second one the other way round; `one`: all to the right). wiggle: sway, spin, hop or "". */
function floatHTML(list, n, move, wiggle, [min, max], [fast, slow], { from = 12, to = 78, one = false } = {}) {
  return times(n, i => {
    const size = rnd(min, max), dur = rnd(fast, slow), place = (i + rnd(.15, .85)) / n;
    const pos = move === "cross" ? `top:${(from + place * (to - from)).toFixed(1)}%` : `left:${(place * 94).toFixed(1)}%`;
    return `<i class="${move}${move === "cross" && !one && i % 2 ? " back" : ""}" style="${pos};--dx:${rnd(-50, 50).toFixed(0)}px;animation-duration:${dur.toFixed(1)}s;animation-delay:-${rnd(0, dur).toFixed(1)}s"><svg class="${wiggle}" style="animation-delay:-${rnd(0, 9).toFixed(1)}s" width="${size.toFixed(0)}" height="${size.toFixed(0)}" viewBox="-24 -24 48 48">${list[i % list.length]}</svg></i>`;
  });
}
const SEASON_AIR = {
  xmas: () => snowHTML(),
  newyear: () => "<canvas></canvas>",
  valentine: () => floatHTML(["#E5486D", "#F58FB0", "#C2255C", "#FF7A93"].map(heartArt), 16, "rise", "sway", [28, 58], [11, 20]),
  easter: () => floatHTML(["#F7B4CF", "#FBD3E2", "#FFE08A"].map(petalArt), 16, "fall", "spin", [22, 34], [11, 20]) + floatHTML([bunnyArt], 1, "cross", "hop", [84, 84], [16, 16], { from: 80, to: 80, one: true }),
  father: () => floatHTML(["#2563EB", "#C2410C", "#2F7D4F"].map(planeArt), 6, "cross", "sway", [52, 76], [13, 22]),
  mother: () => floatHTML([flowerArt("#F28AB2"), petalArt("#F7B4CF"), flowerArt("#FFFFFF"), petalArt("#D9C2F7"), flowerArt("#B98AF0")], 18, "fall", "spin", [26, 48], [11, 20]),
  halloween: () => floatHTML([batArt], 6, "cross", "sway", [48, 84], [9, 17]) + floatHTML([ghostArt], 3, "rise", "sway", [50, 68], [16, 24]),
  martin: () => floatHTML(LANTERNS, 6, "cross", "swing", [66, 92], [22, 34], { from: 20, to: 78, one: true }) + times(16, () => `<i class="glow" style="left:${rnd(2, 96).toFixed(1)}%;top:${rnd(12, 92).toFixed(1)}%;animation-duration:${rnd(3, 6).toFixed(1)}s;animation-delay:-${rnd(0, 6).toFixed(1)}s"></i>`),
  nikolaus: () => snowHTML(16) + floatHTML([nutArt, mandarinArt, biscuitArt], 9, "fall", "spin", [34, 50], [12, 20]),
  anniversary: () => floatHTML(PARTY.map(confettiArt), 22, "fall", "spin", [22, 34], [8, 15]) + floatHTML(PARTY.map(balloonArt), 7, "rise", "sway", [64, 96], [13, 22]),
};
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
      box.innerHTML = SEASON_AIR[s]();
      document.body.appendChild(box);
      if (s === "newyear") startFireworks(box);
    }
  }
  const box = s && document.getElementById("season");
  if (box) box.classList.toggle("calm", !["home", "result", "streak"].includes(view));
}
