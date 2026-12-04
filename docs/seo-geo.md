# Auffindbarkeit: Suche und KI-Suche

Stand: 3. Dez. 26

## Was heute gilt

- **Google behandelt KI-Antworten wie die normale Suche.** Seit dem Leitfaden vom 15. Mai 26 steht schriftlich: AI Overviews und AI Mode greifen auf denselben Index und dieselben Rangfolgen zu wie die normale Suche. Eigene «KI-Dateien», eigenes Markup oder umgeschriebene Texte bringen dort nichts. Was zählt: eigene, nicht austauschbare Inhalte, saubere Technik, ein gepflegtes Unternehmensprofil.
- **Die Assistenten anderer Anbieter** (etwa von Microsoft oder Perplexity) suchen mit eigenen Crawlern und stützen sich zu einem guten Teil auf den Index von Bing. Darum gehört die Seite auch in die Bing Webmaster Tools.
- **Lokale Fragen** («Dessous Amriswil», «Brustprothesen Thurgau») beantworten alle Assistenten zuerst aus Kartendiensten und Verzeichnissen. Name, Adresse, Telefon und Öffnungszeiten müssen überall gleich lauten.
- **FAQ-Ergebnisse** zeigt Google seit 7. Mai 26 nicht mehr an. FAQ-Markup ist erlaubt, wirkt aber nur, wenn Frage und Antwort sichtbar auf der Seite stehen.
- **llms.txt** liest Google nicht. Andere Dienste vereinzelt. Die Datei kostet nichts und ist aus denselben Inhalten gebaut wie die Seiten, darum bleibt sie.

## Was auf der Seite umgesetzt ist

| Bereich | Umsetzung |
| --- | --- |
| Strukturierte Daten | `ClothingStore` mit Adresse, Region, Koordinaten, Kartenverweis, Öffnungszeiten, Logo, Slogan, allen 13 Marken, Themen, Team (Sandra Brivio, Inhaberin; Denise Stoffner) und zwei Angeboten |
| Angebot Brustprothesen | Eigener `Service` mit Anita, Montagsterminen und Voranmeldung, auf jeder Seite unter derselben Kennung |
| Seitentypen | Über uns als `AboutPage`, Marken als `CollectionPage` mit Markenliste, Brustprothesen-Seite verweist auf das Angebot |
| llms.txt | Steckbrief mit Lage, Öffnungszeiten, Sortiment, Brustprothesen-Beratung, Marken für Sie und für Ihn, Seitenübersicht |
| Titel | Impressum und Datenschutz ohne doppelten Markennamen |
| Logo | `public/logo.png`, 600 Pixel breit, für Suchmaschinen und Profile |
| Unverändert gut | Ein `h1` je Seite, Überschriften lückenlos, Alt-Texte, Beschreibungen unter 160 Zeichen, Sitemap mit echtem Änderungsdatum, kanonische Adressen, alles als fertiges HTML ohne Skript lesbar |

Koordinaten, Kartenverweis und Öffnungszeiten stammen seit 4. Dez. 26 aus dem Google-Unternehmensprofil (Pin 47.546287, 9.3005476; Sonntag geschlossen). Die Schreibweisen aus Profil und Facebook stehen als weitere Namen in den strukturierten Daten, damit Suchmaschinen alles demselben Laden zuordnen.

## Abgleich mit dem Google-Unternehmensprofil (4. Dez. 26)

| Angabe | Profil | Website | Stand |
| --- | --- | --- | --- |
| Name | Sie & Er – Dessous und Mehr | Sie&Er Dessous | **abweichend**, siehe unten |
| Kategorie | Dessousgeschäft | ClothingStore | passt |
| Adresse | Bahnhofstrasse 6, 8580 Amriswil | gleich | passt |
| Telefon | 071 410 22 87 | +41 71 410 22 87 | passt |
| Öffnungszeiten | Di bis Fr 9.00 bis 11.30 und 13.30 bis 18.00, Sa 9.00 bis 14.00, So und Mo geschlossen | gleich | passt |
| Website | sieunder-dessous.ch | gleich | passt |
| Bewertungen | 4,7 aus 13 | keine Angabe (bewusst: eigene Sterne auf der eigenen Seite zeigt Google nicht) | |

