export interface Juramento { nombre: string; abre: number; texto: string }
export const JURAMENTOS: Juramento[] = [
  { nombre: 'Vigía', abre: 90, texto: 'Lo automático pega 25 % más. Los Perfectos no duplican.' },
  { nombre: 'Pulso', abre: 90, texto: 'Los Perfectos pegan ×3. Lo automático pega 20 % menos.' },
  { nombre: 'Pureza', abre: 120, texto: 'Si todos los focos son del mismo elemento, +60 % de daño. No hay reacciones.' },
  { nombre: 'Alquimia', abre: 120, texto: 'Las reacciones pegan el doble. Los golpes sin reacción, 20 % menos.' },
  { nombre: 'Piedra', abre: 150, texto: 'Los que tocan la base reciben el 60 % de tu daño por segundo. Tus hechizos pegan 35 % menos.' },
  { nombre: 'Avaro', abre: 150, texto: '×2,5 de oro y 30 % menos de daño.' },
];
export const [VIGIA, PULSO, PUREZA, ALQUIMIA, PIEDRA, AVARO] = [0, 1, 2, 3, 4, 5];
export const DOS_A_LA_VEZ = 270;
