import { z } from 'astro/zod';
import roh from '../../inhalt/sortiment.json';
import { marken, markenIn } from './marken.js';
import { sichtbar } from './sichtbar.js';

// Sortiments- und Anlassseiten (etwa /dessous/ oder /gutscheine/). Eine Seite je Eintrag, alle mit demselben Aufbau:
// Kopf mit Bild, Kapitel, geführte Marken, Besuch planen. Ohne Freigabe nur auf der Testadresse (siehe sichtbar.js).
const titel = z.string().min(1).max(60).refine((t) => !/\.\*?$/.test(t), 'Titel enden ohne Punkt.');
const kopf = { freigegeben: z.boolean(), seitentitel: z.string().min(10).max(60), beschreibung: z.string().min(50).max(160), titel, lead: z.string().min(10).max(200) };
const ziel = z.string().regex(/^\/([a-z0-9-]+\/)*$/, 'Interner Pfad mit Schrägstrich am Ende');

const seite = z.object({
  ...kopf,
  schluessel: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1).max(30),
  // Anlässe (etwa eine Saisonseite) stehen nicht in der Übersicht der Sortimente, aber in Sitemap und llms.txt.
  anlass: z.boolean().optional(),
  bild: z.string().regex(/^[a-z0-9/-]+\.jpg$/),
  alt: z.string().min(10),
  marken: z.union([z.object({ welt: z.enum(['sie', 'er', 'mehr', 'bad']) }), z.object({ namen: z.array(z.string()).min(1) })]).optional(),
  teile: z.array(z.object({ titel, text: z.array(z.string().min(20)).min(1), verweis: z.object({ text: z.string().min(3), ziel }).optional() })).min(1),
});

const schema = z.object({ _hinweis: z.string().optional(), uebersicht: z.object(kopf), seiten: z.array(seite).min(1) });
const daten = schema.parse(roh);

const bekannt = new Set(marken.map((m) => m.name));
for (const s of daten.seiten) {
  for (const name of s.marken?.namen ?? []) {
    if (!bekannt.has(name)) throw new Error(`inhalt/sortiment.json, ${s.schluessel}: Marke «${name}» fehlt in inhalt/marken.json.`);
  }
}

/** Die Marken einer Sortimentsseite, so wie sie im Laden heissen. */
export const markenFuer = (s) => (s.marken ? ('welt' in s.marken ? markenIn(s.marken.welt) : s.marken.namen) : []);

export const uebersicht = daten.uebersicht;
/** Alle Seiten, die in diesem Bau erscheinen. */
export const sortiment = daten.seiten.filter(sichtbar);
/** Die Sortimente ohne Anlässe, für Übersicht und Navigation. */
export const sortimente = sortiment.filter((s) => !s.anlass);
/** Die Übersicht erscheint, sobald sie selbst und mindestens ein Sortiment sichtbar sind. */
export const uebersichtSichtbar = sichtbar(uebersicht) && sortimente.length > 0;
/** Pfad einer Sortimentsseite. */
export const zielVon = (s) => `/${s.schluessel}/`;
