// Bot que juega la partida completa sin pantalla. habil: probabilidad de acertar cada Perfecto (0 = automático).
import { ELEMENTOS, FORMAS } from '../src/datos/hechizos';
import { Azar } from '../src/sim/azar';
import { partidaNueva, type Guardado } from '../src/sim/estado';
import { Juego } from '../src/sim/partida';

export interface Informe { jefes: Record<number, { min: number; eclipses: number }>; horas: number; eclipses: number; record: number; partida: Guardado }

export function jugar({ hasta = 30, horasMax = 40, habil = 0, apunta = false, semilla = 1, sesion = 8 * 60, offline = true } = {}): Informe {
  const j = new Juego(partidaNueva(), semilla);
  const azar = new Azar(semilla + 99);
  const jefes: Informe['jefes'] = {};
  const g = j.g;
  g.ajustes.autoEclipse = true;
  let t = 0, enSesion = 0, reloj = 0, manos = 0;
  const decidido: boolean[] = [];
  while (j.record < hasta && t < horasMax * 3600) {
    const dt = 0.1;
    const avisos = j.avanzar(dt);
    t += dt; enSesion += dt; reloj += dt;
    for (const a of avisos) if (a.t === 'nivel' && a.gano && a.nivel % 10 === 0 && !jefes[a.nivel] && a.nivel === j.record) jefes[a.nivel] = { min: t / 60, eclipses: g.permanente.eclipses };
    if (habil && j.combate) {
      // decide una vez por recarga si acierta
      for (let s = 1; s <= 5; s++) {
        const q = j.combate.anillo(s);
        if (!q) continue;
        if (!q.dorado) decidido[s] = false;
        else if (!decidido[s]) { decidido[s] = true; if (azar.num() < habil) j.pulsar(s); }
      }
      if (apunta && (manos += dt) > 0.5) {
        manos = 0;
        const vivos = j.combate.mons.filter((m) => Math.hypot(m.x, m.y) < 200);
        let mejor: (typeof vivos)[number] | null = null, v = -1;
        for (const m of vivos) {
          const n = vivos.filter((o) => Math.hypot(o.x - m.x, o.y - m.y) < 60).length + (200 - Math.hypot(m.x, m.y)) / 100;
          if (n > v) { v = n; mejor = m; }
        }
        if (mejor) j.apuntar(mejor.x, mejor.y);
      }
    }
    if (reloj >= 1) {
      reloj = 0;
      if (g.permanente.eclipses < 1) j.compraSola();
      // escribe las páginas y arma una build variada
      while (j.paginas()) {
        const libres = FORMAS.flatMap((f) => ELEMENTOS.map((e) => [f, e] as const)).filter(([f, e]) => j.formaAbierta(f) && j.elementoAbierto(e) && g.permanente.hechizos[`${f}-${e}`] === undefined);
        if (!libres.length) break;
        const [f, e] = azar.uno(libres);
        j.escribir(f, e);
      }
      // los dos primeros Eclipses a mano, después solo
      if (g.permanente.eclipses < 3 && j.conviene()) j.eclipsar();
      if (g.permanente.eclipses) for (let i = 0; i < 50; i++) {
        const ramas = ['poder', 'ritmo', 'fortuna', 'umbral', 'vigilia', 'polar'] as const;
        const r = ramas.reduce((a, b) => (j.costoEstrella(b) < j.costoEstrella(a) ? b : a));
        if (!j.comprarEstrella(r)) break;
      }
    }
    if (offline && enSesion >= sesion) { enSesion = 0; j.offline(4 * 3600); }
  }
  return { jefes, horas: t / 3600, eclipses: g.permanente.eclipses, record: j.record, partida: g };
}
