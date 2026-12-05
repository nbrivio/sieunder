// Kurzfassung für Assistenten und KI-Suchen. Google braucht sie nicht (die Seiten selbst zählen), andere Dienste lesen sie zum Teil.
// Alles stammt aus denselben Inhaltsdateien wie die Seiten, nichts wird hier neu behauptet.
import { betrieb, zeitenZeilen, ferienZeilen } from '../inhalt/betrieb.js';
import { karte } from '../inhalt/karte.js';
import { marken } from '../inhalt/marken.js';
import { start } from '../inhalt/start.js';
import { seiten } from '../inhalt/seiten.js';
import { pfad } from '../inhalt/pfad.js';

const ohneSterne = (text) => text.replaceAll('*', '');

export function GET({ site }) {
  const voll = (ziel) => new URL(pfad(ziel), site).href;
  const fuer = (wen) => marken.filter((m) => m.fuer.includes(wen)).map((m) => m.name).join(', ');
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
    `- ${start.laden.text}`,
    `- ${ohneSterne(start.beratung.satz)}.`,
    '',
    '## Beratung für Brustprothesen',
    '',
    `- ${start.brust.text}`,
    ...start.brust.punkte.map((p) => `- ${p.begriff}: ${p.text}`),
    ...seiten.brust.mehr.map((absatz) => `- ${absatz}`),
    `- Ablauf: ${seiten.brust.ablauf.map((s) => `${s.titel}. ${s.text}`).join(' ')}`,
    '',
    '## Marken',
    '',
    `- Für Sie: ${fuer('sie')}`,
    `- Für Ihn: ${fuer('er')}`,
    '',
    '## Seiten',
    '',
    `- [Startseite](${voll('/')}): Laden, Marken, Beratung, Öffnungszeiten`,
    `- [Marken](${voll('/marken/')}): alle geführten Marken für Sie und für Ihn`,
    `- [Über uns](${voll('/ueber-uns/')}): wer berät und wie der Laden aussieht`,
    `- [Beratung für Brustprothesen](${voll('/beratung/brustprothesen/')}): Angebot, Termine am Montag, Ablauf`,
    `- [Impressum](${voll('/impressum/')})`,
    `- [Datenschutz](${voll('/datenschutz/')})`,
    '',
  ];
  return new Response(zeilen.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
