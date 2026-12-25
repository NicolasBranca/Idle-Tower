// Criaturas, zonas, rasgos y tamaños. El radio en puntos sale del arte y de la cámara típica de cada zona.
import ZONAS_JSON from './zonas.json';
import MEDIDAS from './medidas.json';
import type { Elemento } from './hechizos';

export type Criatura = 'limo' | 'murcielago' | 'serpiente' | 'fantasma' | 'hongo' | 'dino' | 'mimico' | 'reptil' | 'jabali' | 'dragon' | 'gigante' | 'yeti' | 'pulpo';
export type Edad = 'cria' | 'adulto' | 'coloso';
export type Rasgo = 'comun' | 'veloz' | 'blindado' | 'enjambre' | 'sanador' | 'etereo' | 'explosivo' | 'pesado';
export interface Especie { criatura: Criatura; paleta: number; edad: Edad; rasgo: Rasgo; clave: string }
export interface Zona { nombre: string; monstruos: Especie[]; intermedios: Especie[]; jefe: Especie; debil: Elemento[]; resiste: Elemento[] }

export const NOMBRE: Record<Criatura, string> = {
  limo: 'Limo', murcielago: 'Murciélago', serpiente: 'Serpiente', fantasma: 'Fantasma', hongo: 'Hongo', dino: 'Dino',
  mimico: 'Mímico', reptil: 'Reptil', jabali: 'Jabalí', dragon: 'Dragón', gigante: 'Gigante', yeti: 'Yeti', pulpo: 'Pulpo',
};
export const RASGO: Record<Rasgo, { nombre: string; vida: number; paso: number; texto: string }> = {
  comun: { nombre: 'Común', vida: 1, paso: 1, texto: 'Nada especial.' },
  veloz: { nombre: 'Veloz', vida: 0.6, paso: 1.6, texto: 'Camina ×1,6 y tiene menos vida. Orbe y Guardián lo frenan.' },
  blindado: { nombre: 'Blindado', vida: 1, paso: 1, texto: 'Recibe 40 % menos. Tierra o un Perfecto rompen el blindaje.' },
  enjambre: { nombre: 'Enjambre', vida: 1, paso: 1, texto: 'Sale de a tres. Nova y Huella.' },
  sanador: { nombre: 'Sanador', vida: 1, paso: 1, texto: 'Cura a los cercanos. Apuntale.' },
  etereo: { nombre: 'Etéreo', vida: 1, paso: 1, texto: 'Caminando esquiva báculo y orbes. Haz, Huella y Guardián.' },
  explosivo: { nombre: 'Explosivo', vida: 1, paso: 1, texto: 'Al morir daña lo que tiene cerca, incluida la base.' },
  pesado: { nombre: 'Pesado', vida: 3, paso: 0.7, texto: 'Vale por tres. Orbe y foco mayor.' },
};

const especie = (c: Criatura, p: number, edad: Edad, rasgo: Rasgo): Especie => ({ criatura: c, paleta: p, edad, rasgo, clave: `${c}-${p}-${edad}` });
export const ZONAS: Zona[] = (ZONAS_JSON as unknown as { nombre: string; monstruos: [Criatura, number, Edad, Rasgo][]; intermedios: [Criatura, number][]; jefe: [Criatura, number]; debil: Elemento[]; resiste: Elemento[] }[])
  .map((z, i) => {
    const edad: Edad = i >= 6 ? 'coloso' : 'adulto';
    return {
      nombre: z.nombre,
      monstruos: z.monstruos.map((m) => especie(...m)),
      intermedios: z.intermedios.map(([c, p]) => especie(c, p, edad, 'comun')),
      jefe: especie(z.jefe[0], z.jefe[1], edad, 'comun'),
      debil: z.debil,
      resiste: z.resiste,
    };
  });

/** Zona (0 a 9) de un nivel. Pasado el 300 se queda en el Umbral. */
export const zonaDe = (L: number) => Math.min(9, Math.floor((L - 1) / 30));

/** Afinidades de la zona. El Umbral cambia cada 5 niveles. */
export function afinidad(L: number): { debil: Elemento[]; resiste: Elemento[] } {
  const z = zonaDe(L);
  if (z < 9) return ZONAS[z]!;
  const orden: Elemento[] = ['fuego', 'hielo', 'rayo', 'tierra', 'luz', 'sombra'];
  const i = Math.floor(L / 5) % 6;
  return { debil: [orden[i]!], resiste: [orden[(i + 3) % 6]!] };
}

// puntos por píxel de arte en la cámara típica de cada zona (390 de ancho, pantalla 3x)
const PUNTOS = [5 / 3, 4 / 3, 4 / 3, 1, 1, 1, 2 / 3, 2 / 3, 2 / 3, 2 / 3];
export function radio(e: Especie, zona: number): number {
  const m = (MEDIDAS as unknown as Record<string, [number, number]>)[e.clave];
  const ancho = m ? m[0] : 40;
  const r = ancho * 0.36 * PUNTOS[zona]!;
  return Math.round(Math.max(18, Math.min(e.edad === 'coloso' ? 88 : 52, r)));
}
