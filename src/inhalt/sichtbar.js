import { istLive } from '../../kern/stufe.js';

// Neue Inhalte tragen ein eigenes «freigegeben». Auf der Testadresse erscheinen auch Entwürfe, damit Sandra und Denise
// sie dort lesen können. Auf der richtigen Adresse erscheint nur, was freigegeben ist. Anders als bei seiten.json
// bricht der Bau dann nicht ab: Ein Entwurf fehlt einfach, bis er freigegeben ist.
export const sichtbar = (eintrag) => !istLive || eintrag.freigegeben === true;
export const entwurf = (eintrag) => eintrag.freigegeben !== true;
