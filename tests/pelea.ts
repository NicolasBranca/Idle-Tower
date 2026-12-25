// Utilidades para medir cuánto daño pide el combate contra lo que pide la economía.
import { C, P } from '../src/datos/balance';
import { INICIAL, partes, type HechizoId } from '../src/datos/hechizos';
import { PUREZA } from '../src/datos/juramentos';
import { SECRETOS } from '../src/datos/secretos';
import { armasNuevas, Combate, type Reglas } from '../src/sim/combate';
import * as eco from '../src/sim/economia';

export const BUILD: HechizoId[] = [INICIAL, 'nova-hielo', 'haz-rayo', 'huella-tierra', 'guardian-luz'];

export interface Opciones { hechizos?: HechizoId[]; rango?: number; habil?: number; apunta?: boolean; semillas?: number; vidaBase?: number; ventaja?: number; juramentos?: number[]; resonancias?: boolean }

export const vidaBaseTipica = (L: number) => eco.ataque(L) * eco.monstruos(L) * 3;

export function reglas(L: number, D: number, o: Opciones = {}): Reglas {
  const abiertos = P.abre.map((n, i) => ({ n, i })).filter((x) => x.i === 0 || L > x.n);
  const h = o.hechizos ?? BUILD;
  const equipados = abiertos.filter((x) => x.i).map(({ i }) => h[(i - 1) % h.length]!);
  const pares = o.resonancias ? SECRETOS.resonancias.filter((r) => equipados.includes(r.a) && equipados.includes(r.b)) : [];
  const juramentos = o.juramentos ?? [];
  const puro = juramentos.includes(PUREZA) && equipados.every((x) => partes(x)[1] === partes(equipados[0]!)[1]) ? 1.6 : 1;
  const conPar = (x: HechizoId | null) => pares.reduce((m, r) => (x === r.a || x === r.b ? Math.max(m, r.mult) : m), 1);
  return {
    lanzadores: abiertos.map(({ i }) => ({ slot: i, hechizo: i ? h[(i - 1) % h.length]! : null, dps: (D * puro) / abiertos.length, rango: o.rango ?? 0, resonancia: conPar(i ? h[(i - 1) % h.length]! : null) })),
    vidaBase: o.vidaBase ?? vidaBaseTipica(L), multOro: 1, factorRecarga: 1, juramentos, ventana: C.ventanaPulso, estudio: 0, sinPulso: false, velocidad: 1,
  };
}

export function pelear(L: number, D: number, semilla: number, o: Opciones = {}): boolean {
  const cb = new Combate({ nivel: L, semilla, rapido: false }, reglas(L, D, o), armasNuevas());
  let x = semilla, manos = 0;
  const azar = () => ((x = (x * 48271) % 2147483647) / 2147483647);
  const decidido: boolean[] = [];
  while (!cb.fin) {
    cb.paso(C.paso);
    if (o.habil) for (let s = 1; s <= 5; s++) {
      const q = cb.anillo(s);
      if (!q) continue;
      if (!q.dorado) decidido[s] = false;
      else if (!decidido[s]) { decidido[s] = true; if (azar() < o.habil) cb.pulsar(s); }
    }
    if (o.apunta && (manos += C.paso) > 0.4) {
      manos = 0;
      let mejor = null, v = -1;
      for (const m of cb.mons) {
        const d = Math.hypot(m.x, m.y);
        if (d > 200) continue;
        const n = cb.mons.filter((q) => Math.hypot(q.x - m.x, q.y - m.y) < 60).length * 0.6 + (200 - d) / 18 + (m.rasgo === 'sanador' ? 2 : 0);
        if (n > v) { v = n; mejor = m; }
      }
      cb.apunte = mejor ? { x: mejor.x, y: mejor.y } : null;
    }
  }
  return cb.fin === 'gana';
}

export function minimoEconomia(L: number, vidaBase = vidaBaseTipica(L)): number {
  let a = eco.vida(L) / 100, b = eco.vida(L) * 1000;
  for (let i = 0; i < 40; i++) {
    const m = Math.sqrt(a * b);
    const [dur, dano] = eco.nivel(L, m);
    if (dur <= P.limite + 1 && dano < vidaBase) b = m;
    else a = m;
  }
  return b;
}

/** Daño que necesita el combate, en múltiplos del que pide la economía. */
export function razon(L: number, o: Opciones = {}): number {
  const base = minimoEconomia(L, o.vidaBase ?? vidaBaseTipica(L));
  const n = o.semillas ?? 5;
  let a = 0.05, b = 12;
  for (let i = 0; i < 11; i++) {
    const m = Math.sqrt(a * b);
    let g = 0;
    for (let s = 1; s <= n; s++) if (pelear(L, base * m * (o.ventaja ?? 1), s * 7717, o)) g++;
    if (g * 2 > n) b = m;
    else a = m;
  }
  return b;
}
