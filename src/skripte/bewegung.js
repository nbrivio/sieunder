// Status nach Schweizer Zeit, Scrollfortschritt je Kapitel und Sätze, deren Worte scharf werden.
// Fällt das Skript aus oder ist reduzierte Bewegung gewünscht, steht die Seite ruhig untereinander.
const TAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const uhr = (m) => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')}`;
const klemme = (x) => Math.min(1, Math.max(0, x));

/** Liefert, ob jetzt offen ist, und den Satz dazu. Zeiten und Ferien kommen aus inhalt/betrieb.json. */
export function lage(zeiten, jetzt = new Date()) {
  const teil = {};
  for (const p of new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(jetzt)) teil[p.type] = p.value;
  const min = (Number(teil.hour) % 24) * 60 + Number(teil.minute);
  // Der Kalendertag in der Schweiz, als UTC-Datum geführt: so stimmen Wochentag und Datum auch über die Zeitumstellung.
  const amTag = (d) => new Date(Date.UTC(Number(teil.year), Number(teil.month) - 1, Number(teil.day) + d));
  // Die Zeiten eines Tages. In den Ferien bleibt der Laden zu, egal welcher Wochentag ist.
  const offenAm = (datum) => {
    const tag = datum.toISOString().slice(0, 10);
    return (zeiten.ferien ?? []).some(([von, bis]) => von <= tag && tag <= bis) ? [] : (zeiten[datum.getUTCDay()] ?? []);
  };
  const heute = offenAm(amTag(0));
  for (const [von, bis] of heute) if (min >= von && min < bis) return { offen: true, text: `Jetzt geöffnet bis ${uhr(bis)} Uhr` };
  for (const [i, [von]] of heute.entries()) if (min < von) return { offen: false, text: `${i > 0 ? 'Mittagspause, wieder da um' : 'Wir öffnen heute um'} ${uhr(von)} Uhr` };
  for (let d = 1; d <= 60; d += 1) {
    const datum = amTag(d);
    const naechste = offenAm(datum);
    if (!naechste.length) continue;
    const wann = d === 1 ? 'morgen' : d < 7 ? `am ${TAGE[datum.getUTCDay()]}` : `am ${TAGE[datum.getUTCDay()]}, ${datum.getUTCDate()}. ${MONATE[datum.getUTCMonth()]}`;
    return { offen: false, text: `Wir öffnen ${wann} um ${uhr(naechste[0][0])} Uhr` };
  }
  return null;
}

for (const status of document.querySelectorAll('[data-zeiten]')) {
  const zeiten = JSON.parse(status.dataset.zeiten);
  const setzen = () => {
    const l = lage(zeiten);
    if (!l) return;
    status.classList.toggle('offen', l.offen);
    // Zahl und «Uhr» bleiben zusammen, damit «Uhr» nie allein auf der zweiten Zeile steht.
    status.querySelector('span').textContent = l.text.replace(/ Uhr$/, '\u00a0Uhr');
  };
  setzen();
  setInterval(setzen, 60000);
}

// Das Menü steht in menue.js. Mit Skript ersetzt dort das Wort «Menü» die Zeile der Seiten.
const wurzel = document.documentElement;

