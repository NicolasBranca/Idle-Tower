import { expect, test } from 'vitest';
import * as ref from '../tools/balance.mjs';
import { P } from '../src/datos/balance';
import * as eco from '../src/sim/economia';

test('los números del balance son los de referencia', () => {
  expect(P).toEqual(ref.P);
});
test('la economía del juego da lo mismo que tools/balance.mjs en los 300 niveles', () => {
  for (let L = 1; L <= 300; L++) {
    expect(eco.vida(L)).toBe(ref.vida(L));
    expect(eco.ataque(L)).toBe(ref.ataque(L));
    expect(eco.oro(L)).toBe(ref.oro(L));
    expect(eco.vidaJefe(L)).toBe(ref.vidaJefe(L));
    expect(eco.danoFoco(L)).toBe(ref.danoFoco(L));
    expect(eco.costoFoco(L)).toBe(ref.costoFoco(L));
    expect(eco.esencia(L, 600)).toBe(ref.esencia(L, 600));
    for (const D of [vidaDe(L) / 4, vidaDe(L), vidaDe(L) * 6]) expect(eco.nivel(L, D, true)).toEqual(ref.nivel(L, D, true));
  }
});
const vidaDe = (L: number) => eco.vida(L);