**Name angleichen.** Im Profil heisst der Laden «Sie & Er – Dessous und Mehr», auf der Website, bei local.ch, search.ch und den Herstellern «Sie&Er Dessous» oder «Sie&Er Dessous GmbH», auf Facebook «Sie&Er - Dessous». Google verlangt im Profil den Namen, der auch am Laden steht; ein Zusatz wie «und Mehr» gilt leicht als Füllwort. Empfehlung: Profilname «Sie&Er Dessous». Den Satz «Dessous und mehr» in die Beschreibung des Profils nehmen.

**Im Profil ergänzen.** Leistung «Beratung für Brustprothesen» mit dem Satz von der Seite, Feiertagszeiten für Weihnachten und Neujahr, Aussenfoto vom Eingang (Google fragt danach), regelmässig Beiträge, Link für Bewertungen an Stammkundinnen geben.

## Was nur Sandra, Denise oder Nicolas tun können

Reihenfolge so belassen: Die Einträge ausserhalb der Seite wirken stärker als alles auf der Seite.

1. **Google-Unternehmensprofil** (business.google.com)
   - Name genau «Sie&Er Dessous», Adresse, Telefon, Öffnungszeiten wie in `inhalt/betrieb.json`.
   - Hauptkategorie etwa «Dessousgeschäft», dazu passende weitere wie «Bademodengeschäft» (die genauen Namen schlägt Google beim Tippen vor).
   - Leistung «Beratung für Brustprothesen» mit dem Satz von der Seite eintragen. Montag als «nach Vereinbarung» vermerken.
   - Website: `https://www.sieunder-dessous.ch/`, Pin auf den Ladeneingang setzen.
   - Eigene Fotos von Laden und Team hochladen, Fragen und Antworten selbst pflegen, auf Bewertungen antworten.
2. **Search Console über DNS** (bei Hostpoint)
   - In der Search Console «Domain-Property» für `sieunder-dessous.ch` anlegen, den TXT-Eintrag bei Hostpoint im DNS hinterlegen.
   - Nach dem Umzug die Sitemap `https://www.sieunder-dessous.ch/sitemap-index.xml` einreichen.
   - Unter «Einstellungen» prüfen, dass die Seite für die generativen KI-Funktionen zugelassen ist.
3. **Bing Webmaster Tools** (bing.com/webmasters): Die Search Console lässt sich mit einem Klick übernehmen. Davon profitieren die Assistenten, die auf Bing aufbauen.
4. **Apple Business Connect** (businessconnect.apple.com): Eintrag für Apple Karten und Siri, gleiche Angaben.
5. **local.ch und search.ch**: Beide führen den Laden als «Sie&Er Dessous GmbH». Prüfen, ob Öffnungszeiten (Sonntag und Montag geschlossen, Mittagspause) und Website stimmen. Diese Verzeichnisse nutzen Assistenten in der Schweiz als Quelle.
6. **Instagram und Facebook**: Adresse, Öffnungszeiten und Website im Profil gleich lauten lassen.

## Offen auf der Seite

- **Je Marke ein Absatz** auf der Markenseite (was die Marke ausmacht, für wen). Das ist der stärkste Hebel für Suchen nach einer Marke mit Ort.
- **Fragen und Antworten zur Brustprothesen-Beratung** als sichtbarer Abschnitt, etwa zu Krankenkasse, Wartezeit nach der Operation, Mitnehmen einer Begleitperson. Nur mit Antworten von Sandra.
- **Porträt von Sandra und Denise.** Bis dahin steht auf Über uns der Hinweis «Porträt folgt» sichtbar auf der Seite.
- **Gründungsjahr.** Die Seite sagt «seit 20 Jahren». Mit dem genauen Jahr kommt es auch in die strukturierten Daten.

Quellen: Google Search Central, «Optimizing your website for generative AI features on Google Search» (15. Mai 26) und «FAQ structured data» (Hinweis vom 7. Mai 26).
