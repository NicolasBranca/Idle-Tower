// Los 30 hechizos: la forma define la composición y el elemento, el núcleo y los colores.
import type { Elemento, Forma } from '../datos/hechizos';
import { Azar } from '../sim/azar';
import { color, Pix } from './pixel';

interface Paleta { cols: string[]; rampa: [string, string, string]; brillo: string; aro: string; aro2: string; suelo: string }
export const PALETA: Record<Elemento, Paleta> = {
  fuego: { cols: ['#ffd766', '#ff8a30', '#e0402a', '#fff3b8'], rampa: ['#c0302a', '#ff8a30', '#ffe08a'], brillo: '#ff7a28', aro: '#ffc94d', aro2: '#ff8a30', suelo: '#2a0e0a' },
  hielo: { cols: ['#73eff7', '#ffffff', '#4aa8e8'], rampa: ['#2f8fd0', '#8fe6fb', '#ffffff'], brillo: '#4aa8e8', aro: '#ffffff', aro2: '#73eff7', suelo: '#0e1a33' },
  rayo: { cols: ['#fff3b8', '#ffffff', '#73c4ff'], rampa: ['#3a6fe0', '#73c4ff', '#ffffff'], brillo: '#3a6fe0', aro: '#ffffff', aro2: '#73c4ff', suelo: '#0d1240' },
  tierra: { cols: ['#c98f5a', '#ffc94d', '#8f5030'], rampa: ['#6b3d24', '#b8773f', '#f0c48a'], brillo: '#c9783a', aro: '#ffc94d', aro2: '#c98f5a', suelo: '#1a0d14' },
  luz: { cols: ['#ffffff', '#fff3b8', '#ffc94d'], rampa: ['#e0b050', '#fff3b8', '#ffffff'], brillo: '#ffc94d', aro: '#ffc94d', aro2: '#fff3b8', suelo: '#3a2c10' },
  sombra: { cols: ['#d25cf0', '#ff7ad9', '#6a2fb0', '#ffffff'], rampa: ['#6a2fb0', '#d25cf0', '#ffc9f4'], brillo: '#4a1a86', aro: '#d25cf0', aro2: '#ff7ad9', suelo: '#12081f' },
};

export const FX = ['1', '1-b', '2', '2-b', '3', '4', '4-b', '8', '8-b', '9', '11', '11-b', '13', '14'];
const ANCHO_FX: Record<string, number> = { '1': 112, '1-b': 112, '2': 140, '2-b': 140, '3': 127, '4': 102, '4-b': 102, '8': 193, '8-b': 193, '9': 79, '11': 83, '11-b': 83, '13': 126, '14': 81 };
const tiras = new Map<string, Pix>();

export async function cargarFx(base: string) {
  await Promise.all(FX.map(async (n) => {
    const img = new Image();
    img.src = `${base}arte/fx/${n}.png`;
    await img.decode();
    const c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const ctx = c.getContext('2d', { willReadFrequently: true })!;
    ctx.drawImage(img, 0, 0);
    const p = new Pix(img.width, img.height);
    p.px.set(new Uint32Array(ctx.getImageData(0, 0, img.width, img.height).data.buffer));
    tiras.set(n, p);
  }));
}

/** Cuadro i de una tira, recortado a lo que tiene dibujo. */
export function cuadroFx(n: string, i: number): Pix {
  const t = tiras.get(n)!, w = ANCHO_FX[n]!;
  i = i % Math.floor(t.w / w);
  let x0 = w, y0 = t.h, x1 = 0, y1 = 0;
  for (let y = 0; y < t.h; y++) for (let x = 0; x < w; x++) if (t.get(i * w + x, y) >>> 24) {
    x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
  }
  if (x1 < x0) return new Pix(1, 1);
  const o = new Pix(x1 - x0 + 1, y1 - y0 + 1);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) o.px[(y - y0) * o.w + (x - x0)] = t.get(i * w + x, y);
  return o;
}

/** Pieza central de cada elemento, del ancho pedido. f: cuadro de animación (0 a 3). */
export function nucleo(el: Elemento, ancho: number, f: number): Pix {
  if (el === 'fuego') return cuadroFx('9', f % 3).aAncho(ancho);
  if (el === 'hielo') return cuadroFx('1-b', 3 + (f % 2)).aAncho(ancho);
  if (el === 'rayo') return cuadroFx('2', 1 + (f % 2)).aAncho(ancho);
  if (el === 'tierra') return cuadroFx('8-b', 8 + (f % 2)).aAncho(ancho);
  if (el === 'sombra') return cuadroFx('4-b', 1 + (f % 2)).girado(f).aAncho(ancho);
  // luz: se dibuja por código
  const T = Math.max(5, Math.round(ancho)), p = new Pix(T, T), c = (T - 1) / 2;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + f * 0.19, l = c * (i % 2 ? 0.7 : 1);
    p.poli([[c + l * Math.cos(a), c + l * Math.sin(a)], [c + c * 0.3 * Math.cos(a + 0.5), c + c * 0.3 * Math.sin(a + 0.5)], [c + c * 0.3 * Math.cos(a - 0.5), c + c * 0.3 * Math.sin(a - 0.5)]], color(i % 2 ? '#ffc94d' : '#fff3b8'));
  }
  for (const [k, col] of [[0.46, '#0d0b1a'], [0.4, '#f0a93a'], [0.32, '#ffd766'], [0.2, '#ffffff']] as const) p.elipse(c, c, c * k + (col === '#0d0b1a' ? 1 : 0), c * k + (col === '#0d0b1a' ? 1 : 0), color(col));
  return p;
}

