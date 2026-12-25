// Suelo de cada zona visto desde arriba: una arena redonda con un claro de tierra en el centro, una huella en anillo y la maleza oscura afuera.
import { Lienzo } from './lienzo.js';
// suelo y tierra: [oscuro, medio, claro, sombra del detalle, luz del detalle]; tierra usa los cuatro primeros
export const ZONAS = [
  { nombre: 'Pradera', tipo: 'pasto', suelo: ['#2f7046', '#3a8350', '#479459', '#245a3b', '#6cbb66'], tierra: ['#7a5a3f', '#94704d', '#ad895f', '#5b4030'], flor: '#ffd766', adornos: [['arbol', 'verde'], ['roca', 'gris']] },
  { nombre: 'Bosque', tipo: 'pasto', suelo: ['#1c4a3c', '#235a46', '#2c6b50', '#143830', '#4a9468'], tierra: ['#54402f', '#6a523b', '#80664a', '#3d2c22'], flor: '#ff9a5c', adornos: [['pino', 'pino'], ['arbol', 'otono']] },
  { nombre: 'Ruinas', tipo: 'losa', suelo: ['#4b5f55', '#586e62', '#677e70', '#35463f', '#8aa392'], tierra: ['#5d6472', '#70788a', '#858ea1', '#434957'], flor: '#a6e07a', adornos: [['columna', 'gris'], ['roca', 'gris']] },
  { nombre: 'Desierto', tipo: 'arena', suelo: ['#b57a45', '#c98f55', '#dba468', '#96602f', '#f2c88c'], tierra: ['#94603a', '#a97248', '#be8759', '#754828'], flor: '#ff7f6b', adornos: [['cactus', 'verde'], ['roca', 'arena']] },
  { nombre: 'Nieve', tipo: 'nieve', suelo: ['#6f93c8', '#86aadb', '#9dbfe9', '#5c7fb5', '#cfe4fa'], tierra: ['#5a6a94', '#6f80ab', '#8697bf', '#45527a'], flor: '#ffffff', adornos: [['pino', 'nieve'], ['roca', 'gris']] },
  { nombre: 'Cavernas', tipo: 'runa', suelo: ['#2b2f4a', '#353a5a', '#42486c', '#1d2036', '#626a96'], tierra: ['#4a4560', '#5a5574', '#6d6789', '#353148'], flor: '#73eff7', adornos: [['cristal', 'cian'], ['roca', 'oscura']] },
  { nombre: 'Pantano', tipo: 'pasto', suelo: ['#2c4030', '#374f38', '#445f41', '#1f2f26', '#7a9a4e'], tierra: ['#4a4030', '#5b503b', '#6d6148', '#352d22'], flor: '#d9a6ff', adornos: [['seco', 'marron'], ['roca', 'oscura']] },
  { nombre: 'Volcán', tipo: 'lava', suelo: ['#2a1a24', '#36222b', '#442b33', '#ff6a2a', '#ffc24d'], tierra: ['#4a3036', '#5c3c40', '#704a4b', '#2e1c22'], flor: '#ff8a30', adornos: [['roca', 'oscura'], ['seco', 'marron']] },
  { nombre: 'Cumbre', tipo: 'nieve', suelo: ['#26345f', '#304273', '#3c518a', '#1a2547', '#7f9ad6'], tierra: ['#3b4468', '#4a547c', '#5c6792', '#2a3150'], flor: '#d6e6ff', adornos: [['pino', 'nieve'], ['cristal', 'cian']] },
  { nombre: 'Umbral', tipo: 'runa', suelo: ['#241742', '#2e1e52', '#3a2764', '#160d2c', '#5f429c'], tierra: ['#3a3157', '#4a3f6b', '#5d5082', '#241c3d'], flor: '#ff7ad9', adornos: [['seco', 'violeta'], ['cristal', 'violeta']] },
];
const azar = (s) => () => { s = (s + 0x6d2b79f5) | 0; let r = Math.imul(s ^ (s >>> 15), 1 | s); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
const ruido = (w, h, e, s) => { const a = azar(s), n = Math.ceil(w / e) + 2, g = Array.from({ length: n * (Math.ceil(h / e) + 2) }, a), k = (t) => t * t * (3 - 2 * t); return (x, y) => { const i = Math.floor(x / e), j = Math.floor(y / e), u = k(x / e - i), v = k(y / e - j), q = (a1, b) => g[(j + b) * n + i + a1]; return (q(0, 0) * (1 - u) + q(1, 0) * u) * (1 - v) + (q(0, 1) * (1 - u) + q(1, 1) * u) * v; }; };
// w y h en píxeles de arte; (cx, cy) es el centro del campo; radio, el del claro de la base; arena, el del campo de batalla
export function suelo(w, h, cx, cy, zona, semilla, radio, arena) {
  const L = new Lienzo(w, h), Z = ZONAS[zona], S = Z.suelo, T = Z.tierra, a = ruido(w, h, 70, semilla), b = ruido(w, h, 24, semilla + 1), c = ruido(w, h, 7, semilla + 2), r1 = ruido(w, h, 14, semilla + 3), r2 = ruido(w, h, 9, semilla + 5), R = azar(semilla + 9);
  const dist = (x, y) => Math.hypot(x - cx, y - cy), claro = (x, y) => dist(x, y) + r1(x, y) * 12 - 6 < radio, tono = (c, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
  const F = S.map((c, i) => tono(c, Z.tipo === 'lava' && i > 2 ? 0.8 : 0.72)), anillo = radio + (arena - radio) * 0.56;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (claro(x, y)) { const k = r2(x, y); L.punto(x, y, y > 2 && !claro(x, y - 3) ? T[3] : k < 0.36 ? T[0] : k > 0.66 ? T[2] : T[1]); }
    else { const n = a(x, y) * 0.55 + b(x, y) * 0.3 + c(x, y) * 0.15, d = dist(x, y) + r1(x, y) * 14 - 7, i = n < 0.4 ? 0 : n > 0.62 ? 2 : 1; const huella = Math.abs(dist(x, y) + a(x, y) * 14 - 7 - anillo) < 1 + b(x, y) * 9 - r2(x, y) * 4; L.punto(x, y, d > arena ? F[i] : d > arena - 3 ? S[3] : huella ? S[r2(x, y) > 0.5 ? 0 : 3] : S[i]); }
  }
  const ent = (n, m) => n + Math.floor(R() * (m - n + 1));
  for (let i = 0; i < (w * h) / 900; i++) {
    const x = ent(0, w - 1), y = ent(0, h - 1), t = R();
    const D = dist(x, y); if (Math.abs(D - arena) < 8) continue;
    if (D < radio + 6) { if (t < 0.5) { L.rect(x, y, 5, 3, T[3]); L.rect(x, y - 1, 4, 1, T[2]); } continue; }
    if (Z.tipo === 'pasto' && t < 0.8) { for (const [q, z] of [[-3, 5], [0, 8], [3, 5]]) L.linea([[x + q, y], [x + q + Math.sign(q), y - z]], S[q < 1 ? 4 : 3]); L.linea([[x - 3, y + 1], [x + 3, y + 1]], S[3]); }
    else if ((Z.tipo === 'nieve' || Z.tipo === 'arena') && t < 0.8) { const k = ent(9, 18); L.linea([[x, y + 2], [x + 3, y], [x + k - 3, y], [x + k, y + 2]], S[4]); L.linea([[x + 2, y + 2], [x + 4, y + 1], [x + k - 3, y + 1]], S[3]); }
    else if (Z.tipo === 'losa' && t < 0.5) { const k = ent(12, 20), j = ent(8, 12); L.rect(x, y, k, j, S[3]); L.rect(x, y, k - 1, j - 1, S[4]); L.rect(x + 1, y + 1, k - 2, j - 2, S[2]); if (t < 0.25) L.linea([[x + 3, y + 1], [x + 6, y + j / 2], [x + 5, y + j - 2]], S[3]); }
    else if ((Z.tipo === 'runa' || Z.tipo === 'lava') && t < (Z.tipo === 'lava' ? 0.4 : 0.55)) { const p = [[x, y], [x + ent(6, 12), y + ent(-3, 4)], [x + ent(14, 26), y + ent(-6, 6)]]; L.linea(p, S[3], Z.tipo === 'lava' ? 2 : 1); L.linea(p.map(([u, v]) => [u, v + (Z.tipo === 'lava' ? 0 : 1)]), S[4]); }
    else if (t < 0.92) { const o = Z.tipo === 'lava' ? S[2] : S[4], q = Z.tipo === 'lava' ? S[0] : S[3]; L.rect(x + 1, y - 1, 5, 1, o); L.rect(x, y, 7, 3, o); L.rect(x + 1, y + 2, 7, 2, q); }
    else { L.rect(x - 1, y - 1, 3, 3, Z.flor); L.punto(x, y, '#fff3b8'); }
  }
  return L;
}
// Maleza alrededor de la arena: qué adorno va en cada lugar. Ninguno pisa la arena, así que no tapan la pelea: los monstruos salen de abajo de las copas.
export function maleza(w, h, cx, cy, zona, semilla, arena) {
  const R = azar(semilla + 77), Z = ZONAS[zona], sale = [];
  for (let r = arena + 50, fila = 0; r < Math.hypot(w, h) / 2 + 60; r += 58, fila++) for (let a = fila * 0.3; a < fila * 0.3 + 6.283; a += 66 / r) {
    const d = r + (R() - 0.3) * 14, q = a + (R() - 0.5) * 0.08, x = Math.round(cx + d * Math.cos(q)), y = Math.round(cy + d * Math.sin(q)), t = R(), chico = R() < 0.35, v = R();
    if (x > -50 && y > -50 && x < w + 50 && y < h + 50 && v > 0.08) { const [tipo, color] = Z.adornos[t < 0.72 ? 0 : 1]; sale.push({ tipo, color, chico, x, y, alto: tipo === 'arbol' || tipo === 'pino' || tipo === 'seco' }); }
  }
  return sale.sort((p, q) => p.y - q.y);
}
