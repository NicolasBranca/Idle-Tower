// Cámara: cuántos píxeles de la pantalla ocupa cada píxel de arte. Siempre un entero, para que nada se vea borroso.
// La simulación mide en puntos sobre un campo redondo con la base en (0, 0); la cámara solo cambia cuánto mundo de arte entra.
import { RADIO } from './base.js';
export const CAMPO = { ancho: 390, alto: 440, base: 72, contacto: 92, arena: 196, nace: 240 };
const TOPE = [5, 4, 4, 3, 3, 3, 2, 2, 2, 2, 2]; // por forma de la base, en pantallas de 3x
export const APARIENCIA = [0, 1, 1, 2, 2, 3, 3, 4, 4, 4, 5]; // qué mago va con cada forma de la base
// Cuánto se agranda o se achica el campo para entrar entero en esta pantalla. ancho y alto, en puntos
export const ajuste = (ancho, alto) => Math.min(ancho / CAMPO.ancho, alto / CAMPO.alto);
// densidad = window.devicePixelRatio
export function escala(forma, ancho, alto, densidad) {
  const k = ajuste(ancho, alto) * densidad;
  return Math.max(1, Math.min(Math.round((TOPE[forma] * k) / 3), Math.floor((CAMPO.base * k) / RADIO[forma])));
}
// de la simulación a puntos de esta pantalla, y al revés
export const aPantalla = (x, y, ancho, alto) => { const k = ajuste(ancho, alto); return { x: ancho / 2 + x * k, y: alto / 2 + y * k }; };
export const aCampo = (x, y, ancho, alto) => { const k = ajuste(ancho, alto); return { x: (x - ancho / 2) / k, y: (y - alto / 2) / k }; };
