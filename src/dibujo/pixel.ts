// Primitivas de dibujo a píxel entero para los efectos (port de docs/referencia/hechizos.py).
import { Azar } from '../sim/azar';

export const color = (h: string, a = 255) =>
  ((a << 24) | (parseInt(h.slice(5, 7), 16) << 16) | (parseInt(h.slice(3, 5), 16) << 8) | parseInt(h.slice(1, 3), 16)) >>> 0; // ABGR

export class Pix {
  px: Uint32Array;
  constructor(public w: number, public h: number) {
    this.w = Math.max(1, Math.round(w));
    this.h = Math.max(1, Math.round(h));
    this.px = new Uint32Array(this.w * this.h);
  }
  get(x: number, y: number) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.px[y * this.w + x]! : 0; }
  punto(x: number, y: number, c: number) {
    x = Math.round(x); y = Math.round(y);
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.px[y * this.w + x] = c;
  }
  /** Mezcla con transparencia. */
  mezclar(x: number, y: number, c: number) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const a = c >>> 24;
    if (!a) return;
    const i = y * this.w + x, d = this.px[i]!;
    if (a === 255 || !(d >>> 24)) { this.px[i] = c; return; }
    const da = d >>> 24, f = a / 255, oa = a + da * (1 - f);
    const m = (s: number) => Math.round((((c >>> s) & 255) * a + ((d >>> s) & 255) * da * (1 - f)) / oa);
    this.px[i] = ((Math.round(oa) << 24) | (m(16) << 16) | (m(8) << 8) | m(0)) >>> 0;
  }
  rect(x: number, y: number, w: number, h: number, c: number) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.punto(x + i, y + j, c);
  }
  elipse(cx: number, cy: number, rx: number, ry: number, c: number) {
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
      for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++)
        if (((x - cx) / (rx || 1)) ** 2 + ((y - cy) / (ry || 1)) ** 2 <= 1) this.mezclar(x, y, c);
  }
  aro(cx: number, cy: number, r: number, c: number, g = 1, achat = 1, cortes = 0, fase = 0) {
    const n = Math.ceil(r * 8) + 8;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      if (cortes && ((a * cortes) / (Math.PI * 2) + fase) % 1 > 0.62) continue;
      for (let q = 0; q < g; q++) this.punto(cx + (r - q) * Math.cos(a), cy + (r - q) * achat * Math.sin(a), c);
    }
  }
  brillo(cx: number, cy: number, r: number, hex: string, pasos = 4, achat = 1, a0 = 36) {
    for (let i = 0; i < pasos; i++) {
      const R = r * (1 - (i / pasos) * 0.75);
      this.elipse(cx, cy, R, R * achat, color(hex, a0));
    }
  }
  pegar(o: Pix, cx: number, cy: number, espejo = false) {
    const x0 = Math.round(cx - o.w / 2), y0 = Math.round(cy - o.h / 2);
    for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) this.mezclar(x0 + x, y0 + y, o.px[y * o.w + (espejo ? o.w - 1 - x : x)]!);
  }
  chispas(cx: number, cy: number, r0: number, r1: number, n: number, cols: number[], R: Azar, g = 1) {
    for (let i = 0; i < n; i++) {
      const a = R.num() * Math.PI * 2, r = R.entre(r0, r1), k = R.uno([0, g, g]) + 1;
      this.rect(Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), k, k, R.uno(cols));
    }
  }
  poli(p: [number, number][], c: number) {
    const ys = p.map((q) => q[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) {
      const xs: number[] = [], m = y + 0.5;
      for (let i = 0; i < p.length; i++) {
        const [x1, y1] = p[i]!, [x2, y2] = p[(i + 1) % p.length]!;
        if (y1 <= m !== y2 <= m) xs.push(x1 + ((m - y1) / (y2 - y1)) * (x2 - x1));
      }
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.ceil(xs[i]! - 0.5); x < xs[i + 1]! - 0.5; x++) this.punto(x, y, c);
    }
  }
  linea(a: [number, number], b: [number, number], c: number, g = 1) {
    const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])) || 1;
    for (let k = 0; k <= n; k++) {
      const x = a[0] + ((b[0] - a[0]) * k) / n, y = a[1] + ((b[1] - a[1]) * k) / n;
      this.rect(Math.round(x - g / 2), Math.round(y - g / 2), g, g, c);
    }
  }
  /** Gema con contorno, sombra y luz. */
  cristal(x: number, y: number, l: number, ang: number, rampa: [string, string, string], w = l * 0.22) {
    const c = Math.cos(ang), s = Math.sin(ang);
    const f = (u: number, v: number): [number, number] => [x + u * c - v * s, y + u * s + v * c];
    const p = [f(l, 0), f(l * 0.55, w), f(-l * 0.12, w * 0.6), f(-l * 0.12, -w * 0.6), f(l * 0.55, -w)];
    const tinta = color('#0d0b1a');
    for (let i = 0; i < p.length; i++) this.linea(p[i]!, p[(i + 1) % p.length]!, tinta, 3);
    this.poli(p, color(rampa[1]));
    const m: [number, number] = f(l * 0.3, 0);
    this.poli([p[0]!, m, p[4]!], color(rampa[2]));
    this.poli([p[2]!, m, p[1]!], color(rampa[0]));
  }
  rayo(a: [number, number], b: [number, number], R: Azar, g: number, cols: number[], ramas = 0, desvio = 0.16) {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(3, Math.floor(d / 16));
    const p: [number, number][] = [a], nx = -(b[1] - a[1]), ny = b[0] - a[0];
    for (let i = 1; i < n; i++) {
      const t = i / n, k = R.entre(-desvio, desvio) * (n < 8 ? 1 : 0.55);
      p.push([a[0] + (b[0] - a[0]) * t + nx * k, a[1] + (b[1] - a[1]) * t + ny * k]);
    }
    p.push(b);
    [g + 3, g + 1, Math.max(1, g - 2)].forEach((w, j) => {
      for (let i = 0; i + 1 < p.length; i++) this.linea(p[i]!, p[i + 1]!, cols[j]!, w);
    });
    for (let i = 0; i < ramas && p.length > 2; i++) {
      const q = R.uno(p.slice(1, -1)), an = Math.atan2(b[1] - a[1], b[0] - a[0]) + R.uno([-1, 1]) * R.entre(0.5, 1), L = R.entre(14, 30);
      this.rayo(q, [q[0] + L * Math.cos(an), q[1] + L * Math.sin(an)], R, Math.max(1, g - 2), cols);
    }
  }
  runas(cx: number, cy: number, r: number, c: number, n: number, fase = 0) {
    const G: [number, number][][] = [[[0, 0], [0, 4], [3, 4]], [[0, 4], [2, 0], [4, 4]], [[0, 0], [4, 0], [2, 4]], [[0, 2], [4, 2]], [[2, 0], [2, 4], [4, 2]], [[0, 0], [4, 4]]];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + fase, x = cx + r * Math.cos(a) - 2, y = cy + r * Math.sin(a) - 2, g = G[i % 6]!;
      for (let j = 0; j + 1 < g.length; j++) this.linea([x + g[j]![0], y + g[j]![1]], [x + g[j + 1]![0], y + g[j + 1]![1]], c);
    }
  }
  girado(cuartos: number): Pix {
    if (!(cuartos % 4)) return this;
    const o = new Pix(cuartos % 2 ? this.h : this.w, cuartos % 2 ? this.w : this.h);
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
      const v = this.px[y * this.w + x]!, q = cuartos % 4;
      o.punto(q === 1 ? this.h - 1 - y : q === 2 ? this.w - 1 - x : y, q === 1 ? x : q === 2 ? this.h - 1 - y : this.w - 1 - x, v);
    }
    return o;
  }
  /** Mitad del tamaño conservando el contorno. */
  mitad(): Pix {
    const o = new Pix(Math.floor(this.w / 2), Math.floor(this.h / 2));
    for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) {
      const v = [this.get(x * 2, y * 2), this.get(x * 2 + 1, y * 2), this.get(x * 2, y * 2 + 1), this.get(x * 2 + 1, y * 2 + 1)].filter((p) => p >>> 24);
      if (v.length < 2) continue;
      const osc = v.filter((p) => (p & 255) + ((p >>> 8) & 255) + ((p >>> 16) & 255) < 60);
      const claros = v.filter((p) => !osc.includes(p)), de = osc.length > 1 ? osc : claros.length ? claros : v;
      o.px[y * o.w + x] = de.reduce((a, b) => (de.filter((q) => q === b).length > de.filter((q) => q === a).length ? b : a));
    }
    return o;
  }
  /** Scale2x: el doble redondeando las diagonales. */
  epx(): Pix {
    const o = new Pix(this.w * 2, this.h * 2);
    const at = (x: number, y: number) => this.get(Math.max(0, Math.min(this.w - 1, x)), Math.max(0, Math.min(this.h - 1, y)));
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
      const C = at(x, y), N = at(x, y - 1), S = at(x, y + 1), W = at(x - 1, y), E = at(x + 1, y);
      o.punto(x * 2, y * 2, W === N && W !== S && N !== E ? N : C);
      o.punto(x * 2 + 1, y * 2, N === E && N !== W && E !== S ? E : C);
      o.punto(x * 2, y * 2 + 1, S === W && S !== E && W !== N ? W : C);
      o.punto(x * 2 + 1, y * 2 + 1, E === S && E !== N && S !== W ? S : C);
    }
    return o;
  }
  /** Lleva el dibujo al ancho más cercano usando solo mitad y epx. */
  aAncho(ancho: number): Pix {
    let p: Pix = this;
    while (p.w * 1.45 < ancho && p.w < 300) p = p.epx();
    while (p.w > ancho * 1.45 && p.w > 6) p = p.mitad();
    return p;
  }
  canvas(): HTMLCanvasElement {
    const c = document.createElement('canvas');
    c.width = this.w;
    c.height = this.h;
    const ctx = c.getContext('2d')!;
    const img = ctx.createImageData(this.w, this.h);
    new Uint32Array(img.data.buffer).set(this.px);
    ctx.putImageData(img, 0, 0);
    return c;
  }
}
