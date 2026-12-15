/** Breite und Höhe einer Zeile des handgeschriebenen Grusses, aus ihrem Rahmen (viewBox). */
export const masse = (zeile) => {
  const [, , breite, hoehe] = zeile.rahmen.split(' ').map(Number);
  return { breite: Math.round(breite), hoehe: Math.round(hoehe) };
};
