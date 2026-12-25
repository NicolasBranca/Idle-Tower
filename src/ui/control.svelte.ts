// Une reloj, simulación, dibujo, sonido y guardado. La interfaz lee `reloj.n` para refrescarse.
import { FORMAS } from '../arte/base.js';
import { APARIENCIA } from '../arte/camara.js';
import { APARIENCIAS } from '../arte/mago.js';
import { Campo } from '../dibujo/campo';
import { nombreHechizo } from '../datos/hechizos';
import { PRUEBAS } from '../datos/pruebas';
import { SECRETOS } from '../datos/secretos';
import { zonaDe } from '../datos/monstruos';
import { cargar, estado, guardar as guardarPartida, proteger, recuperar, reemplazar } from '../guardado/guardado';
let guardar = guardarPartida;
import { partidaNueva, type Guardado } from '../sim/estado';
import { Juego, type Aviso } from '../sim/partida';
import { Sonido } from '../sonido/sonido';
import { abreviar } from './numeros';

export type Hoja = 'grimorio' | 'cielo' | 'torre' | 'menu' | 'eclipse' | null;
export const reloj = $state({ n: 0 });
export const ui = $state({
  hoja: null as Hoja,
  avisos: [] as { id: number; texto: string }[],
  offline: null as { segundos: number; oro: number; parte: number } | null,
  final: false,
  frase: null as string | null,
  fps: 60,
  listo: false,
});
export const errores: string[] = [];
export let juego: Juego;
export const campo = new Campo();
export const sonido = new Sonido();

const FRASES: Record<string, string> = {
  atacar: 'El mago ataca solo. Mejorá el báculo.',
  pulso: 'Tocá cuando el anillo se pone dorado: pega doble.',
  arrastrar: 'Arrastrá para elegir dónde pega.',
  pagina: 'Ganaste una Página: combiná un elemento y una forma.',
  eclipse: 'Te trabaste. El Eclipse reinicia la corrida y te deja más fuerte.',
};

let idAviso = 0;
export function avisar(texto: string, segundos = 3.5) {
  const id = ++idAviso;
  ui.avisos = [...ui.avisos.slice(-2), { id, texto }];
  setTimeout(() => (ui.avisos = ui.avisos.filter((a) => a.id !== id)), segundos * 1000);
}
function frase(clave: string) {
  if (juego.g.vistos.includes(clave) || ui.frase) return;
  juego.g.vistos.push(clave);
  ui.frase = FRASES[clave]!;
  setTimeout(() => { if (ui.frase === FRASES[clave]) ui.frase = null; }, 7000);
}

export const refrescar = () => { reloj.n++; };
export function guardarYa() { if (juego) guardar(juego.g); }

export function aplicarAjustes() {
  const a = juego.g.ajustes;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  campo.ajustes = { sacudida: quieto ? 0 : a.sacudida, numeros: a.numeros, destellos: a.destellos && !quieto };
  sonido.efectos = a.efectos;
  sonido.conMusica = a.musica;
  void pantallaEncendida();
}
let bloqueo: WakeLockSentinel | null = null;
async function pantallaEncendida() {
  try {
    if (juego.g.ajustes.pantalla && document.visibilityState === 'visible') bloqueo ??= await navigator.wakeLock?.request('screen');
    else if (bloqueo) { await bloqueo.release(); bloqueo = null; }
    bloqueo?.addEventListener('release', () => (bloqueo = null), { once: true });
  } catch { /* no todos los teléfonos lo permiten */ }
}

function escuchar(avisos: Aviso[]) {
  for (const a of avisos) {
    switch (a.t) {
      case 'lanzamiento':
        if (!a.hechizo) sonido.tocar('baculo', { vol: 0.1, tono: 1.4, cada: 0.25 });
        else sonido.tocar(a.hechizo.split('-')[1]!, { vol: a.perfecto ? 0.55 : 0.18, tono: a.perfecto ? 1.2 : 1, cada: 0.25 });
        break;
      case 'perfecto': sonido.tocar('perfecto', { vol: 0.6, tono: 1.3 + Math.min(0.5, juego.rachaActual * 0.03) }); break;
      case 'muerte':
        if (a.jefe) sonido.tocar('jefe', { vol: 0.6 });
        else sonido.tocar('muerte', { vol: 0.12, cada: 0.12 });
        break;
      case 'base': sonido.tocar('base', { vol: 0.25, cada: 0.7 }); break;
      case 'aviso': sonido.tocar('aviso', { vol: 0.6 }); break;
      case 'estrellaFugaz': sonido.tocar('estrella', { vol: 0.7 }); avisar(`Estrella fugaz: +${abreviar(a.oro)} de oro`); break;
      case 'nivel':
        if (!a.gano) { sonido.tocar('caida', { vol: 0.5 }); avisar('La base no aguantó. Juntás oro y volvés a intentar.'); }
        break;
      case 'forma': sonido.tocar('zona', { vol: 0.7 }); break;
      case 'desbloqueo': avisar(`Se abre: ${a.texto}`, 4); break;
      case 'pagina': sonido.tocar('pagina', { vol: 0.6 }); avisar('Ganaste una Página', 4); frase('pagina'); break;
      case 'reaccionNueva': avisar(`Reacción nueva: ${SECRETOS.reacciones[a.idx]!.nombre}`, 5); break;
      case 'resonancia': avisar(`Resonancia descubierta: ${SECRETOS.resonancias[a.idx]!.nombre}`, 6); break;
      case 'eclipse': sonido.tocar('zona', { vol: 0.6, tono: 0.7 }); avisar(`Eclipse: +${abreviar(a.esencia)} de esencia`, 5); break;
      case 'revancha':
        avisar(a.medalla ? `Medalla de ${a.medalla === 2 ? 'oro' : 'plata'} (×${a.razon.toFixed(2).replace('.', ',')})` : `Sin medalla: ×${a.razon.toFixed(2).replace('.', ',')} (plata desde ×1,3)`, 6);
        break;
      case 'prueba': avisar(a.gano ? `Prueba superada: ${PRUEBAS[a.n]!.nombre}` : `Caíste en la prueba ${PRUEBAS[a.n]!.nombre}`, 6); break;
      case 'final': ui.final = true; break;
    }
  }
}

