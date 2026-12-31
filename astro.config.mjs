import { defineConfig } from 'astro/config';
import { createHash } from 'node:crypto';
import { seitenbau } from './kern/astro.mjs';
import { kopfWechsel } from './src/skripte/kopfwechsel.js';

export default defineConfig(
  seitenbau({
    csp: {
      'media-src': "'self'",
      // Nur für den handgeschriebenen Gruss: bewegung.js holt seine Linien von der eigenen Adresse.
      'connect-src': "'self'",
    },
    // Das kleine Skript im Kopf der Startseite (Wechsel des Auftaktbilds) steht als Text in der Seite und braucht seine Prüfsumme.
    skripte: [`sha256-${createHash('sha256').update(kopfWechsel).digest('base64')}`],
  }),
);
