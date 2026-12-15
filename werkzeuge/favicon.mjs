// Erzeugt public/favicon.svg und public/favicon.ico aus dem Und-Zeichen des Logos und der vorhandenen public/favicon.png.
// Google verlangt ein Favicon als eigene, abrufbare Datei. Viele Dienste fragen zudem ohne Angabe nach /favicon.ico.
// Aufruf: node werkzeuge/favicon.mjs. Nötig nur, wenn sich Logo oder Favicon ändern.
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const logo = readFileSync(new URL('../src/assets/marke/logo.svg', import.meta.url), 'utf8');
// «Fill-5» ist im Logo das Und-Zeichen.
const d = logo.match(/<path[^>]*id="Fill-5"[^>]*>/)[0].match(/ d="([^"]*)"/)[1];
const zahlen = [...d.matchAll(/-?\d+(?:\.\d+)?/g)].map((m) => Number(m[0]));
const xs = zahlen.filter((_, i) => i % 2 === 0);
const ys = zahlen.filter((_, i) => i % 2 === 1);
const mitte = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
const masstab = 64 / Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
const r = (z) => Math.round(z * 1000) / 1000;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#413630"/><path fill="#fff" transform="translate(50 50) scale(${r(masstab)}) translate(${r(-mitte[0])} ${r(-mitte[1])})" d="${d.replace(/\s+/g, ' ').trim()}"/></svg>\n`;
writeFileSync(new URL('../public/favicon.svg', import.meta.url), svg);

// ICO mit einem eingebetteten PNG (48 auf 48), so wie es alle heutigen Browser lesen.
const png = await sharp(new URL('../public/favicon.png', import.meta.url).pathname).resize(48, 48).png().toBuffer();
const kopf = Buffer.alloc(22);
kopf.writeUInt16LE(0, 0);
kopf.writeUInt16LE(1, 2);
kopf.writeUInt16LE(1, 4);
kopf.writeUInt8(48, 6);
kopf.writeUInt8(48, 7);
kopf.writeUInt8(0, 8);
kopf.writeUInt8(0, 9);
kopf.writeUInt16LE(1, 10);
kopf.writeUInt16LE(32, 12);
kopf.writeUInt32LE(png.length, 14);
kopf.writeUInt32LE(22, 18);
writeFileSync(new URL('../public/favicon.ico', import.meta.url), Buffer.concat([kopf, png]));
console.log('✓ favicon.svg und favicon.ico geschrieben');
