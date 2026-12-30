"use strict";
/* ---------- Lesson plans ----------
   Each lesson, practice round and test is a list of exercise kinds; generate() falls back when a kind does not fit.
   A unit has 10 lessons (LESSONS_PER_UNIT in state.js): four with new words, then mixed practice, listening, sentences, writing and a finale. */
const LESSON = {
  words: { name: "Wörter", desc: "Die neuen Vokabeln mit Bildern, Paaren und Hören.",
    plan: ["pic", "choice", "choiceRev", "match", "listenWord", "type", "pic", "choiceRev", "choice", "listenWord", "type", "match"] },
  newWords: { name: "Neue Wörter", desc: "Ein paar neue Vokabeln, jede dreimal geübt, dazu die von vorher.",
    plan: ["pic", "choice", "choiceRev", "listenWord", "match", "type", "choice", "pic", "listenWord", "choiceRev", "type", "match", "choice", "type"] },
  sentences: { name: "Sätze", desc: "Sätze zusammensetzen, ergänzen und verstehen.",
    plan: ["bank", "gap", "bankRev", "listen", "bank", "typeSent", "gap", "bankRev", "choiceRev", "bank", "typeSent"] },
  write: { name: "Schreiben", desc: "Wörter und Sätze selbst tippen.",
    plan: ["type", "choiceRev", "typeSent", "listenWord", "type", "bank", "typeSent", "match", "type", "gap", "typeSent"] },
  mixed: { name: "Wörter & Sätze", desc: "Vokabeln festigen und erste Sätze bauen.",
    plan: ["choice", "bank", "choiceRev", "gap", "listenWord", "bank", "type", "bankRev", "match", "gap", "type"] },
  listen: { name: "Hören & Schreiben", desc: "Hör genau hin und tipp selbst.",
    plan: ["listen", "listenWord", "type", "bank", "gap", "typeSent", "choiceRev", "listen", "speak", "type", "match"] },
  final: { name: "Abschluss", desc: "Alles aus der Einheit, mit mehr Schreiben.",
    plan: ["typeSent", "match", "listen", "type", "bankRev", "gap", "typeSent", "speak", "bank", "type", "typeSent"] },
};
// The unit's words come in four smaller portions, each practised more, before six lessons that mix everything.
const LESSONS = [LESSON.newWords, LESSON.newWords, LESSON.newWords, LESSON.newWords,
  LESSON.mixed, LESSON.words, LESSON.listen, LESSON.sentences, LESSON.write, LESSON.final];
/* Units that teach another script (pack format 3): first the signs, then reading and spelling words made of them. */
const SCRIPT_LESSON = {
  signs: { name: "Neue Zeichen", desc: "Zeichen und ihre Laute.",
    plan: ["choiceRev", "choice", "hear", "choiceRev", "match", "hear", "choice", "choiceRev", "hear", "choice", "choiceRev", "match", "choice"] },
  read: { name: "Wörter lesen", desc: "Aus den Zeichen werden Wörter.",
    plan: ["read", "choiceRev", "readRev", "spell", "hear", "read", "match", "spell", "readRev", "choiceRev", "hear", "spell", "read"] },
  final: { name: "Lesen & Schreiben", desc: "Alle Zeichen und Wörter der Einheit.",
    plan: ["spell", "read", "hear", "type", "readRev", "spell", "match", "type", "read", "choice", "hear", "type"] },
};
const SCRIPT_PLAN = [SCRIPT_LESSON.signs, SCRIPT_LESSON.signs, SCRIPT_LESSON.read, SCRIPT_LESSON.read, SCRIPT_LESSON.read, SCRIPT_LESSON.final];
const lessonsFor = u => u.plan || (u.script ? SCRIPT_PLAN : LESSONS);
const REFILL_PLAN = ["choice", "choiceRev", "listenWord", "pic", "type", "match", "choiceRev", "type"];
const RIGHT_PER_HEART = 6; // practice rounds: +1 heart per 6 right answers
const VOCAB_PLAN = ["choice", "choiceRev", "type", "match", "listenWord", "pic", "type", "choiceRev", "choice", "type", "listenWord", "match"];
const MIX_PLAN = ["bank", "bankRev", "choice", "choiceRev", "gap", "listen", "typeSent", "type", "match", "bank", "listenWord", "speak"];
// Mastery rounds: harder tasks, more typing and speaking.
const MASTER_PLAN = ["typeSent", "type", "bankRev", "speak", "gap", "typeSent", "listen", "type", "bankRev", "typeSent", "gap", "type"];
const FALLBACK = { speak: ["bank"], pic: ["choice"], listen: ["bank"], listenWord: ["choiceRev"], gap: ["bank", "choice"], match: ["choice"], typeSent: ["bank"], type: ["choice"], bankRev: ["bank"], bank: ["choice"], choiceRev: ["choice"], choice: [],
  hear: ["choice"], read: ["choiceRev"], readRev: ["choice"], spell: ["choice"] };