function tutorial() {
  if (ui.hoja || ui.final) return;
  const g = juego.g, c = juego.c;
  frase('atacar');
  if (juego.abierto(1) && c.focos[1]) frase('pulso');
  if (g.permanente.record.automatico + g.permanente.record.mano >= 6) frase('arrastrar');
  if (juego.paginas()) frase('pagina');
  if (c.trabado && juego.esenciaAhora()) frase('eclipse');
}

export function nombreBuild(): string {
  return [1, 2, 3].filter((s) => juego.abierto(s)).map((s) => nombreHechizo(juego.hechizoDe(s))).join(', ');
}

export function volverACero(g: Guardado = partidaNueva()) {
  reemplazar(g);
  guardar = () => false; // que nada pise lo recién escrito antes de recargar
  location.reload();
}

function pagarAusencia(ms: number) {
  if (ms < 30_000 || juego.prueba) return;
  const r = juego.offline(ms / 1000);
  if (ms > 90_000 && r.oro >= 1) ui.offline = r;
}

export async function iniciar(el: HTMLElement): Promise<() => void> {
  addEventListener('error', (e) => { errores.push(`${e.message} @ ${e.filename}:${e.lineno}`); errores.splice(0, errores.length - 20); });
  addEventListener('unhandledrejection', (e) => { errores.push(String(e.reason)); errores.splice(0, errores.length - 20); });
  const guardada = cargar() ?? (await recuperar());
  juego = new Juego(guardada ?? partidaNueva(), (Date.now() % 1e9) | 0);
  if (guardada) pagarAusencia(Date.now() - guardada.hora);
  void proteger();
  ui.listo = true;
  await campo.montar(el);
  campo.alCambiarForma = () => {
    campo.pausaImpacto = 1.5; // la pelea espera mientras la torre se arma
    sonido.tocar('zona', { vol: 0.6 });
    const f = juego.forma;
    avisar(`¡Tu torre creció! ${FORMAS[f]} · ${APARIENCIAS[APARIENCIA[f]!]!.nombre}`, 5);
  };
  aplicarAjustes();

  let antes = performance.now(), enUI = 0, enGuardado = 0, ultimoToque = antes, saltear = false, id = 0, oculto = 0;
  const toque = () => { ultimoToque = performance.now(); sonido.despertar(); };
  addEventListener('pointerdown', toque);
  const cuadro = (ahora: number) => {
    id = requestAnimationFrame(cuadro);
    // sin tocar nada durante un rato, 30 cuadros por segundo para cuidar la batería
    if (ahora - ultimoToque > 20_000 && (saltear = !saltear)) return;
    const real = (ahora - antes) / 1000;
    antes = ahora;
    const dt = Math.min(0.25, Math.max(0, real));
    ui.fps = ui.fps * 0.95 + (1 / Math.max(0.001, real)) * 0.05;
    let avisos: Aviso[] = [];
    if (campo.pausaImpacto > 0) campo.pausaImpacto -= dt;
    else if (!ui.offline && !ui.final) avisos = juego.avanzar(dt);
    avisos.push(...pendientes.splice(0));
    escuchar(avisos);
    campo.dibujar(juego, avisos, dt);
    sonido.ambientar(zonaDe(juego.nivelEnPelea));
    if ((enUI += dt) >= 0.1) { enUI = 0; tutorial(); refrescar(); }
    if ((enGuardado += dt) >= 5) { enGuardado = 0; guardar(juego.g); }
  };
  id = requestAnimationFrame(cuadro);

  const visibilidad = () => {
    if (document.visibilityState === 'hidden') {
      oculto = Date.now();
      guardar(juego.g);
      sonido.pausar();
    } else {
      if (oculto) pagarAusencia(Date.now() - oculto);
      oculto = 0;
      antes = performance.now();
      void pantallaEncendida();
    }
  };
  const salir = () => guardar(juego.g);
  document.addEventListener('visibilitychange', visibilidad);
  addEventListener('pagehide', salir);
  return () => {
    cancelAnimationFrame(id);
    document.removeEventListener('visibilitychange', visibilidad);
    removeEventListener('pagehide', salir);
    removeEventListener('pointerdown', toque);
    campo.destruir();
  };
}

/** Hechos que nacen de un toque, para que el dibujo y el sonido los vean en el próximo cuadro. */
const pendientes: Aviso[] = [];
export function pulsar(slot: number) {
  sonido.despertar();
  pendientes.push(...juego.pulsar(slot));
  refrescar();
}
export { estado };
