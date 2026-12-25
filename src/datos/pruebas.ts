export interface Prueba { nombre: string; abre: number; texto: string }
export const PRUEBAS: Prueba[] = [
  { nombre: 'Un solo elemento', abre: 120, texto: 'Todos los focos del mismo elemento.' },
  { nombre: 'Manos quietas', abre: 120, texto: 'Sin tocar nada durante el combate.' },
  { nombre: 'Dos focos', abre: 180, texto: 'Báculo y dos focos.' },
  { nombre: 'Roca viva', abre: 180, texto: 'La base vuelve a ser una roca, con el 10 % de la vida.' },
  { nombre: 'Noche corta', abre: 240, texto: 'Los monstruos caminan ×1,6.' },
  { nombre: 'Caos', abre: 240, texto: 'Desde el nivel 1, sin oro ni bonus. Cada 5 niveles elegís 1 mejora de 3. Meta: nivel 40.' },
];
export const CAOS = 5;
export const MEJORAS_CAOS = [
  { id: 'dano', texto: '×1,6 de daño' }, { id: 'vida', texto: '×1,6 de vida de la base' }, { id: 'oro', texto: '×1,8 de oro' },
  { id: 'recarga', texto: '12 % menos de recarga' }, { id: 'niveles', texto: '+6 niveles en todos los focos' }, { id: 'bolsa', texto: 'Una bolsa de oro' },
] as const;
export type MejoraCaos = (typeof MEJORAS_CAOS)[number]['id'];
