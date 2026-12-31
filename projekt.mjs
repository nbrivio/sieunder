// Die eine Stelle für alles, was diese Website von einer anderen unterscheidet.
// Bau, Sitemap und alle Prüfungen lesen hier. Alle möglichen Angaben mit ihren Voreinstellungen stehen in kern/projekt.mjs.
import { readFileSync } from 'node:fs';

// Sortiments- und Anlassseiten entstehen aus inhalt/sortiment.json, je mit eigenem «freigegeben». Hier gilt dieselbe Regel
// wie in src/inhalt/sichtbar.js: Auf der richtigen Adresse gibt es nur, was freigegeben ist, auf der Testadresse alles.
const { uebersicht, seiten: sortiment } = JSON.parse(readFileSync('inhalt/sortiment.json', 'utf8'));
const sichtbar = (eintrag) => process.env.SITE_STUFE !== 'live' || eintrag.freigegeben === true;
const quellen = ['inhalt/sortiment.json', 'inhalt/marken.json', 'src/pages/[seite].astro'];
const sortimentsseiten = sortiment.filter(sichtbar);

export const projekt = {
  // Die bisherige Seite war unter www indexiert, deshalb bleibt www die Hauptadresse.
  hauptadresse: 'https://www.sieunder-dessous.ch',
  testadresse: 'https://nbrivio.github.io',

  // Vorsatz der Farbtoken in src/stile/tokens.css (--se-papier).
  tokenVorsatz: 'se',

  symbole: [['/favicon.ico', '48x48', ''], ['/favicon.png', '96x96', 'image/png'], ['/favicon.svg', '', 'image/svg+xml']],

  // Zwei abgenommene Sätze enthalten «nicht nur, sondern». Sie bleiben, bis neue Fassungen freigegeben sind (docs/entscheide.md, 47).
  erlaubteWoerter: ['nicht nur ein Stück Wäsche, sondern auch', 'nicht nur die gewohnte Form zurückgeben, sondern auch'],

  schreibweisen: [['Sie\\s+(?:&|und)\\s+Er\\b|SIE\\s*(?:&|UND)\\s*ER\\b', 'Marke falsch geschrieben, richtig ist «Sie&Er»']],

  interneSeiten: [],

  // Die Startseite ist die schwerste Seite, die Seite Brustprothesen steht für alle Unterseiten mit Kopfbild und Lageplan.
  messen: ['/', '/beratung/brustprothesen/'],

  umzug: {
    // Adressen der bisherigen Seite (Squarespace). /marken und /datenschutz gibt es neu unter derselben Adresse.
    weiterleitungen: { '/home': '/', '/cart': '/', '/geschaeft': '/ueber-uns/', '/brustprothesen1': '/beratung/brustprothesen/' },
    // Alle Adressen, die die bisherige Seite in ihrer Sitemap hatte, plus Warenkorb.
    bisherigeAdressen: ['/', '/home', '/geschaeft', '/marken', '/brustprothesen1', '/datenschutz', '/cart'],
  },

  // Jede öffentliche Seite. Aus den Quellen entsteht das Änderungsdatum in der Sitemap.
  seiten: [
    { pfad: '/', name: 'Startseite', kurz: 'Laden, Marken, Beratung, Öffnungszeiten', quellen: ['inhalt/start.json', 'inhalt/marken.json', 'inhalt/betrieb.json', 'src/pages/index.astro'] },
    { pfad: '/marken/', name: 'Marken', kurz: 'alle geführten Marken für Sie, für Ihn, & mehr und Bademode', quellen: ['inhalt/seiten.json', 'inhalt/marken.json', 'src/pages/marken.astro'] },
    { pfad: '/ueber-uns/', name: 'Über uns', kurz: 'wer berät und wie der Laden aussieht', quellen: ['inhalt/seiten.json', 'inhalt/start.json', 'src/pages/ueber-uns.astro'] },
    { pfad: '/beratung/brustprothesen/', name: 'Beratung für Brustprothesen', kurz: 'Angebot, Termine am Montag, Ablauf', quellen: ['inhalt/seiten.json', 'inhalt/start.json', 'src/pages/beratung/brustprothesen.astro'] },
    { pfad: '/geschenkideen/', name: 'Geschenkideen', kurz: 'Geschenke für Partnerin und Partner nach Anlass', quellen: ['inhalt/geschenke.json', 'src/pages/geschenkideen/[...rest].astro'] },
    ...sortimentsseiten.map((s) => ({ pfad: `/${s.schluessel}/`, name: s.name, kurz: s.beschreibung, quellen })),
    ...(sichtbar(uebersicht) && sortimentsseiten.some((s) => !s.anlass) ? [{ pfad: '/sortiment/', name: 'Sortiment', kurz: 'alle Sortimente im Überblick', quellen }] : []),
    { pfad: '/impressum/', name: 'Impressum', kurz: 'Betreiberin und Kontakt', quellen: ['inhalt/seiten.json', 'inhalt/betrieb.json', 'src/pages/impressum.astro'] },
    { pfad: '/datenschutz/', name: 'Datenschutz', kurz: 'welche Daten anfallen und wer sie bearbeitet', quellen: ['inhalt/seiten.json', 'inhalt/betrieb.json', 'src/pages/datenschutz.astro'] },
  ],
};
