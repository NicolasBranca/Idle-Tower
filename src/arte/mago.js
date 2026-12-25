// El mago: siempre joven, con seis apariencias. Lienzo de 96x104; los pies van en x = 46, y = 94.
import { Lienzo } from './lienzo.js';
export const APARIENCIAS = [
  { nombre: 'Aprendiz', nivel: 1 }, { nombre: 'Iniciado', nivel: 30 }, { nombre: 'Mago', nivel: 90 },
  { nombre: 'Hechicero', nivel: 150 }, { nombre: 'Archimago', nivel: 210 }, { nombre: 'Señor del Eclipse', nivel: 300 },
];
export const CICLO = (2 * Math.PI) / 2.4; // la animación se repite cada 2,4 segundos
export const PIEL = ['#d98a66', '#f8c49c', '#ffe2c4'], ORO = ['#b8752a', '#ffc94d', '#fff0a8'];
export const COLORES = [
  { pelo: ['#5a2c1f', '#8f4a2b', '#c2703a'], ropa: ['#5b4636', '#8a6b4c', '#b08e64'], borde: '#d9c39a', capa: null, ojo: '#4a2c1a', gema: ['#2f8f6b', '#62d99a', '#d6ffe4'] },
  { pelo: ['#5a2c1f', '#8f4a2b', '#c2703a'], ropa: ['#24407a', '#3566b8', '#5f97e6'], borde: '#dfe9ff', capa: ['#7a2438', '#b8394f', '#e2646c'], ojo: '#2a4ba0', gema: ['#1f7fa8', '#4fd0f0', '#e2fbff'] },
  { pelo: ['#4d2436', '#8a3b3b', '#d0713f'], ropa: ['#432a78', '#6a43b5', '#9b72e0'], borde: '#ffc94d', capa: ['#2c1c55', '#432a78', '#6a43b5'], ojo: '#6a43b5', gema: ['#8a2fa8', '#d25cf0', '#ffdcff'] },
  { pelo: ['#3a2547', '#6b3f63', '#e07a4a'], ropa: ['#1c2350', '#2f3c85', '#5668c4'], borde: '#ffc94d', capa: ['#7a1f4d', '#b8326b', '#ec6690'], ojo: '#d25cf0', gema: ['#b8752a', '#ffc94d', '#fff6d0'] },
  { pelo: ['#7d86b8', '#c3cdf0', '#ffffff'], ropa: ['#a9b4d8', '#eef2ff', '#ffffff'], borde: '#ffc94d', capa: ['#1d2a70', '#2f49b0', '#5f86f0'], ojo: '#2fb4f0', gema: ['#2f7fd0', '#73eff7', '#ffffff'] },
  { pelo: ['#c9a25a', '#ffeeb0', '#ffffff'], ropa: ['#120f26', '#241d45', '#453a7a'], borde: '#ffc94d', capa: ['#0d0b1a', '#1b1538', '#3a2b6e'], ojo: '#ffb020', gema: ['#e0602a', '#ffc94d', '#ffffff'] },
];
// r: apariencia 0 a 5. t: segundos (respira y mueve la capa; se repite cada 2,4). lanza: 0 a 1, levanta el bastón. halo: solo para retratos.
export function mago(r, t = 0, lanza = 0, halo = false) {
  const L = new Lienzo(96, 104), c = COLORES[r], cx = 46, o = Math.round(Math.sin(t * CICLO)), v = Math.sin(t * CICLO + 0.6) * 1.5, y0 = 20 + (r === 5 ? -3 + o : 0), b = -Math.round((o + 1) / 2);
  const P = (pts) => pts.map(([x, y]) => [cx + x, y + y0]), B = (pts) => pts.map(([x, y]) => [cx + x, y + y0 + b]);
  // capa
  if (c.capa) {
    const a = [0, 13, 16, 19, 21, 24][r], h = [0, 64, 70, 72, 74, 76][r];
    const m = L.curva(P([[-8, 41], [0, 39], [8, 41], [a - 3, 54], [a + v, h - 4], [a * 0.55 + v, h - 1], [a * 0.2, h - 5], [-a * 0.25, h], [-a * 0.65 + v, h - 3], [-a + v, h - 2], [-a + 2, 54]]));
    L.parte(m, c.capa, { s: [4, 3], l: [2, 1] });
    if (r === 5) for (const [x, y] of [[-17, 66], [-12, 58], [15, 62], [18, 69], [-19, 72], [11, 70]]) { L.punto(cx + x, y + y0, '#ffffff'); if ((x + y) % 2) L.punto(cx + x + 1, y + y0, '#ffc94d'); }
    if (r >= 4) L.linea(P([[-a + 1 + v, h - 4], [-a * 0.65 + v, h - 5], [-a * 0.25, h - 2], [a * 0.2, h - 7], [a * 0.55 + v, h - 3], [a - 1 + v, h - 6]]), c.borde);
  }
  // pantalón y botas
  for (const x of [-6, 1]) L.parte(L.poli(P([[x, 52], [x + 5, 52], [x + 5, 66], [x, 66]])), r === 4 ? ['#3a4a86', '#5468b8', '#7f94e0'] : r < 1 ? ['#33291f', '#54452f', '#6e5c40'] : ['#17132b', '#2b2447', '#443a6b'], { s: [2, 0] });
  for (const x of [-6, 2]) { L.parte(L.poli(P([[x, 64], [x + 5, 64], [x + 5, 71], [x + (x < 0 ? 5 : 7), 74], [x - (x < 0 ? 2 : 0), 74]])), r < 1 ? ['#3b2a22', '#5e4433', '#82614a'] : r === 4 ? ORO : ['#1b1530', '#352a55', '#5a4a86'], { s: [2, 1] }); }
  // túnica corta al principio; después, un abrigo abierto que se alarga
  const largo = [60, 62, 66, 68, 70, 70][r], w = [9, 10, 12, 13, 14, 14][r];
  if (r >= 2) for (const s of [-1, 1]) {
    const cola = L.curva(B([[s * 1, 50], [s * 8, 50], [s * (w - 1), largo - 8], [s * w + v * 0.6, largo], [s * (w * 0.5) + v * 0.6, largo + 2], [s * 4 + v * 0.4, largo - 1], [s * 2, 58]]), 5);
    L.parte(cola, c.ropa, { s: [4, 1], l: [2, 1] });
    L.linea(B([[s * 2, 56], [s * 4 + v * 0.4, largo - 2], [s * (w * 0.5) + v * 0.6, largo], [s * w - s + v * 0.6, largo - 2]]), c.borde);
  }
  const cuerpo = r < 2 ? L.curva(B([[-7, 40], [0, 38], [7, 40], [8, 50], [w, largo - 1], [0, largo + 1], [-w, largo - 1], [-8, 50]]), 5) : L.curva(B([[-7, 40], [0, 38], [7, 40], [8, 50], [7, 56], [0, 57], [-7, 56], [-8, 50]]), 5);
  L.parte(cuerpo, c.ropa, { s: [5, 1], l: [2, 1] });
  const dentro = { borde: 0, dentro: cuerpo };
  if (r < 2) L.parte(L.poli(B([[-w - 2, largo - 2], [w + 2, largo - 2], [w + 2, largo + 2], [-w - 2, largo + 2]])), [null, c.borde, null], dentro);
  else { L.parte(L.poli(B([[-3, 40], [3, 40], [2, 52], [-2, 52]])), [c.ropa[0], r === 4 ? '#ccd6f5' : c.ropa[2], null], { ...dentro, s: [2, 0] }); L.linea(B([[-4, 41], [-2, 51]]), c.borde); L.linea(B([[3, 41], [2, 51]]), c.borde); }
  L.parte(L.poli(B([[-10, 51], [10, 51], [10, 54], [-10, 54]])), r < 2 ? ['#3b2a22', '#6b4a33', '#8a6448'] : ['#8a5420', '#d9963a', '#ffc94d'], { ...dentro, s: [4, 0], l: [0, 1] });
  L.rect(cx - 2, 51 + y0 + b, 4, 3, '#ffc94d'); L.punto(cx - 1, 52 + y0 + b, '#fff6d0');
  if (r === 0) L.parte(L.poli(B([[4, 53], [9, 53], [10, 59], [4, 59]])), ['#4a3325', '#7a563a', '#a87c52'], { s: [1, 1] });   // morral
  // bufanda o cuello
  if (r <= 1) { L.parte(L.curva(B([[-7, 38], [0, 36], [7, 38], [6, 42], [0, 44], [-6, 42]])), ['#8a2b2f', '#cf4640', '#f27a5e'], { s: [3, 1] }); if (r === 0) L.parte(L.poli(B([[-7, 41], [-3, 42], [-6 + v, 52], [-11 + v, 50]])), ['#8a2b2f', '#cf4640', '#f27a5e'], { s: [2, 1] }); }
  if (r >= 3) for (const s of [-1, 1]) L.parte(L.curva(B([[s * 5, 40], [s * 9, 36 - (r - 3)], [s * (14 + (r - 3)), 40], [s * 12, 46], [s * 6, 45]])), r === 3 ? ['#8a5420', '#d9963a', '#ffe08a'] : ORO, { s: [3, 2] });
  // brazo libre, con magia en la mano
  L.parte(L.curva(B([[-8, 41], [-13, 46], [-16, 51], [-12, 54], [-8, 49], [-5, 45]])), c.ropa, { s: [2, 2] });
  L.parte(L.elipse(cx - 15, 53.5 + y0 + b, 2.6, 2.6), PIEL, { s: [1, 1] });
  if (r >= 2) { const m = L.elipse(cx - 18, 47 + y0 - o, 1.5 + r * 0.6, 1.5 + r * 0.6); L.parte(m, c.gema, { s: [1, 1], borde: 0 }); }
  // bastón: rama, cristal, media luna, doble aro, alas y sol
  const by = y0 + b - Math.round(lanza * 9), bx = cx + [17, 18, 25, 22, 23, 25][r] + Math.round(lanza * 3), alto = [34, 28, 22, 19, 15, 13][r];
  L.parte(L.poli([[bx - 1, alto + 6 + by], [bx + 1.6, alto + 6 + by], [bx + 1.6, 72 + by], [bx - 1, 72 + by]]), r < 4 ? ['#4a2c1a', '#8a5a3a', '#b98552'] : ORO, { s: [1, 0], l: [1, 0] });
  if (r === 0) { L.parte(L.curva([[bx - 3, alto + 8 + by], [bx - 4, alto + 2 + by], [bx, alto - 2 + by], [bx + 5, alto + 1 + by], [bx + 4, alto + 5 + by], [bx + 1, alto + 3 + by], [bx, alto + 8 + by]]), ['#4a2c1a', '#8a5a3a', '#b98552'], { s: [1, 1] }); L.punto(bx + 1, alto + 1 + by, '#62d99a'); }
  if (r >= 2) L.parte(L.curva([[bx - 6 - r, alto - 4 + by], [bx - 5, alto + 4 + by], [bx, alto + 8 + by], [bx + 6, alto + 4 + by], [bx + 7 + r, alto - 4 + by], [bx + 4, alto + 1 + by], [bx, alto + 4 + by], [bx - 4, alto + 1 + by]]), ORO, { s: [1, 1] });
  if (r >= 1) { const g = 3 + r * 0.7; L.parte(L.poli([[bx + 0.5, alto - g - 3 + by], [bx + g + 0.5, alto + by], [bx + 0.5, alto + g + 2 + by], [bx - g + 0.5, alto + by]]), c.gema, { s: [2, 2], l: [2, 1] }); }
  if (r === 5) { for (let i = 0; i < 40; i++) { const a = (i * Math.PI) / 20; L.punto(bx + 0.5 + 9.5 * Math.cos(a), alto + by + 9.5 * Math.sin(a), i % 5 ? '#ffc94d' : '#ffffff'); } }
  // mano y manga del bastón
  L.parte(L.curva(B([[7, 41], [12, 44], [bx - cx - 1, 48 - lanza * 8], [bx - cx - 2, 52 - lanza * 8], [9, 50], [6, 46]])), c.ropa, { s: [2, 2] });
  L.parte(L.elipse(bx, 50 + by + lanza * 3, 2.8, 2.6), PIEL, { s: [1, 1] });
  // cabeza
  const hy = y0 + b;
  if (r >= 4) L.parte(L.curva([[cx - 13, 22 + hy], [cx - 15, 29 + hy], [cx - 14.5 + v * 0.5, 37 + hy], [cx - 9, 35 + hy], [cx, 34 + hy], [cx + 9, 35 + hy], [cx + 14 + v * 0.5, 37 + hy], [cx + 15, 29 + hy], [cx + 13, 22 + hy]]), c.pelo, { s: [3, 2] });
  else L.parte(L.curva([[cx - 12, 20 + hy], [cx - 13.5, 28 + hy], [cx - 11, 33 + hy], [cx, 32 + hy], [cx + 11, 33 + hy], [cx + 13.5, 28 + hy], [cx + 12, 20 + hy]]), c.pelo, { s: [3, 2] });
  for (const s of [-1, 1]) L.parte(L.elipse(cx + s * 11.5, 30 + hy, 2, 2.6), PIEL, { s: [1, 1] });
  L.parte(L.curva([[cx - 10.5, 24 + hy], [cx, 19 + hy], [cx + 10.5, 24 + hy], [cx + 10, 32 + hy], [cx + 5, 37.4 + hy], [cx, 38.6 + hy], [cx - 5, 37.4 + hy], [cx - 10, 32 + hy]]), PIEL, { s: [2, 2], l: [0, 0] });
  // cara
  const cierra = t % 3.4 > 3.25;
  for (const s of [-1, 1]) {
    const x = cx + (s < 0 ? -7 : 4), y = 28 + hy;
    if (cierra) { L.rect(x, y + 3, 4, 1, '#2a1520'); continue; }
    L.rect(x, y - 1, 4, 1, '#2a1520'); L.rect(x, y, 4, 5, '#ffffff'); L.rect(x + (s < 0 ? 1 : 0), y, 3, 5, c.ojo); L.rect(x + (s < 0 ? 2 : 1), y + 1, 1, 3, '#150a14'); L.rect(x + (s < 0 ? 1 : 0), y, 1, 2, '#ffffff'); L.rect(x, y + 5, 4, 1, PIEL[0]);
    L.linea([[x, y - 4 + (s < 0 ? 0 : 1)], [x + 3, y - 4 + (s < 0 ? 1 : 0)]], c.pelo[0]);
  }
  L.punto(cx, 33 + hy, PIEL[0]); L.rect(cx - 1, 35 + hy, 3, 1, '#9c4a3c'); L.punto(cx + 2, 34 + hy, '#9c4a3c');
  for (const x of [-9, 7]) L.rect(cx + x, 34 + hy, 2, 1, '#f59a80');
  // flequillo despeinado
  const punta = r === 5 ? 3 : 0;
  L.parte(L.poli([[-13, 28], [-14.5, 20], ...(r === 2 ? [[-10, 16], [10, 16]] : [[-12, 13], [-15 - punta, 9 - punta], [-7, 9], [-6, 4 - punta], [0, 8], [5, 3 - punta * 1.4], [7, 9], [13 + punta, 7 - punta], [12, 14]]), [15, 20], [13, 28], [10.5, 23], [8, 26], [5, 21], [2, 25], [-1, 21], [-5, 26], [-7, 22], [-10.5, 26]].map(([x, y]) => [cx + x, y + hy])), c.pelo, { s: [3, 3], l: [2, 2] });
  if (r !== 2) L.linea([[cx - 8, 14 + hy], [cx - 4, 11 + hy], [cx + 1, 11 + hy]], c.pelo[2]);
  if (r === 3) L.linea([[cx - 5, 9 + hy], [cx - 6, 16 + hy], [cx - 5, 23 + hy]], '#ffe9f2', 2);   // mechón marcado por la magia
  if (r === 2) {   // sombrero
    L.parte(L.curva([[cx - 11, 14 + hy], [cx - 8, 5 + hy], [cx - 3, -1 + hy], [cx + 7, -5 + hy], [cx + 13 + v, -1 + hy], [cx + 7, 0 + hy], [cx + 8, 6 + hy], [cx + 11, 14 + hy]].map(([x, y]) => [x, y + 6])), c.ropa, { s: [5, 2], l: [2, 1] });
    L.parte(L.curva([[cx - 20, 21 + hy], [cx - 10, 17 + hy], [cx, 18 + hy], [cx + 10, 17 + hy], [cx + 20, 21 + hy], [cx + 10, 23 + hy], [cx, 23 + hy], [cx - 10, 23 + hy]]), c.ropa, { s: [6, 1], l: [2, 1] });
    L.rect(cx - 10, 16 + hy, 21, 2, '#ffc94d'); L.rect(cx - 1, 15 + hy, 4, 4, '#ffc94d'); L.rect(cx, 16 + hy, 2, 2, '#d25cf0');
  }
  if (r >= 4) { L.linea([[cx - 12, 20 + hy], [cx - 6, 18 + hy], [cx, 19 + hy], [cx + 6, 18 + hy], [cx + 12, 20 + hy]], '#ffc94d', 2); L.parte(L.poli([[cx + 0.5, 13 + hy], [cx + 3.5, 18 + hy], [cx + 0.5, 22 + hy], [cx - 2.5, 18 + hy]]), c.gema, { s: [1, 1] }); }
  L.contorno();
  if (halo) {
    const H = new Lienzo(96, 104), hx = cx, y = 24 + hy;
    for (let i = 0; i < 160; i++) { const a = (i * Math.PI) / 80, k = i % 20 === 0 ? 33 : i % 10 === 0 ? 29 : 26; for (let q = 22; q < k; q += 0.5) H.punto(hx + q * Math.cos(a), y + q * Math.sin(a), q < 23.2 ? '#fff6d0' : q < 25 ? '#ffc94d' : '#e0602a'); }
    H.pegar(L, 0, 0); return H;
  }
  return L;
}
