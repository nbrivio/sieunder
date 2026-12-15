import { z } from 'astro/zod';
import roh from '../../inhalt/hinweis.json';
import { heute } from './datum.js';

const tag = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Datum als JJJJ-MM-TT');

// Das Band zeigt auf dem Handy höchstens drei Zeilen, sonst zwei. Auf 320 Pixel passen rund 30 Zeichen je Zeile,
// alles darüber wird stillschweigend abgeschnitten. Darum hier eine harte Grenze: lieber ein fehlgeschlagener
// Bau als ein Hinweis, dessen Schluss auf dem Handy fehlt. Der Browser-Durchlauf misst zusätzlich nach.
const MAX_ZEICHEN = 88;

const schema = z
  .object({
    text: z.string(),
    von: tag.nullable(),
    bis: tag.nullable(),
    // Freiwillig: interne Seite, auf die das Band verweist, etwa /valentinstag/.
    ziel: z.string().regex(/^\/([a-z0-9-]+\/)*$/, 'Interner Pfad mit Schrägstrich am Ende').optional(),
  })
  .refine((h) => h.text === '' || (h.von && h.bis), 'Ein Hinweis braucht «von» und «bis».')
  .refine((h) => !h.von || !h.bis || h.von <= h.bis, '«von» liegt nach «bis».')
  .refine(
    (h) => h.text.length <= MAX_ZEICHEN,
    `Der Hinweis ist zu lang: hoechstens ${MAX_ZEICHEN} Zeichen, sonst wird er auf dem Handy abgeschnitten.`,
  );

const hinweis = schema.parse(roh);

/** Der Hinweis, falls heute einer gilt, sonst null. Der tägliche Neubau hält das aktuell. */
export function gueltigerHinweis(stichtag = heute()) {
  if (!hinweis.text) return null;
  return hinweis.von <= stichtag && stichtag <= hinweis.bis ? hinweis.text : null;
}

/** Die Seite, auf die der gültige Hinweis verweist, falls er eine nennt. */
export function hinweisZiel(stichtag = heute()) {
  return gueltigerHinweis(stichtag) ? (hinweis.ziel ?? null) : null;
}
