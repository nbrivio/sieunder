import { z } from 'astro/zod';
import { betrieb as angaben } from '../../kern/betrieb.js';
import { heute, datumLesbar } from './datum.js';

const uhr = z.string().regex(/^\d{2}:\d{2}$/, 'Uhrzeit als HH:MM');
const wochentag = z.enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']);
const tag = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Datum als JJJJ-MM-TT');

// Eine Quelle für Name, Ort, Kontakt und Öffnungszeiten: Seite, Fuss und strukturierte Daten lesen hier.
// Name, Kurzbeschreibung, Person, E-Mail und Ort prüft der Kern. Hier steht, was diese Website zusätzlich verlangt.
const schema = z.looseObject({
  firma: z.string().min(1),
  strasse: z.string().min(1),
  plz: z.string().regex(/^\d{4}$/),
  land: z.string().length(2),
  // Weitere Schreibweisen, unter denen der Laden anderswo geführt wird (Google-Profil, Facebook).
  weitereNamen: z.array(z.string().min(1)).default([]),
  // Lage des Ladens für Karten und Suchmaschinen.
  geo: z.object({ breite: z.number().min(45.8).max(47.9), laenge: z.number().min(5.9).max(10.5), hinweis: z.string().optional() }),
  telefon: z.string().regex(/^\+41 \d{2} \d{3} \d{2} \d{2}$/),
  instagram: z.url(),
  facebook: z.url(),
  // Eintrag des Unternehmensprofils auf Google Maps (feste Kennung, ändert sich beim Umbenennen nicht).
  googleKarte: z.url(),
  // Wer im Laden berät. Steht so in den strukturierten Daten.
  team: z.array(z.object({ name: z.string().min(1), rolle: z.string().min(1).optional() })).min(1),
  zeiten: z
    .array(
      z.object({
        tage: z.string().min(1),
        wochentage: z.array(wochentag).min(1),
        // Leer heisst geschlossen. Jedes Paar ist «von, bis» und muss aufsteigend sein.
        offen: z.array(z.tuple([uhr, uhr]).refine(([von, bis]) => von < bis, '«von» liegt nach «bis».')),
      }),
    )
    .min(1),
  // Ferien und andere Tage, an denen der Laden ganz zu bleibt. «von» und «bis» zählen beide mit.
  ferien: z.array(z.object({ von: tag, bis: tag }).refine((f) => f.von <= f.bis, '«von» liegt nach «bis».')).default([]),
});

export const betrieb = schema.parse(angaben);

/** Telefonnummer für die Anzeige: geschützte Leerzeichen, damit sie nie umbricht. */
export const telefonAnzeige = betrieb.telefon.replaceAll(' ', '\u00a0');

/** Telefonnummer für tel:-Verweise, ohne Leerzeichen. */
export const telefonZiel = `tel:${betrieb.telefon.replaceAll(' ', '')}`;

/** «09:00» wird «9.00», so steht es im Laden an der Tür. */
const lesbar = (zeit) => zeit.replace(/^0/, '').replace(':', '.');

/** Öffnungszeiten als Zeilen für die Anzeige. */
export const zeitenZeilen = betrieb.zeiten.map(({ tage, offen }) => ({
  tage,
  text: offen.length === 0 ? 'geschlossen' : `${offen.map(([von, bis]) => `${lesbar(von)} bis ${lesbar(bis)}`).join(' und ')} Uhr`,
}));

/** Öffnungszeiten für die strukturierten Daten. */
export const zeitenDaten = betrieb.zeiten.flatMap(({ wochentage, offen }) =>
  offen.map(([opens, closes]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: wochentage, opens, closes })),
);

const index = { Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6 };
const minuten = (zeit) => Number(zeit.slice(0, 2)) * 60 + Number(zeit.slice(3));

/** Öffnungszeiten je Wochentag in Minuten seit Mitternacht, für die Anzeige «Jetzt geöffnet» im Browser. */
const wochenMinuten = Object.fromEntries(
  betrieb.zeiten.flatMap(({ wochentage, offen }) => (offen.length ? wochentage.map((tag) => [index[tag], offen.map(([von, bis]) => [minuten(von), minuten(bis)])]) : [])),
);

/** Ferien, die noch laufen oder bevorstehen. Der tägliche Neubau räumt vergangene weg. */
export const ferien = betrieb.ferien.filter((f) => f.bis >= heute());

/** Dasselbe samt Ferien: An diesen Tagen meldet die Anzeige nie «geöffnet» und nennt den nächsten offenen Tag. */
export const zeitenMinuten = { ...wochenMinuten, ferien: ferien.map(({ von, bis }) => [von, bis]) };

/** Ferien für die strukturierten Daten. Gleiche Uhrzeit für «opens» und «closes» heisst ganztags geschlossen. */
export const ferienDaten = ferien.map(({ von, bis }) => ({ '@type': 'OpeningHoursSpecification', validFrom: von, validThrough: bis, opens: '00:00', closes: '00:00' }));

/** Ferien als Sätze für die Anzeige. */
export const ferienZeilen = ferien.map(({ von, bis }) => (von === bis ? `Geschlossen am ${datumLesbar(von)}` : `Geschlossen vom ${datumLesbar(von)} bis und mit ${datumLesbar(bis)}`));

/** Routenplanung zum Laden. Der Verweis öffnet Google Maps, eingebettet wird nichts. */
export const route = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${betrieb.name}, ${betrieb.strasse}, ${betrieb.plz} ${betrieb.ort}`)}`;