// Der Kopf weicht beim Hinunterscrollen und kommt beim Hochscrollen zurück. Ganz oben liegt er ohne Grund über dem Bild.
let zuletzt = scrollY;
const kopfStellen = () => {
  const y = scrollY;
  wurzel.classList.toggle('fest', y > 24);
  if (Math.abs(y - zuletzt) > 6) wurzel.classList.toggle('weg', y > zuletzt && y > 140);
  zuletzt = y;
};
addEventListener('scroll', kopfStellen, { passive: true });
kopfStellen();

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('bewegt');

  // Sätze in Worte teilen. Ohne Skript steht der Satz einfach da.
  const saetze = [...document.querySelectorAll('[data-worte]')].map((el) => {
    const worte = [];
    let davor = '';
    const teile = (knoten) => {
      for (const kind of [...knoten.childNodes]) {
        if (kind.nodeType === Node.ELEMENT_NODE) teile(kind);
        if (kind.nodeType !== Node.TEXT_NODE) continue;
        const stueck = document.createDocumentFragment();
        const text = kind.textContent;
        for (const t of text.split(/(\s+)/)) {
          if (!t.trim()) {
            stueck.append(t);
            continue;
          }
          // Folgt ein Satzzeichen direkt auf ein betontes Wort, bleibt es an ihm hängen und rutscht nie allein auf die nächste Zeile.
          if (/^[,.;:!?»]+$/.test(t) && !stueck.childNodes.length && worte.length && !/\s$/.test(davor)) {
            const zeichen = document.createElement('span');
            zeichen.className = 'zeichen';
            zeichen.textContent = t;
            worte.at(-1).append(zeichen);
            continue;
          }
          const wort = document.createElement('span');
          wort.className = 'wort';
          wort.textContent = t;
          stueck.append(wort);
          worte.push(wort);
        }
        davor = text;
        kind.replaceWith(stueck);
      }
    };
    teile(el);
    return { el, worte };
  });

  // Markenbilder: erscheinen beim Überfahren eines Namens und folgen dem Zeiger mit leichtem Nachziehen.
  const schau = document.querySelector('[data-schau]');
  if (schau) {
    const bilder = new Map([...schau.querySelectorAll('[data-marke]')].map((bild) => [bild.dataset.marke, bild]));
    const ohneZeiger = matchMedia('(hover: none)');
    let zielX = 0;
    let zielY = 0;
    let x = 0;
    let y = 0;
    let aktiv = null;
    let folgt = false;
    const folgen = () => {
      x += (zielX - x) * 0.16;
      y += (zielY - y) * 0.16;
      schau.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      if (aktiv) requestAnimationFrame(folgen);
      else folgt = false;
    };
    const zeigen = (name, vonX, vonY) => {
      aktiv = (name && bilder.get(name)) || null;
      for (const bild of bilder.values()) bild.classList.toggle('an', bild === aktiv);
      schau.classList.toggle('offen', Boolean(aktiv));
      if (!aktiv) return;
      zielX = x = vonX;
      zielY = y = vonY;
      if (!folgt) {
        folgt = true;
        requestAnimationFrame(folgen);
      }
    };
    for (const eintrag of document.querySelectorAll('[data-hat-bild]')) {
      eintrag.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && zeigen(eintrag.dataset.hatBild, e.clientX, e.clientY));
      eintrag.addEventListener('pointermove', (e) => {
        zielX = e.clientX;
        zielY = e.clientY;
      });
      eintrag.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && zeigen(null));
      eintrag.addEventListener('click', () => ohneZeiger.matches && zeigen(aktiv ? null : eintrag.dataset.hatBild, innerWidth / 2, innerHeight / 2));
    }
    addEventListener('scroll', () => ohneZeiger.matches && aktiv && zeigen(null), { passive: true });
  }

  // Der Gruss im Fuss schreibt sich einmal, sobald er ins Bild kommt.
  // Dasselbe gilt für den Lageplan: Seine Strassen zeichnen sich der Reihe nach.
  // Der Gruss steht als Bild in der Seite. Kurz bevor er ins Bild kommt, holen wir seine Linien in die Seite,
  // damit sich jedes Zeichen einzeln zeichnen kann. Schlägt das fehl, bleibt einfach das Bild stehen.
  const linienHolen = async (hand) => {
    const bilder = [...hand.querySelectorAll('img')];
    const svgs = await Promise.all(
      bilder.map(async (bild) => {
        const antwort = await fetch(bild.currentSrc || bild.src);
        if (!antwort.ok) throw new Error(antwort.statusText);
        const svg = new DOMParser().parseFromString(await antwort.text(), 'image/svg+xml').documentElement;
        if (svg.nodeName !== 'svg') throw new Error('kein SVG');
        svg.removeAttribute('width');
        svg.removeAttribute('height');
        svg.setAttribute('class', bild.className);
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', bild.alt);
        svg.setAttribute('focusable', 'false');
        return document.importNode(svg, true);
      }),
    );
    bilder.forEach((bild, i) => bild.replaceWith(svgs[i]));
    hand.querySelectorAll('path').forEach((pfad, i) => pfad.style.setProperty('--i', i));
  };
  for (const hand of document.querySelectorAll('[data-hand]')) {
    new IntersectionObserver(
      (eintraege, waechter) => {
        if (!eintraege[0].isIntersecting) return;
        waechter.disconnect();
        linienHolen(hand).catch(() => {});
      },
      { rootMargin: '600px 0px' },
    ).observe(hand);
  }

  for (const hand of document.querySelectorAll('[data-hand], [data-karte]')) {
    hand.querySelectorAll('.spur').forEach((pfad, i) => pfad.style.setProperty('--i', i));
    new IntersectionObserver(
      (eintraege, waechter) => {
        if (!eintraege[0].isIntersecting) return;
        hand.classList.add('schreibt');
        waechter.disconnect();
      },
      { threshold: 0.35 },
    ).observe(hand);
  }

  const rollen = [...document.querySelectorAll('[data-roll]')];
  const sichten = [...document.querySelectorAll('[data-sicht]')];
  let wartet = false;

  // Wie viel vom Startbild die Fläche zeigt. Daraus rechnet seite.css, wie klein das Bild in der Karte werden darf.
  const startbilder = [...document.querySelectorAll('.a-bild')];
  const ausschnitt = () => {
    for (const bild of startbilder) {
      if (!bild.offsetWidth) continue;
      const flaeche = bild.parentElement;
      bild.style.setProperty('--deckt-x', (flaeche.offsetWidth / bild.offsetWidth).toFixed(4));
      bild.style.setProperty('--deckt-y', (flaeche.offsetHeight / bild.offsetHeight).toFixed(4));
    }
  };

  const messen = () => {
    wartet = false;
    const h = innerHeight;
    for (const el of rollen) {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--p', klemme(-r.top / Math.max(1, r.height - h)).toFixed(4));
    }
    for (const el of sichten) {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--v', klemme((h - r.top) / (h + r.height)).toFixed(4));
    }
    for (const { el, worte } of saetze) {
      const r = el.getBoundingClientRect();
      // Unscharf sind Worte nur, solange ihr Satz gleich ins Bild kommt. Weit weg bleibt der Text lesbar.
      const nah = r.top < h * 1.6;
      const f = klemme((h * 0.92 - r.top) / (h * 0.5 + r.height * 0.5));
      worte.forEach((wort, i) => wort.classList.toggle('aus', nah && i / worte.length > f * 1.08 - 0.04));
    }
  };
  const anstossen = () => {
    if (wartet) return;
    wartet = true;
    requestAnimationFrame(messen);
  };
  addEventListener('scroll', anstossen, { passive: true });
  addEventListener('resize', () => {
    ausschnitt();
    anstossen();
  });
  ausschnitt();
  messen();
}
