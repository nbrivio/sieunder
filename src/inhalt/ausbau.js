import { z } from 'astro/zod';
import roh from '../../inhalt/ausbau.json';
import { marken } from './marken.js';
import { sichtbar } from './sichtbar.js';

// Erweiterungen bestehender Seiten: Markentexte, Anfahrt, Ausbau der Seite Brustprothesen.
// Jeder Teil hat sein eigenes «freigegeben» (siehe sichtbar.js).
const titel = z.string().min(1).max(60).refine((t) => !/\.\*?$/.test(t), 'Titel enden ohne Punkt.');
const absaetze = z.array(z.string().min(20)).min(1);

const schema = z.object({
  _hinweis: z.string().optional(),
  markentexte: z.object({ freigegeben: z.boolean(), titel, texte: z.record(z.string(), z.string().min(20).max(300)) }),
  anfahrt: z.object({ freigegeben: z.boolean(), titel, text: absaetze, gebiet: z.array(z.string().min(2)).min(1), region: z.string().min(2) }),
  brustprothesen: z.object({
    freigegeben: z.boolean(),
    teile: z.array(z.object({ titel, text: absaetze })).min(1),
    fragenTitel: titel,
    fragen: z.array(z.object({ frage: z.string().min(10).max(160), antwort: z.string().min(20).max(500) })).min(1),
    terminTitel: titel,
    terminText: z.string().min(20).max(300),
  }),
});

const daten = schema.parse(roh);

const bekannt = new Set(marken.map((m) => m.name));
for (const name of Object.keys(daten.markentexte.texte)) {
  if (!bekannt.has(name)) throw new Error(`inhalt/ausbau.json: Markentext für «${name}», die Marke fehlt in inhalt/marken.json.`);
}

export const ausbau = daten;
/** Text zu einer Marke, falls die Markentexte in diesem Bau erscheinen. */
export const markenText = (name) => (sichtbar(daten.markentexte) ? daten.markentexte.texte[name] : undefined);
/** Das Einzugsgebiet gilt für die strukturierten Daten immer: Es behauptet nichts, was nicht ohnehin stimmt. */
export const einzugsgebiet = { orte: daten.anfahrt.gebiet, region: daten.anfahrt.region };
