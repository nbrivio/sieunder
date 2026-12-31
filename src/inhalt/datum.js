// Das heutige Datum in der Schweiz kommt aus dem Kern, damit Band und Öffnungszeiten denselben Tag meinen.
export { heute } from '../../kern/hinweis.js';

/** «2026-12-24» wird «24. Dezember 2026». */
export function datumLesbar(tag) {
  return new Intl.DateTimeFormat('de-CH', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${tag}T00:00:00Z`));
}
