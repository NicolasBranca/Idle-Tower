// Tipos de lo que se descubre jugando. El contenido está codificado en secretos.b64: no lo copies en claro.
import crudo from './secretos.b64?raw';
import type { HechizoId } from './hechizos';

export interface Efecto {
  t: 'rebote' | 'area' | 'empuje' | 'atraer' | 'eco' | 'remate' | 'charco' | 'lejos' | 'solo' | 'muchos' | 'recarga' | 'aturdir' | 'oro' | 'curar' | 'jefe' | 'herido' | 'sano';
  n?: number; k?: number; r?: number; d?: number; s?: number; u?: number;
}
export interface Giro { nombre: string; texto: string; base: number; ajuste?: [number, number, number, number]; /* calibrado por rango con el banco */ rangos: [Efecto[], Efecto[], Efecto[], Efecto[]] }
export interface Reaccion {
  nombre: string; texto: string; k?: number; area?: { r: number; k: number }; aturdir?: number; atraer?: { r: number }; empuje?: number;
  dot?: { k: number; s: number }; lento?: { v: number; s: number }; vuln?: { k: number; s: number }; nube?: { s: number; r: number };
  cadena?: { n: number; k: number }; oro?: number; curar?: number;
}
export interface Resonancia { a: HechizoId; b: HechizoId; mult: number; nombre: string; pista: string }
export type Mecanica = 'cargado' | 'escudo' | 'invocacion' | 'division' | 'furia';
export interface Secretos {
  giros: Record<HechizoId, Giro>;
  reacciones: Reaccion[]; // en el orden de PARES
  resonancias: Resonancia[];
  jefes: Record<number, Mecanica[]>;
  final: string[];
}

const bytes = Uint8Array.from(atob(crudo.trim()), (c) => c.charCodeAt(0));
export const SECRETOS = JSON.parse(new TextDecoder().decode(bytes)) as Secretos;

/** Las 15 parejas de elementos, en orden fijo. */
export const PARES = [
  'fuego+hielo', 'rayo+tierra', 'hielo+rayo', 'fuego+rayo', 'fuego+tierra', 'fuego+luz', 'fuego+sombra', 'hielo+tierra',
  'hielo+luz', 'hielo+sombra', 'rayo+luz', 'rayo+sombra', 'tierra+luz', 'tierra+sombra', 'luz+sombra',
];
