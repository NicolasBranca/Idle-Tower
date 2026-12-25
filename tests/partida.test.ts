import { describe, expect, test } from 'vitest';
import { ELEMENTOS, FORMAS, TODOS } from '../src/datos/hechizos';
import { PARES, SECRETOS } from '../src/datos/secretos';
import { leer, migrar, serializar } from '../src/guardado/guardado';
import { Azar } from '../src/sim/azar';
import { partidaNueva, type Guardado } from '../src/sim/estado';
import { Juego } from '../src/sim/partida';
import { jugar } from './bot';

const avanzar = (j: Juego, s: number) => { const out = []; for (let i = 0; i < s * 10; i++) out.push(...j.avanzar(0.1)); return out; };

describe('guardado', () => {
  test('lo que se guarda se lee igual', () => {
    const g = jugar({ hasta: 45 }).partida;
    expect(leer(serializar(g))).toEqual({ ...g, suma: expect.any(String) });
  }, 60000);

  test('un texto tocado o un número roto no pasan', () => {
    const g = partidaNueva();
    expect(leer(serializar(g)!.replace('"nivel":1', '"nivel":99'))).toBeNull();
    g.corrida.oro = Infinity;
    expect(serializar(g)).toBeNull();
    expect(leer('cualquier cosa')).toBeNull();
  });

  test('una partida vieja a la que le faltan campos se completa', () => {
    const vieja = partidaNueva() as unknown as Record<string, any>;
    delete vieja.ajustes.zurdo;
    delete vieja.permanente.medallas;
    delete vieja.libro;
    const g = migrar(vieja as unknown as Guardado)!;
    expect(g.ajustes.zurdo).toBe(false);
    expect(g.permanente.medallas).toEqual({});
    expect(g.libro.golpe).toBe(0);
    expect(migrar({ ...g, formato: 9 as 1 })).toBeNull();
  });
});

describe('partida', () => {
  const avanzada = () => new Juego(jugar({ hasta: 160 }).partida, 1);

  test('una Revancha sin tocar dura el duelo entero y no da medalla', () => {
    const j = avanzada();
    avanzar(j, 3);
    expect(j.empezarRevancha(150)).toBe(true);
    let t = 0, r: { razon: number; medalla: number } | undefined;
    while (!r && t < 30) { r = j.avanzar(0.1).find((a) => a.t === 'revancha') as typeof r; t += 0.1; }
    expect(t).toBeGreaterThan(14);
    expect(r!.razon).toBeGreaterThan(0.85);
    expect(r!.razon).toBeLessThan(1.15);
    expect(r!.medalla).toBe(0);
  }, 60000);

  test('las Pruebas no tocan la corrida', () => {
    const j = avanzada();
    const { nivel, oro } = j.g.corrida;
    expect(j.empezarPrueba(0)).toBe(true);
    avanzar(j, 20);
    j.abandonar();
    expect(j.g.corrida.nivel).toBe(nivel);
    expect(j.g.corrida.oro).toBe(oro);
  }, 60000);

  test('los 30 hechizos se consiguen en cualquier orden', () => {
    const azar = new Azar(3);
    for (let vez = 0; vez < 200; vez++) {
      const j = new Juego(partidaNueva(), vez);
      j.g.permanente.record.automatico = 300;
      while (j.paginas()) {
        const libres = FORMAS.flatMap((f) => ELEMENTOS.map((e) => [f, e] as const)).filter(([f, e]) => j.g.permanente.hechizos[`${f}-${e}`] === undefined);
        if (!libres.length) break;
        expect(j.escribir(...azar.uno(libres))).toBe(true);
      }
      expect(j.descubiertos().length).toBe(30);
    }
  });
});

test('lo escondido está completo y se puede alcanzar', () => {
  expect(Object.keys(SECRETOS.giros).sort()).toEqual([...TODOS].sort());
  expect(SECRETOS.reacciones.length).toBe(PARES.length);
  expect(SECRETOS.resonancias.length).toBe(10);
  for (const r of SECRETOS.resonancias) {
    expect(TODOS).toContain(r.a);
    expect(TODOS).toContain(r.b);
    expect(r.a).not.toBe(r.b);
    expect(r.mult).toBeGreaterThanOrEqual(1.15);
    expect(r.mult).toBeLessThanOrEqual(1.35);
  }
  for (let n = 10; n <= 300; n += 10) expect(SECRETOS.jefes[n]).toBeDefined();
});

test('en las Revanchas sin Perfectos no hay medalla, con la mitad hay plata y con 85 % hay oro', () => {
  const g = jugar({ hasta: 160 }).partida;
  for (const [habil, minima, cuantas] of [[0, 0, 0], [0.5, 1, 0.75], [0.85, 2, 0.75]] as const) {
    let logradas = 0;
    for (let v = 0; v < 12; v++) {
      const j = new Juego(structuredClone(g), v + 3);
      const azar = new Azar(v + 50);
      avanzar(j, 3);
      j.empezarRevancha([20, 30, 40, 50][v % 4]!);
      const decidido: boolean[] = [];
      for (let i = 0; i < 400; i++) {
        const r = j.avanzar(0.05).find((a) => a.t === 'revancha');
        if (r && r.t === 'revancha') { if (minima ? r.medalla >= minima : r.medalla > 0) logradas++; break; }
        if (habil && j.combate) for (let s = 1; s <= 5; s++) {
          const q = j.combate.anillo(s);
          if (!q) continue;
          if (!q.dorado) decidido[s] = false;
          else if (!decidido[s]) { decidido[s] = true; if (azar.num() < habil) j.pulsar(s); }
        }
      }
    }
    if (habil) expect(logradas / 12, `habilidad ${habil}`).toBeGreaterThanOrEqual(cuantas);
    else expect(logradas).toBe(0);
  }
}, 120000);