const semilla = (el: Elemento, forma: Forma, r: number, f: number) => el.length * 97 + forma.length * 31 + r * 7 + f;

/** Proyectil del Orbe. radio: tamaño visible en píxeles de arte. Mira hacia la derecha. */
export function orbe(el: Elemento, r: number, radio: number, f: number): Pix {
  const P = PALETA[el], R = new Azar(semilla(el, 'orbe', r, f)), cols = P.cols.map((c) => color(c));
  const p = new Pix(radio * 4.6, radio * 3), cx = p.w * 0.6, cy = p.h / 2;
  const grande = radio * [1.5, 1.6, 1.3, 1.45][r]!;
  p.brillo(cx, cy, radio * 1.4, P.brillo, r === 3 ? 5 : 4);
  if (el !== 'fuego') for (let i = 1; i <= 3; i++) p.elipse(cx - radio * 0.55 * i, cy, radio * (0.6 - i * 0.13), radio * (0.45 - i * 0.1), color(P.cols[0]!, 150 - i * 35));
  const bola = nucleo(el, grande, f);
  if (r >= 2) {
    const n = r === 2 ? 3 : 5, chico = nucleo(el, grande * 0.45, f + 1);
    for (let i = 0; i < n; i++) {
      const q = (i / n) * Math.PI * 2 + f * (Math.PI / 2 / n) + 0.3;
      p.pegar(chico, cx + radio * 1.2 * Math.cos(q), cy + radio * 1.1 * Math.sin(q));
    }
  }
  p.pegar(bola, cx - (el === 'fuego' ? radio * 0.25 : 0), cy);
  if (r >= 2) { p.aro(cx, cy, radio * 1.15, color(P.aro), 2, 1, 7, f / 4); p.aro(cx, cy, radio * 1.3, color(P.aro2), 1, 1, 11, -f / 4); }
  if (r === 3) p.runas(cx, cy, radio * 1.42, color(P.cols[3] ?? P.aro), 16, f * 0.1);
  p.chispas(p.w * 0.22, cy, 2, radio * 0.8, [5, 10, 20, 40][r]!, cols, R);
  return p;
}

/** Explosión de radio exacto. */
export function nova(el: Elemento, r: number, radio: number, f: number): Pix {
  const P = PALETA[el], R = new Azar(semilla(el, 'nova', r, f)), cols = P.cols.map((c) => color(c));
  const T = radio * 2 + 6, p = new Pix(T, T), c = p.w / 2;
  p.brillo(c, c, radio * 0.95, P.brillo, 4, 1, 40);
  if (el === 'sombra') {
    if (r >= 1) {
      const n = [1, 1, 3, 5][r]!;
      for (let i = 0; i < n; i++) {
        const q = (i / n) * Math.PI * 2 + f * 0.5 - 1.2, d = r >= 2 ? radio * 0.5 : 0;
        p.pegar(cuadroFx('4-b', 1).girado(i + f).aAncho(radio * (r >= 2 ? 0.8 : 1.5)), c + d * Math.cos(q), c + d * Math.sin(q));
      }
    } else p.pegar(nucleo(el, radio * 1.4, f), c, c);
    const k = radio * [0, 0.2, 0.3, 0.36][r]!;
    if (k) { p.elipse(c, c, k, k, color('#0d0b1a')); p.aro(c, c, k + 1, color('#ffffff')); p.aro(c, c, k + 4, color(P.aro2), 3); }
  } else {
    const n = [0, 6, 10, 16][r]!;
    for (let i = 0; i < n; i++) {
      const q = (i / n) * Math.PI * 2 + f * 0.09;
      const desde = radio * 0.42, largo = radio * (i % 2 || r < 2 ? 0.5 : 0.38);
      if (el === 'fuego') p.pegar(cuadroFx('11-b', (i + f) % 4).aAncho(radio * 0.42), c + radio * 0.68 * Math.cos(q), c + radio * 0.68 * Math.sin(q));
      else if (el === 'rayo') p.rayo([c, c], [c + radio * 0.94 * Math.cos(q), c + radio * 0.94 * Math.sin(q)], R, 3, [color(P.rampa[0]), color(P.rampa[1]), color(P.rampa[2])], 0, 0.2);
      else p.cristal(c + desde * Math.cos(q), c + desde * Math.sin(q), largo, q, P.rampa, radio * 0.09);
    }
    p.pegar(nucleo(el, radio * (r ? 0.95 : 1.5), f), c, c);
    if (r === 3 && el !== 'fuego') for (let i = 0; i < 8; i++) {
      const q = (i / 8) * Math.PI * 2 - f * 0.12 + 0.39;
      p.cristal(c + radio * 0.08 * Math.cos(q), c + radio * 0.08 * Math.sin(q), radio * 0.22, q, P.rampa);
    }
  }
  p.aro(c, c, radio, color(P.aro), r >= 2 ? 2 : 1, 1, r === 2 ? 14 : 0, f / 4);
  if (r === 3) { p.aro(c, c, radio - 5, color(P.aro2), 2, 1, 24, -f / 4); p.runas(c, c, radio * 0.86, color(P.aro), 22, f * 0.07); }
  p.chispas(c, c, radio * 0.45, radio * 0.98, [4, 12, 26, 56][r]!, cols, R, r === 3 ? 2 : 1);
  return p;
}