/* ---------- Helpers ---------- */
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const sample = (a, n) => shuffle(a).slice(0, n);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const CONTR = { "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are", "he's": "he is", "she's": "she is", "it's": "it is",
  "that's": "that is", "what's": "what is", "where's": "where is", "how's": "how is", "there's": "there is", "isn't": "is not", "aren't": "are not",
  "don't": "do not", "doesn't": "does not", "didn't": "did not", "wasn't": "was not", "can't": "cannot", "won't": "will not", "i'd": "i would",
  "you'd": "you would", "we'd": "we would", "i'll": "i will", "let's": "let us", "hasn't": "has not", "haven't": "have not",
  "couldn't": "could not", "wouldn't": "would not", "shouldn't": "should not", "weren't": "were not", "you'll": "you will", "we'll": "we will",
  "they'll": "they will", "he'll": "he will", "she'll": "she will", "it'll": "it will", "i've": "i have", "you've": "you have", "we've": "we have", "they've": "they have", "geht's": "geht es", "gibt's": "gibt es" };
function norm(s) {
  s = String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/ß/g, "ss").replace(/œ/g, "oe").replace(/æ/g, "ae")
    .replace(/[.,!?;:"«»„“”()¿¡؟،؛]/g, " ").replace(/-/g, " ");
  if (C.rtl) s = s.replace(HARAKAT, "");
  if (C.script) for (const [from, to] of Object.entries(C.script.fold || {})) s = s.split(from).join(to);
  return s.split(/\s+/).filter(Boolean).map(t => CONTR[t] || t).join(" ").replace(/\bcan not\b/g, "cannot").trim();
}
// Without accents. Cyrillic й is a letter of its own, not an accented и.
// Arabic: hamza and madda come off their letter like accents do; ى/ي and ة/ه are often written for each other.
const plain = s => s.normalize("NFD").replace(/и\u0306/g, "й").replace(/[\u0300-\u036f\u0653-\u0655]/g, "").replace(/\u0671/g, "\u0627").replace(/\u0649/g, "\u064A").replace(/\u0629/g, "\u0647");
function lev(a, b) {
  const m = a.length, n = b.length; let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[n];
}
const tokens = s => s.replace(/[.,!?¿¡؟،؛]/g, "").split(" ").filter(Boolean);
const bare = w => w.replace(C.art, "");
/* Text in the language for the page. Right-to-left languages get their own direction, otherwise full stops and word order
   end up on the wrong side of the German layout; for all others the text stays as it is. */
const rtlAttr = () => C.rtl ? ` dir="rtl" lang="${esc(CODE)}"` : "";
const tt = x => C.quiz ? quizText(x) : C.rtl ? `<bdi class="rtl"${rtlAttr()}>${esc(x)}</bdi>` : esc(x);
// For text that can be German or the language (answers, hints): the first letter decides.
const mixed = x => C.quiz ? quizText(x) : C.rtl ? `<bdi dir="auto">${esc(x)}</bdi>` : esc(x);

/* ---------- Exercise generators ---------- */
// Each item comes once per round, the round's new words (p.focus) up to p.repeat times, taken in turns.
function takeFrom(p, items, kind) {
  const keyOf = x => kind + ":" + x.id, count = x => (p.count && p.count[keyOf(x)]) || 0;
  const again = x => p.focus && p.focus.has(keyOf(x)) && count(x) < p.repeat;
  let cand = items.filter(x => !p.used.has(keyOf(x)) || again(x));
  if (!cand.length) cand = items;
  const focus = p.focus ? cand.filter(x => p.focus.has(keyOf(x))) : [];
  const least = focus.length ? Math.min(...focus.map(count)) : 0;
  const pref = focus.length ? focus.filter(x => count(x) === least) : cand.filter(x => p.prefer.has(keyOf(x)));
  const x = pick(pref.length ? pref : cand);
  p.used.add(keyOf(x));
  if (p.count) p.count[keyOf(x)] = count(x) + 1;
  return x;
}
function distractWords(p, w, n, field) {
  const same = x => w.sign ? x.t === w.t : norm(x.t) === norm(w.t); // signs may differ only in a vowel sign
  const ok = x => !x.sign === !w.sign && !same(x) && norm(x.de) !== norm(w.de);
  const seen = new Set([norm(w[field])]), out = [];
  for (const x of shuffle(p.words.filter(ok)).concat(shuffle(ALL_WORDS.filter(ok)))) {
    if (out.length >= n) break;
    if (!seen.has(norm(x[field]))) { seen.add(norm(x[field])); out.push(x); }
  }
  return out;
}
/* Two words that must not stand in the same "Finde die Paare": with a common form ("bonjour" for hallo and guten Morgen)
   or meaning, a pair that is right in itself would count as wrong. */
function pairClash(a, b) {
  const forms = w => w.sign ? [w.t] : [w.t, ...w.alt].map(norm);
  const meanings = w => w.sign ? [w.de] : w.de.split("/").map(p => norm(p.replace(/\(.*?\)/g, ""))).filter(Boolean);
  const common = f => f(a).some(x => f(b).includes(x));
  return common(forms) || common(meanings);
}
function makeTiles(text, field, p) {
  const toks = tokens(text), lower = new Set(toks.map(t => t.toLowerCase()));
  const src = p.sentences.concat(sample(ALL_SENTS, 12)).map(s => s[field]);
  const extra = [], seen = new Set();
  for (const t of shuffle(src.flatMap(tokens))) {
    const l = t.toLowerCase();
    if (lower.has(l) || seen.has(l)) continue;
    seen.add(l); extra.push(t);
    if (extra.length >= (toks.length <= 4 ? 3 : 4)) break;
  }
  return shuffle(toks.concat(extra)).map((t, id) => ({ id, t }));
}
const GEN = {
  choice: p => { const w = takeFrom(p, p.words, "w"); const opts = shuffle([w, ...distractWords(p, w, 3, "t")]); return { type: "choice", rev: false, item: w, opts, ans: opts.indexOf(w), key: "w:" + w.id }; },
  choiceRev: p => { const w = takeFrom(p, p.words, "w"); const opts = shuffle([w, ...distractWords(p, w, 3, "de")]); return { type: "choice", rev: true, item: w, opts, ans: opts.indexOf(w), key: "w:" + w.id }; },
  pic: p => {
    const cand = p.words.filter(w => w.pic); if (cand.length < 4) return null;
    const w = takeFrom(p, cand, "w"); const opts = shuffle([w, ...sample(cand.filter(x => x !== w), 3)]);
    return { type: "pic", item: w, opts, ans: opts.indexOf(w), key: "w:" + w.id };
  },
  type: p => { const words = plainWords(p.words); if (!words.length) return null; const w = takeFrom(p, words, "w"); return { type: "type", word: true, item: w, src: w.de, answers: [w.t, ...w.alt], target: w.t, key: "w:" + w.id }; },
  typeSent: p => { const s = takeFrom(p, p.sentences, "s"); return { type: "type", word: false, src: s.de, answers: [s.t, ...s.tAlt], target: s.t, key: "s:" + s.id }; },
  bank: p => { const s = takeFrom(p, p.sentences, "s"); return { type: "bank", src: s.de, srcLang: "de", answers: [s.t, ...s.tAlt], target: s.t, tiles: makeTiles(s.t, "t", p), key: "s:" + s.id }; },
  bankRev: p => { const s = takeFrom(p, p.sentences, "s"); return { type: "bank", src: s.t, tr: s.tr, srcLang: CODE, answers: [s.de, ...s.deAlt], target: s.de, tiles: makeTiles(s.de, "de", p), key: "s:" + s.id }; },
  listenWord: p => {
    if (!canListen()) return null;
    const words = plainWords(p.words); if (!words.length) return GEN.hear(p);
    const w = takeFrom(p, words, "w"); const opts = shuffle([w, ...distractWords(p, w, 3, "de")]);
    return { type: "choice", rev: true, audio: true, item: w, opts, ans: opts.indexOf(w), key: "w:" + w.id };
  },
  speak: p => {
    if (!canSpeak()) return null;
    const short = p.sentences.filter(z => tokens(z.t).length <= 8);
    if (!short.length) return null;
    const z = takeFrom(p, short, "s");
    return { type: "speak", text: z.t, de: z.de, answers: [z.t, ...z.tAlt], target: z.t, key: "s:" + z.id };
  },
  listen: p => {
    if (!canListen()) return null;
    const short = p.sentences.filter(s => tokens(s.t).length <= 8);
    const s = takeFrom(p, short.length ? short : p.sentences, "s");
    return { type: "listen", text: s.t, de: s.de, answers: [s.t, ...s.tAlt], target: s.t, tiles: makeTiles(s.t, "t", p), key: "s:" + s.id };
  },
  gap: p => {
    const single = [...new Set(plainWords(ALL_WORDS).map(w => bare(w.t)).filter(x => !x.includes(" ")))];
    const known = new Set(single.map(x => x.toLowerCase()));
    const skip = new Set(C.skip);
    for (let tries = 0; tries < 6; tries++) {
      const s = takeFrom(p, p.sentences, "s"), orig = s.t.split(" "), clean = tokens(s.t);
      if (orig.length !== clean.length) continue;
      let idx = clean.map((t, i) => i).filter(i => known.has(clean[i].toLowerCase()) && !skip.has(clean[i].toLowerCase()));
      if (!idx.length) idx = clean.map((t, i) => i).filter(i => clean[i].length >= 4);
      if (!idx.length) continue;
      const i = pick(idx), correct = clean[i], cap = i === 0 && /^\p{Lu}/u.test(correct);
      const poolW = plainWords(p.words).map(w => bare(w.t)).filter(x => !x.includes(" "));
      const seen = new Set([correct.toLowerCase()]), dis = [];
      for (const x of shuffle(poolW).concat(shuffle(single))) {
        if (dis.length >= 3) break;
        if (!seen.has(x.toLowerCase())) { seen.add(x.toLowerCase()); dis.push(cap ? x[0].toUpperCase() + x.slice(1) : x); }
      }
      const lead = orig[i].match(/^[¿¡]*/)[0], trail = orig[i].slice(lead.length + correct.length);
      const opts = shuffle([correct, ...dis]);
      return { type: "gap", before: orig.slice(0, i).join(" ") + (i ? " " : "") + lead, after: trail + (i < orig.length - 1 ? " " + orig.slice(i + 1).join(" ") : ""),
        opts, ans: opts.indexOf(correct), full: s.t, de: s.de, key: "s:" + s.id };
    }
    return null;
  },
  match: p => {
    const kinds = [p.words.filter(w => w.sign), plainWords(p.words)].filter(l => l.length >= 4);
    if (!kinds.length) return null;
    for (const words of shuffle(kinds)) {
      const ws = [];
      for (const w of shuffle(words)) if (ws.length < 5 && !ws.some(x => pairClash(x, w))) ws.push(w);
      if (ws.length >= 4) return { type: "match", pairs: ws, key: "m" };
    }
    return null;
  },
};
/* ---------- Another script (pack format 3) ----------
   hear: listen and pick the sign or word; read / readRev: written word and transcription; spell: build the word from
   its signs. Wrong options and extra tiles come from the pack's own signs and words, so any script works. */
const plainWords = words => words.some(w => w.sign) ? words.filter(w => !w.sign) : words;
const signsOf = text => String(text).toLowerCase().match(/\P{M}\p{M}*/gu) || []; // a sign together with its combining marks
const readable = words => plainWords(words).filter(w => w.tr);
// Everything taught up to the unit of a word: wrong options and extra tiles never show signs that come later.
const taughtWith = w => UNITS.slice(0, UNITS.findIndex(u => u.id === KEY_UNIT["w:" + w.id]) + 1).flatMap(u => u.words);
function readTask(p, mode, field) {
  const words = readable(p.words); if (words.length < 4) return null;
  const w = takeFrom(p, words, "w"), seen = new Set([w[field]]), opts = [w];
  // The most similar words make the wrong options, so that every sign has to be read.
  const near = shuffle(words.concat(readable(taughtWith(w)))).sort((a, b) => lev(a.tr, w.tr) - lev(b.tr, w.tr));
  for (const x of near) if (opts.length < 4 && !seen.has(x[field])) { seen.add(x[field]); opts.push(x); }
  const mixed = shuffle(opts);
  return { type: "choice", mode, rev: mode === "read", item: w, opts: mixed, ans: mixed.indexOf(w), key: "w:" + w.id };
}
GEN.read = p => readTask(p, "read", "tr");
GEN.readRev = p => readTask(p, "readRev", "t");
GEN.hear = p => {
  if (!canListen()) return null;
  const w = takeFrom(p, p.words, "w"), opts = shuffle([w, ...distractWords(p, w, 3, "t")]);
  return { type: "choice", rev: false, audio: true, item: w, opts, ans: opts.indexOf(w), key: "w:" + w.id };
};
GEN.spell = p => {
  const words = plainWords(p.words).filter(w => /^[\p{L}\p{M}]{2,10}$/u.test(w.t)); if (!words.length) return null;
  const w = takeFrom(p, words, "w"), own = signsOf(w.t), marked = x => /\p{M}/u.test(x); // vowel signs only among words that have them
  const extra = sample([...new Set(taughtWith(w).filter(x => x.sign).map(x => x.sign.char))].filter(c => !own.includes(c) && marked(c) === marked(w.t)), 3);
  return { type: "bank", spell: true, item: w, src: w.de, srcLang: "de", tr: w.tr, answers: [w.t], target: w.t, tiles: shuffle(own.concat(extra)).map((t, id) => ({ id, t })), key: "w:" + w.id };
};
/* ---------- New words (issue #9) ----------
   A word is asked only after it was introduced: a card shows it with its meaning and in a sentence with tappable words.
   A lesson brings in at most newPerLesson(unit) new words: a quarter of the unit's words (mostly 3 or 4),
   each practised WORD_REPEAT times in that lesson. Practice rounds stick to known words. */
const NEW_PER_LESSON = 7, WORD_REPEAT = 3;
const newPerLesson = u => Math.min(NEW_PER_LESSON, Math.ceil(u.words.length / 4));
const seenWords = () => { const c = cs(); return c.seen || (c.seen = {}); };
const wordKnown = w => !!(seenWords()[w.id] || srs()["w:" + w.id]);
function lessonWords(words, n = NEW_PER_LESSON) {
  const fresh = words.filter(w => !wordKnown(w)).slice(0, n);
  return { pool: words.filter(w => wordKnown(w) || fresh.includes(w)), fresh };
}
const knownOr = words => { const k = words.filter(wordKnown); return k.length >= 4 ? k : words; };
// The shortest sentence of the unit that contains the word (also without its article: "l'hôtel" counts for "hôtel"),
// otherwise one from the whole course, its dialogues or stories.
function exampleFor(w, sents) {
  const pad = x => " " + cleanKey(x).replace(/'/g, "' ") + " ";
  // Plurals count too: "cows" for "cow", "chevaux" is too far off.
  // Arabic writes "the", "and", "in", "for" onto the word (الكتاب, وكتاب, للبيت) and the accusative as a final alif.
  const [pre, post] = CODE === "ar" ? ["(?:[وف]?(?:لل|[بلك]?(?:ال)?))", "ا?"] : ["", "(?:s|es|x)?"];
  const matcher = list => {
    const res = [...new Set(list.flatMap(f => [f, bare(f)]).map(f => pad(f).trim()))].filter(Boolean)
      .map(f => new RegExp(" " + pre + f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + post + " "));
    return z => { const t = pad(z.t); return res.some(r => r.test(t)); };
  };
  const more = () => ALL_SENTS.concat(C.dialogs.flatMap(d => d.turns.flatMap(x => [x.p, ...x.a])), C.stories.flatMap(z => z.lines));
  const find = has => { for (const pool of [sents, more()]) { const hits = pool.filter(has); if (hits.length) return hits.reduce((a, b) => b.t.length < a.t.length ? b : a); } return null; };
  // The word itself first; only without such a sentence one with another form ("até logo" for "tchau"), which the card then names.
  const own = find(matcher([w.t]));
  if (own) return own;
  for (const f of w.alt) { const z = find(matcher([f])); if (z) return Object.assign({}, z, { form: f }); }
  return null;
}
const exWords = ex => ex.type === "match" ? ex.pairs : ex.key && ex.key.startsWith("w:") && ex.item ? [ex.item] : [];
// Puts an intro card in front of the first task that needs a word not seen yet.
function withIntros(queue, sents) {
  const out = [], shown = new Set();
  for (const ex of queue) {
    for (const w of exWords(ex)) if (!wordKnown(w) && !shown.has(w.id)) { shown.add(w.id); out.push({ type: "intro", item: w, sent: w.sign ? null : exampleFor(w, sents), key: "w:" + w.id }); }
    out.push(ex);
  }
  return out;
}
const SENT_KINDS = new Set(["bank", "bankRev", "listen", "gap", "typeSent"]);
// Packs with noTyping (dialects without a fixed spelling) never ask to type; their fallbacks pick or build instead.
const TYPE_KINDS = new Set(["type", "typeSent"]);
function generate(kind, p) {
  const order = [kind, ...(FALLBACK[kind] || []), "choice"];
  for (const k of order) {
    if (SENT_KINDS.has(k) && !p.sentences.length) continue;
    if (C.noTyping && TYPE_KINDS.has(k)) continue;
    const ex = GEN[k](p); if (ex) return ex;
  }
  return null;
}
