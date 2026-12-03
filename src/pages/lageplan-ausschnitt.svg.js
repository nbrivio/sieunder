// Ausschnitt des Lageplans für die Menükarte beim Ziel «Besuch». Dieselben Daten wie das Kartenblatt am Schluss der Unterseiten,
// aber als eigene Datei: Ein Bild lädt erst, wenn das Menü offen ist, und trägt deshalb nichts zum Gewicht der Seite bei.
// Als Bild eingebunden kennt die Datei weder die Schriften noch die Farben der Seite, darum stehen beide hier fest.
import { betrieb } from '../inhalt/betrieb.js';
import { karte } from '../inhalt/karte.js';

const farbe = {
  blatt: '#fbf8f6',
  strich: '#bcb6b3',
  fein: '#dbd7d4',
  bau: '#e5e1de',
  gruen: '#e7e9e2',
  terra: '#a7382b',
  tinte: '#18221e',
};

// Rund um den Laden, etwas Richtung Bahnhof verschoben. Quadratisch, damit der Ausschnitt quer wie hoch trägt.
const [x, y, s] = [-300, -400, 640];
const schutz = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function GET() {
  const linien = (liste, klasse) => liste.map((punkte) => `<polyline class="${klasse}" points="${punkte}"/>`).join('');
  const flaechen = (liste, klasse) => liste.map((punkte) => `<polygon class="${klasse}" points="${punkte}"/>`).join('');
  const wege = (art) => karte.wege.filter((weg) => weg.art === art).map((weg) => weg.punkte);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${s} ${s}" width="1280" height="1280">
<style>
polyline{fill:none;stroke-linecap:round;stroke-linejoin:round}
.neben{stroke:${farbe.fein};stroke-width:1.6}
.haupt{stroke:${farbe.strich};stroke-width:2.6}
.gleis{stroke:${farbe.strich};stroke-width:1}
.schwelle{stroke:${farbe.strich};stroke-width:5;stroke-dasharray:1 9;stroke-linecap:butt}
.gruen{fill:${farbe.gruen}}
.bau{fill:${farbe.bau}}
.faden{stroke:${farbe.terra};stroke-width:5}
.hof{fill:${farbe.terra};opacity:.1}
.haus{fill:${farbe.terra};opacity:.55}
.ring{fill:${farbe.blatt};fill-opacity:.72;stroke:${farbe.terra};stroke-width:1.4}
.kern{fill:${farbe.terra}}
text{font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:30px;fill:${farbe.tinte};paint-order:stroke;stroke:${farbe.blatt};stroke-width:7px;stroke-linejoin:round}
</style>
<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${farbe.blatt}"/>
${flaechen(karte.gruen, 'gruen')}
${linien(wege('neben'), 'neben')}${linien(wege('haupt'), 'haupt')}
${linien(karte.gleise, 'gleis')}${linien(karte.gleise, 'schwelle')}
${flaechen(karte.bauten, 'bau')}
${linien(wege('weg-zu-uns'), 'faden')}
<circle class="hof" r="46"/><polygon class="haus" points="${karte.ladenForm}"/><circle class="ring" r="19"/><circle class="kern" r="4.2"/>
<text x="30" y="-28">${schutz(betrieb.name)}</text>
</svg>
`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
}
