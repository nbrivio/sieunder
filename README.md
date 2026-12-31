# Sie&Er Dessous

Die Website von Sie&Er Dessous in Amriswil: statisch gebaut mit Astro, ausgeliefert über GitHub Pages. Reiner Markenauftritt, kein Shop, kein Formular.

## Arbeiten

Voraussetzung ist Node in der Version aus `.nvmrc`.

```sh
npm ci            # Abhängigkeiten nach Sperrdatei
npm run dev       # Vorschau unter http://localhost:4321
npm run pruefen   # bauen und alle Prüfungen laufen lassen
```

`npm run pruefen` braucht ein installiertes Google Chrome.

## Inhalte ändern

Alles, was sich ändert, liegt unter `inhalt/`, getrennt vom Code. Eine Änderung ist eine geänderte Datei und ein Push auf `main`.

| Datei | Inhalt |
| --- | --- |
| `inhalt/betrieb.json` | Name, Adresse, Koordinaten, Kontakt, Team und Öffnungszeiten. Kopf, Fuss, Menü, Startseite, strukturierte Daten und `llms.txt` lesen hier. Unter `ferien` stehen Tage, an denen der Laden ganz zu bleibt (`von`, `bis` als JJJJ-MM-TT, beide zählen mit): Die Anzeige «Jetzt geöffnet» und die strukturierten Daten richten sich danach. Den sichtbaren Hinweis dazu setzt `inhalt/hinweis.json` |
| `inhalt/marken.json` | Die geführten Marken. Mit `bild` (Datei unter `src/assets/bilder/marken/`) erscheint beim Überfahren des Namens ein Produktbild |
| `inhalt/start.json`, Schlüssel `gruss` | Der handgeschriebene Gruss im Fuss. Nach einer Änderung `npm run handschrift` ausführen, sonst bricht der Bau ab |
| `inhalt/karte.json` | Strassen rund um den Laden für den Lageplan, aus OpenStreetMap |
| `inhalt/sortiment.json` | Sortiments- und Anlassseiten (`/dessous/`, `/herren/`, `/gutscheine/` usw.) und die Übersicht `/sortiment/`. Jede Seite hat ihr eigenes `freigegeben`: Ohne Freigabe erscheint sie nur auf der Testadresse, mit dem Vermerk «Entwurf». Sitemap, `llms.txt` und Menü folgen von selbst |
| `inhalt/ausbau.json` | Erweiterungen bestehender Seiten, je mit eigenem `freigegeben`: Markentexte (Seite Marken), Anfahrt (Über uns), Ablauf und Fragen (Brustprothesen). |
| `inhalt/hinweis.json` | Band für Ferien und Anlässe: `text`, `von`, `bis` (Datum als JJJJ-MM-TT), freiwillig `ziel` (interne Seite, etwa `/gutscheine/`), dann ist das Band ein Link. Ausserhalb des Zeitraums verschwindet es von selbst. Höchstens 88 Zeichen. Das Band steht fest am oberen Rand jeder Seite |
| `inhalt/start.json` | Alle Texte der Startseite. Ein Teil zwischen Sternen wird kursiv gesetzt |
| `inhalt/seiten.json` | Texte der Unterseiten samt Impressum und Datenschutz |

Der Bau prüft die Angaben. Er bricht ab, wenn ein Pflichtfeld fehlt, ein Bild keinen Alt-Text hat oder ein Datum nicht stimmt.

Die Texte der Startseite und der Unterseiten tragen `freigegeben`. Solange dort `false` steht, ist der Eintrag ein Entwurf. Auf der Testadresse wird er geduldet. Mit `SITE_STUFE=live` bricht der Bau ab, bis alles freigegeben ist.

## Aufbau

```
projekt.mjs    Alles, was diese Website von einer anderen unterscheidet: Adresse, Seiten, Weiterleitungen, Ausnahmen
inhalt/        Inhalte (siehe oben)
kern/          Gemeinsame Basis: Bau, Kopfangaben, Sitemap, Prüfungen. Hier nie von Hand ändern (siehe unten)
src/assets/    Bilder, Schriften, Logo
src/stile/     Token, Grundstile, Startseite
src/skripte/   Scrollbewegung und Live-Status
src/layouts/   Seitengerüst mit Kopfangaben und strukturierten Daten
src/components/ Kopf mit Menü, Fuss, Hinweisband, Handschrift
src/pages/     Seiten
src/inhalt/    Einlesen und Prüfen der Inhalte
pruefungen/    Farbpaare, Ausnahmen und eigene Prüfungen dieser Website
werkzeuge/     Hilfen, die nur bei Bedarf laufen (Handschrift)
docs/          Stand, Audit der alten Seite, Entscheide, offene Punkte
```

