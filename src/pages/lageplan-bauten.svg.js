// Die Gebäudegrundrisse des Lageplans als eigene Datei. Sie machen zwei Drittel des Kartenblatts aus (rund 12 kB)
// und ändern sich nie: Als Bild bleiben sie im Zwischenspeicher, statt in jeder Unterseite mitzureisen.
// Die Farbe entspricht --bau aus Lageplan.astro (Espresso 12 % im Blatt), hier fest, weil ein Bild die Seitenfarben nicht kennt.
import { karte } from '../inhalt/karte.js';
import { blatt } from '../inhalt/lageplan.js';

export function GET() {
  const flaechen = karte.bauten.map((punkte) => `<polygon points="${punkte}"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${blatt.x} ${blatt.y} ${blatt.s} ${blatt.s}" width="${blatt.s}" height="${blatt.s}"><g fill="#e5e1de">${flaechen}</g></svg>\n`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
