import { defineConfig } from 'astro/config';
import { execFileSync } from 'node:child_process';
import { copyFileSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sitemap from '@astrojs/sitemap';
import { weiterleitungen } from './src/inhalt/weiterleitungen.js';
import { kopfWechsel } from './src/skripte/kopfwechsel.js';

// Adresse und Unterpfad kommen aus der Umgebung, damit dieselbe Quelle auf der Testadresse
// und später auf www.sieunder-dessous.ch läuft. Die bisherige Seite ist unter www indexiert,
// deshalb bleibt www die Hauptadresse (Canonical, Sitemap, strukturierte Daten).
const site = process.env.SITE_ADRESSE ?? 'https://www.sieunder-dessous.ch';
const base = process.env.SITE_PFAD ?? '/';

// Letzte inhaltliche Änderung je Seite, aus der Versionsgeschichte der Dateien, aus denen sie entsteht.
// So steht in der Sitemap ein ehrliches Datum und nicht der Tag des täglichen Neubaus.
const quellen = {
  '/': ['inhalt/start.json', 'inhalt/marken.json', 'inhalt/betrieb.json', 'src/pages/index.astro'],
  '/marken/': ['inhalt/seiten.json', 'inhalt/marken.json', 'src/pages/marken.astro'],
  '/ueber-uns/': ['inhalt/seiten.json', 'inhalt/start.json', 'src/pages/ueber-uns.astro'],
  '/beratung/brustprothesen/': ['inhalt/seiten.json', 'inhalt/start.json', 'src/pages/beratung/brustprothesen.astro'],
  '/geschenkideen/': ['inhalt/geschenke.json', 'src/pages/geschenkideen/[...rest].astro'],
  '/impressum/': ['inhalt/seiten.json', 'inhalt/betrieb.json', 'src/pages/impressum.astro'],
  '/datenschutz/': ['inhalt/seiten.json', 'inhalt/betrieb.json', 'src/pages/datenschutz.astro'],
};
function geaendert(adresse) {
  const pfad = new URL(adresse).pathname.slice(base.replace(/\/$/, '').length) || '/';
  // Sortiments- und Anlassseiten entstehen alle aus inhalt/sortiment.json.
  const dateien = quellen[pfad] ?? ['inhalt/sortiment.json', 'inhalt/marken.json', 'src/pages/[seite].astro'];
  if (!dateien) return undefined;
  try {
    return execFileSync('git', ['log', '-1', '--format=%cI', '--', ...dateien], { encoding: 'utf8' }).trim() || undefined;
  } catch {
    return undefined;
  }
}

// Bild-Sitemap: Zu jeder Seite die Bilder aus ihrem Hauptteil, damit die Bildersuche sie der Seite zuordnet.
// Gelesen aus der gebauten Seite, so stimmt die Liste immer mit dem überein, was wirklich dort steht.
function bilderInSitemap(ordner) {
  const datei = `${ordner}sitemap-0.xml`;
  if (!existsSync(datei)) return;
  const xml = readFileSync(datei, 'utf8').replace(/<url><loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g, (eintrag, loc, rest) => {
    const pfad = new URL(loc).pathname.slice(base.replace(/\/$/, '').length);
    const html = `${ordner}${pfad.replace(/^\//, '')}index.html`;
    if (!existsSync(html)) return eintrag;
    const text = readFileSync(html, 'utf8');
    const haupt = text.slice(text.indexOf('<main'), text.indexOf('</main>'));
    const bilder = [...new Set([...haupt.matchAll(/<img\s[^>]*?src="([^"]+\.(?:webp|jpe?g|png|avif))"/g)].map((m) => new URL(m[1].replaceAll('&amp;', '&'), loc).href))];
    const zusatz = bilder.map((url) => `<image:image><image:loc>${url}</image:loc></image:image>`).join('');
    return `<url><loc>${loc}</loc>${rest}${zusatz}</url>`;
  });
  writeFileSync(datei, xml);
}

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { syntaxHighlight: false },
  integrations: [
    sitemap({
      // Interne Arbeitsseiten und Weiterleitungen der bisherigen Adressen gehören nicht in die Sitemap.
      filter: (seite) => !seite.includes('/grundlagen/') && !Object.keys(weiterleitungen).some((alt) => seite.endsWith(`${alt}/`)),
      serialize: (eintrag) => ({ ...eintrag, lastmod: geaendert(eintrag.url) }),
    }),
    {
      // Die bisherige Seite lieferte ihre Sitemap unter /sitemap.xml. Wer sie so eingereicht hat, findet sie weiter dort.
      name: 'sitemap-alter-pfad',
      hooks: {
        'astro:build:done': ({ dir }) => {
          const ordner = fileURLToPath(dir);
          bilderInSitemap(ordner);
          copyFileSync(`${ordner}sitemap-index.xml`, `${ordner}sitemap.xml`);
        },
      },
    },
  ],
  security: {
    // GitHub Pages erlaubt keine eigenen Server-Kopfzeilen, deshalb als Meta-Angabe.
    // Stile und Skripte werden beim Bau mit Prüfsummen eingetragen. Die Seite spricht mit keinem fremden Server.
    csp: {
      directives: [
        "default-src 'none'",
        "img-src 'self' data:",
        "font-src 'self'",
        "media-src 'self'",
        // Nur für den handgeschriebenen Gruss: bewegung.js holt seine Linien von der eigenen Adresse.
        "connect-src 'self'",
        "manifest-src 'self'",
        "base-uri 'self'",
        "form-action 'none'",
      ],
      // Das kleine Skript im Kopf der Startseite (Wechsel des Auftaktbilds) steht als Text in der Seite und braucht seine Prüfsumme.
      scriptDirective: {
        hashes: [`sha256-${createHash('sha256').update(kopfWechsel).digest('base64')}`],
      },
    },
  },
});
