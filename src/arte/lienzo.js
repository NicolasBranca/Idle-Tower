// Lienzo de píxeles: cada parte se dibuja con contorno, sombra y luz, para que todo comparta el mismo estilo.
const num = (h) => (parseInt(h.slice(1), 16) | 0xff000000) >>> 0;
export const TINTA = '#0d0b1a';
export class Lienzo {
  constructor(w, h) { this.w = w; this.h = h; this.px = new Uint32Array(w * h); }
  punto(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.px[y * this.w + x] = c ? num(c) : 0; }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.punto(x + i, y + j, c); }
  // Máscaras: polígono, curva cerrada suave y elipse
  poli(p) {
    const m = new Uint8Array(this.w * this.h), X = p.map((q) => q[0]), Y = p.map((q) => q[1]);
    const caja = (m.caja = [Math.max(0, Math.floor(Math.min(...X)) - 1), Math.max(0, Math.floor(Math.min(...Y)) - 1), Math.min(this.w, Math.ceil(Math.max(...X)) + 2), Math.min(this.h, Math.ceil(Math.max(...Y)) + 2)]);
    for (let y = caja[1]; y < caja[3]; y++) {
      const xs = [];
      for (let i = 0; i < p.length; i++) { const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % p.length], c = y + 0.5; if ((y1 <= c) !== (y2 <= c)) xs.push(x1 + ((c - y1) / (y2 - y1)) * (x2 - x1)); }
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.max(0, Math.ceil(xs[i] - 0.5)); x < Math.min(this.w, xs[i + 1] - 0.5); x++) m[y * this.w + x] = 1;
    }
    return m;
  }
  curva(p, n = 6) {
    const q = [], L = p.length;
    for (let i = 0; i < L; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map((k) => p[(i + k + L) % L]); for (let k = 0; k < n; k++) { const t = k / n; q.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t ** 3))); } }
    return this.poli(q);
  }
  elipse(cx, cy, rx, ry = rx) { const n = Math.max(40, Math.ceil(rx * 2)); return this.poli(Array.from({ length: n }, (_, i) => [cx + rx * Math.cos((i * 2 * Math.PI) / n), cy + ry * Math.sin((i * 2 * Math.PI) / n)])); }
  // Oscurece lo ya dibujado dentro de una máscara: sirve para sombras proyectadas
  oscurecer(m, k = 0.6) { this.px.forEach((v, i) => { if (m[i] && v) this.px[i] = ((255 << 24) | (Math.round(((v >> 16) & 255) * k) << 16) | (Math.round(((v >> 8) & 255) * k) << 8) | Math.round((v & 255) * (k + (1 - k) * 0.25))) >>> 0; }); }
  arco(x, y, w, h) { return this.poli([[x - w / 2, y + h], ...Array.from({ length: 13 }, (_, i) => [x - (w / 2) * Math.cos((i * Math.PI) / 12), y + w / 2 - (w / 2) * Math.sin((i * Math.PI) / 12)]), [x + w / 2, y + h]]); }
  // Pinta una máscara con [sombra, base, luz]. s y l son los corrimientos que definen el ancho de la sombra y de la luz.
  parte(m, [so, ba, lu], { s = [3, 2], l = [1, 1], borde = 1, dentro = null } = {}) {
    const { w, h } = this, [x0, y0, x1, y1] = m.caja; s = s.map(Math.round); l = l.map(Math.round);
    const en = (x, y) => x >= 0 && y >= 0 && x < w && y < h && m[y * w + x];
    if (borde) for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (!en(x, y) && (en(x - 1, y) || en(x + 1, y) || en(x, y - 1) || en(x, y + 1)) && (!dentro || dentro[y * w + x])) this.punto(x, y, TINTA);
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (en(x, y) && (!dentro || dentro[y * w + x])) this.punto(x, y, so && !en(x + s[0], y + s[1]) ? so : lu && !en(x - l[0], y - l[1]) ? lu : ba);
    return m;
  }
  linea(p, c, g = 1) { for (let i = 0; i + 1 < p.length; i++) { const [a, b] = [p[i], p[i + 1]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])) || 1; for (let k = 0; k <= n; k++) this.rect(Math.round(a[0] + ((b[0] - a[0]) * k) / n), Math.round(a[1] + ((b[1] - a[1]) * k) / n), g, g, c); } }
  // Contorno exterior: engrosa la silueta un píxel, como en los monstruos del pack
  contorno(c = TINTA) { const b = this.px.slice(), { w, h } = this, v = num(c); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!b[y * w + x]) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + i, Y = y + j; if (X >= 0 && Y >= 0 && X < w && Y < h && b[Y * w + X] && b[Y * w + X] !== 1) { this.px[y * w + x] = v; break; } } }
  pegar(o, x0, y0) { for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) { const v = o.px[y * o.w + x], X = x + x0, Y = y + y0; if (v && X >= 0 && Y >= 0 && X < this.w && Y < this.h) this.px[Y * this.w + X] = v; } }
}