/** Haz horizontal desde la izquierda. mitad: medio ancho exacto del golpe. */
export function haz(el: Elemento, r: number, largo: number, medio: number, f: number): Pix {
  const P = PALETA[el], R = new Azar(semilla(el, 'haz', r, f));
  const p = new Pix(largo, medio * 2 + 14), cy = p.h / 2, L = p.w;
  const C3 = [color(P.rampa[0]), color(P.rampa[1]), color(P.rampa[2])], cols = P.cols.map((c) => color(c));
  if (r === 0) {
    p.elipse(L / 2, cy, L / 2, medio, color(P.brillo, 40));
    p.rayo([2, cy], [L - 6, cy], R, 3, C3, 0, medio / L);
  } else {
    for (let x = 0; x < L; x++) for (let y = -medio; y <= medio; y++) p.mezclar(x, Math.round(cy + y), color(P.brillo, Math.abs(y) > medio - 2 ? 130 : 45));
    if (r === 3) for (const [w, a, col] of [[1.1, 90, P.rampa[0]], [0.7, 160, P.rampa[1]], [0.4, 255, P.rampa[2]], [0.18, 255, '#ffffff']] as const)
      for (let x = 4; x < L - 8; x++) for (let y = -medio * w * 0.7; y <= medio * w * 0.7; y++) p.mezclar(x, Math.round(cy + y), color(col, a));
    const desvio = (medio * 0.8) / L;
    p.rayo([2, cy - medio * 0.3], [L - 10, cy], R, r === 1 ? 4 : 5, C3, 3 + r, desvio);
    if (r >= 2) p.rayo([2, cy + medio * 0.3], [L - 10, cy], R, 4, C3, 2 + r, desvio);
    if (r === 1) p.aro(L - medio, cy, medio * 0.7, color(P.aro), 2);
    if (r >= 2) {
      const punta = el === 'tierra' || el === 'fuego' ? nucleo(el, medio * 2, f) : cuadroFx('2', 1 + (f % 2)).aAncho(medio * 2.4);
      p.pegar(punta, L - punta.w / 2 - 1, cy);
      for (let i = 0; i < 3 && r === 3; i++) p.aro(L * (0.2 + 0.25 * i) + f * 6, cy, medio, color(P.aro), 1, 1);
    }
    // piezas del elemento a lo largo del haz
    if (el !== 'rayo') for (let x = 24 + f * 7; x < L - medio * 2; x += Math.max(28, medio * 2.2)) p.pegar(nucleo(el, medio * 0.9, f), x, cy + (R.num() - 0.5) * medio);
    p.chispas(L * 0.75, cy, 4, medio * 1.6, 8 * r, cols, R, r === 3 ? 2 : 1);
  }
  return p;
}

