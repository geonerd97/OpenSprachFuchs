# Farben und Dunkelmodus – Bewertung für Konzept C („Rhythmus“)

Stand: 2026-12-07. Grundlage: Studien und Normen (Quellen am Ende). Wo die Belege schwach oder umstritten sind, steht das dabei.

## 1. Hell oder dunkel?

### Was für hell spricht (dunkle Schrift auf hellem Grund)
- **Positive-Polarity-Vorteil** ist gut belegt. Buchner & Baumgartner (2007): Korrekturlesen gelingt mit dunkler Schrift auf hellem Grund besser, auch bei Dunkelheit im Raum und unabhängig von der Farbkombination.
- Piepenbrock, Mayr, Mund & Buchner (2013): Vorteil bei jüngeren **und** älteren Erwachsenen. Kein Hinweis, dass Ältere dunkle Oberflächen besser lesen.
- Piepenbrock, Mayr & Buchner (2014, *Human Factors*): Vorteil ist bei **kleiner Schrift** besonders groß.
- Piepenbrock, Mayr & Buchner (2014, *Ergonomics*): Mit hellem Grund sind die **Pupillen kleiner** und das Korrekturlesen besser. Erklärung: kleinere Pupille, weniger optische Unschärfe.
- Dobres, Chahine & Reimer (2017): Bei kurzen Blicken war helle Schrift auf dunklem Grund **in dunkler Umgebung am schlechtesten** lesbar. „Dunkelmodus ist nachts besser lesbar“ stimmt also nicht pauschal.
- Einschränkung: Die Effekte stammen aus Laboraufgaben (Korrekturlesen, Wortentscheidung). Für Lernerfolg in einer App gibt es keine direkte Studie.

### Was für dunkel spricht
- **Blendung nachts:** Eine helle Fläche im dunklen Zimmer blendet. Das betrifft Komfort, nicht Lesbarkeit. Belege dafür sind überwiegend Nutzerberichte.
- **Manche Sehbehinderungen:** Legge, Rubin, Pelli & Schleske (1985) untersuchten Leser mit Sehbehinderung; Personen mit trüben Augenmedien (z. B. Katarakt) profitierten dort eher von heller Schrift auf dunklem Grund. Viele Menschen mit Lichtempfindlichkeit (Photophobie, Migräne) bevorzugen dunkle Flächen. Kleine Stichproben, keine Aussage für die Allgemeinheit.
- **Akku:** Dash & Hu (Purdue, MobiSys 2021), sechs Android-Apps auf OLED-Handys:
  - bei 30–50 % Helligkeit nur **3–9 %** weniger Stromverbrauch,
  - bei 100 % Helligkeit **39–47 %** weniger.
  - Helligkeit senken spart mehr als der Modus. Bei LCD-Bildschirmen spart Dunkelmodus praktisch nichts.
- **Vorliebe:** Viele Menschen wollen ihn. Umfragen zu Gründen sind meist Abschlussarbeiten (z. B. Virtanen 2023): Aussehen, gefühlt weniger Augenbelastung, Akku. Keine belastbare Zahl, wie viele es sind.

