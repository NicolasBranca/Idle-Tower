// Forma de la partida: lo que se guarda. Cambiarla exige subir `formato` y migrar.
import type { HechizoId } from '../datos/hechizos';
import { INICIAL } from '../datos/hechizos';

export interface Corrida {
  nivel: number; mejor: number; oro: number; focos: number[]; potencia: number; fortuna: number; vitalidad: number;
  segundos: number; juramentos: number[]; manual: boolean; marcas: number[]; // marcas[L] = segundo en que pasó L
  inicio: number; // nivel donde arrancó
  trabado: number; // daño por segundo con el que cayó (0 si no está trabado)
  avance: number; // segundo del último nivel nuevo
  pico: number; // mejor esencia por minuto de la corrida
}
export interface Cielo { poder: number; ritmo: number; fortuna: number; umbral: number; vigilia: number; polar: number }
export interface Permanente {
  record: { automatico: number; mano: number }; esencia: { saldo: number; total: number };
  cielo: Cielo;
  hechizos: Partial<Record<HechizoId, number>>; // puntos de maestría de cada hechizo descubierto
  reacciones: number[]; resonancias: number[]; medallas: Record<number, 0 | 1 | 2>; reliquias: number[];
  pruebas: Record<number, number>; segundos: number; eclipses: number; estudio: number; finVisto: boolean;
}
export interface Build { nombre: string; hechizos: (HechizoId | null)[]; juramentos: number[] }
export interface Libro { subidos10: number; subidos20: number; golpe: number; racha: number; eclipse: number; fantasmaNivel: number; uso: Record<string, number> }
export interface Ajustes {
  sacudida: 0 | 0.5 | 1; numeros: 'si' | 'no' | 'perfectos'; destellos: boolean; musica: boolean; efectos: boolean;
  pantalla: boolean; zurdo: boolean; ventanaLarga: boolean;
  autoAvanzar: boolean; autoCompra: { focos: boolean; potencia: boolean; fortuna: boolean; vitalidad: boolean; estrellas: boolean };
  autoEclipse: boolean; minutosEclipse: number; compra: 1 | 10 | 'hito' | 'max';
}
export interface Guardado {
  formato: 1; version: string; hora: number; secuencia: number; suma: string;
  permanente: Permanente;
  corrida: Corrida;
  equipados: (HechizoId | null)[]; // focos 1 a 4 y el mayor
  builds: (Build | null)[];
  fantasma: number[]; libro: Libro; ajustes: Ajustes;
  vistos: string[]; // frases del tutorial y avisos ya mostrados
}

export const corridaNueva = (nivel = 1, oro = 0, juramentos: number[] = []): Corrida => ({
  nivel, mejor: nivel - 1, oro, focos: [1, 0, 0, 0, 0, 0], potencia: 0, fortuna: 0, vitalidad: 0,
  segundos: 0, juramentos, manual: false, marcas: [], inicio: nivel, trabado: 0, avance: 0, pico: 0,
});

export const ajustesBase = (): Ajustes => ({
  sacudida: 1, numeros: 'si', destellos: true, musica: true, efectos: true, pantalla: false, zurdo: false, ventanaLarga: false,
  autoAvanzar: true, autoCompra: { focos: true, potencia: true, fortuna: true, vitalidad: true, estrellas: true },
  autoEclipse: true, minutosEclipse: 4, compra: 1,
});

export const partidaNueva = (): Guardado => ({
  formato: 1, version: '', hora: 0, secuencia: 0, suma: '',
  permanente: {
    record: { automatico: 0, mano: 0 }, esencia: { saldo: 0, total: 0 },
    cielo: { poder: 0, ritmo: 0, fortuna: 0, umbral: 0, vigilia: 0, polar: 0 },
    hechizos: { [INICIAL]: 0 }, reacciones: [], resonancias: [], medallas: {}, reliquias: [], pruebas: {},
    segundos: 0, eclipses: 0, estudio: 0, finVisto: false,
  },
  corrida: corridaNueva(),
  equipados: [INICIAL, null, null, null, null],
  builds: [null, null, null, null, null],
  fantasma: [], libro: { subidos10: 0, subidos20: 0, golpe: 0, racha: 0, eclipse: 0, fantasmaNivel: 0, uso: {} },
  ajustes: ajustesBase(), vistos: [],
});
