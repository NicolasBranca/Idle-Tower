// Elementos, formas y los 30 hechizos. Los giros secretos viven en secretos.b64.
export const ELEMENTOS = ['fuego', 'hielo', 'rayo', 'tierra', 'luz', 'sombra'] as const;
export const FORMAS = ['orbe', 'nova', 'haz', 'huella', 'guardian'] as const;
export type Elemento = (typeof ELEMENTOS)[number];
export type Forma = (typeof FORMAS)[number];
export type HechizoId = `${Forma}-${Elemento}`;

/** dano: ajuste para que los seis elementos rindan parecido (tests/banco.test.ts). */
export const ELEMENTO: Record<Elemento, { nombre: string; abre: number; dano: number; color: string; fondo: string; estado: string; efecto: string }> = {
  fuego: { nombre: 'Fuego', abre: 0, dano: 0.99, color: '#ff8a30', fondo: '#4a1a14', estado: 'Quemado', efecto: 'Recibe otro 30 % del golpe en 3 s.' },
  hielo: { nombre: 'Hielo', abre: 0, dano: 1.2, color: '#73eff7', fondo: '#14284a', estado: 'Helado', efecto: 'Camina 40 % más lento (jefes, 15 %).' },
  rayo: { nombre: 'Rayo', abre: 30, dano: 0.91, color: '#73c4ff', fondo: '#1a2560', estado: 'Cargado', efecto: 'El próximo golpe salta a otro con el 40 %.' },
  tierra: { nombre: 'Tierra', abre: 60, dano: 0.9, color: '#f0a05a', fondo: '#3a2414', estado: 'Agrietado', efecto: 'Pierde el blindaje y recibe 15 % más.' },
  luz: { nombre: 'Luz', abre: 90, dano: 0.94, color: '#ffd766', fondo: '#4a3a14', estado: 'Marcado', efecto: 'El próximo golpe pega 40 % más.' },
  sombra: { nombre: 'Sombra', abre: 120, dano: 0.6, color: '#d25cf0', fondo: '#2a1246', estado: 'Maldito', efecto: 'Si muere así, explota.' },
};

/** medida en puntos (rango I) y coeficiente por rango. */
export const FORMA: Record<Forma, { nombre: string; abre: number; recarga: number; medida: number; coef: [number, number, number, number]; texto: string }> = {
  orbe: { nombre: 'Orbe', abre: 0, recarga: 4, medida: 14, coef: [1.23, 1.23, 1.23, 1.23], texto: 'Un golpe pesado a un solo blanco.' },
  nova: { nombre: 'Nova', abre: 10, recarga: 8, medida: 60, coef: [0.68, 0.64, 0.6, 0.55], texto: 'Explosión en un punto.' },
  haz: { nombre: 'Haz', abre: 50, recarga: 6, medida: 18, coef: [0.92, 0.89, 0.86, 0.82], texto: 'Línea hasta el borde que pega a todos los que cruza.' },
  huella: { nombre: 'Huella', abre: 80, recarga: 11, medida: 46, coef: [1.17, 1.07, 0.99, 0.88], texto: 'Zona en el piso que pulsa durante 5 s.' },
  guardian: { nombre: 'Guardián', abre: 110, recarga: 15, medida: 40, coef: [0.65, 0.66, 0.67, 0.69], texto: 'Esfera que gira alrededor de la base.' },
};
export const TAMANO_RANGO = [1, 1.15, 1.3, 1.5];
export const MAYOR = { recarga: 30, tamano: 1.6, coef: { orbe: 1.3, nova: 0.6, haz: 0.85, huella: 0.95, guardian: 0.62 } as Record<Forma, number> };
export const ORBITA = 100;

export const id = (f: Forma, e: Elemento) => `${f}-${e}` as HechizoId;
export const partes = (h: HechizoId) => h.split('-') as [Forma, Elemento];
export const nombreHechizo = (h: HechizoId) => {
  const [f, e] = partes(h);
  return `${FORMA[f].nombre} de ${ELEMENTO[e].nombre}`;
};
export const INICIAL: HechizoId = 'orbe-fuego';
export const TODOS: HechizoId[] = ELEMENTOS.flatMap((e) => FORMAS.map((f) => id(f, e)));
