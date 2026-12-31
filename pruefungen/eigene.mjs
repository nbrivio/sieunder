// Prüfungen, die nur für diese Website gelten. Sie laufen nach denen des Kerns. b.melde(ort, text) hält einen Befund fest.
import { readFile } from 'node:fs/promises';

/** Nach dem Seiten-Gate. */
export async function gate({ b }) {
  // Der Wechsel des Auftaktbilds steht als Text im Kopf der Startseite.
  const start = await readFile('dist/index.html', 'utf8');
  if (!start.includes("localStorage.getItem('se-kopf')")) b.melde('/', 'Wechsel des Auftaktbilds fehlt');
}

/** Nach dem Browser-Durchlauf. */
export async function browser({ b, browser, adresse }) {
  // Das Auftaktbild wechselt bei jedem Laden und beginnt beim ersten.
  const kontext = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const fenster = await kontext.newPage();
  const folge = [];
  for (let i = 0; i < 3; i += 1) {
    await fenster.goto(`${adresse}/`, { waitUntil: 'load' });
    folge.push(await fenster.evaluate(() => document.documentElement.dataset.kopf));
  }
  if (folge.join() !== '0,1,0') b.melde('/', `Auftaktbilder wechseln nicht der Reihe nach: ${folge.join(', ')}`);
  await kontext.close();
}
