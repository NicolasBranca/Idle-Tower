// Genera las imágenes propias en public/: mago, base, adornos e íconos. Uso: node tools/arte.mjs
import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { Lienzo } from '../src/arte/lienzo.js';
import { mago } from '../src/arte/mago.js';
import { magoArriba } from '../src/arte/mago-arriba.js';
import { base } from '../src/arte/base.js';
import { adorno } from '../src/arte/adornos.js';
import { ZONAS } from '../src/arte/suelo.js';

const TABLA = new Int32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n; });
const crc = (b) => { let c = -1; for (const x of b) c = TABLA[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
const bloque = (t, d) => { const b = Buffer.concat([Buffer.from(t), d]), r = Buffer.alloc(d.length + 12); r.writeUInt32BE(d.length); b.copy(r, 4); r.writeUInt32BE(crc(b), d.length + 8); return r; };
// Guarda un lienzo como PNG, agrandado k veces sin suavizar
function guardar(L, ruta, k = 1) {
  const w = L.w * k, h = L.h * k, cab = Buffer.alloc(13), f = Buffer.alloc(h * (w * 4 + 1)); cab.writeUInt32BE(w); cab.writeUInt32BE(h, 4); cab[8] = 8; cab[9] = 6;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = L.px[Math.floor(y / k) * L.w + Math.floor(x / k)]; f.writeUInt32BE(((v << 8) | (v >>> 24)) >>> 0, y * (w * 4 + 1) + 1 + x * 4); }
  for (let y = 0; y < h; y++) f[y * (w * 4 + 1)] = 0;
  writeFileSync(ruta, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), bloque('IHDR', cab), bloque('IDAT', deflateSync(f, { level: 9 })), bloque('IEND', Buffer.alloc(0))]));
}
const tira = (cuadros) => { const L = new Lienzo(cuadros[0].w * cuadros.length, cuadros[0].h); cuadros.forEach((c, i) => L.pegar(c, i * c.w, 0)); return L; };
const DIR = 'public/arte/propio'; mkdirSync(DIR, { recursive: true });

// Mago en el campo: 8 cuadros de reposo (0,3 s cada uno) y 2 de lanzamiento. Retrato de frente: 8 cuadros de reposo
for (let r = 0; r < 6; r++) {
  guardar(tira([...Array.from({ length: 8 }, (_, i) => magoArriba(r, i * 0.3)), magoArriba(r, 0, 0.5), magoArriba(r, 0, 1)]), `${DIR}/mago-${r}.png`);
  guardar(tira(Array.from({ length: 8 }, (_, i) => mago(r, i * 0.3, 0, r === 5))), `${DIR}/retrato-${r}.png`);
}
// Base: 4 cuadros (0,6 s cada uno), y dónde se para el mago
const datos = [];
for (let f = 0; f < 11; f++) { const c = Array.from({ length: 4 }, (_, i) => base(f, i * 0.6)); guardar(tira(c.map((q) => q.lienzo)), `${DIR}/base-${f}.png`); datos.push({ alto: c[0].alto, corrido: c[0].corrido }); }
writeFileSync(`${DIR}/base.json`, JSON.stringify(datos));
// Adornos de cada zona, en dos tamaños
for (const z of ZONAS) for (const [tipo, color] of z.adornos) for (const [k, nombre] of [[1, 'grande'], [0.6, 'chico']]) guardar(adorno(tipo, color, 1, k), `${DIR}/${tipo}-${color}-${nombre}.png`);
// Íconos de la app: 60 x 3, 64 x 3 y 64 x 8
for (const [lado, k] of [[60, 3], [64, 3], [64, 8]]) {
  const L = new Lienzo(lado, lado), c = lado / 2;
  for (let y = 0; y < lado; y++) for (let x = 0; x < lado; x++) { const d = Math.hypot(x - c, y - c - 2); L.punto(x, y, d < 21 ? '#5a3a9c' : d < 27 ? '#3d2a78' : '#241d4a'); }
  L.pegar(mago(2, 0), Math.round(c) - 52, Math.round(c) - 40); guardar(L, `public/icono-${lado * k}.png`, k);
}
