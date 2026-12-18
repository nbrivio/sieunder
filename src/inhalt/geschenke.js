import { z } from 'astro/zod';
import roh from '../../inhalt/geschenke.json';
import { sichtbar } from './sichtbar.js';

// Seite /geschenkideen/: Geschenke für Partnerin und Partner nach Anlass, Gutschein und häufige Fragen.
// Mit eigenem «freigegeben» (siehe sichtbar.js). Von der Startseite aus nur im Fuss verlinkt.
const titel = z.string().min(1).max(60).refine((t) => !/\.\*?$/.test(t), 'Titel enden ohne Punkt.');
const absaetze = z.array(z.string().min(20)).min(1);

const schema = z.object({
  _hinweis: z.string().optional(),
  freigegeben: z.boolean(),
  seitentitel: z.string().min(10).max(60),
  beschreibung: z.string().min(50).max(160),
  titel,
  lead: z.string().min(10).max(200),
  bild: z.string().regex(/^[a-z0-9/-]+\.jpg$/),
  alt: z.string().min(10),
  anlaesseTitel: titel,
  anlaesseLead: z.string().min(10).max(200),
  anlaesse: z.array(z.object({ name: z.string().min(3).max(30), text: z.string().min(20).max(500), sie: z.string().min(5).optional(), er: z.string().min(5).optional() })).min(1),
  maennerTitel: titel,
  maennerText: absaetze,
  gutscheinTitel: titel,
  gutscheinText: absaetze,
  fragenTitel: titel,
  fragen: z.array(z.object({ frage: z.string().min(10).max(160), antwort: z.string().min(20).max(500) })).min(1),
});

export const geschenke = schema.parse(roh);
/** Die Seite erscheint in diesem Bau. */
export const geschenkeSichtbar = sichtbar(geschenke);
