import { pfad } from './pfad.js';

// Die Seiten im Kopf und im Menü. «bild» ist das Motiv, auf das die Menükarte beim Überfahren des Namens überblendet;
// «lageplan» zeigt statt eines Fotos einen Ausschnitt des gezeichneten Lageplans.
export const seiten = [
  { name: 'Marken', ziel: pfad('/marken/'), bild: 'marken-kopf.jpg', alt: 'Frau im beigen Trenchcoat über einem zartrosa BH' },
  { name: 'Beratung', ziel: pfad('/#beratung'), bild: 'laden-1.jpg', alt: 'Blick durch den Laden mit Präsentationstisch' },
  { name: 'Brustprothesen', ziel: pfad('/beratung/brustprothesen/'), bild: 'brust.jpg', alt: 'Frau in taupefarbenem BH lehnt lächelnd an einem Stuhl', unter: true },
  // Bis das Porträt von Sandra und Denise da ist, steht hier das zweite Ladenbild.
  { name: 'Über uns', ziel: pfad('/ueber-uns/'), bild: 'laden-2.jpg', alt: 'Sitzecke im Laden mit Bistrotisch und Spiegel' },
  { name: 'Besuch', ziel: '#besuch', lageplan: true, alt: 'Ausschnitt des Lageplans rund um die Bahnhofstrasse' },
];