### Was gegen dunkel spricht
- **Halation bei Astigmatismus** (helle Schrift „strahlt“ auf dunklem Grund): Mechanismus plausibel (weitere Pupille, mehrere Brennpunkte), aber **keine kontrollierte Studie gefunden**. Nur Hinweise von Optikern und Barrierefreiheits-Blogs.
- Gegenmittel, falls doch: kein reines Weiß auf reinem Schwarz. Die geplanten Werte (#ECEAF6 auf #14121F) halten sich daran.

### Empfehlung
- **Hell ist Standard.** Lernen heißt hier viel kurzer Text, oft klein (Wortkacheln, Tipp-Hilfe). Dafür ist die Evidenz eindeutig.
- **Dunkel automatisch** über `prefers-color-scheme`. Wer das System dunkel stellt, hat einen Grund (Nacht, Blendung, Sehbehinderung).
- **Schalter in den Einstellungen:** „System / Hell / Dunkel“. Kostet wenig und hilft den Gruppen oben.
- Akku ist kein Argument für einen dunklen Standard; bei typischer Helligkeit ist der Effekt klein.

## 2. Farbe, Lernen und Motivation

### „Rot verschlechtert Leistung“ – nicht belastbar
- Elliot, Maier, Moller, Friedman & Meinhardt (2007): Rot vor einem Test senkte die Leistung (Erklärung: Rot = Fehler = Vermeidung).
- Gnambs (2020), Metaanalyse über 67 Effektgrößen: Nach Korrektur für Publikationsverzerrung **kein belastbarer Effekt**. Frühe Studien hatten deutlich größere Effekte als spätere. In Teilgruppen (Schüler) teils negative Effekte; das Gesamtbild bleibt schwach.
- Gnambs, Kovacs & Stiglbauer (2020): Schon das Wort „rot“ zu lesen schadet nicht (Replikationen).
- **Folge:** Kein Rot für Fehler, aber nicht wegen eines angeblichen Leistungseffekts. Gründe sind Farbsehschwäche (Rot/Grün, Abschnitt 3) und der Ton: Rot wirkt im Schulkontext wie Korrekturstift. Diesen zweiten Punkt nicht als Studienbefund verkaufen.

### Blau gegen Rot (Mehta & Zhu 2009)
- Befund: Rot hilft bei Detailaufgaben, Blau bei kreativen Aufgaben (Science, n = 69 im ersten Versuch).
- Steele (2014): direkte Replikation mit 263 Personen, **kein Effekt**. Spätere Studien zeigen ein uneinheitliches Bild, abhängig von Aufgabe und Schwierigkeit.
- **Folge:** Blau/Violett als „richtig“ wählen wir wegen Farbsehschwäche und Markenbild, nicht wegen eines Leistungseffekts.

### Farbe als Code für Gedächtnis und Aufmerksamkeit
- Dzulkifli & Mustafar (2013), narrative Übersicht: Farbe lenkt Aufmerksamkeit und kann Behalten unterstützen, vor allem wenn sie **bedeutungstragend** ist. Keine Metaanalyse, Studien sehr verschieden.
- **Folge:** Farbe sparsam und **immer mit fester Bedeutung** einsetzen: Violett = Aktion/richtig, Orange = Achtung/falsch, Limette = Hervorhebung, Violett-Skala = Wortstärke. Keine dekorativen Zusatzfarben, die mit diesen Bedeutungen konkurrieren.

### Sättigung, Erregung, Verspieltheit
- Gesättigte Farben wirken lebhafter und erregender; das ist in der Farbpsychologie gut beschrieben, für Lernen aber nicht als Vorteil belegt.
- Praktisch: Kräftige Farben nur für kleine Flächen (Knöpfe, Fuchs, Serie), große Flächen ruhig (#F4F3FA). So bleibt es verspielt, ohne beim Lesen zu stören.
- Abgrenzung zu Duolingo gelingt über Violett + Limette statt Grün + Rot.

## 3. Barrierefreiheit

### Farbsehschwäche
- Rot-Grün-Schwäche: etwa **8 % der Männer** und **0,4 % der Frauen** europäischer Herkunft (Birch 2012; andere Erhebungen nennen bis 0,5 % bei Frauen). Bei ostasiatischer Herkunft 4–6,5 % der Männer.
- Bei 1.000 Nutzern also grob 40 mit Problemen bei Rot/Grün.
- WCAG 2.2, Kriterium 1.4.1: Information **nicht allein über Farbe**.
- **Folge:** Richtig = Blau/Violett + Häkchen + Text („Richtig!“). Falsch = Orange + Kreuz/Hinweis-Symbol + Text mit Erklärung. Blau/Orange bleibt für alle häufigen Formen der Farbsehschwäche unterscheidbar.

### Kontrast (WCAG 2.2)
- 1.4.3: Text mindestens **4,5:1**, große Schrift (ab 24 px oder 18,66 px fett) **3:1**.
- 1.4.11: Bedienelemente und wichtige Grafiken **3:1** gegen die Umgebung.
- Berechnet nach der WCAG-Formel (relative Leuchtdichte, sRGB):

| Paar (Vordergrund auf Hintergrund) | Verhältnis | Text 4,5 | Groß/UI 3,0 |
|---|---:|:-:|:-:|
| **Hell** | | | |
| Tinte #17142B auf Hintergrund #F4F3FA | 16,26 | ✔ | ✔ |
| Tinte #17142B auf Fläche #FFFFFF | 17,93 | ✔ | ✔ |
| Nebentext #5D5874 auf #F4F3FA | 6,12 | ✔ | ✔ |
| Nebentext #5D5874 auf #FFFFFF | 6,74 | ✔ | ✔ |
| Violett #5A3FE0 auf #FFFFFF | 6,52 | ✔ | ✔ |
| Violett #5A3FE0 auf #F4F3FA | 5,91 | ✔ | ✔ |
| Weiß auf Violett #5A3FE0 (Knopf) | 6,52 | ✔ | ✔ |
| Tinte #17142B auf Limette #D4F37E | 14,45 | ✔ | ✔ |
| Limette #D4F37E auf #FFFFFF | 1,24 | ✘ | ✘ |
| Limette #D4F37E auf #F4F3FA | 1,13 | ✘ | ✘ |
| Orange #C2410C auf #FFFFFF | 5,18 | ✔ | ✔ |
| Orange #C2410C auf #F4F3FA | 4,70 | ✔ | ✔ |
| Weiß auf Orange #C2410C | 5,18 | ✔ | ✔ |
| Fuchs #E2671B auf #FFFFFF | 3,39 | ✘ | ✔ |
| Fuchs #E2671B auf #F4F3FA | 3,08 | ✘ | ✔ |
| Weiß auf Fuchs #E2671B | 3,39 | ✘ | ✔ |
| Tinte #17142B auf Fuchs #E2671B | 5,28 | ✔ | ✔ |
| Skala 1 #ECE9FB auf #FFFFFF | 1,19 | – | ✘ |
| Skala 2 #CFC6F7 auf #FFFFFF | 1,61 | – | ✘ |
| Skala 3 #A898EF auf #FFFFFF | 2,50 | – | ✘ |
| Skala 4 #7A62E6 auf #FFFFFF | 4,45 | ✘ | ✔ |
| Skala 5 #4B2FC9 auf #FFFFFF | 8,24 | ✔ | ✔ |
| Skala 6 #2A1784 auf #FFFFFF | 13,51 | ✔ | ✔ |
| Tinte auf Skala 1 / 2 / 3 | 15,04 / 11,16 / 7,17 | ✔ | ✔ |
| Tinte auf Skala 4 #7A62E6 | 4,03 | ✘ | ✔ |
| Weiß auf Skala 4 / 5 / 6 | 4,45 / 8,24 / 13,51 | ✘ / ✔ / ✔ | ✔ |
| Nachbarstufen der Skala untereinander | 1,35–1,85 | – | ✘ |
| **Dunkel** | | | |
| Tinte #ECEAF6 auf #14121F | 15,55 | ✔ | ✔ |
| Tinte #ECEAF6 auf Fläche #1E1B2E | 14,12 | ✔ | ✔ |
| Violett #8C7BFF auf #14121F | 5,63 | ✔ | ✔ |
| Violett #8C7BFF auf #1E1B2E | 5,11 | ✔ | ✔ |
| Weiß auf Violett #8C7BFF (Knopf) | 3,29 | ✘ | ✔ |
| #14121F auf Violett #8C7BFF (Knopf) | 5,63 | ✔ | ✔ |
| Limette #D4F37E auf #14121F / #1E1B2E | 14,89 / 13,52 | ✔ | ✔ |
| #14121F auf Limette | 14,89 | ✔ | ✔ |
| Orange #C2410C auf #1E1B2E | 3,24 | ✘ | ✔ |
| Fuchs #E2671B auf #1E1B2E | 4,95 | ✔ | ✔ |
| Skala 6 #2A1784 auf #1E1B2E | 1,24 | – | ✘ |

### Was zu ändern ist
- **Limette** nur als Fläche hinter dunkler Schrift (wie geplant). Als Rand, Symbol oder Text auf Hell unbrauchbar. Ein Limette-Chip auf Weiß braucht die dunkle Schrift als Erkennungsmerkmal oder einen Rand in Tinte.
- **Fuchs-Orange #E2671B** nur für Fuchs, Flamme, große Zahlen (Serie) und Symbole. Für kleinen Text in Orange **#B5530F** (4,99 auf Weiß, 4,53 auf #F4F3FA). Auf Fuchs-Flächen Tinte statt Weiß.
- **Orange „falsch“ im Dunkelmodus:** #C2410C reicht dort nicht. Ersatz **#FB923C** (7,41 auf #1E1B2E, 8,17 auf #14121F).
- **„Richtig“-Blau** (noch offen): hell **#2563EB** (5,17 auf Weiß, 4,69 auf #F4F3FA), dunkel **#60A5FA** (6,60 auf #1E1B2E). #2563EB auf dunkler Fläche nur 3,25.
- **Knöpfe im Dunkelmodus:** Violett #8C7BFF mit dunkler Schrift #14121F, nicht Weiß.
- **Nebentext dunkel** (noch offen): **#A7A2BD** (6,83 auf #1E1B2E, 7,52 auf #14121F).
- **Gedächtnisraster:** Benachbarte Stufen unterscheiden sich nur 1,35–1,85:1, die hellen Stufen verschwinden auf Weiß. Das Raster darf die Stärke daher nicht nur über Farbe zeigen:
  - zusätzlich Füllstand, Punkte oder Zahl 0–5 je Kachel,
  - Kachelrand in #CFC6F7 oder Tinte mit niedriger Deckkraft,
  - Schrift: Tinte auf Stufe 1–3, Weiß auf Stufe 5–6,
  - Stufe 4 auf **#6C54E6** abdunkeln (Weiß darauf 5,19); Tinte darauf (4,03) geht nur bei großer Schrift.
- **Skala im Dunkelmodus umdrehen:** stark = hell (#CFC6F7/#ECE9FB), schwach = dunkel. Sonst ist die stärkste Stufe auf #1E1B2E unsichtbar (1,24). Werte danach neu prüfen.

## 4. Spielmechanik: Serie, Belohnung, Verlustangst

- **Gamification allgemein:** Sailer & Homner (2020), Metaanalyse: kleine positive Effekte auf Lernen (g = 0,49), Motivation (g = 0,36) und Verhalten. Nur der Effekt auf Lernen hielt in methodisch strengen Studien; Motivations- und Verhaltenseffekte waren instabil.
- **Serien wirken:** Silverman & Barasch (2023), sieben Studien, eine davon mit einer Sprachlern-App: Eine intakte, angezeigte Serie steigert das Weitermachen. Eine **gerissene** Serie senkt es deutlich, unabhängig vom tatsächlichen Verhalten. Abgeschwächt, wenn man sie „reparieren“ kann; verstärkt, wenn man sich selbst die Schuld gibt. Ein Teil der Personen nahm Unangenehmes in Kauf, nur um die Serie zu retten.
- **Verlustangst:** Das ist der Mechanismus hinter „Serien-Stress“. Belege für echte Belastung (Angst, Schlafprobleme) bei Lern-Apps: **kaum Studien**, überwiegend Berichte und Presse. Ehrlich: plausibel, aber nicht gemessen.
- **Belohnungen und innere Motivation:** Deci, Koestner & Ryan (1999), Metaanalyse über 128 Studien: Erwartete, an Tätigkeit oder Leistung geknüpfte Belohnungen senken die freiwillige Beschäftigung (d = −0,28 bis −0,40). Der Befund war umstritten (Cameron & Pierce), gilt aber für erwartete materielle Belohnungen als robust. Für Edelsteine in Apps nicht direkt untersucht.
- **Wochenziel mit Ruhetagen:** Sharif & Shu (2017): Ziele mit eingebautem „Notfall-Puffer“ (z. B. 5 von 7 Tagen, 2 Joker) werden lieber gewählt und eher durchgehalten als starre Tagesziele. Folgestudie (2021): Nach einem verpassten Teilziel macht man mit Puffer eher weiter. Eine Replikation im Ernährungsbereich (Abschlussarbeit) fand keinen Effekt. Evidenz: mittel, Marketing-/Verhaltensforschung, nicht Lern-Apps.
- **Folge:** Wochenserie mit Ruhetagen passt zur Evidenz: weniger „gerissene Serien“, mehr Reparaturmöglichkeit, weniger Druck. Einen Abbruch nicht groß in Rot/Orange zeigen, sondern den nächsten Schritt.

## 5. Entscheidungen für OpenSprachFuchs

- **Hell als Standard**, Dunkel automatisch über `prefers-color-scheme`, Schalter „System / Hell / Dunkel“ in den Einstellungen (in `st`, wird mit dem Spielstand gesichert).
- **Kein Rot, kein Grün für richtig/falsch.** Richtig = Blau/Violett (#2563EB hell, #60A5FA dunkel), falsch = Orange (#C2410C hell, #FB923C dunkel), **immer mit Symbol und Text**, bei Fehlern mit kurzer Erklärung.
- **Begründung ehrlich halten:** Farbsehschwäche und Ton, nicht „Rot macht dümmer“ (nicht repliziert).
- **Kontrast ≥ 4,5:1 für allen Text**, ≥ 3:1 für Bedienelemente; neue Farbpaare vor dem Einbau mit dem WCAG-Rechner prüfen (am besten als Test in `test/`).
- **Fuchs-Orange #E2671B nur groß** (Fuchs, Flamme, Seriennummer); kleiner orangefarbener Text in #B5530F. **Limette nur als Fläche** hinter Tinte.
- **Dunkle Knöpfe:** Violett #8C7BFF mit dunkler Schrift.
- **Gedächtnisraster nie nur über Farbe:** Stufe zusätzlich als Füllstand/Punkte; Stufe 4 auf #6C54E6; Skala im Dunkelmodus umkehren.
- **Wochenserie mit Ruhetagen** statt Tageszwang; gerissene Serie nicht hervorheben, Reparatur anbieten; Belohnungen klein halten, Lernfortschritt sichtbar machen.

## Quellen

- Buchner, A. & Baumgartner, N. (2007). Text–background polarity affects performance irrespective of ambient illumination and colour contrast. *Ergonomics*, 50(7), 1036–1063. Zusammenfassung: https://peeref.com/works/67831424
- Piepenbrock, C., Mayr, S., Mund, I. & Buchner, A. (2013). Positive display polarity is advantageous for both younger and older adults. *Ergonomics*, 56(7). https://doi.org/10.1080/00140139.2013.790485
- Piepenbrock, C., Mayr, S. & Buchner, A. (2014). Positive display polarity is particularly advantageous for small character sizes: Implications for display design. *Human Factors*, 56(5). https://doi.org/10.1177/0018720813515509 (DOI nicht online gegengeprüft)
- Piepenbrock, C., Mayr, S. & Buchner, A. (2014). Smaller pupil size and better proofreading performance with positive than with negative polarity displays. *Ergonomics*, 57(11). https://doi.org/10.1080/00140139.2014.948496
- Dobres, J., Chahine, N. & Reimer, B. (2017). Effects of ambient illumination, contrast polarity, and letter size on text legibility under glance-like reading. *Applied Ergonomics*, 60, 68–73. https://pubmed.ncbi.nlm.nih.gov/28166901/
- Legge, G. E., Rubin, G. S., Pelli, D. G. & Schleske, M. M. (1985). Psychophysics of reading II. Low vision. *Vision Research*, 25(2). https://legge.dl8.umn.edu/sites/legge.psych.umn.edu/files/2020-08/Psychophysics%20of%20Reading%20II%20Low%20Vision%20Legge%20Rubin%20Pelli%20Schleske%201985.pdf
- Dash, P. & Hu, Y. C. (2021). How much battery does dark mode save? An accurate OLED display power profiler for modern smartphones. *MobiSys '21*, 323–335. https://doi.org/10.1145/3458864.3467682 – Pressemitteilung: https://www.purdue.edu/newsroom/releases/2021/Q3/dark-mode-may-not-save-your-phones-battery-life-as-much-as-you-think,-but-there-are-a-few-silver-linings.html
- Virtanen, J. (2023). Dark Mode Preferences: Exploring User Motivations in Interface Theme Selection. Masterarbeit, Universität Turku. https://research.utu.fi/converis/portal/detail/Publication/456851718
- Elliot, A. J., Maier, M. A., Moller, A. C., Friedman, R. & Meinhardt, J. (2007). Color and psychological functioning: The effect of red on performance attainment. *Journal of Experimental Psychology: General*, 136(1), 154–168. https://doi.org/10.1037/0096-3445.136.1.154
- Gnambs, T. (2020). Limited evidence for the effect of red color on cognitive performance: A meta-analysis. *Psychonomic Bulletin & Review*, 27, 1374–1382. https://pmc.ncbi.nlm.nih.gov/articles/PMC7704521/
- Gnambs, T., Kovacs, C. & Stiglbauer, B. (2020). Processing the word red and intellectual performance: Four replication attempts. *Collabra: Psychology*. https://pure.fh-ooe.at/en/publications/processing-the-word-red-and-intellectual-performance-four-replica/
- Mehta, R. & Zhu, R. (2009). Blue or red? Exploring the effect of color on cognitive task performances. *Science*, 323, 1226–1229. https://pubmed.ncbi.nlm.nih.gov/19197022/
- Steele, K. M. (2014). Failure to replicate the Mehta and Zhu (2009) color-priming effect on anagram solution times. *Psychonomic Bulletin & Review*, 21, 771–776. https://doi.org/10.3758/s13423-013-0548-3
- Dzulkifli, M. A. & Mustafar, M. F. (2013). The influence of colour on memory performance: A review. *Malaysian Journal of Medical Sciences*, 20(2), 3–9. https://pmc.ncbi.nlm.nih.gov/articles/PMC3743993/
- Birch, J. (2012). Worldwide prevalence of red-green color deficiency. *JOSA A*, 29(3), 313–320. https://pubmed.ncbi.nlm.nih.gov/22472762/
- W3C (2023). Web Content Accessibility Guidelines (WCAG) 2.2. https://www.w3.org/TR/WCAG22/ (1.4.1 Use of Color, 1.4.3 Contrast Minimum, 1.4.11 Non-text Contrast; Formel: https://www.w3.org/TR/WCAG22/#dfn-relative-luminance)
- Sailer, M. & Homner, L. (2020). The gamification of learning: A meta-analysis. *Educational Psychology Review*, 32, 77–112. https://doi.org/10.1007/s10648-019-09498-w
- Silverman, J. & Barasch, A. (2023). On or off track: How (broken) streaks affect consumer decisions. *Journal of Consumer Research*, 49(6), 1095–1117. https://doi.org/10.1093/jcr/ucac029
- Deci, E. L., Koestner, R. & Ryan, R. M. (1999). A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. *Psychological Bulletin*, 125(6), 627–668. https://pubmed.ncbi.nlm.nih.gov/10589297/
- Sharif, M. A. & Shu, S. B. (2017). The benefits of emergency reserves: Greater preference and persistence for goals that have slack with a cost. *Journal of Marketing Research*, 54(3), 495–509. https://doi.org/10.1509/jmr.15.0231
- Sharif, M. A. & Shu, S. B. (2021). Nudging persistence after failure through emergency reserves. *Organizational Behavior and Human Decision Processes*, 163, 17–29. https://chibe.upenn.edu/publications/nudging-persistence-after-failure-through-emergency-reserves/

## 6. Wald-Palette (2026-12, Design „Waldpfad“)

Mit dem Wald-Design wechselt die Akzentfarbe von Violett zu Waldgrün; Holz für die Schilder der Einheiten, Orange für die aktuelle Lektion. Die Bedeutungen aus Abschnitt 2 und 3 bleiben: **richtig = Blau, falsch = Orange, immer mit Symbol und Text.** Grün ist hier nur Marken- und Knopffarbe, kein Signal für „richtig“, damit Rot/Grün-Schwäche keine Rolle spielt. Die Bäume färben sich je Einheit (grün, hellgrün, gelb, braun, verschneit); die Farbe ist Schmuck, der Stand steht immer zusätzlich als Zahl („4 von 10 Lektionen“) und als Form (Samen, Setzling, Baum).

| Paar | Kontrast | AA Text | AA groß/UI |
|---|---|---|---|
| Text #1F2A1C auf Grund #EEF3E6 | 13,23 | ✔ | ✔ |
| Text #4E5B47 auf #FFFFFF | 7,21 | ✔ | ✔ |
| Text #4E5B47 auf Grund #EEF3E6 | 6,39 | ✔ | ✔ |
| Waldgrün #2F5D3A auf #FFFFFF | 7,64 | ✔ | ✔ |
| Weiß auf Waldgrün #2F5D3A (Knopf) | 7,64 | ✔ | ✔ |
| Schild: #FFF4E2 auf Holz #7A4E2D | 6,53 | ✔ | ✔ |
| Schild klein: #F2D9B6 auf Holz #7A4E2D | 5,20 | ✔ | ✔ |
| Aktuelle Lektion: Ring #B4500E auf #FFFFFF | 5,13 | ✔ | ✔ |
| Dunkel: Text #E6EEE0 auf #121C17 | 14,67 | ✔ | ✔ |
| Dunkel: #A9B8A0 auf #1D2A23 | 7,14 | ✔ | ✔ |
| Dunkel: Grün #7FB86A auf #121C17 | 7,45 | ✔ | ✔ |
| Dunkel: #10200F auf Grün #7FB86A (Knopf) | 7,26 | ✔ | ✔ |
| Dunkel: Schild #FFF4E2 auf Holz #4A3220 | 10,91 | ✔ | ✔ |
| Dunkel: #E2C9A6 auf Holz #4A3220 | 7,43 | ✔ | ✔ |
| Dunkel: Ring #E07A2E auf #1D2A23 | 4,97 | ✔ | ✔ |

Im Dunkelmodus sind Knöpfe hellgrün mit dunkler Schrift (wie vorher beim Violett), die Bäume behalten ihre Farben, der Weg wird dunkel („Nachtwald“).

## 7. Waldlicht (2027-01, Version 0.4.0)

Alle Farben, Radien und Schriftgrößen stehen in `app/theme.css`. Die Bedeutungen bleiben: richtig = Blau mit Haken, falsch = Orange mit Kreuz, auch direkt an der Antwort. Der eine Hauptknopf je Ansicht ist ein heller Orange-Verlauf mit dunkler Schrift, alle anderen Knöpfe sind neutral. Das „Waldband“ (Tanne, Blatt, Sonne) zeigt Fortschritt; der Stand steht immer auch als Zahl oder Symbol da. Text auf der Landschaft liegt auf den dunklen vorderen Hügeln und einem dunklen Verlauf.

| Paar | Kontrast | AA Text | AA groß/UI |
|---|---|---|---|
| Hauptknopf: #2B1606 auf #FF8A2B (dunkles Ende) | 7,31 | ✔ | ✔ |
| Landschaft: #FFF7E8 auf Hügel #35703F | 5,57 | ✔ | ✔ |
| Landschaft klein: #F0E8D2 auf Hügel #1E4A2E | 8,28 | ✔ | ✔ |
| Herz-Knopf: #FFFFFF auf #D93A40 | 4,54 | ✔ | ✔ |
| Richtig: #1D4ED8 auf #E1EBFE | 5,59 | ✔ | ✔ |
| Falsch: #9A3412 auf #FDE9DC | 6,22 | ✔ | ✔ |
| Gewählt: #FFFFFF auf #2F5D3A | 7,64 | ✔ | ✔ |
| Dunkel: #F1F3E4 auf #0E1712 | 16,24 | ✔ | ✔ |
| Dunkel: #A9B8A0 auf #1A2720 | 7,42 | ✔ | ✔ |
| Dunkel: #A6D36B auf #1A2720 | 8,97 | ✔ | ✔ |
| Dunkel: Herz-Knopf #10200F auf #F2666B | 5,58 | ✔ | ✔ |
| Dunkel richtig: #93C5FD auf #172A4A | 7,94 | ✔ | ✔ |
| Dunkel falsch: #FDBA74 auf #3D2418 | 8,51 | ✔ | ✔ |
