// Wechsel des Auftaktbilds auf der Startseite: Bei jedem Laden kommt das nächste Bild, der erste Besuch beginnt beim ersten.
// Läuft im Kopf der Seite vor dem ersten Zeichnen, damit kein Bild aufblitzt. Gezählt wird nur im Browser.
// Der Text steht hier, weil astro.config.mjs daraus die Prüfsumme für die Content Security Policy bildet.
export const kopfBilder = 2;
export const kopfWechsel = `try{var v=localStorage.getItem('se-kopf'),n=v===null?0:(Number(v)+1)%${kopfBilder};localStorage.setItem('se-kopf',String(n));document.documentElement.dataset.kopf=String(n)}catch(e){}`;
