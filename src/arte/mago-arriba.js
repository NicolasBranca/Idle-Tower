// El mago tal como se ve en el campo: desde arriba, con la cabeza adelante y el cuerpo acortado. Lienzo de 72x72; los pies van en (36, 54).
// Usa los mismos colores que mago.js, que queda para retratos y festejos.
import { Lienzo, TINTA } from './lienzo.js';
import { CICLO, COLORES, PIEL } from './mago.js';
const ORO = ['#b8752a', '#ffc94d', '#fff0a8'];
// r: apariencia 0 a 5. t: segundos. lanza: 0 a 1, adelanta el bastón
export function magoArriba(r, t = 0, lanza = 0) {
  const L = new Lienzo(72, 72), c = COLORES[r], cx = 36, o = Math.round((Math.sin(t * CICLO) + 1) / 2), v = Math.sin(t * CICLO + 0.6) * 1.2, y0 = -o - (r === 5 ? 2 : 0);
  const P = (p, s = 1) => p.map(([x, y]) => [cx + x * s, y + y0]);
  // capa abierta alrededor del cuerpo
  if (c.capa) { const a = [0, 14, 16, 18, 19, 21][r], h = [0, 52, 53, 54, 55, 56][r]; const m = L.curva(P([[-9, 34], [0, 31], [9, 34], [a - 1, 43], [a + v, h - 3], [a * 0.5 + v, h + 1], [0, h - 1], [-a * 0.5 + v, h + 1], [-a + v, h - 3], [-a + 1, 43]])); L.parte(m, c.capa, { s: [4, 3], l: [2, 2] }); if (r >= 4) L.linea(P([[-a + 1 + v, h - 4], [-a * 0.5 + v, h - 1], [0, h - 3], [a * 0.5 + v, h - 1], [a - 1 + v, h - 4]]), c.borde); if (r === 5) for (const [x, y] of [[-16, 47], [-13, 52], [15, 46], [17, 51], [12, 53]]) L.punto(cx + x, y + y0, (x + y) % 2 ? '#ffffff' : '#ffc94d'); }
  for (const s of [-1, 1]) L.parte(L.elipse(cx + s * 4, 54 + y0 + o, 3.4, 2.6), r === 4 ? ORO : r < 1 ? ['#3b2a22', '#5e4433', '#82614a'] : ['#1b1530', '#352a55', '#5a4a86'], { s: [1, 1] });
  // túnica
  const w = [9, 10, 11.5, 12, 12.5, 12.5][r], tu = L.parte(L.curva(P([[-9, 37], [0, 34], [9, 37], [w, 46], [w - 1 + v * 0.5, 52], [0, 54], [-w + 1 + v * 0.5, 52], [-w, 46]])), c.ropa, { s: [4, 2], l: [2, 1] }), d = { borde: 0, dentro: tu };
  L.linea(P([[-w + 1 + v * 0.5, 51], [-w * 0.4, 53], [w * 0.4, 53], [w - 1 + v * 0.5, 51]]), c.borde);
  if (r >= 2) { L.parte(L.poli(P([[-2.5, 38], [2.5, 38], [3.5, 55], [-3.5, 55]])), [c.ropa[0], r === 4 ? '#ccd6f5' : c.ropa[0], null], { ...d, s: [1, 0] }); for (const s of [-1, 1]) L.linea(P([[s * 3, 40], [s * 4, 52]]), c.borde); }
  L.parte(L.poli(P([[-14, 44], [14, 44], [14, 47], [-14, 47]])), r < 2 ? ['#3b2a22', '#6b4a33', '#8a6448'] : ['#8a5420', '#d9963a', '#ffc94d'], { ...d, s: [4, 0], l: [0, 1] }); L.rect(cx - 2, 44 + y0, 4, 3, '#ffc94d'); L.punto(cx - 1, 45 + y0, '#fff6d0');
  if (r === 0) L.parte(L.poli(P([[5, 45], [10, 45], [10, 50], [5, 50]])), ['#4a3325', '#7a563a', '#a87c52'], { s: [1, 1] });
  if (r <= 1) L.parte(L.curva(P([[-9, 37], [0, 35], [9, 37], [7, 41], [0, 43], [-7, 41]])), ['#8a2b2f', '#cf4640', '#f27a5e'], { s: [3, 1] });
  // bastón
  const by = y0 - Math.round(lanza * 6), bx = cx + [17, 17, 19, 19, 20, 21][r] + Math.round(lanza * 2), al = [27, 25, 24, 22, 21, 20][r], pal = r < 4 ? ['#4a2c1a', '#8a5a3a', '#b98552'] : ORO;
  L.parte(L.poli([[bx - 1, al + 4 + by], [bx + 2, al + 4 + by], [bx + 2, 57 + by], [bx - 1, 57 + by]]), pal, { s: [1, 0], l: [1, 0] });
  if (r === 0) { L.parte(L.curva([[bx - 2, al + 6 + by], [bx - 4, al + by], [bx, al - 3 + by], [bx + 5, al + by], [bx + 4, al + 4 + by], [bx + 1, al + 2 + by], [bx + 1, al + 6 + by]]), pal, { s: [1, 1] }); L.punto(bx + 1, al + by, '#62d99a'); }
  if (r >= 2) L.parte(L.curva([[bx - 5 - r * 0.6, al - 4 + by], [bx - 5, al + 3 + by], [bx, al + 7 + by], [bx + 6, al + 3 + by], [bx + 6 + r * 0.6, al - 4 + by], [bx + 3.5, al + 1 + by], [bx, al + 3 + by], [bx - 3, al + 1 + by]]), ORO, { s: [1, 1] });
  if (r >= 1) { const g = 3 + r * 0.5; L.parte(L.poli([[bx + 0.5, al - g - 3 + by], [bx + g + 0.5, al - 1 + by], [bx + 0.5, al + g + by], [bx - g + 0.5, al - 1 + by]]), c.gema, { s: [2, 2], l: [2, 1] }); }
  if (r === 5) for (let i = 0; i < 32; i++) { const a = (i * Math.PI) / 16; L.punto(bx + 0.5 + 8.5 * Math.cos(a), al - 1 + by + 8.5 * Math.sin(a), i % 4 ? '#ffc94d' : '#ffffff'); }
  // brazos y manos
  for (const s of [-1, 1]) { const m = s > 0 ? [bx - cx, 45 - lanza * 6] : [-15, 46]; L.parte(L.curva(P([[s * 7, 37], [s * 11, 38], [m[0] - s, m[1] - 3], [m[0] - s * 2, m[1] + 2], [s * 9, 44], [s * 6, 41]])), c.ropa, { s: [2, 2] }); L.parte(L.elipse(cx + m[0], m[1] + y0, 2.6), PIEL, { s: [1, 1] }); }
  if (r >= 2) L.parte(L.elipse(cx - 17, 40 + y0 - o, 1.5 + r * 0.5), c.gema, { s: [1, 1], borde: 0 });
  if (r >= 3) for (const s of [-1, 1]) L.parte(L.curva(P([[s * 4, 36], [s * 8, 32], [s * (13 + (r - 3)), 35], [s * 12, 41], [s * 6, 41]])), r === 3 ? ['#8a5420', '#d9963a', '#ffe08a'] : ORO, { s: [2, 2] });
  // cabeza: se ve sobre todo el pelo, y la cara abajo
  const hy = y0 + 1;
  if (r >= 4) L.parte(L.curva([[cx - 14, 20 + hy], [cx - 15.5, 30 + hy], [cx - 13 + v * 0.5, 38 + hy], [cx, 35 + hy], [cx + 13 + v * 0.5, 38 + hy], [cx + 15.5, 30 + hy], [cx + 14, 20 + hy]]), c.pelo, { s: [3, 2] });
  for (const s of [-1, 1]) L.parte(L.elipse(cx + s * 12, 30 + hy, 2, 2.4), PIEL, { s: [1, 1] });
  L.parte(L.elipse(cx, 24 + hy, 13.5, 13), c.pelo, { s: [3, 3], l: [3, 3] });
  L.parte(L.curva([[cx - 11, 27 + hy], [cx, 24 + hy], [cx + 11, 27 + hy], [cx + 9.5, 34 + hy], [cx + 4, 38 + hy], [cx - 4, 38 + hy], [cx - 9.5, 34 + hy]]), PIEL, { s: [2, 2], l: [0, 0] });
  for (const s of [-1, 1]) { const x = cx + (s < 0 ? -7 : 4), y = 30 + hy; L.rect(x, y - 1, 4, 1, '#2a1520'); L.rect(x, y, 4, 4, '#ffffff'); L.rect(x + (s < 0 ? 1 : 0), y, 3, 4, c.ojo); L.rect(x + (s < 0 ? 2 : 1), y + 1, 1, 3, '#150a14'); L.rect(x + (s < 0 ? 1 : 0), y, 1, 2, '#ffffff'); }
  L.rect(cx - 1, 36 + hy, 3, 1, '#a8503f');
  if (r === 2) {
    // sombrero visto desde arriba: ala casi redonda y punta doblada
    L.parte(L.elipse(cx, 18.5 + hy, 19.5, 9.5), c.ropa, { s: [3, 4], l: [2, 2] }); L.oscurecer(L.elipse(cx + 2, 18.5 + hy, 13, 7.5), 0.72);
    L.parte(L.curva([[cx - 11, 17 + hy], [cx - 9, 9 + hy], [cx - 1, 3 + hy], [cx + 7, 1 + hy], [cx + 14, 4 + hy], [cx + 9, 6 + hy], [cx + 10, 11 + hy], [cx + 11, 17 + hy], [cx, 21 + hy]]), c.ropa, { s: [5, 2], l: [3, 2] });
    L.linea([[cx - 10, 15 + hy], [cx - 5, 18 + hy], [cx, 19 + hy], [cx + 5, 18 + hy], [cx + 10, 15 + hy]], '#ffc94d', 2); L.rect(cx - 2, 17 + hy, 5, 5, '#b8752a'); L.rect(cx - 1, 18 + hy, 3, 3, c.gema[1]);
  } else {
    // mechones que salen del remolino de la coronilla
    const n = [9, 9, 0, 10, 11, 12][r], lar = [15, 14, 0, 15.5, 15.5, 18][r], k0 = [cx - 1, 19 + hy];
    const p = []; for (let i = 0; i <= n; i++) { const a = Math.PI * (0.98 + (i / n) * 1.04), q = lar + (i % 2) * 1.5; p.push([k0[0] + 1 + q * Math.cos(a), k0[1] + 5 + q * Math.sin(a) * 0.98]); if (i < n) { const b = a + (Math.PI * 1.04) / n / 2; p.push([k0[0] + 1 + (lar - 4) * Math.cos(b), k0[1] + 5 + (lar - 4) * Math.sin(b)]); } }
    const fl = [[12, 29], [9, 26], [7, 31], [3, 26], [0, 30], [-4, 26], [-7, 31], [-10, 26], [-13, 30]].map(([x, y]) => [cx + x, y + hy]);
    const m = L.parte(L.poli([...p, ...fl]), c.pelo, { s: [3, 3], l: [2, 2] }), e = { borde: 0, dentro: m };
    for (const [a, l] of [[3.5, 10], [4.2, 11], [5, 10], [5.8, 11], [0.4, 9], [1.2, 7], [2, 7], [2.7, 9]]) { const x = k0[0] + l * Math.cos(a), y = k0[1] + l * Math.sin(a); L.linea([[k0[0] + 2 * Math.cos(a), k0[1] + 2 * Math.sin(a)], [x, y]], a > 3.2 && a < 5.2 ? c.pelo[2] : c.pelo[0]); }
    if (r === 3) L.parte(L.poli([[k0[0], k0[1] - 1], [cx - 4, 30 + hy], [cx - 7, 31 + hy], [cx - 7, 24 + hy]]), [null, '#ffffff', null], e);
    if (r >= 4) { for (const x of [-11, -10, -9, -8, -7, -6, -5, -4, 4, 5, 6, 7, 8, 9, 10, 11]) L.rect(cx + x, 25 + hy + Math.round(2 - Math.abs(x) * 0.25), 1, 2, ORO[1]); L.parte(L.poli([[cx, 21 + hy], [cx + 4, 26 + hy], [cx, 30 + hy], [cx - 4, 26 + hy]]), c.gema, { s: [1, 1] }); }
  }
  L.contorno(); return L;
}
