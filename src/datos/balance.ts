// Todos los números del balance. La parte de economía coincide con tools/balance.mjs.
export const P = {
  niveles: 300, zona: 30, jefeCada: 10,
  vida0: 5, vidaZona1: 1.35, vidaResto: 1.25,
  ataque0: 2, ataqueNivel: 1.10, oroVida: 20,
  aparicion: 14, viaje: 8, viajeJefe: 16, limite: 60, carrera: 5, exigenciaJefe: 1.25,
  dano0: 3, costo0: 4, costoNivel: 1.25, hito: 10,
  abre: [0, 3, 20, 30, 70, 150],
  potencia: [20000, 4, 1.25], fortuna: [40, 1.30, 0.15], vitalidad: [8, 1.07],
  forma: 2, porHechizo: 0.05, porMaestria: 0.10, reliquia: 1.15, estudio: 0.10,
  esencia: [5, 1.7], cargaEclipse: 900,
  cielo: { poder: [16, 5, 1.6], ritmo: [8, 8, 1.10], fortuna: [12, 6, 1.6], umbral: [8, 7], vigilia: [6, 10] },
  estrellaFinal: 2000, polar: [120, 1.07, 1.25],
  umbral: [0, .2, .35, .45, .55, .65, .7, .75, .8],
} as const;

// Combate
export const C = {
  paso: 1 / 30,
  nace: 240, alcanceVision: 218, arena: 196, base: 72,
  recargaBaculo: 0.8, demoraAuto: 0.1, ventanaPulso: 0.45, ventanaLarga: 0.7,
  duraEstado: 4, esperaReaccion: 1.5, duraApunte: 4,
  estrella: { cada: [60, 120], dura: 4.5, radio: 34, oroSegundos: 120 },
  maestria: 530, maestriaMax: 10, rangos: [3, 6, 10],
  eficacia: 1.2, // ajuste del combate contra la economía (tests/combate.test.ts)
  topeMonstruos: 60,
} as const;
