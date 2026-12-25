// Adornos vistos desde arriba, a la misma escala que el mago. Lienzo de 120x120, centrado en (60, 60).
import { Lienzo, TINTA } from './lienzo.js';
const HOJA = { verde: ['#1c4f38', '#2f7d45', '#5fb556'], pino: ['#123c38', '#1f6350', '#3f9870'], otono: ['#6b2a24', '#b8502f', '#ef8f45'], nieve: ['#6f93c2', '#cfe2f7', '#ffffff'] };
const TRONCO = ['#3a2218', '#6b432c', '#96633f'], ROCA = { gris: ['#333a58', '#5b6a8c', '#93a5c6'], arena: ['#8a5a3a', '#c98f5a', '#f0c48a'], oscura: ['#1c1830', '#3a3157', '#64558c'] }, TAU = Math.PI * 2;
export function adorno(tipo, color, semilla = 1, k = 1) {
  const L = new Lienzo(120, 120), x = 60, y = 60; let s = semilla * 7919 + 13; const az = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const copa = (X, Y, R, C, n = 4) => { const g = az() * TAU, m = L.parte(L.poli(Array.from({ length: 60 }, (_, i) => { const q = (i / 60) * TAU, d = R * (0.9 + 0.12 * Math.abs(Math.sin(q * 3.5 + g))); return [X + d * Math.cos(q), Y + d * Math.sin(q)]; })), C, { s: [R * 0.35, R * 0.4], l: [R * 0.2, R * 0.22] }); for (let i = 0; i < n; i++) { const u = X + (az() - 0.6) * R, v = Y + (az() - 0.55) * R; L.linea([[u, v + 1], [u + 2, v], [u + 4, v + 1]], i % 2 ? C[0] : C[2]); } return m; };
  if (tipo === 'arbol') {
    // copa redonda en tres pisos: el de arriba queda corrido hacia la luz
    const C = HOJA[color]; for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + 0.3; copa(x + 29 * k * Math.cos(a), y + 3 * k + 29 * k * Math.sin(a), 14 * k, C, 2); }
    L.oscurecer(L.elipse(x, y + 3 * k, 45 * k), 0.8); for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; copa(x - 1 * k + 16 * k * Math.cos(a), y - 2 * k + 16 * k * Math.sin(a), 14 * k, C, 4); } copa(x - 3 * k, y - 5 * k, 15 * k, C, 6);
  } else if (tipo === 'pino') {
    // ramas en estrella, una capa sobre otra
    const C = HOJA[color]; [[42, 13], [32, 11], [22, 9], [12, 7]].forEach(([r, n], j) => { const g = j * 0.35, X = x - j * 1.2 * k, Y = y + (4 - j * 3.4) * k, p = []; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU + g, q = (i % 2 ? r * 0.68 : r) * k; p.push([X + q * Math.cos(a), Y + q * Math.sin(a)]); } if (j) L.oscurecer(L.elipse(X + 3 * k, Y + 5 * k, r * 0.85 * k), 0.75); L.parte(L.poli(p), C, { s: [r * 0.22 * k, r * 0.3 * k], l: [r * 0.12 * k, r * 0.14 * k] }); for (let i = 0; i < n; i++) { const a = (i / n) * TAU + g; L.linea([[X + r * 0.4 * k * Math.cos(a), Y + r * 0.4 * k * Math.sin(a)], [X + r * 0.75 * k * Math.cos(a), Y + r * 0.75 * k * Math.sin(a)]], Math.cos(a) + Math.sin(a) < 0 ? C[2] : C[0]); } });
  } else if (tipo === 'seco') {
    const C = color === 'violeta' ? ['#1a1230', '#3a2a5c', '#6a4f96'] : TRONCO, rama = (X, Y, a, l, g) => { const p = [X + l * Math.cos(a), Y + l * Math.sin(a)], nx = -Math.sin(a), ny = Math.cos(a); L.parte(L.poli([[X + nx * g, Y + ny * g], [p[0], p[1]], [X - nx * g, Y - ny * g]]), C, { s: [1, 2], l: [1, 1] }); return p; };
    for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU + az() * 0.5, l = (30 + az() * 16) * k; rama(x, y, a, l, 5 * k); for (const [q, d] of [[0.45, 0.7], [0.62, -0.6]]) rama(x + l * q * Math.cos(a), y + l * q * Math.sin(a), a + d, l * 0.42, 2.4 * k); }
    L.parte(L.elipse(x, y, 8 * k), C, { s: [2, 3], l: [2, 2] }); L.parte(L.elipse(x - 1, y - 2, 4 * k), [C[0], C[0], C[1]]);
  } else if (tipo === 'roca') {
    const C = ROCA[color], r = 27 * k, p = Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * TAU, q = r * (0.84 + az() * 0.2); return [x + q * 1.08 * Math.cos(a), y + q * 0.94 * Math.sin(a)]; }), m = L.parte(L.poli(p), C, { s: [r * 0.25, r * 0.36], l: [2, 2] });
    L.parte(L.poli(p.map(([a, b]) => [x - r * 0.1 + (a - x) * 0.56, y - r * 0.15 + (b - y) * 0.54])), [C[2], C[2], '#ffffff'], { borde: 0, dentro: m, l: [1, 1] }); for (const i of [1, 4, 8]) L.linea([p[i], [x - r * 0.1 + (p[i][0] - x) * 0.56, y - r * 0.15 + (p[i][1] - y) * 0.54]], C[0]);
  } else if (tipo === 'cristal') {
    const C = color === 'cian' ? ['#1f6fa8', '#4fc4ee', '#d6fbff'] : ['#5a2a9c', '#a45cf0', '#f0d0ff'];
    for (const [g, l, w] of [[-90, 40, 8], [-148, 30, 6], [-32, 31, 6.5], [-118, 27, 6], [-62, 28, 6], [168, 20, 5], [12, 21, 5], [140, 14, 5], [40, 15, 5], [90, 13, 6]]) { const a = (g * Math.PI) / 180, f = (u, v) => [x + (u * Math.cos(a) - v * Math.sin(a)) * k, y + 8 * k + (u * Math.sin(a) + v * Math.cos(a)) * k]; L.parte(L.poli([f(0, -w * 0.8), f(l * 0.72, -w * 0.9), f(l, 0), f(l * 0.72, w * 0.9), f(0, w * 0.8)]), C, { s: [4 * k, 2 * k], l: [2, 1] }); L.linea([f(3, 0), f(l - 2, 0)], C[2]); }
  } else if (tipo === 'columna') {
    const C = ROCA.gris, r = 17 * k, h = 14 * k; L.parte(L.poli([[x - r * 1.3, y + h - r], [x + r * 1.3, y + h - r], [x + r * 1.3, y + h + r * 1.1], [x - r * 1.3, y + h + r * 1.1]]), C, { s: [4, 4], l: [2, 2] });
    for (let j = h; j >= 0; j--) L.parte(L.elipse(x, y + j, r), [C[0], j % 5 ? C[1] : C[0], null], { s: [r * 0.7, 0], borde: j === Math.round(h) || !j ? 1 : 0 }); L.parte(L.elipse(x, y, r), C, { s: [2, 2], l: [2, 2] }); L.parte(L.elipse(x, y, r * 0.62), [C[2], C[1], C[0]], { s: [1, 1] }); for (let i = 0; i < 6; i++) L.rect(x + (az() - 0.5) * r * 2.4, y + az() * h * 2, 4, 2, i % 2 ? '#4f8f5a' : '#7fbf6a');
  } else if (tipo === 'cactus') {
    const C = ['#1f5b3c', '#3a8f52', '#7fcf74'], bola = (X, Y, r) => { L.parte(L.elipse(X, Y, r), C, { s: [r * 0.3, r * 0.4], l: [2, 2] }); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; L.linea([[X + 2 * Math.cos(a), Y + 2 * Math.sin(a)], [X + (r - 1) * Math.cos(a), Y + (r - 1) * Math.sin(a)]], C[0]); L.punto(X + (r - 2) * Math.cos(a + 0.35), Y + (r - 2) * Math.sin(a + 0.35), '#f2ffd0'); } };
    for (const [a, l, r] of [[2.6, 25, 10], [0.2, 26, 9], [4.4, 24, 8]]) bola(x + l * k * Math.cos(a), y + l * k * Math.sin(a), r * k); bola(x, y, 17 * k); for (let i = 0; i < 5; i++) L.parte(L.elipse(x + 3.5 * k * Math.cos(i * 1.257), y - 1 + 3.5 * k * Math.sin(i * 1.257), 2.6 * k), ['#b8326b', '#ff6f9a', '#ffc9d9'], { s: [1, 1] }); L.rect(x - 1, y - 2, 3, 3, '#ffd766');
  }
  L.contorno(TINTA); return L;
}
