// Íconos de hechizos: un recorte de su efecto sobre el fondo oscuro del elemento.
import { ELEMENTO, partes, type HechizoId } from '../datos/hechizos';
import * as H from '../dibujo/hechizos';
import type { Pix } from '../dibujo/pixel';

const cache = new Map<string, string>();
function dibujo(h: HechizoId, r: number): Pix {
  const [forma, el] = partes(h);
  if (forma === 'orbe') return H.orbe(el, r, 15, 0);
  if (forma === 'nova') return H.nova(el, r, 26, 0);
  if (forma === 'haz') return H.haz(el, r, 62, 12, 0);
  if (forma === 'huella') return H.huella(el, r, 26, 0);
  return H.guardian(el, r, 28, 0);
}
export function icono(h: HechizoId, rango = 1): string {
  const clave = `${h}|${rango}`;
  let url = cache.get(clave);
  if (!url) {
    try {
      const p = dibujo(h, rango), c = document.createElement('canvas');
      c.width = c.height = 60;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = ELEMENTO[partes(h)[1]].fondo;
      ctx.fillRect(0, 0, 60, 60);
      const img = p.canvas();
      if (partes(h)[0] === 'haz') { ctx.translate(30, 30); ctx.rotate(-Math.PI / 4); ctx.drawImage(img, -img.width / 2, -img.height / 2); }
      else ctx.drawImage(img, Math.round(30 - img.width * (partes(h)[0] === 'orbe' ? 0.6 : 0.5)), Math.round(30 - img.height / 2));
      url = c.toDataURL();
    } catch {
      return ''; // los efectos todavía no cargaron
    }
    cache.set(clave, url);
  }
  return url;
}
