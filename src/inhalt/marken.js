import { z } from 'astro/zod';
import roh from '../../inhalt/marken.json';

// Die geführten Marken, eine Quelle für Startseite, Markenseiten und Kurzfassung.
// «fuer» ordnet die Marke den Welten zu (bestätigt von Nicolas, 7. Dez. 26). «namen» nennt sie in einer Welt anders, etwa Mey Men.
const schema = z
  .array(z.object({
      name: z.string().min(1),
      fuer: z.array(z.enum(['sie', 'er', 'mehr', 'bad'])).min(1),
      namen: z.object({ sie: z.string().min(1), er: z.string().min(1), mehr: z.string().min(1), bad: z.string().min(1) }).partial().strict().optional(),
      // Dateiname unter src/assets/bilder/marken/. Das Bild erscheint, wenn man auf der Startseite über den Namen fährt.
      bild: z.string().regex(/^[a-z0-9-]+\.(jpg|png)$/, 'Dateiname klein, mit Bindestrichen, als jpg oder png').optional(),
    }))
  .min(1)
  .refine((liste) => new Set(liste.map((m) => m.name)).size === liste.length, 'Eine Marke steht doppelt in der Liste.');

export const marken = schema.parse(roh);

// Die Welten in der Reihenfolge der Markenseite.
export const welten = [
  { schluessel: 'sie', titel: 'Für Sie' },
  { schluessel: 'er', titel: 'Für Ihn' },
  { schluessel: 'mehr', titel: '& mehr' },
  { schluessel: 'bad', titel: 'Bademode' },
];

/** Namen der Marken einer Welt, so wie sie dort heissen. */
export const markenIn = (schluessel) =>
  marken.filter((m) => m.fuer.includes(schluessel)).map((m) => m.namen?.[schluessel] ?? m.name);
