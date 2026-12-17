// Kurzfassung für Assistenten und KI-Suchen. Google braucht sie nicht (die Seiten selbst zählen), andere Dienste lesen sie zum Teil.
// Alles stammt aus denselben Inhaltsdateien wie die Seiten, nichts wird hier neu behauptet.
import { betrieb, zeitenZeilen, ferienZeilen } from '../inhalt/betrieb.js';
import { karte } from '../inhalt/karte.js';
import { marken, welten, markenIn } from '../inhalt/marken.js';
import { ausbau, markenText } from '../inhalt/ausbau.js';
import { sichtbar } from '../inhalt/sichtbar.js';
import { start } from '../inhalt/start.js';
import { seiten } from '../inhalt/seiten.js';
import { pfad } from '../inhalt/pfad.js';
import { geschenke, geschenkeSichtbar } from '../inhalt/geschenke.js';
import { sortiment, sortimente, zielVon, uebersichtSichtbar, markenFuer } from '../inhalt/sortiment.js';

const ohneSterne = (text) => text.replaceAll('*', '');

export function GET({ site }) {
  const voll = (ziel) => new URL(pfad(ziel), site).href;
  const [bx, by] = karte.bahnhof;
  const meter = Math.round(Math.hypot(bx, by) / 50) * 50;
  const team = betrieb.team.map((p) => (p.rolle ? `${p.name} (${p.rolle})` : p.name)).join(' und ');
  const zeilen = [
    `# ${betrieb.name}`,
    '',
    `> Fachgeschäft für Dessous, Wäsche, Nachtwäsche, Bademode und Homewear für Frauen und Männer in ${betrieb.plz} ${betrieb.ort} (Kanton Thurgau, Schweiz). Persönliche Beratung im Laden und einfühlsame Beratung für Brustprothesen. Kein Onlineshop: Verkauf und Beratung nur im Laden.`,
    '',
    '## Auf einen Blick',
    '',
    `- Name: ${betrieb.name} (Firma: ${betrieb.firma})`,
    `- Adresse: ${betrieb.strasse}, ${betrieb.plz} ${betrieb.ort}, Schweiz`,
    `- Lage: an der Bahnhofstrasse, rund ${meter} Meter vom Bahnhof ${betrieb.ort}, gleich beim Marktplatz`,
    `- Telefon: ${betrieb.telefon}`,
    `- E-Mail: ${betrieb.email}`,
    `- Beratung: ${team}`,
    `- ${ohneSterne(start.lead)}`,
    '',
    '## Öffnungszeiten',
    '',
    ...zeitenZeilen.map((z) => `- ${z.tage}: ${z.text}`),
    '- Am Montag ist der Laden geschlossen; dann finden die Einzeltermine für die Beratung zu Brustprothesen statt.',
    ...ferienZeilen.map((z) => `- ${z}.`),
    '',
    '## Sortiment und Beratung',
    '',
    `- ${seiten.ueber.ladenText}`,
    `- ${start.laden.text.join(' ')}`,
    `- ${ohneSterne(start.beratung.satz)}.`,
    '',
    ...(sortimente.length
      ? ['## Sortiment im Laden', '', ...sortimente.map((x) => `- ${x.name}: ${ohneSterne(x.lead)}${markenFuer(x).length ? ` Marken: ${markenFuer(x).join(', ')}.` : ''}`), '']
      : []),
    '## Beratung für Brustprothesen',
    '',
    `- ${start.brust.text}`,
    ...start.brust.punkte.map((p) => `- ${p.begriff}: ${p.text}`),
    ...seiten.brust.mehr.map((absatz) => `- ${absatz}`),
    '',
    ...(geschenkeSichtbar
      ? [
          '## Geschenke für Partnerin und Partner',
          '',
          `- ${geschenke.lead}`,
          ...geschenke.anlaesse.map((a) => `- ${a.name}: ${[a.sie && `für Sie ${a.sie}`, a.er && `für Ihn ${a.er}`].filter(Boolean).join('; ') || a.text}`),
          `- Gutschein: ${geschenke.gutscheinText.join(' ')}`,
          ...geschenke.fragen.map((f) => `- ${f.frage} ${f.antwort}`),
          '',
        ]
      : []),
    '## Marken',
    '',
    ...welten.map((w) => `- ${w.titel}: ${markenIn(w.schluessel).join(', ')}`),
    ...marken.filter((m) => markenText(m.name)).map((m) => `- ${m.name}: ${markenText(m.name)}`),
    '',
    ...(sichtbar(ausbau.anfahrt) ? ['## Anfahrt', '', ...ausbau.anfahrt.text.map((t) => `- ${t}`), ''] : []),
    '## Seiten',
    '',
    `- [Startseite](${voll('/')}): Laden, Marken, Beratung, Öffnungszeiten`,
    `- [Marken](${voll('/marken/')}): alle geführten Marken für Sie, für Ihn, & mehr und Bademode`,
    `- [Über uns](${voll('/ueber-uns/')}): wer berät und wie der Laden aussieht`,
    `- [Beratung für Brustprothesen](${voll('/beratung/brustprothesen/')}): Angebot, Termine am Montag, Ablauf`,
    ...(geschenkeSichtbar ? [`- [Geschenkideen](${voll('/geschenkideen/')}): ${geschenke.beschreibung}`] : []),
    ...(uebersichtSichtbar ? [`- [Sortiment](${voll('/sortiment/')}): alle Sortimente im Überblick`] : []),
    ...sortiment.map((x) => `- [${x.name}](${voll(zielVon(x))}): ${x.beschreibung}`),
    `- [Impressum](${voll('/impressum/')})`,
    `- [Datenschutz](${voll('/datenschutz/')})`,
    '',
  ];
  return new Response(zeilen.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
