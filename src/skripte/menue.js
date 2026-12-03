// Menü «Die Seite wird zur Karte». Die echte Seite schrumpft mit runden Ecken zur Karte und gleitet nach rechts
// (breite Schirme) oder nach unten (Handy). Darunter liegt das Menü auf Espresso, dazwischen ziehen zwei Stoffschichten durch.
// Überfahren eines Namens blendet die Karte auf das Bild des Ziels über, die Wahl lässt sie zur ganzen Fläche wachsen.
// Bei «Bewegung reduzieren» blendet das Menü nur über. Ohne Skript steht im Kopf die einfache Zeile der Seiten.
const wurzel = document.documentElement;
const seite = document.querySelector('[data-seite]');
const menue = document.querySelector('[data-menue]');
const auf = document.querySelector('[data-menue-auf]');
const karte = document.querySelector('[data-menue-karte]');

// Dauer der Abläufe in Millisekunden, passend zu kopf.css.
const DAUER = { auf: 860, zu: 860, wahl: 640, aus: 420, ruhig: 300 };
const RUNDUNG = 22;
const klemme = (wert, min, max) => Math.min(max, Math.max(min, wert));

if (seite && menue && auf && karte && typeof menue.show === 'function' && 'inert' in HTMLElement.prototype) {
  wurzel.classList.add('js');
  auf.hidden = false;

  const etikett = karte.querySelector('[data-etikett]');
  const vorlage = karte.querySelector('[data-karte-bilder]');
  const zu = menue.querySelector('[data-menue-zu]');
  let bilder = null;
  let zustand = 'zu'; // zu, oeffnet, offen, schliesst, waehlt
  let ruhig = false;
  let y = 0;
  let uhr = 0;
  let gewaehlt = false;

  const danach = (ms, schritt) => {
    clearTimeout(uhr);
    uhr = setTimeout(schritt, ms);
  };

  // Die Bilder der Ziele laden erst beim ersten Öffnen. So zählen sie nicht zum Gewicht der Seite.
  const bilderLaden = () => {
    if (bilder) return;
    karte.append(vorlage.content.cloneNode(true));
    bilder = new Map([...karte.querySelectorAll('img')].map((bild) => [bild.dataset.fuer, bild]));
  };

  const zeigen = (name) => {
    if (!bilder || zustand === 'waehlt') return;
    for (const [fuer, bild] of bilder) bild.classList.toggle('an', fuer === name);
    if (name) etikett.textContent = name;
    karte.classList.toggle('zeigt', Boolean(name));
  };

  // Lage der Karte und der Ausschnitt der Seite darin. Die Seite wird wie ein Bild mit «cover» eingepasst:
  // so gross, dass sie die Karte füllt, auf dem breiten Schirm mit Blick auf ihre rechte Hälfte.
  const messen = () => {
    const b = seite.clientWidth;
    const h = innerHeight;
    const lang = seite.offsetHeight;
    const rand = klemme(b * 0.05, 20, 72);
    const quer = b >= 900 && b / h >= 1.1;
    let k;
    if (quer) {
      const oben = Math.max(b * 0.07, 84);
      const x = b * 0.63;
      k = { x, y: oben, b: b - rand - x, h: h - oben - Math.max(b * 0.075, 84) };
    } else {
      const breite = b * 0.92;
      k = { x: (b - breite) / 2, y: h * 0.82, b: breite, h: (breite * h) / b };
    }
    const s = Math.max(k.b / b, k.h / h);
    const sb = k.b / s;
    const sh = k.h / s;
    const sx = (b - sb) * (quer ? 0.7 : 0.5);
    const satz = {
      '--seite-y': `${y}px`,
      '--seite-zu': `inset(${y}px 0px ${lang - y - h}px 0px round 0px)`,
      '--seite-auf': `inset(${y}px ${b - sx - sb}px ${lang - y - sh}px ${sx}px round ${RUNDUNG / s}px)`,
      '--seite-karte': `translate(${k.x - s * sx}px, ${k.y}px) scale(${s})`,
      '--k-x': `${k.x}px`,
      '--k-y': `${k.y}px`,
      '--k-b': `${k.b}px`,
      '--k-h': `${k.h}px`,
      '--m-spalte': `${k.x - rand - 32}px`,
    };
    for (const [name, wert] of Object.entries(satz)) wurzel.style.setProperty(name, wert);
    wurzel.classList.toggle('karte-quer', quer);
    wurzel.classList.toggle('karte-hoch', !quer);
  };

  const aufraeumen = () => {
    clearTimeout(uhr);
    const fokusDrin = menue.contains(document.activeElement) || document.activeElement === document.body;
    if (menue.open) menue.close();
    seite.inert = false;
    wurzel.classList.remove('karte', 'karte-bewegt', 'karte-ruhig', 'karte-quer', 'karte-hoch', 'offen', 'schliesst', 'waehlt');
    for (const name of ['--seite-y', '--seite-zu', '--seite-auf', '--seite-karte', '--k-x', '--k-y', '--k-b', '--k-h', '--m-spalte']) wurzel.style.removeProperty(name);
    zustand = 'zu';
    if (fokusDrin) auf.focus({ preventScroll: true });
  };

  const oeffnen = () => {
    if (zustand !== 'zu') return;
    ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
    y = scrollY;
    bilderLaden();
    zeigen(null);
    karte.classList.remove('voll', 'aus');
    wurzel.classList.add('karte', ruhig ? 'karte-ruhig' : 'karte-bewegt');
    // Erst messen, wenn die Bildlaufleiste weg ist: Die Seite ist dann etwas breiter.
    messen();
    seite.inert = true;
    menue.show();
    zu.focus({ preventScroll: true });
    zustand = 'oeffnet';
    // Der Ausgangszustand muss einmal gezeichnet sein, sonst springt die Seite ohne Übergang zur Karte.
    void seite.offsetWidth;
    requestAnimationFrame(() => {
      wurzel.classList.add('offen');
      danach(ruhig ? DAUER.ruhig : DAUER.auf, () => {
        zustand = 'offen';
      });
    });
  };

  const schliessen = () => {
    if (zustand !== 'offen' && zustand !== 'oeffnet') return;
    zustand = 'schliesst';
    zeigen(null);
    wurzel.classList.remove('offen');
    wurzel.classList.add('schliesst');
    danach(ruhig ? DAUER.ruhig : DAUER.zu, aufraeumen);
  };

  // Wahl eines Ziels: Die Karte mit dem Bild des Ziels wächst zur ganzen Fläche, dann lädt die Seite.
  // Liegt das Ziel auf derselben Seite, springt sie hinter dem Bild dorthin, und das Bild blendet aus.
  const waehlen = (verweis) => {
    const ziel = new URL(verweis.href);
    const hierDrauf = ziel.pathname === location.pathname && ziel.hash !== '';
    if (ruhig) {
      if (hierDrauf) aufraeumen();
      location.assign(ziel.href);
      return;
    }
    zeigen(verweis.dataset.menueZiel);
    zustand = 'waehlt';
    gewaehlt = true;
    wurzel.classList.add('waehlt');
    karte.classList.add('voll');
    danach(DAUER.wahl, () => {
      if (!hierDrauf) {
        location.assign(ziel.href);
        return;
      }
      aufraeumen();
      location.assign(ziel.href);
      karte.classList.add('aus');
      setTimeout(() => {
        karte.classList.remove('voll', 'aus', 'zeigt');
        zeigen(null);
        gewaehlt = false;
      }, DAUER.aus);
    });
  };

  auf.addEventListener('click', oeffnen);
  zu.addEventListener('click', schliessen);
  karte.addEventListener('click', schliessen);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && zustand !== 'zu') {
      e.preventDefault();
      schliessen();
    }
  });

  for (const verweis of menue.querySelectorAll('[data-menue-ziel]')) {
    const name = verweis.dataset.menueZiel;
    verweis.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && zeigen(name));
    verweis.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && zeigen(null));
    verweis.addEventListener('focus', () => verweis.matches(':focus-visible') && zeigen(name));
    verweis.addEventListener('blur', () => zeigen(null));
    verweis.addEventListener('click', (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || zustand === 'waehlt' || zustand === 'schliesst') return;
      e.preventDefault();
      waehlen(verweis);
    });
  }

  // Solange das Menü offen ist, steht die Seite still. Manche Handys scrollen trotz «overflow: hidden».
  addEventListener('scroll', () => zustand !== 'zu' && scrollY !== y && scrollTo(0, y), { passive: true });
  addEventListener('resize', () => zustand !== 'zu' && !ruhig && messen());

  // Kommt jemand mit «Zurück» auf diese Seite, steht sie aus dem Zwischenspeicher noch als Karte da.
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    aufraeumen();
    karte.classList.remove('voll', 'aus', 'zeigt');
    zeigen(null);
    gewaehlt = false;
  });

  // Der Wechsel zur gewählten Seite blendet über. Alle anderen Seitenwechsel bleiben ohne Übergang.
  addEventListener('pageswap', (e) => {
    if (e.viewTransition && !gewaehlt) e.viewTransition.skipTransition();
  });
}
