// Der handgeschriebene Gruss als eigene Dateien, eine je Zeile. Früher stand er als Linien in jeder Seite, zweimal (Fuss und Menü),
// zusammen rund 100 kB. Als Datei lädt er einmal und bleibt im Zwischenspeicher. Mit Bewegung holt bewegung.js die Linien
// in die Seite, damit sie sich Zeichen für Zeichen schreiben können. Die Farbe ist das Rosé der Fusszeile.
import handschrift from '../inhalt/handschrift.json';
import { masse } from '../inhalt/gruss.js';

export function getStaticPaths() {
  return handschrift.zeilen.map((zeile, i) => ({ params: { nr: String(i + 1) }, props: { zeile } }));
}

export function GET({ props: { zeile } }) {
  const { breite, hoehe } = masse(zeile);
  const pfade = zeile.pfade.map((d) => `<path d="${d}" pathLength="1"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${zeile.rahmen}" width="${breite}" height="${hoehe}" fill="#f4ece6">${pfade}</svg>\n`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
