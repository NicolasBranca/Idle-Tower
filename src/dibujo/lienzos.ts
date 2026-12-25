// Pasa un Lienzo de src/arte a una textura de PixiJS, sin suavizado.
import { Texture } from 'pixi.js';
import type { Lienzo } from '../arte/lienzo.js';

export function aCanvas(l: Lienzo): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = l.w;
  c.height = l.h;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(l.w, l.h);
  const px = new Uint32Array(img.data.buffer);
  for (let i = 0; i < px.length; i++) {
    const v = l.px[i]!; // ARGB -> ABGR
    px[i] = ((v & 0xff00ff00) | ((v >>> 16) & 0xff) | ((v & 0xff) << 16)) >>> 0;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

export function aTextura(l: Lienzo): Texture {
  const t = Texture.from(aCanvas(l), true);
  t.source.scaleMode = 'nearest';
  return t;
}
