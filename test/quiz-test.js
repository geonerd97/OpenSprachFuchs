// Knowledge packs (pack format 4, app/js/quiz.js): the checks of tools/packs.mjs, every lesson of every installed
// knowledge pack, the refresh mode, the mock exam, and that languages and badges are not mixed up with them.
// Run: node test/quiz-test.js   (exit code 1 on errors)
const path = require("path");
const { loadGame, ROOT } = require("./harness");
let errors = 0, count = 0;
const ok = (c, ...a) => { if (!c) { errors++; console.log("FEHLER", ...a); } };
const clone = x => JSON.parse(JSON.stringify(x));

const PIC = "data:image/png;base64,iVBORw0KGgo=";
const q = (u, n, extra = {}) => Object.assign({ id: `${u}.q${String(n).padStart(3, "0")}`, no: n, q: `Frage ${n}?`, a: [`richtig ${n}`, `b ${n}`, `c ${n}`, `d ${n}`], card: `${u}.k01` }, extra);
const card = (u, n) => ({ id: `${u}.k0${n}`, title: `Karte ${n}`, text: "Text.", points: ["Punkt"], checks: [{ id: `${u}.k0${n}.1`, q: `Check ${n}?`, a: ["ja", "nein"], why: "Darum." }, { id: `${u}.k0${n}.2`, q: `Noch ein Check ${n}?`, a: ["x", "y", "z"] }] });
const sample = () => ({ format: 4, kind: "knowledge", code: "xq", name: "Testschein", short: "TS", voice: "de-DE", group: "knowledge", color: "#123456", note: "Test", source: "Testquelle",
  stages: { s1: "Teil 1", s2: "Teil 2" }, exams: [{ id: "x", name: "Prüfung", parts: [{ from: 1, to: 12, n: 5 }, { from: 13, to: 24, n: 5 }], pass: 8 },
    { id: "y", name: "Prüfung in Teilen", parts: [{ name: "Basisfragen", from: 1, to: 12, n: 4, pass: 3 }, { name: "Rest", from: 13, to: 24, n: 6, pass: 4 }] }],
  units: [1, 2].map(k => ({ id: `u${k}`, title: `Einheit ${k}`, level: `s${k}`, colors: ["#123456", "#654321"], desc: "Text", cards: [1, 2, 3, 4, 5].map(n => card(`u${k}`, n)),
    questions: Array.from({ length: 12 }, (_, i) => q(`u${k}`, (k - 1) * 12 + i + 1, i === 1 ? { q: "Ton (⟦a|kurzer Ton⟧)?", pic: ["a", "a"] } : i ? {} : { pic: "a" })) })), pics: { a: PIC } });