### Der Kern

`kern/`, der Ablauf in `.github/workflows/seite.yml` und die Paketversionen kommen aus der gemeinsamen Basis (site-kit, Ordner `astro`) und liegen hier als vollständige Kopie. `kern/stand.json` hält Fassung und Prüfsummen fest. Änderungen gehören in die Basis und kommen mit `node astro/uebernehmen.mjs <dieser Ordner>` hierher. Von Hand geändert, lässt `pruefen:kern` den Bau scheitern.

Eine neue Seite braucht einen Eintrag in `projekt.mjs` unter `seiten`. Die Seiten aus `inhalt/sortiment.json` kommen von selbst dazu.

## Prüfungen

| Befehl | Prüft |
| --- | --- |
| `pruefen:kern` | Der Kern ist unverändert |
| `pruefen:html` | Gültiges HTML |
| `pruefen:gate` | Kopfangaben, Titel bis 60 Zeichen, eine `h1`, Überschriftenfolge, Alt-Texte, Bildmasse, tote Verweise, Schreibweise, strukturierte Daten, Sitemap, jede Seite in drei Klicks erreichbar |
| `pruefen:umstellung` | Jede Adresse der alten Seite kommt an. Auf der richtigen Adresse zeigt alles auf `www.sieunder-dessous.ch` |
| `pruefen:kontrast` | Farbpaare aus `pruefungen/kontrast.json` gegen ihre Schwelle |
| `pruefen:vermerke` | Dateien, gebaute Seite und Commit-Texte auf Werkzeug-Vermerke |
| `pruefen:abhaengigkeiten` | Bekannte Sicherheitslücken, mit begründeten und befristeten Ausnahmen |
| `pruefen:browser` | Fünf Bildschirmbreiten in Chrome: kein Überlauf, keine Fehler, keine Abrufe nach aussen, WCAG 2.2 AA, Tastatur und Fokus. Dazu das Menü, der Wechsel des Auftaktbilds und jede Seite ohne JavaScript |
| `pruefen:ladezeit` | Startseite und Brustprothesen wie auf einem mittleren Handy: grösstes Element unter 2,5 s, Layoutsprung unter 0,1, Gewicht unter 1 MB |

Hausregeln im Gate: kein ß, keine Gedankenstriche, Guillemets statt gerader Anführungszeichen, keine Platzhalter, Titel ohne Punkt am Schluss, Marke immer als «Sie&Er».

## Veröffentlichung

Jeder Push auf `main` baut, prüft und veröffentlicht (`.github/workflows/seite.yml`). Schlägt eine Prüfung fehl, bleibt die bisherige Fassung online. Ein täglicher Neubau hält das Hinweisband aktuell. Scheitert er, eröffnet der Ablauf eine Meldung im Repository und schliesst sie, sobald er wieder läuft.

Einmalig in den Einstellungen des Repositorys:

1. **Pages**: unter «Build and deployment» als Quelle «GitHub Actions» wählen.
2. **Branches**: `main` schützen, Änderungen nur über Pull Request mit bestandener Prüfung «Bauen und prüfen».
3. **Security**: Dependabot-Meldungen und Sicherheitsupdates einschalten.

Eine Variable (Settings, Variables, Actions) entscheidet über die Adresse: Mit `SITE_STUFE` = `live` läuft die Website auf der Hauptadresse aus `projekt.mjs`, ohne Unterpfad. Sonst gelten `SITE_ADRESSE` und `SITE_PFAD` für die Testadresse.

In der Stufe `test` sperren `robots.txt` und die Seiten selbst alle Suchmaschinen.

## Sicherheit

- Keine Tracker, keine fremden Skripte, keine fremden Schriften, keine Cookies, kein Formular. Die Seite überträgt nichts.
- Content Security Policy als Meta-Angabe mit Prüfsummen, Grundregel `default-src 'none'`. GitHub Pages erlaubt keine eigenen Server-Kopfzeilen.
- Das Repository ist öffentlich. Rohbilder und Arbeitsunterlagen bleiben lokal, siehe `.gitignore`.
- Bewegung läuft nur mit Skript und nur, wenn keine reduzierte Bewegung gewünscht ist. Ohne beides steht die Seite ruhig untereinander.
- Abhängigkeiten mit festen Versionen und Sperrdatei, Einrichtung ohne Installationsskripte, wöchentliche Aktualisierungsvorschläge.
- Workflow-Schritte sind auf Commit-Kennungen festgelegt, Rechte je Job auf das Nötige beschränkt.
