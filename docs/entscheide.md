# Entscheide

Regel mit Begründung. Neue Einträge unten anfügen, mit Datum.

## 19. Nov. 26

1. **Schreibweise der Marke ist «Sie&Er Dessous».** So steht sie im Logo, im Seitentitel und im Firmennamen. Die Schreibweise «SIE & ER» aus dem Briefing gilt nicht.
2. **Kein Formular. Kontakt nur über Telefon und Mail.** Entspricht dem Betrieb, und es fallen Datenbank, Mail-Automatisierung und der zugehörige Teil der Datenschutzerklärung weg. Folge: Telefon und Mail müssen auf jeder Seite mit einem Griff erreichbar sein, auf dem Handy als antippbare Verweise.
3. **Kein Warenkorb, kein Shop.** Die Seite ist Markenauftritt und führt in den Laden.
4. **Kein vorgeschalteter Dienst, Stand heute.** Folge: keine eigenen Sicherheitskopfzeilen, keine Messung ausser der Suchkonsole, Weiterleitungen als HTML-Seiten. Wird vor dem Umhängen der Domain nochmals bestätigt, weil es danach nur mit Aufwand zu ändern ist.
5. **Zwei Bildquellen mit getrennten Aufgaben.** Stillleben der Hersteller (Produkt auf Stoff, ohne Modell) tragen Material, Sortiment und Marken. Eigene Aufnahmen tragen Laden, Team und Beratung, denn nur sie unterscheiden die Seite von anderen Händlern derselben Marken. Herstellerbilder nur mit geklärtem Recht, Saison und Ablaufdatum im Inventar; Varianten ohne eingesetztes Markenlogo bevorzugen; Druckdaten (CMYK) vor der Verwendung nach sRGB wandeln.
6. **Unterbau gemäss Playbook:** Astro statisch, GitHub Pages, Inhalte als geprüfte Daten, Qualitätstore bei jedem Push. Ohne Supabase.
7. **Hauptadresse bleibt mit `www`,** weil die alte Seite so indexiert ist.
8. **Geführte Marken (im Laden bestätigt):** Marie Jo, Mey, Anita, Hanro, Dacapo, Simone Pérèle, Short Stories, Hom, Zeybra, Lidea, LingaDore, Keine Schwester, Olaf Benz. Quelle für die Seite ist `inhalt/marken.json`. Die alte Seite `/marken` ist damit überholt (Prima Donna, Felina, L'aventure, Naturana, Moya Kala und Anita Care entfallen).
9. **Repository `nbrivio/sieunder`, öffentlich.** GitHub Pages ist im kostenlosen Konto nur für öffentliche Repositorys verfügbar. Folge: Rohbilder, Herstellerbilder ohne geklärtes Recht und Arbeitsunterlagen bleiben lokal (`.gitignore`). Ins Repository kommen nur Bilder, die auch auf der Seite erscheinen dürfen.
10. **Domain und Postfach liegen bei Hostpoint** und bleiben dort.

## 20. Nov. 26

11. **Gestaltungsrichtung: Gefühl vor Produkt.** Die Seite verkauft einen Zustand, kein Sortiment. Tragende Mittel: grosse ruhige Sätze, Bilder die am Satz vorbeiziehen, Worte die beim Scrollen scharf werden, ein Kopfbild das sich zur Karte zusammenzieht, eine schwebende Leiste. Vorbild für die Haltung ist sereinwealth.com.
12. **Typografie: Newsreader für Titel und Sätze, Schibsted Grotesk für Text.** Beide von der eigenen Adresse ausgeliefert. Farben aus den Bildern: Salbeipapier, Tinte, Koralle, Espresso, Rose.
13. **Keine 3D-Objekte, keine Lupe, kein Vorhang.** Geprüft und verworfen: Ein nachgebauter BH oder Verschluss transportiert kein Gefühl, die Lupe ist Spielerei, der Vorhang überzeugte nur halb.
14. **Marken stehen früh**, direkt nach dem ersten Satz.
15. **Pflichtkapitel der Startseite:** Laden mit eigenen Bildern, «Wer dahinter steht» (Sandra Brivio und Denise Stoffner, Porträt folgt), Beratung, Brustprothesen als eigenes ruhiges Kapitel.
16. **Bewegung nur mit Skript und nur ohne «reduzierte Bewegung».** Die Grundfassung steht ruhig untereinander; die Klasse `bewegt` schaltet die Scrollbewegungen ein. So bleibt die Seite ohne JavaScript vollständig.
17. **Marie-Jo-Bilder dürfen ins öffentliche Repo und auf die Testseite** (Entscheid Nicolas). Nutzungsrecht und Alter der Motive werden vor dem Livegang geklärt.
18. **Texte der Startseite liegen in `inhalt/start.json` und sind als Entwurf markiert.** Ein Bau für die richtige Adresse bricht ab, bis `freigegeben` auf `true` steht.
19. **Unterseiten:** `/marken/`, `/ueber-uns/`, `/beratung/brustprothesen/`, `/impressum/`, `/datenschutz/`. Ihre Texte liegen in `inhalt/seiten.json` und sind als Entwurf markiert. Damit hat jede alte Adresse ihr endgültiges Ziel: `/geschaeft` führt auf Über uns, `/brustprothesen1` auf die Beratungsseite, `/marken` und `/datenschutz` bleiben unter ihrer Adresse.
20. **Datenschutz ohne Cookies, Messung und Formular.** Die Erklärung nennt nur, was tatsächlich geschieht: die Auslieferung über GitHub Pages in den USA und den Kontakt per Telefon und Mail.
21. **Dunkle Flächen in Espresso, dem Braun des Logos, nicht in Grün.** Fuss, Hinweisband und Favicon sollen sich klar von aperozauber unterscheiden.
22. **Markennamen zeigen beim Überfahren ein Produktbild.** Gebaut, vorerst nur mit Bild für Marie Jo. Die Bilder der übrigen Marken liefert Nicolas nach; bis dahin reagiert nur ein Name.
23. **Handschrift als Schlusspunkt, in erfundener Schrift.** Im Fuss jeder Seite schreibt sich «Wir freuen uns auf dich, Sandra & Denise» Zeichen für Zeichen. Es ist bewusst keine echte Unterschrift: Eine echte liesse sich abzeichnen und fälschen. Die Linien entstehen aus der Schrift WindSong mit `npm run handschrift`.
24. **Navigation: ruhiger Kopf und Menü über den ganzen Schirm.** Oben stehen nur Logo und das Wort «Menü»; der Kopf weicht beim Hinunterscrollen und kommt beim Hochscrollen zurück. Das Menü öffnet in Espresso mit den Seiten in der grossen Titelschrift, dazu Live-Status, Adresse, Kontakt und der Gruss. Am Handy und am Desktop gleich. Die schwebende Leiste war von der Vorlage geliehen und liess auf dem Handy die Unterseiten weg.
25. **Lageplan als eigenes Kartenblatt statt eingebetteter Karte.** Am Schluss der Unterseiten steht ein gezeichnetes Blatt auf elfenbeinfarbenem Grund: feine Strassen in warmem Grau, leise Grundrisse entlang der Bahnhofstrasse, um Bahnhof und Marktplatz, die Gleise, die Bahnhofstrasse in gedämpftem Terrakotta und ein eigenes Zeichen für den Laden (Ring, Kern, Hof). Dazu Rahmenlinie, Nordpfeil und Massstab. Mit Bewegung erscheint das Netz, die Bahnhofstrasse zeichnet sich nach und der Hof atmet einmal; auf schmalen Schirmen steht das Blatt sofort da. Alle Verläufe und Grundrisse stammen aus OpenStreetMap (`inhalt/karte.json`), der Hinweis darauf steht unter dem Blatt. Bewusst ohne Kartenbibliothek: Das Blatt wird beim Bau gezeichnet, es lädt kein Kartendienst und kein Skript; ein Klick öffnet die Routenplanung. Versuche mit Stickrahmen und Seidentuch wurden verworfen.
26. **Unterseiten beginnen mit einem Bild.** Neben Titel und Einstieg steht ein hohes Bild mit weichen Ecken als Blickfang (`src/components/Unterkopf.astro`); auf schmalen Schirmen liegt es zwischen Titel und Einstieg. Marken: Avero auf Samt, Über uns: Blick durch den Laden, Brustprothesen: mintgrüne Stickerei. Die Motive werden mit den neuen Bildern ersetzt.
27. **Texte abgenommen (21. Nov. 26).** Alle Texte der Startseite und der Unterseiten Marken, Über uns und Brustprothesen sind abgenommen; `inhalt/start.json` ist freigegeben. `inhalt/seiten.json` bleibt gesperrt, bis Impressum und Datenschutz gegengelesen sind. Handelsregister-Nummer und UID stehen seit 21. Nov. 26 im Impressum.
28. **Tag und Nacht in der Collage.** Der Satz «Das richtige Gefühl auf der Haut verändert, wie du durch den Tag gehst» blendet am Schluss der Collage, wenn das dunkle Bild den Schirm füllt, in «... wie du in der Nacht schläfst» über. Nur die betonte Stelle und das Verb wechseln; der Anfang bleibt stehen. Damit ist die Nachtwäsche angesprochen. Ohne Bewegung stehen beide Sätze untereinander. Das Schlussbild wird durch ein Nachtwäsche-Motiv ersetzt, sobald eines vorliegt.

## 3. Dez. 26

29. **Menü «Die Seite wird zur Karte».** Öffnet das Menü, schrumpft die echte Seite mit runden Ecken zur Karte und gleitet nach rechts (breite Schirme) oder nach unten, wo sie rund 18 % hervorschaut (Handy). Dahinter liegt das Menü auf Espresso; zwei Stoffschichten in Leinen und Rosé ziehen einmal durch, die Namen steigen Zeile für Zeile aus einer Maske. Beim Überfahren blendet die Karte auf das Bild des Ziels über (Marken: Markenbild, Beratung: Laden, Brustprothesen: Bild der Unterseite, Über uns: zweites Ladenbild bis zum Porträt, Besuch: Ausschnitt des Lageplans), die aktuelle Seite trägt einen Punkt in Koralle. Die Wahl lässt die Karte zur ganzen Fläche wachsen, dann blendet die neue Seite über. Schliessen per Knopf, Klick auf die Karte oder Escape. Damit die Seite zwischen Menü und Karte liegen kann, ist das Menü kein modaler Dialog mehr; die Seite wird dafür `inert` gesetzt, Fokus und Tastatur bleiben wie zuvor. Die Menübilder laden erst beim ersten Öffnen. Ohne Skript bleibt die Linkzeile im Kopf, bei «Bewegung reduzieren» blendet das Menü nur über.
30. **Auffindbarkeit nach den Regeln von heute.** Google behandelt KI-Antworten wie die normale Suche (Leitfaden vom 15. Mai 26). Darum: vollständige strukturierte Daten zum Laden, zum Angebot Brustprothesen und zu den Marken, alles deckungsgleich mit sichtbaren Texten; kein FAQ-Markup ohne sichtbare Fragen. `llms.txt` bleibt als Steckbrief, gebaut aus denselben Inhalten. Die wichtigsten Schritte liegen ausserhalb der Seite, siehe `seo-geo.md`.
31. **Angaben aus dem Google-Unternehmensprofil übernommen** (4. Dez. 26): Pin als Koordinaten, Sonntag geschlossen (erledigt offenen Punkt 17), Kartenverweis auf den Profileintrag, die Schreibweisen aus Profil und Facebook als weitere Namen. Empfehlung an die Inhaberin: Profilname auf «Sie&Er Dessous» angleichen.

## 6. Dez. 26

32. **Markenbilder beim Überfahren vorerst aus.** Für den Livegang erscheint beim Überfahren eines Markennamens kein Bild mehr, der Name färbt sich nur in Koralle. Die Zuordnung in `inhalt/marken.json` bleibt; wieder einschalten mit `markenBilderZeigen` in `src/pages/index.astro`.
33. **Kein Platzhalter fürs Porträt auf der richtigen Adresse.** Solange das Porträt von Sandra und Denise fehlt, zeigt nur die Testseite den Rahmen «Porträt folgt». Live steht der Text allein.
34. **Rechtstexte nachgeschärft.** Impressum: Der Satz zu den Herstellerbildern behauptet kein Einverständnis mehr, sondern nennt die Rechte bei den Herstellern. Datenschutz: Kontakt mit Telefon und Mail, Übermittlung in die USA mit Hinweis auf das Swiss-U.S. Data Privacy Framework, Postfach bei Hostpoint, Hinweis auf den EDÖB.
35. **Rechtstexte freigegeben (6. Dez. 26).** Nicolas gibt Impressum und Datenschutz in der Fassung vom 6. Dez. 26 frei; `inhalt/seiten.json` ist freigegeben, die Stufe `live` kann bauen.

## 7. Dez. 26

36. **Marken nach vier Welten** (Liste von Nicolas): Für Sie, Für Ihn, & mehr, Bademode. Eine Marke kann in mehreren Welten stehen (Hanro, Marie Jo, Anita) und dort anders heissen (Mey für Ihn als «Mey Men»). Neu: Amoena, Happy Undies, Purschoen, Watercult, PrimaDonna, Volans, DnuD, Charmline, Nuria Ferrer, Nathalie Schweizer. Damit ist offener Punkt 14 erledigt.
37. **Punkt «Jetzt geöffnet» grösser** (14 statt 10 px).
38. **Bild an der Ballettstange entfernt** (Nicolas, 7. Dez. 26). Die Collage hat noch drei Tagbilder; die Datei ist aus dem Repo gelöscht.
39. **Hinweisband im offenen Menü ausgeblendet.** Es lag sonst abgeschnitten über der Karte; nach dem Schliessen erscheint es wieder.
40. **Texte nachgeschärft** (Nicolas, 7. Dez. 26). Startseite «Komm herein»: persönlicher Text von Sandra im Du mit Gruss «Sandra & Team». Über uns: Ladentext auf einen Satz gekürzt, «für sie & ihn». Brustprothesen: Kopfbild, Einstieg, zweiter Absatz und der Ablauf «So läuft ein Termin ab» entfernt; Anita und Amoena, «Einzeltermine nach Anfrage, montags». Marken: «mey men» klein, Pure Pure unter «& mehr». Hinweisband mit neuem Wortlaut.