/** Plays the running round; right(ex) decides per task. */
function play(g, right = () => true) {
  for (let guard = 0; g.view === "lesson" && guard < 300; guard++) {
    const ex = g.L.cur; count++;
    ok(!/undefined|\[object/.test(g.lessonHTML()), "Aufgabe zeigt undefined", ex.key);
    if (!g.L.checked) {
      const exam = g.L.kind === "exam";
      ok(!g.answerReady(), "Prüfen ohne Auswahl möglich", ex.key);
      g.L.sel = right(ex) ? ex.ans : (ex.ans + 1) % ex.opts.length;
      ok(ex.opts[ex.ans] === ex.target, "Falsche Option als richtig markiert", ex.key);
      g.check(false);
      if (exam) continue;
      ok(!/undefined|\[object/.test(g.lessonHTML()), "Rückmeldung zeigt undefined", ex.key);
    }
    g.cont();
  }
}

(async () => {
  const P = await import("file://" + path.join(ROOT, "tools", "packs.mjs"));
  const errs = p => P.checkPack(p, p.code + ".json").errors;
  ok(!errs(sample()).length, "Wissenspaket abgelehnt", errs(sample()));
  ok(JSON.stringify(JSON.parse(P.formatPack(sample()))) === JSON.stringify(sample()), "formatPack verändert ein Wissenspaket");
  const entry = P.indexEntry(sample(), "x");
  ok(entry.words === 24 && P.makeIndex([entry]).packs2.length === 1, "Index-Eintrag falsch", entry);
  ok(!P.bundled([sample()], false).length, "Wissenspaket steckt in der APK");
  const broken = [
    ["Format 3", p => { p.format = 3; }, "format"], ["ohne Quelle", p => { delete p.source; }, "source"], ["drei Antworten", p => { p.units[0].questions[0].a.pop(); }, "Antworten"],
    ["gleiche Antworten", p => { p.units[0].questions[0].a[1] = p.units[0].questions[0].a[0]; }, "gleiche"], ["Karte fehlt", p => { p.units[0].questions[0].card = "u2.k01"; }, "card"],
    ["Bild fehlt", p => { p.pics = {}; }, "Bild"], ["Bild von außen", p => { p.pics.a = "https://example.org/a.png"; }, "data:"], ["doppelte Nummer", p => { p.units[1].questions[0].no = 1; }, "doppelt"],
    ["Karte ohne Frage", p => { p.units[0].cards[0].checks = []; }, "Verständnisfrage"], ["Bild im Text fehlt", p => { p.units[0].questions[2].a[1] = "⟦zz⟧"; }, "Bild zz"], ["Prüfungsteil ohne pass", p => { delete p.exams[1].parts[0].pass; }, "pass"], ["Prüfung zu groß", p => { p.exams[0].parts[0].n = 13; }, "zu wenig"],
  ];
  for (const [name, change, word] of broken) { const p = sample(); change(p); ok(errs(p).some(e => e.includes(word)), "Fehler nicht erkannt:", name, errs(p)); }

  const g = loadGame();
  ok(g.installPack(JSON.stringify(sample()), "x"), "Wissenspaket lässt sich nicht installieren");
  g.st.settings.hearts = false;
  const open = code => { g.st.courses[code] = { progress: {}, mistakes: [], lessonsV: 3 }; g.st.course = code; g.setCourse(code); g.ui.level = null; g.ui.tab = "path"; g.view = "home"; };
  for (const code of Object.keys(g.COURSES).filter(c => g.COURSES[c].quiz)) {
    open(code);
    ok(/data-act="quizmode" data-v="refresh"/.test(g.homeHTML()), "Frage nach der Lernart fehlt", code);
    g.setQuizMode("learn");
    g.UNITS().forEach((u, i) => {
      ok(g.unitUnlocked(i), "Einheit bleibt gesperrt", code, u.id);
      const asked = new Set();
      for (let li = 0; li < g.lessonsOf(u); li++) {
        g.startLesson(i, li);
        for (const ex of [g.L.cur, ...g.L.queue]) if (ex.official) asked.add(ex.item.id);
        play(g); ok(g.view === "result", "Lektion endet nicht", code, u.id, li);
        ok(!/undefined/.test(g.resultHTML()), "Ergebnis zeigt undefined", code, u.id, li);
      }
      ok(asked.size === u.questions.length, "Nicht alle Prüfungsfragen am Ende der Einheit", code, u.id, asked.size);
      ok(g.unitComplete(i), "Einheit nicht abgeschlossen", code, u.id);
      g.view = "home"; ok(!/undefined/.test(g.homeHTML()), "Lernweg zeigt undefined", code);
    });
    for (const x of g.C.exams) {
      g.startExam(x.id); ok(g.L.queue.length + 1 === x.parts.reduce((a, p) => a + p.n, 0), "Falsche Zahl Prüfungsfragen", code);
      play(g); ok(g.result.exam && g.result.exam.passed, "Fehlerfreie Probeprüfung nicht bestanden", code);
      let wrong = 0; const total = x.parts.reduce((a, p) => a + p.n, 0);
      g.startExam(x.id); 
      // One mistake too many, all of them in the last part.
      const last = x.parts[x.parts.length - 1], allow = x.pass ? total - x.pass + 1 : last.n - last.pass + 1;
      play(g, ex => !(ex.no >= last.from && ex.no <= last.to && wrong < allow && ++wrong));
      ok(!g.result.exam.passed && g.result.exam.wrong.length === allow, "Probeprüfung fälschlich bestanden", code);
      ok(!/undefined/.test(g.resultHTML()), "Prüfungsergebnis zeigt undefined", code);
    }
    for (const tab of ["path", "practice", "profile"]) { g.ui.tab = tab; g.view = "home"; ok(!/undefined|Vokabel|Einstufungstest/.test(g.homeHTML()), "Sprach-Texte im Wissenskurs", code, tab); }
    g.ui.tab = "path"; g.UNITS().forEach((u, i) => { for (const [m, k] of [["words", "wu"], ["quizcards", "qu"]]) { g.ui.modal = m; g.ui[k] = i; ok(!/undefined/.test(g.modalHTML()), "Dialog zeigt undefined", code, m, u.id); } }); g.ui.modal = null;
    ok(!g.isLanguage(code) && g.isLanguage("en"), "Sprache und Wissen verwechselt", code);
  }

  // Refresh mode: everything open, a question known at once is sure, a wrong one comes first again; the path stays as it was.
  open("xq"); g.setQuizMode("refresh");
  ok(g.unitUnlocked(1), "Auffrischen: Einheit gesperrt");
  ok(/Auffrischen starten/.test(g.homeHTML()) && !/class="path"/.test(g.homeHTML()), "Auffrischen zeigt den Lernweg");
  g.startTraining(false);
  const bad = g.L.cur.key; let first = true;
  play(g, ex => { const r = !(first && ex.key === bad); if (ex.key === bad) first = false; return r; });
  ok(Object.values(g.srs()).filter(e => e.box === 3).length === 14, "Gewusste Fragen gelten nicht als sicher");
  ok(g.srs()[bad].box === 1, "Falsche Frage gilt als sicher", g.srs()[bad]);
  ok(!Object.keys(g.cs().progress).length, "Auffrischen verändert den Lernweg");
  g.cs().last = Date.now() - 60 * 864e5; g.cs().progress = { u1: 2 };
  ok(!g.applyDecay().some(n => n.code === "xq"), "Rückstufung beim Auffrischen");
  g.setQuizMode("learn"); ok(!g.unitUnlocked(1) && g.done("u1") === 2, "Zurück zum Lernen verliert den Stand");
  ok(!g.applyDecay().some(n => n.code === "xq"), "Rückstufung für die Zeit des Auffrischens");
  // The newer choice wins when two devices are merged, in both directions.
  const a = clone(g.st), b = clone(g.st); a.savedAt = 1; b.savedAt = 2; a.courses.xq.mode = "refresh"; b.courses.xq.mode = "learn";
  ok(g.mergeSaves(a, b).courses.xq.mode === "learn" && g.mergeSaves(clone(b), Object.assign(clone(a), { savedAt: 3 })).courses.xq.mode === "refresh", "Lernart geht beim Zusammenführen verloren");

  // A game with only a knowledge pack earns no language badges.
  const only = loadGame({}, { packs: false, store: { "opensprachfuchs-state": JSON.stringify({ onboarded: true }) } });
  only.installPack(JSON.stringify(sample()), "x");
  ok(!["a1", "polyglot", "words50"].some(id => only.BADGES.find(x => x.id === id).test()), "Sprach-Abzeichen durch Wissenspaket");
  ok(only.quizPic("a") === "" || /<img src="data:image\/png/.test(only.quizPic("a")), "Bild falsch");
  only.setCourse("xq");
  ok(/^Ton \(<img class="qinline" src="data:image\/png;base64,[^"]+" alt="kurzer Ton">\)$/.test(only.quizText("Ton (⟦a|kurzer Ton⟧)")), "Bild im Text falsch", only.quizText("Ton (⟦a|kurzer Ton⟧)"));
  ok(!/onerror="/.test(only.quizText('⟦a|x" onerror="1⟧')) && only.quizPlain("a ⟦a|kurz⟧") === "a (kurz)", "Beschreibung im Text falsch");
  only.C.pics.evil = 'x" onerror="alert(1)'; ok(only.quizPic("evil") === "", "Bild ohne Prüfung übernommen");
  console.log(`${count} Schritte in Wissenspaketen, ${errors} Fehler`);
  process.exit(errors ? 1 : 0);
})();
