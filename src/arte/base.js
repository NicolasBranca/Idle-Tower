// La base vista desde arriba: 11 formas, de la Roca a la Gran Torre. Lienzo de 260x260; el centro del campo es (130, 134).
// Cada cuerpo es un cilindro: se ve su techo redondo y apenas el borde de abajo del muro, que le da volumen.
import { Lienzo, TINTA } from './lienzo.js';
export const FORMAS = ['Roca', 'Refugio', 'Cabaña', 'Casa de piedra', 'Torreón', 'Torre', 'Torre alta', 'Observatorio', 'Fortaleza', 'Ciudadela', 'Gran Torre'];
export const RADIO = [40, 44, 50, 58, 64, 70, 88, 94, 100, 105, 107]; // en píxeles de arte
export const CENTRO = [130, 134];
const CICLO = (2 * Math.PI) / 2.4; // la animación se repite cada 2,4 segundos
const GRIS = ['#262a45', '#3a4364', '#536187', '#7386ab', '#9db1ce', '#cbd9ea'], CLARA = ['#3b3a5e', '#5b5f8c', '#8189b8', '#abb5d8', '#d3dbf0', '#f4f7ff'];
const MADERA = ['#4a2c1f', '#7d4c32', '#a86f45', '#cf9a63'], ORO = ['#a8641f', '#f0a93a', '#ffd766', '#fff3b8'];
const TEJA = { roja: ['#6b1f33', '#a83244', '#d9525a', '#f08a7a'], violeta: ['#3d2170', '#6b3fb0', '#9468dc', '#c3a0f5'], azul: ['#1c2f75', '#2f5cc4', '#5a94ee', '#a3cbff'], paja: ['#7a5230', '#b98a4a', '#e0b86a', '#f7dc9a'] };
const PASTO = ['#245a3b', '#3a8350', '#5cab5c'];
const TAU = Math.PI * 2, tono = (S, i) => S[Math.max(0, Math.min(S.length - 1, Math.round(i)))];
export function base(f, t = 0) {
  const L = new Lienzo(260, 260), [cx, cy] = CENTRO, S = f >= 9 ? CLARA : GRIS, az = (a, b = 0) => { const n = Math.sin(a * 127.1 + b * 311.7 + f * 17.3) * 43758.5453; return n - Math.floor(n); };
  const cada = (x, y, r, fn) => { for (let j = Math.floor(y - r - 1); j <= y + r + 1; j++) for (let i = Math.floor(x - r - 1); i <= x + r + 1; i++) { const dx = i - x, dy = j - y, d = Math.hypot(dx, dy); if (d <= r + 0.3) { const c = fn(dx, dy, d, (Math.atan2(dy, dx) + TAU) % TAU); if (c) L.punto(i, j, c); } } };
  const luz = (dx, dy, d) => (d ? -(dx * 0.62 + dy * 0.78) / d : 0); // 1 mira a la luz (arriba a la izquierda), -1 le da la espalda
  const sombra = (x, y, r, k = 0.6) => L.oscurecer(L.elipse(x, y, r), k);
  // Pared curva de un cilindro: lo que asoma debajo del techo
  const pared = (x, y, r, h, C, alto = 4) => {
    for (let i = Math.floor(-r - 1); i <= r + 1; i++) { const e = Math.sqrt(Math.max(0, (r + 0.3) ** 2 - i * i)), u = Math.asin(Math.max(-1, Math.min(1, i / (r + 0.3)))); if (Math.abs(i) > r + 0.3) continue;
      for (let j = 0; j <= h; j++) { const fila = Math.floor(j / alto), ancho = 7 / r, k = Math.floor((u + (fila % 2) * ancho * 0.5) / ancho), junta = j % alto === alto - 1 || Math.abs((u + (fila % 2) * ancho * 0.5) / ancho - k) < 0.7 / (ancho * r); L.punto(x + i, y + e + j, tono(C, (junta ? 0.6 : 2.1) - Math.sin(u) * 1.1 + (az(k + x, fila + r) > 0.75 && !junta ? 0.8 : 0))); }
      L.punto(x + i, y + e + h + 1, TINTA); }
    for (const s of [-1, 1]) L.rect(x + s * (r + 1), y, 1, h + 2, TINTA);
  };
  // Piso de lajas en anillos
  const lajas = (x, y, r, C, o = 0, paso = 7) => cada(x, y, r, (dx, dy, d, a) => { const an = Math.floor(d / paso), n = Math.max(4, Math.round((an + 0.5) * paso * 0.7)), q = ((a / TAU) * n + (an % 2) * 0.5) % n, k = Math.floor(q), junta = d % paso < 1 || (q - k) * ((TAU * d) / n) < 1; return tono(C, (junta ? 1.7 : 2.9) + o + (junta ? 0 : az(k, an + r) * 0.9 - 0.2)); });
  // Almenas alrededor de un borde
  const almenas = (x, y, r, g, C) => { const n = Math.max(8, Math.round((r * TAU) / 11)); cada(x, y, r, (dx, dy, d, a) => { if (d < r - g) return null; const q = (a / TAU) * n * 2 + 0.5, k = Math.floor(q) % 2, bo = (q - Math.floor(q)) * ((TAU * d) / (n * 2)) < 1; if (d < r - g + 1.1) return C[0]; return k ? tono(C, 1.5) : bo ? C[0] : tono(C, 3.7 + luz(dx, dy, d) * 1.3); }); };
  const borde = (x, y, r) => cada(x, y, r + 1, (dx, dy, d) => (d > r + 0.3 ? TINTA : null));
  // Cilindro con terraza. y es el nivel del suelo donde apoya; devuelve el y de su techo
  const torre = (x, y, r, h, C = S, { alm = 5, piso = 0 } = {}) => { const Y = y - h; sombra(x + h * 0.5, y + h * 0.35, r + 1); borde(x, Y, r); pared(x, Y, r, h, C); lajas(x, Y, r, C, piso); if (alm) almenas(x, Y, r, alm, C); return Y; };
  // Techo en cono: la punta queda corrida hacia arriba y cada cara toma luz según mira
  const cono = (x, y, r, C, { punta = 0.3, bola = true, filas = 4 } = {}) => {
    borde(x, y, r); const py = y - r * punta;
    cada(x, y, r, (dx, dy, d) => { const ex = dx, ey = dy + r * punta, D = Math.hypot(ex, ey) || 1, ux = ex / D, uy = ey / D, b = -(uy * r * punta), c = r * r * (punta * punta - 1), lim = -b + Math.sqrt(Math.max(0, b * b - c)), q = D / Math.max(1, lim), fila = Math.floor(q * filas), an = (Math.atan2(uy, ux) / TAU + 1) % 1, cas = Math.floor(an * (10 + fila * 5) + (fila % 2) * 0.5), v = luz(ux, uy, 1); const j = q * filas - fila; return tono(C, 1.35 + v * 1.25 + (j > 0.78 ? -0.9 : 0) + (az(cas, fila + x) > 0.72 ? 0.5 : 0)); });
    if (bola) { L.rect(x - 2, py - 3, 5, 5, TINTA); L.rect(x - 1, py - 2, 3, 3, ORO[1]); L.punto(x - 1, py - 2, ORO[3]); }
  };
  const torreta = (x, y, r, h, C, techo) => { const Y = torre(x, y, r, h, C, { alm: techo ? 0 : 4 }); if (techo) { cono(x, Y - 1, r + 2, TEJA[techo]); if (h >= 9) L.rect(x - 1, y + r - h * 0.5 - 2, 3, 5, TINTA), L.rect(x, y + r - h * 0.5 - 1, 1, 3, ORO[2]); } return Y; };
  // Muralla en anillo: camino de ronda arriba, cara interior al norte y cara exterior al sur
  const muralla = (r, g, h, C, patio) => {
    const Y = cy - h; borde(cx, Y, r); pared(cx, Y, r, h, C); const ri = r - g;
    cada(cx, Y, r, (dx, dy, d, a) => { if (d < ri) { const piso = Math.hypot(dx, dy - h) <= ri; return piso ? null : tono(C, 1.2 + (Math.floor(dy / 3) % 2 ? 0.6 : 0)); } const n = Math.round(d * 0.8), q = (a / TAU) * n, k = Math.floor(q); return tono(C, q - k < 0.16 ? 2 : 3 + az(k, 3) * 0.7); });
    cada(cx, cy, ri, (dx, dy, d, a) => (Math.hypot(dx, dy + h) <= ri ? patio(dx, dy, d, a) : null));
    almenas(cx, Y, r, 4, C); cada(cx, Y, ri + 1, (dx, dy, d) => (d > ri ? TINTA : null)); L.oscurecer((() => { const m = L.elipse(cx, cy, ri), q = L.elipse(cx + 3, cy + 5, ri); m.forEach((v, i) => { if (q[i]) m[i] = 0; }); return m; })(), 0.72);
    return Y;
  };
  const pastoP = (dx, dy) => { const n = az(Math.floor(dx / 5), Math.floor(dy / 4)); return n > 0.8 ? PASTO[2] : n < 0.3 ? PASTO[0] : PASTO[1]; };
  const tierraP = (dx, dy) => { const n = az(Math.floor(dx / 6), Math.floor(dy / 5)); return n > 0.75 ? '#ad895f' : n < 0.3 ? '#7a5a3f' : '#94704d'; };
  const losaP = (C, o) => (dx, dy, d, a) => { const an = Math.floor(d / 8), n = Math.max(6, Math.round(an * 5.5)), q = (a / TAU) * n + (an % 2) * 0.5, k = Math.floor(q); return tono(C, d % 8 < 1 || (q - k) * ((TAU * d) / n) < 1 ? 1.1 + o : 2 + o + az(k, an) * 0.8); };
  const puerta = (y, w, h, C = MADERA) => { L.parte(L.arco(cx, y - h, w + 4, h), [S[1], S[4], S[5]], { s: [2, 0] }); L.parte(L.arco(cx, y - h + 2, w, h - 2), [C[0], C[1], C[2]], { s: [2, 0] }); L.rect(cx, y - h + 3, 1, h - 3, TINTA); L.punto(cx + 2, y - h / 2, ORO[2]); };
  const ventana = (x, y, C = ORO) => { L.rect(x - 2, y - 3, 5, 7, TINTA); L.rect(x - 1, y - 2, 3, 5, C[1]); L.rect(x - 1, y - 2, 2, 2, C[3]); };
  const pendon = (x, y, C, h = 13) => { L.parte(L.poli([[x - 4, y], [x + 4, y], [x + 4, y + h], [x, y + h - 4], [x - 4, y + h]]), [C[0], C[1], C[2]], { s: [2, 0] }); L.rect(x - 5, y - 1, 11, 2, ORO[1]); L.rect(x - 1, y + 4, 2, 2, ORO[2]); };
  const bandera = (x, y, C) => { const v = Math.sin(t * CICLO * 2 + x) * 1.5; L.linea([[x, y], [x, y - 13]], TINTA, 2); L.parte(L.poli([[x + 1, y - 14], [x + 7, y - 13 + v], [x + 13, y - 12 - v], [x + 11, y - 9 - v], [x + 13, y - 6 - v], [x + 7, y - 7 + v], [x + 1, y - 7]]), [C[0], C[1], C[2]], { s: [1, 2] }); };
  const cristal = (x, y, k, C) => { y += Math.sin(t * CICLO + x) * 2; L.parte(L.poli([[x, y - 9 * k], [x + 4.5 * k, y - 2 * k], [x, y + 9 * k], [x - 4.5 * k, y - 2 * k]]), C, { s: [2 * k, 1], l: [2, 2] }); L.punto(x - 1, y - 3 * k, '#ffffff'); };
  const AZUL = ['#2a7fc4', '#73eff7', '#ffffff'], ROSA = ['#8a4fd0', '#d9a6ff', '#ffffff'];
  const roca = (x, y, r, C = GRIS) => {
    const p = Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * TAU + 0.2, q = r * (0.88 + az(i, x) * 0.16); return [x + q * Math.cos(a), y + q * 0.94 * Math.sin(a)]; }), m = L.parte(L.poli(p), [C[1], C[2], C[4]], { s: [r * 0.24, r * 0.3], l: [2, 2] }), d = { borde: 0, dentro: m };
    const q = p.map(([a, b]) => [x + (a - x) * 0.6 - r * 0.07, y + (b - y) * 0.58 - r * 0.12]); L.parte(L.poli(q), [C[3], C[3], C[5]], { ...d, l: [r > 20 ? 2 : 1, r > 20 ? 2 : 1] });
    if (r > 14) { for (const i of [1, 4, 6, 9]) L.linea([q[i], p[i]], i > 6 ? C[4] : C[1]); L.linea([[x - r * 0.3, y - r * 0.1], [x - r * 0.08, y + r * 0.06], [x - r * 0.14, y + r * 0.24]], C[2]); }
  };
  const mata = (x, y) => { for (const [q, z] of [[-3, 4], [-1, 7], [1, 6], [3, 4]]) L.linea([[x + q, y], [x + q * 1.6, y - z]], PASTO[q < 0 ? 2 : 1]); };
  const arbusto = (x, y, r) => L.parte(L.poli(Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * TAU, q = r * (0.9 + 0.12 * Math.abs(Math.sin(a * 3.5))); return [x + q * Math.cos(a), y + q * 0.9 * Math.sin(a)]; })), PASTO, { s: [r * 0.4, r * 0.45], l: [r * 0.25, r * 0.25] });
  const polar = (r, g) => [cx + r * Math.cos((g * Math.PI) / 180), cy + r * Math.sin((g * Math.PI) / 180)];
  const valla = (r, n, sinSur) => { for (let i = 0; i < n; i++) { const g = -90 + (i / n) * 360; if (sinSur && Math.abs(((g - 90 + 540) % 360) - 180) < sinSur) continue; const [x, y] = polar(r, g); L.parte(L.poli([[x - 3, y - 4], [x + 3, y - 4], [x + 3, y + 4], [x - 3, y + 4]]), [MADERA[0], MADERA[1], MADERA[2]], { s: [2, 0] }); L.parte(L.elipse(x, y - 4, 3, 2.4), [MADERA[2], MADERA[3], '#efc48c'], { s: [1, 1], l: [1, 1] }); } };
  const tarima = (y, r) => { sombra(cx + 2, y + 3, r + 1, 0.65); borde(cx, y, r); pared(cx, y, r, 3, [MADERA[0], MADERA[0], MADERA[1], MADERA[1], MADERA[2], MADERA[2]], 9); cada(cx, y, r, (dx, dy, d) => (d > r - 2 ? tono(MADERA, 2 + luz(dx, dy, d)) : tono(MADERA, (dy + 40) % 5 === 0 ? 0.6 : 1.8 + az(Math.floor((dy + 40) / 5), Math.floor(dx / 17 + az(Math.floor((dy + 40) / 5)))) * 1.2))); };
  const puente = (r1, r2, g, w, z1, z2, C) => { const n = Math.ceil(r2 - r1); for (let i = 0; i <= n; i++) { const [x, y] = polar(r1 + i, g), z = z1 + ((z2 - z1) * i) / n, a = (g * Math.PI) / 180, nx = -Math.sin(a), ny = Math.cos(a); for (let k = -w - 1; k <= w + 1; k += 0.5) L.punto(x + nx * k, y - z + ny * k, Math.abs(k) > w ? TINTA : Math.abs(k) > w - 2 ? C[4] : i % 5 === 0 ? C[2] : C[3]); } };
  let alto = 0; const R = RADIO[f];
  if (f === 0) { for (const [r, g, k] of [[33, 28, 9], [35, 160, 8], [34, 215, 6], [34, 70, 7]]) roca(...polar(r, g), k); roca(cx, cy, 35); alto = 3; for (const g of [20, 65, 110, 150, 200, 250, 330]) mata(...polar(37, g)); }
  if (f === 1) {
    cada(cx, cy, 42, (dx, dy, d, a) => (d < 40 + 2 * Math.sin(a * 9) ? tierraP(dx, dy) : null)); valla(41, 26, 24); roca(cx, cy - 2, 25); alto = 5;
    const [x, y] = polar(29, 30); borde(x, y, 12); cada(x, y, 12, (dx, dy, d, a) => { const k = Math.floor((a / TAU) * 10); return tono(TEJA.paja, (k % 2 ? 1.2 : 2.2) + luz(dx, dy, d) * 0.9); }); L.rect(x - 1, y - 1, 3, 3, MADERA[0]);
    const [u, v] = polar(30, 128); for (let i = 0; i < 8; i++) L.parte(L.elipse(u + 8 * Math.cos(i * 0.785), v + 6.5 * Math.sin(i * 0.785), 2.6, 2.2), [GRIS[1], GRIS[3], GRIS[4]], { s: [1, 1] }); const k = Math.sin(t * CICLO * 3); L.parte(L.elipse(u, v, 4.5 + k * 0.6, 4 - k * 0.5), ['#d9412f', '#ff8a30', '#ffc94d'], { s: [1, 1], borde: 0 }); L.rect(u - 1, v - 2, 3, 3, '#fff3b8');
  }
  if (f === 2) {
    cada(cx, cy, 49, (dx, dy, d, a) => (d < 47 + 2 * Math.sin(a * 11) ? (Math.abs(dx) < 7 && dy > 0 ? tierraP(dx, dy) : pastoP(dx, dy)) : null)); valla(47, 30, 14);
    for (const [r, g, k] of [[41, 205, 6], [40, 155, 7], [41, -25, 6], [40, 30, 7], [41, 60, 5]]) arbusto(...polar(r, g), k);
    const Y = cy - 9; sombra(cx + 5, cy + 4, 34); borde(cx, Y, 31); pared(cx, Y, 31, 9, [MADERA[0], MADERA[0], MADERA[1], MADERA[2], MADERA[2], MADERA[3]], 3); puerta(cy + 32, 9, 11); ventana(cx - 16, cy + 22); ventana(cx + 16, cy + 22);
    cono(cx, Y - 1, 34, TEJA.roja, { punta: 0.12, bola: false, filas: 6 }); L.parte(L.poli([[cx + 18, Y - 24], [cx + 26, Y - 24], [cx + 26, Y - 13], [cx + 18, Y - 13]]), [GRIS[1], GRIS[2], GRIS[4]], { s: [3, 2] }); L.rect(cx + 20, Y - 22, 4, 4, TINTA); tarima(Y - 3, 17); alto = 12;
  }
  if (f === 3) {
    cada(cx, cy, 55, pastoP); muralla(57, 6, 4, S, (dx, dy, d) => (Math.abs(dx) < 7 && dy > 0 ? tierraP(dx, dy) : pastoP(dx, dy)));
    for (const [r, g, k] of [[44, 200, 6], [44, 250, 7], [43, 140, 6]]) arbusto(...polar(r, g), k);
    const [x, y] = polar(37, 14); sombra(x + 3, y + 3, 15); borde(x, y - 6, 13); pared(x, y - 6, 13, 6, [MADERA[0], MADERA[0], MADERA[1], MADERA[2], MADERA[2], MADERA[3]], 3); cono(x, y - 7, 15, TEJA.roja);
    const Y = torre(cx - 4, cy, 32, 13); puerta(cy + 33, 10, 12); ventana(cx - 22, cy + 21); ventana(cx + 14, cy + 22); alto = 13;
  }
  if (f === 4) { muralla(63, 8, 7, S, (dx, dy, d, a) => (d < 48 ? losaP(S, -0.2)(dx, dy, d, a) : pastoP(dx, dy))); for (const g of [215, 325, 150, 30]) arbusto(...polar(48, g), 5); puerta(cy + 63, 13, 11); torre(cx, cy, 36, 17); puerta(cy + 36, 11, 14); for (const x of [-22, 22]) ventana(cx + x, cy + 21); alto = 17; }
  const torretas = (r, gs, tr, h, C, techo, sur) => { for (const g of gs) { const [x, y] = polar(r, g); if ((y > cy) === sur) { const k = Array.isArray(techo) ? techo[gs.indexOf(g) % techo.length] : techo; const Y = torreta(x, y, tr, h, C, k); if (!k && f === 5) bandera(x, Y, TEJA.roja); } } };
  if (f === 5) { const gs = [225, 315, 135, 45]; muralla(66, 9, 8, S, losaP(S, -0.2)); torretas(58, gs, 13, 14, S, null, false); torre(cx, cy, 35, 20); puerta(cy + 35, 11, 14); for (const x of [-1, 1]) pendon(cx + x * 19, cy + 12, TEJA.roja); torretas(58, gs, 13, 14, S, null, true); puerta(cy + 66, 13, 12); alto = 20; }
  if (f === 6) { const gs = [225, 315, 135, 45]; muralla(84, 10, 8, S, (dx, dy, d, a) => (d > 62 ? pastoP(dx, dy) : losaP(S, -0.2)(dx, dy, d, a))); for (const g of [180, 0, 250, 290, 110, 70]) arbusto(...polar(67, g), 5); torretas(72, gs, 16, 17, S, 'violeta', false); torre(cx, cy, 48, 14); torre(cx, cy - 14, 34, 13); puerta(cy + 48, 13, 14); for (const x of [-1, 1]) { pendon(cx + x * 27, cy + 30, TEJA.violeta); ventana(cx + x * 17, cy + 9); } torretas(72, gs, 16, 17, S, 'violeta', true); puerta(cy + 84, 15, 13); alto = 27; }
  if (f === 7) { const gs = [225, 315, 135, 45]; muralla(90, 10, 9, S, (dx, dy, d, a) => (d > 66 ? pastoP(dx, dy) : losaP(S, -0.2)(dx, dy, d, a))); for (const g of [180, 0, 250, 290, 110, 70]) arbusto(...polar(72, g), 5); torretas(77, gs, 17, 18, S, 'violeta', false); const Y = torre(cx, cy, 53, 15, S, { alm: 0 }); cada(cx, Y, 53, (dx, dy, d, a) => (d > 50 ? tono(ORO, 1.4 + luz(dx, dy, d)) : d > 48 ? ORO[0] : null)); for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; L.rect(cx + 51 * Math.cos(a) - 1, Y + 51 * Math.sin(a) - 1, 3, 3, ORO[2]); } const [x, y] = [cx + 41, Y - 12]; L.parte(L.poli([[x - 6, y + 5], [x + 6, y + 5], [x + 4, y - 1], [x - 4, y - 1]]), [MADERA[0], MADERA[1], MADERA[2]]); L.parte(L.poli([[x - 9, y + 3], [x + 8, y - 14], [x + 13, y - 9], [x - 5, y + 7]]), [ORO[0], ORO[1], ORO[3]], { s: [2, 2] }); L.parte(L.elipse(x + 11, y - 12, 4), AZUL, { s: [1, 1] }); torre(cx, Y, 34, 14); puerta(cy + 53, 13, 15); for (const x1 of [-1, 1]) { ventana(cx + x1 * 30, cy + 38, ['#2a7fc4', '#73eff7', '#ffffff', '#ffffff']); ventana(cx + x1 * 16, cy + 13, ['#2a7fc4', '#73eff7', '#ffffff', '#ffffff']); } torretas(77, gs, 17, 18, S, 'violeta', true); puerta(cy + 90, 15, 13); cristal(cx - 68, cy - 8, 1.1, AZUL); alto = 29; }
  if (f === 8) { const gs = [225, 270, 315, 135, 45]; muralla(96, 10, 9, S, (dx, dy, d, a) => losaP(S, -0.4)(dx, dy, d, a)); torretas(84, gs, 16, 18, S, 'violeta', false); muralla(70, 8, 13, S, losaP(S, 0)); torre(cx, cy, 48, 22); torre(cx, cy - 22, 33, 11); for (const x of [-1, 1]) { pendon(cx + x * 26, cy + 23, TEJA.violeta, 15); bandera(cx + x * 36, cy - 32, TEJA.roja); ventana(cx + x * 15, cy + 2); } puerta(cy + 48, 13, 16); torretas(84, gs, 16, 18, S, 'violeta', true); torretas(84, [180, 0], 13, 14, S, 'violeta', false); puerta(cy + 96, 16, 14); alto = 33; }
  if (f >= 9) {
    const g10 = f === 10, gs = [225, 315, 135, 45]; muralla(f === 9 ? 101 : 103, 10, 10, S, (dx, dy, d, a) => (d > 78 ? pastoP(dx, dy) : g10 && Math.abs(d - 70) < 1.2 ? ORO[2] : g10 && Math.abs(d - 60) < 0.8 ? ORO[1] : losaP(S, -0.2)(dx, dy, d, a)));
    if (g10) for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU, x = cx + 65 * Math.cos(a), y = cy + 65 * Math.sin(a); L.linea([[x - 2, y - 2], [x, y + 2], [x + 2, y - (i % 2 ? 2 : 0)]], ORO[2]); }
    torretas(86, [270], 14, 17, S, 'violeta', false); torretas(84, [225, 315], 18, 22, S, 'azul', false); for (const g of gs) puente(44, 78, g, 5, 18, 14, S); torretas(88, [180, 0], 14, 17, S, 'violeta', false);
    const Y = torre(cx, cy, 50, 20); if (g10) cada(cx, Y, 50, (dx, dy, d) => (d > 47.5 ? tono(ORO, 1.5 + luz(dx, dy, d)) : null)); const Y2 = torre(cx, Y, 36, 13); if (g10) cada(cx, Y2, 36, (dx, dy, d) => (d > 33.5 ? tono(ORO, 1.6 + luz(dx, dy, d)) : null));
    if (g10) { const k = Math.sin(t * CICLO) * 1.2; cada(cx, Y2, 28, (dx, dy, d) => (d > 25 + k * 0.4 ? '#ffd766' : d > 22 + k ? '#ff8a30' : d > 20 + k ? '#c23a2c' : d < 20 ? tono(['#171334', '#221b48', '#2d2460'], az(Math.floor(dx / 3), Math.floor(dy / 3)) * 2) : null)); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, q = 29 + (i % 2) * 2; L.linea([[cx + 28 * Math.cos(a), Y2 + 28 * Math.sin(a)], [cx + (q + 2) * Math.cos(a), Y2 + (q + 2) * Math.sin(a)]], '#ffd766'); } }
    puerta(cy + 50, 14, 17); for (const x of [-1, 1]) { pendon(cx + x * 28, cy + 24, TEJA.azul, 16); ventana(cx + x * 16, cy + 6, ['#2a7fc4', '#73eff7', '#ffffff', '#ffffff']); bandera(cx + x * 37, Y - 8, TEJA.roja); }
    torretas(84, [135, 45], 18, 22, S, 'azul', true); for (const x of [-1, 1]) pendon(cx + x * 30, cy + 84, TEJA.roja, 11); puerta(cy + (f === 9 ? 101 : 103), 18, 16);
    cristal(cx - 64, cy - 24, 1.2, AZUL); cristal(cx + 64, cy - 24, 1.2, ROSA); alto = 33;
  }
  return { lienzo: L, alto, radio: R, corrido: f === 3 ? -4 : 0 }; // alto y corrido: dónde se para el mago
}
