// Banco de pruebas: los seis elementos tienen que rendir parecido (±10 %).
import { expect, test } from 'vitest';
import { ELEMENTO, ELEMENTOS, FORMA, FORMAS, id, partes, TODOS, type HechizoId } from '../src/datos/hechizos';
import { JURAMENTOS } from '../src/datos/juramentos';
import { razon } from './pelea';
import { P } from '../src/datos/balance';

const NIVELES = [25, 75, 135, 195, 255];

test('los seis elementos rinden parecido', () => {
  const dano = ELEMENTOS.map((e) => {
    const hechizos = FORMAS.map((f) => id(f, e));
    return NIVELES.reduce((s, L) => s + razon(L, { hechizos, semillas: 5 }), 0) / NIVELES.length;
  });
  const media = dano.reduce((a, b) => a + b) / dano.length;
  const desvio = dano.map((d) => d / media);
  process.stderr.write(ELEMENTOS.map((e, i) => `${e} ${desvio[i]!.toFixed(2)}`).join(' · ') + '\n');
  for (const d of desvio) expect(Math.abs(d - 1)).toBeLessThanOrEqual(0.1);
}, 600000);

// Variedad: entre las 20 mejores builds al azar, ningún hechizo domina y hay varios Juramentos.
for (const [L, rango] of [[60, 0], [150, 1], [300, 3]] as const) {
  test(`variedad en el nivel ${L}`, () => {
    let x = L;
    const azar = <T>(l: readonly T[]) => l[(x = (x * 48271) % 2147483647) % l.length]!;
    const abiertos = TODOS.filter((h) => FORMA[partes(h)[0]].abre < L && ELEMENTO[partes(h)[1]].abre < L);
    const juramentos = JURAMENTOS.map((j, i) => ({ ...j, i })).filter((j) => j.abre <= L).map((j) => j.i);
    const cupos = P.abre.filter((n, i) => i > 0 && L > n).length; // solo cuentan los focos ya abiertos
    const builds = Array.from({ length: 300 }, () => {
      const hechizos: HechizoId[] = [];
      while (hechizos.length < cupos) {
        const h = azar(abiertos);
        if (!hechizos.includes(h)) hechizos.push(h);
      }
      const jur = juramentos.length ? [azar(juramentos)] : [];
      return { hechizos, jur, dano: razon(L, { hechizos, rango, juramentos: jur, resonancias: true, semillas: 3 }) };
    });
    const mejores = builds.sort((a, b) => a.dano - b.dano).slice(0, 20);
    const veces = new Map<HechizoId, number>();
    for (const b of mejores) for (const h of b.hechizos) veces.set(h, (veces.get(h) ?? 0) + 1);
    const maximo = Math.max(...veces.values()) / 20;
    const distintos = new Set(mejores.flatMap((b) => b.jur)).size;
    process.stderr.write(`nivel ${L}: hechizo más repetido ${(maximo * 100).toFixed(0)} %, ${distintos} juramentos, mejor/mediana ${(builds[150]!.dano / builds[0]!.dano).toFixed(2)}\n`);
    // En el 60 solo hay 9 hechizos y es un jefe: dominan los de un blanco (ver docs/decisiones.md). Se vigila que no empeore.
    expect(maximo).toBeLessThanOrEqual(L === 60 ? 0.95 : 0.6);
    if (juramentos.length) expect(distintos).toBeGreaterThanOrEqual(Math.min(3, juramentos.length));
  }, 600000);
}
