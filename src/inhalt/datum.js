/** Heutiges Datum in der Schweiz als JJJJ-MM-TT. */
export function heute() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Zurich' }).format(new Date());
}

/** «2026-12-24» wird «24. Dezember 2026». */
export function datumLesbar(tag) {
  return new Intl.DateTimeFormat('de-CH', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${tag}T00:00:00Z`));
}