/** Zona en el piso de radio exacto. */
export function huella(el: Elemento, r: number, radio: number, f: number): Pix {
  const P = PALETA[el], R = new Azar(semilla(el, 'huella', r, 0)), R2 = new Azar(semilla(el, 'huella', r, f + 1));
  const p = new Pix(radio * 2 + 8, radio * 2 + 8), c = p.w / 2, q = radio;
  for (const [k, a] of [[1, 70], [0.8, 60], [0.5, 60]] as const) p.elipse(c, c, q * k, q * k, color(P.suelo, a));
  const grietas = [6, 9, 12, 16][r]!;
  for (let k = 0; k < grietas; k++) {
    const a = (k / grietas) * Math.PI * 2 + R.entre(-0.15, 0.15), l = q * R.entre(0.75, 0.96);
    const m: [number, number] = [c + l * 0.5 * Math.cos(a + 0.16), c + l * 0.5 * Math.sin(a + 0.16)], fin: [number, number] = [c + l * Math.cos(a), c + l * Math.sin(a)];
    p.linea([c, c], m, color(P.suelo), 2); p.linea(m, fin, color(P.suelo), 2);
    if (r > 1) { p.linea([c, c], m, color(P.aro2)); p.linea(m, fin, color(P.aro2)); }
  }
  const n = [3, 5, 6, 9][r]!, d = [0.42, 0.62, 0.62, 0.68][r]!, ancho = q * [0.55, 0.45, 0.6, 0.55][r]!;
  const orden = Array.from({ length: n }, (_, k) => k).sort((a, b) => Math.sin((a * Math.PI * 2) / n - 1.2) - Math.sin((b * Math.PI * 2) / n - 1.2));
  for (const k of orden) {
    const a = (k / n) * Math.PI * 2 - 1.2, salto = (k + f) % 4 === 0 ? 3 : 0;
    p.pegar(nucleo(el, ancho, (k + f) % 4), c + q * d * Math.cos(a), c + q * d * Math.sin(a) - salto, k % 2 === 1);
  }
  if (r >= 1) p.pegar(nucleo(el, ancho * (r === 3 ? 1.7 : 1), f), c, c - 3);
  p.aro(c, c, q, color(P.aro), r > 1 ? 2 : 1, 1, [0, 12, 16, 0][r]!, f / 4);
  if (r === 3) { p.aro(c, c, q - 7, color(P.aro2), 1, 1, 24, -f / 4); p.runas(c, c, q - 13, color(P.aro), 20, f * 0.08); }
  p.chispas(c, c, q * 0.2, q * 0.95, [0, 8, 18, 44][r]!, P.cols.map((x) => color(x)), R2, 2);
  return p;
}

/** Esfera guardiana. alcance: radio exacto en el que toca. */
export function guardian(el: Elemento, r: number, alcance: number, f: number): Pix {
  const P = PALETA[el], R = new Azar(semilla(el, 'guardian', r, f));
  const p = new Pix(alcance * 2 + 8, alcance * 2 + 8), c = p.w / 2;
  const k = alcance * [0.26, 0.28, 0.3, 0.34][r]!;
  p.brillo(c, c, alcance, P.brillo, 5, 1, 26);
  const n = [0, 8, 12, 16][r]!;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + f * 0.1, l = k + alcance * [0, 0.28, 0.45, 0.6][r]! * (i % 2 ? 0.6 : 1), w = 0.14;
    p.poli([[c + l * Math.cos(a), c + l * Math.sin(a)], [c + k * Math.cos(a + w * 1.6), c + k * Math.sin(a + w * 1.6)], [c + k * Math.cos(a - w * 1.6), c + k * Math.sin(a - w * 1.6)]], color(i % 2 ? P.rampa[1] : P.rampa[2]));
  }
  if (r >= 2) for (const s of [-1, 1]) for (let q = 0; q < 3; q++) {
    const x0 = c + s * k * 0.7, b = alcance * (r > 2 ? 1 : 0.85), aleteo = (f % 2) * 2;
    const pts: [number, number][] = [[x0, c - 2 + q * 5], [c + s * (b - q * b * 0.14), c - b * (0.38 - q * 0.2) - aleteo], [c + s * (b * 0.8 - q * b * 0.1), c + q * 6], [x0, c + 5 + q * 5]];
    for (let i = 0; i < pts.length; i++) p.linea(pts[i]!, pts[(i + 1) % pts.length]!, color('#0d0b1a'), 2);
    p.poli(pts, color(P.rampa[q % 3 === 0 ? 2 : 1]));
  }
  for (const [q, col] of [[k + 2, '#0d0b1a'], [k, P.rampa[0]], [k - 2, P.rampa[1]], [k * 0.62, el === 'sombra' ? '#0d0b1a' : '#ffffff']] as const) p.elipse(c, c, q, q, color(col));
  if (el !== 'luz') p.pegar(nucleo(el, k * 1.9, f), c, c);
  if (r >= 1) p.aro(c, c, k + alcance * [0, 0.3, 0.35, 0.45][r]!, color(P.aro2), r > 2 ? 2 : 1, 0.4);
  p.aro(c, c, alcance, color(P.aro, r === 3 ? 255 : 130), r === 3 ? 2 : 1, 1, r === 3 ? 0 : 12, f / 4);
  if (r === 3) { p.runas(c, c, alcance - 8, color(P.aro2), 18, f * 0.08); p.chispas(c, c, k, alcance, 30, P.cols.map((x) => color(x)), R, 2); }
  return p;
}
