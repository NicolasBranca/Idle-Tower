import { expect, test } from 'vitest';
import { RADIO } from '../src/arte/base.js';
import { aCampo, ajuste, aPantalla, CAMPO, escala } from '../src/arte/camara.js';

const PANTALLAS = [[390, 440, 3], [430, 528, 3], [414, 480, 2], [375, 324, 2]] as const; // campo en puntos y densidad
test('la cámara es entera, nunca se acerca y la base no pisa el lugar de los monstruos', () => {
  for (const [ancho, alto, densidad] of PANTALLAS) {
    let previa = Infinity;
    RADIO.forEach((radio, forma) => {
      const e = escala(forma, ancho, alto, densidad);
      expect(Number.isInteger(e) && e >= 1 && e <= previa).toBe(true);
      expect((radio * e) / densidad).toBeLessThan(CAMPO.contacto * ajuste(ancho, alto) - 10);
      previa = e;
    });
  }
});
test('del campo a la pantalla y de vuelta', () => {
  const p = aPantalla(-120, 60, 430, 528), q = aCampo(p.x, p.y, 430, 528);
  expect(q.x).toBeCloseTo(-120); expect(q.y).toBeCloseTo(60);
});
