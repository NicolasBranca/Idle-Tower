import { describe, expect, test } from 'vitest';
import { C } from '../src/datos/balance';
import { armasNuevas, Combate } from '../src/sim/combate';
import { minimoEconomia, razon, reglas } from './pelea';

// un nivel de cada zona, y un jefe de varias
const OLEADAS = [5, 25, 45, 75, 105, 135, 165, 195, 225, 255, 285];
const JEFES = [10, 30, 90, 180, 300];

describe('combate contra economía', () => {
  test('en automático pasa con un daño parecido al que pide la economía', () => {
    for (const L of [...OLEADAS, ...JEFES]) {
      const r = razon(L);
      expect(r, `nivel ${L}`).toBeGreaterThan(0.7);
      expect(r, `nivel ${L}`).toBeLessThan(1.4);
    }
  }, 120000);

  test('acertar el 60 % de los Perfectos y dirigir pide mucho menos daño', () => {
    const mano = [25, 75, 135, 195, 255].reduce((s, L) => s + razon(L, { habil: 0.6, apunta: true }) / razon(L), 0) / 5;
    expect(mano).toBeGreaterThan(0.4);
    expect(mano).toBeLessThan(0.75);
  }, 120000);

  test('tocar sin parar no rinde más que el automático', () => {
    for (const L of [25, 135]) {
      const D = minimoEconomia(L) * razon(L) * 0.9;
      let auto = 0, apurado = 0;
      for (let s = 1; s <= 5; s++) {
        for (const toca of [false, true]) {
          const cb = new Combate({ nivel: L, semilla: s, rapido: false }, reglas(L, D), armasNuevas());
          while (!cb.fin) {
            cb.paso(C.paso);
            if (toca) for (let i = 1; i <= 5; i++) cb.pulsar(i);
          }
          const resto = cb.mons.reduce((a, m) => a + m.vida, 0) + (cb.fin === 'gana' ? -cb.vidaBase : 1e12);
          if (toca) apurado += resto;
          else auto += resto;
        }
      }
      expect(apurado).toBeGreaterThanOrEqual(auto * 0.999);
    }
  }, 120000);
});
