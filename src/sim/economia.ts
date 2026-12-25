// Economía: port directo de tools/balance.mjs (la prueba tests/economia.test.ts las compara).
import { P } from '../datos/balance';

export const vida = (L: number) => P.vida0 * P.vidaZona1 ** Math.min(L - 1, P.zona - 1) * P.vidaResto ** Math.max(0, L - P.zona);
export const ataque = (L: number) => P.ataque0 * P.ataqueNivel ** (L - 1);
export const oro = (L: number) => Math.max(1, vida(L) / P.oroVida);
export const monstruos = (L: number) => Math.min(8 + Math.floor(L / 10), 30);
export const esJefe = (L: number) => L % P.jefeCada === 0;
export const vidaJefe = (L: number) => vida(L) * P.exigenciaJefe * monstruos(L) * P.viajeJefe / P.aparicion;
export const danoFoco = (n: number) => P.dano0 * n * 2 ** Math.floor(n / P.hito);
export const costoFoco = (n: number) => P.costo0 * P.costoNivel ** n;
export const costoPotencia = (k: number) => P.potencia[0] * P.potencia[1] ** k;
export const costoFortuna = (k: number) => P.fortuna[0] * P.fortuna[1] ** k;
export const costoVitalidad = (k: number) => P.vitalidad[0] * P.vitalidad[1] ** k;
export const vidaBase = (vit: number, multForma: number) => 100 * (1 + 0.1 * vit) * 2 ** Math.floor(vit / 25) * multForma;
export const esencia = (L: number, segundos: number) =>
  L > 30 ? Math.floor(Math.floor(P.esencia[0] * ((L - 30) / 10) ** P.esencia[1]) * Math.min(1, segundos / P.cargaEclipse)) : 0;

export type Rama = keyof typeof P.cielo;
export const costoEstrella = (rama: Rama, i: number) => {
  const [n, c] = P.cielo[rama];
  return Math.round(c * (P.estrellaFinal / c) ** (i / (n - 1)));
};
export const costoPolar = (i: number) => Math.round(P.polar[0] * P.polar[1] ** i);

/** Un nivel con D de daño por segundo: [segundos que dura, daño que recibe la base, oro sin bonos]. */
export function nivel(L: number, D: number, rapido = false): [number, number, number] {
  if (esJefe(L)) {
    const s = vidaJefe(L) / D;
    return [s + 1, s <= P.limite ? 5 * ataque(L) * Math.max(0, s - P.viajeJefe) : Infinity, vidaJefe(L) / vida(L) * oro(L)];
  }
  const N = monstruos(L), s = vida(L) / D;
  const f = rapido ? Math.min(1, Math.max(1 / P.carrera, 2 * N * s / P.aparicion)) : 1, dt = P.aparicion * f / N;
  let dur = (N - 1) * dt + s, contacto = N * Math.max(0, s - P.viaje);
  if (s > dt) {
    dur = N * s; contacto = 0;
    for (let k = 0; k < N; k++) contacto += Math.max(0, s + k * (s - dt) - P.viaje);
  }
  return [dur + f, dur <= P.limite ? ataque(L) * contacto : Infinity, N * oro(L)];
}

/** Nivel al que se vuelve a juntar oro cuando no se puede avanzar. */
export const repaso = (L: number) => Math.max(1, esJefe(L - 1) ? L - 2 : L - 1);
