// Combate: una oleada o un jefe, en puntos del campo y pasos fijos. No sabe de cámara, pantalla ni reloj.
import { C, P } from '../datos/balance';
import { ELEMENTO, FORMA, MAYOR, ORBITA, TAMANO_RANGO, partes, type Elemento, type Forma, type HechizoId } from '../datos/hechizos';
import { ALQUIMIA, AVARO, PIEDRA, PUREZA, PULSO, VIGIA } from '../datos/juramentos';
import { afinidad, radio, zonaDe, ZONAS, type Especie, type Rasgo } from '../datos/monstruos';
import { PARES, SECRETOS, type Efecto, type Mecanica } from '../datos/secretos';
import { Azar } from './azar';
import * as eco from './economia';

export interface Lanzador {
  slot: number; // 0 báculo, 1 a 4 focos, 5 foco mayor
  hechizo: HechizoId | null;
  dps: number;
  rango: number; // 0 a 3
  resonancia: number; // multiplicador (1 si no hay)
}
export interface Reglas {
  lanzadores: Lanzador[];
  vidaBase: number;
  multOro: number;
  factorRecarga: number;
  juramentos: number[];
  ventana: number;
  estudio: number; // bonus contra el jefe actual (0 a 1)
  sinPulso: boolean;
  velocidad: number; // de los monstruos
}
export interface Arma { t: number; usado: boolean }
export const armasNuevas = (): Arma[] => Array.from({ length: 6 }, (_, i) => ({ t: i ? 1 + i * 0.35 : 0.4, usado: false }));

export interface Monstruo {
  id: number; esp: Especie; x: number; y: number; r: number; stop: number; paso: number;
  vida: number; max: number; oro: number; pesoAtaque: number; rasgo: Rasgo;
  nacido: number; jefe: boolean; guardia: boolean; blindado: boolean; dividido: boolean;
  estado: { el: Elemento; t: number; golpe: number } | null;
  quemado: { dps: number; t: number } | null;
  aturdido: number; lento: { v: number; t: number } | null; fragil: { k: number; t: number } | null;
  reaccionCd: number; toque: number; golpeado: number; atacando: boolean;
  mecanicas: Mecanica[]; relojMec: number; cargando: number; escudo: number; furioso: boolean; invocados: number;
}
export interface Zona { tipo: 'huella' | 'charco' | 'nube'; x: number; y: number; r: number; t: number; dura: number; prox: number; dano: number; el: Elemento; slot: number; hechizo: HechizoId | null; rango: number; efectos: Efecto[] }
export interface Guardian { ang: number; t: number; dura: number; reach: number; dano: number; el: Elemento; slot: number; hechizo: HechizoId; rango: number; efectos: Efecto[]; toques: Map<number, number> }
interface Eco { t: number; correr: () => void }

export type Hecho =
  | { t: 'lanzamiento'; slot: number; hechizo: HechizoId | null; rango: number; x: number; y: number; r: number; perfecto: boolean; mayor: boolean }
  | { t: 'golpe'; id: number; x: number; y: number; dano: number; perfecto: boolean; auto: boolean; el: Elemento | null }
  | { t: 'muerte'; x: number; y: number; r: number; clave: string; oro: number; jefe: boolean; el: Elemento | null }
  | { t: 'explosion'; x: number; y: number; r: number; el: Elemento }
  | { t: 'salto'; x: number; y: number; x2: number; y2: number; el: Elemento }
  | { t: 'reaccion'; idx: number; x: number; y: number }
  | { t: 'base'; dano: number }
  | { t: 'aviso'; id: number; x: number; y: number; r: number }
  | { t: 'cortado'; x: number; y: number }
  | { t: 'perfecto'; slot: number };

export interface Pelea { nivel: number; semilla: number; rapido: boolean; vidaExtra?: number; duelo?: number /* vida del jefe en una Revancha */ }
export const DURA_DUELO = 16;

const dist = (ax: number, ay: number, bx: number, by: number) => Math.hypot(ax - bx, ay - by);

export class Combate {
  mons: Monstruo[] = [];
  zonas: Zona[] = [];
  guardianes: Guardian[] = [];
  private ecos: Eco[] = [];
  private cola: { en: number; m: Monstruo }[] = [];
  private azar: Azar;
  private ids = 1;
  private hechos: Hecho[] = [];
  t = 0;
  vidaBase: number;
  vidaBaseMax: number;
  oroGanado = 0;
  mayorGolpe = 0;
  lanzados: number[] = [0, 0, 0, 0, 0, 0];
  fin: 'gana' | 'pierde' | null = null;
  readonly nivel: number;
  readonly jefe: boolean;
  readonly duelo: boolean;
  /** daño hecho a los jefes (para las Revanchas) */
  danoJefe = 0;
  /** vida total de la pelea, para la barra del jefe */
  vidaTotal = 0;
  apunte: { x: number; y: number } | null = null;
  reaccionesVistas = new Set<number>();

  constructor(private pelea: Pelea, public reglas: Reglas, public armas: Arma[] = armasNuevas()) {
    this.nivel = pelea.nivel;
    this.jefe = eco.esJefe(pelea.nivel);
    this.azar = new Azar(pelea.semilla);
    this.vidaBaseMax = this.vidaBase = reglas.vidaBase;
    this.duelo = pelea.duelo !== undefined;
    if (this.jefe) this.armarJefe(pelea.vidaExtra ?? 1);
    else this.armarOleada(pelea.rapido);
    this.vidaTotal = this.cola.reduce((s, c) => s + c.m.max, 0);
  }

  // ---------- armado ----------
  private crear(esp: Especie, vida: number, ang: number, extra: Partial<Monstruo> = {}): Monstruo {
    const zona = zonaDe(this.nivel);
    const r = extra.r ?? radio(esp, zona);
    const nace = C.nace + Math.max(0, r - 20);
    return {
      id: this.ids++, esp, x: Math.cos(ang) * nace, y: Math.sin(ang) * nace, r, stop: C.base + Math.max(20, r), paso: 0,
      vida, max: vida, oro: 0, pesoAtaque: 1, rasgo: esp.rasgo, nacido: 0, jefe: false, guardia: false,
      blindado: esp.rasgo === 'blindado', dividido: false, estado: null, quemado: null, aturdido: 0, lento: null, fragil: null,
      reaccionCd: 0, toque: 0, golpeado: 0, atacando: false, mecanicas: [], relojMec: 0, cargando: 0, escudo: 0, furioso: false, invocados: 0,
      ...extra,
    };
  }
  private caminar(m: Monstruo, segundos: number) {
    m.paso = (Math.hypot(m.x, m.y) - m.stop) / segundos;
  }

  private armarOleada(rapido: boolean) {
    const L = this.nivel, N = eco.monstruos(L), lista = ZONAS[zonaDe(L)]!.monstruos;
    const normales = lista.filter((e) => e.rasgo !== 'pesado'), pesados = lista.filter((e) => e.rasgo === 'pesado');
    const slots: { esp: Especie; peso: number }[] = [];
    let libres = N;
    if (pesados.length && this.azar.num() < 1 / 3 && N >= 6) { slots.push({ esp: this.azar.uno(pesados), peso: 3 }); libres -= 3; }
    for (let i = 0; i < libres; i++) slots.push({ esp: this.azar.uno(normales), peso: 1 });
    // el pesado sale en el medio de la oleada
    if (slots[0]!.peso === 3) { const [p] = slots.splice(0, 1); slots.splice(Math.floor(slots.length / 2), 0, p!); }
    const crudo = slots.map((s) => s.peso * (s.esp.rasgo === 'pesado' ? 1 : s.esp.rasgo === 'veloz' ? 0.6 : 1));
    // el blindaje y la curación cuentan como vida: los rasgos la reparten, no la agregan
    const escala = (N * eco.vida(L)) / slots.reduce((a, s, i) => a + crudo[i]! * (s.esp.rasgo === 'blindado' ? 1.4 : s.esp.rasgo === 'sanador' ? 1.15 : 1), 0);
    const D = this.reglas.lanzadores.reduce((s, l) => s + l.dps, 0);
    const f = rapido ? Math.min(1, Math.max(1 / P.carrera, (2 * N * eco.vida(L)) / D / P.aparicion)) : 1;
    let en = 0.3;
    slots.forEach((s, i) => {
      const vida = crudo[i]! * escala, oro = s.peso * eco.oro(L), ang = this.azar.num() * Math.PI * 2;
      const veces = s.esp.rasgo === 'enjambre' ? 3 : 1;
      for (let k = 0; k < veces; k++) {
        const m = this.crear(s.esp, vida / veces, ang + (k - (veces - 1) / 2) * 0.16);
        m.oro = oro / veces;
        m.pesoAtaque = s.peso / veces;
        const pasoRasgo = s.esp.rasgo === 'veloz' ? 1.6 : s.esp.rasgo === 'pesado' ? 0.7 : 1;
        this.caminar(m, (P.viaje * this.azar.entre(0.9, 1.1)) / pasoRasgo);
        this.cola.push({ en: en + k * 0.1, m });
      }
      en += (s.peso * P.aparicion * f) / N;
    });
    this.cola.sort((a, b) => a.en - b.en);
  }

  private armarJefe(vidaExtra: number) {
    const L = this.nivel, zi = zonaDe(L), z = ZONAS[zi]!;
    const paso = ((L - 1) % 30) + 1;
    const esp = paso === 30 ? z.jefe : z.intermedios[paso === 10 ? 0 : 1]!;
    const total = eco.vidaJefe(L) * vidaExtra;
    const oroTotal = (eco.vidaJefe(L) / eco.vida(L)) * eco.oro(L);
    let ang = this.azar.num() * Math.PI * 2;
    if (esp.criatura === 'gigante') ang = (this.azar.num() < 0.5 ? 1 : -1) * Math.PI / 2 + this.azar.entre(-0.2, 0.2);
    const mecanicas = L <= 300 ? SECRETOS.jefes[L] ?? [] : SECRETOS.jefes[((L / 10 - 1) % 30 + 1) * 10] ?? [];
    const r = esp.edad === 'coloso' ? 88 : Math.max(30, radio(esp, zi) + 6);
    const jefe = this.crear(esp, total * 0.6, ang, { jefe: true, r, mecanicas, rasgo: 'comun', blindado: false });
    jefe.stop = C.base + r;
    jefe.oro = oroTotal * 0.6;
    jefe.pesoAtaque = 3;
    this.caminar(jefe, P.viajeJefe);
    if (this.duelo) {
      // Revancha: el jefe solo, sin mecánicas, ya dentro de la arena
      jefe.vida = jefe.max = this.pelea.duelo!;
      jefe.mecanicas = [];
      jefe.oro = 0;
      this.cola.push({ en: 0, m: jefe });
      return;
    }
    this.cola.push({ en: 0.5, m: jefe });
    const chicos = z.monstruos.filter((e) => e.rasgo !== 'pesado');
    for (let i = 0; i < 4; i++) {
      const a = ang + [-1, -0.5, 0.5, 1][i]!;
      const e = this.azar.uno(chicos);
      const g = this.crear(e, total * 0.1, a, { guardia: true, rasgo: 'comun', blindado: false });
      g.oro = oroTotal * 0.1;
      g.pesoAtaque = 0.5;
      this.caminar(g, P.viaje * this.azar.entre(0.95, 1.2));
      this.cola.push({ en: 1 + i * 0.4, m: g });
    }
  }

  // ---------- paso ----------
  paso(dt: number): Hecho[] {
    if (this.fin) return [];
    this.hechos = [];
    this.t += dt;
    while (this.cola.length && this.cola[0]!.en <= this.t && this.mons.length < C.topeMonstruos) this.mons.push(this.cola.shift()!.m);
    this.moverMonstruos(dt);
    this.mecanicas(dt);
    this.pasoZonas(dt);
    this.pasoGuardianes(dt);
    for (const e of this.ecos) e.t -= dt;
    const listos = this.ecos.filter((e) => e.t <= 0);
    this.ecos = this.ecos.filter((e) => e.t > 0);
    for (const e of listos) e.correr();
    this.pasoArmas(dt);
    this.mons = this.mons.filter((m) => m.vida > 0);
    if (this.duelo) { if (!this.mons.length && !this.cola.length) this.fin = 'gana'; else if (this.t >= DURA_DUELO) this.fin = 'pierde'; }
    else if (this.vidaBase <= 0) this.fin = 'pierde';
    else if (!this.cola.length && !this.mons.length) this.fin = 'gana';
    else if (this.t >= P.limite) this.fin = 'pierde';
    return this.hechos;
  }

  private moverMonstruos(dt: number) {
    const L = this.nivel, ataque = eco.ataque(L);
    let enBase = 0;
    for (const m of this.mons) {
      m.nacido += dt;
      m.golpeado = Math.max(0, m.golpeado - dt);
      m.reaccionCd -= dt;
      if (m.estado && (m.estado.t -= dt) <= 0) m.estado = null;
      if (m.lento && (m.lento.t -= dt) <= 0) m.lento = null;
      if (m.fragil && (m.fragil.t -= dt) <= 0) m.fragil = null;
      if (m.quemado) {
        this.restar(m, m.quemado.dps * dt, null);
        if (m.quemado && (m.quemado.t -= dt) <= 0) m.quemado = null;
        if (m.vida <= 0) continue;
      }
      m.atacando = false;
      if (m.aturdido > 0) { m.aturdido -= dt; continue; }
      const d = Math.hypot(m.x, m.y);
      let v = m.paso * this.reglas.velocidad * (m.furioso ? 1.5 : 1);
      if (m.estado?.el === 'hielo') v *= m.jefe ? 0.85 : 0.6;
      if (m.lento) v *= m.jefe ? Math.max(0.7, m.lento.v) : m.lento.v;
      if (d > m.stop) {
        const n = Math.max(m.stop, d - v * dt);
        m.x *= n / d;
        m.y *= n / d;
      } else {
        m.atacando = true;
        enBase++;
        const nube = this.zonas.some((z) => z.tipo === 'nube' && dist(z.x, z.y, m.x, m.y) <= z.r + m.r * 0.5);
        this.danarBase(ataque * m.pesoAtaque * (m.furioso ? 1.5 : 1) * (nube ? 0.5 : 1) * dt);
      }
      if (m.rasgo === 'sanador') {
        for (const o of this.mons) if (o !== m && o.vida > 0 && o.vida < o.max && dist(o.x, o.y, m.x, m.y) <= 60) o.vida = Math.min(o.max, o.vida + o.max * 0.03 * dt);
      }
    }
    // Juramento de Piedra: la base devuelve el golpe
    if (enBase && this.reglas.juramentos.includes(PIEDRA)) {
      const dps = this.reglas.lanzadores.reduce((s, l) => s + l.dps, 0) * 0.6 * C.eficacia;
      for (const m of this.mons) if (m.atacando && m.vida > 0) this.restar(m, (dps / enBase) * dt, null);
    }
  }

  private danarBase(dano: number) {
    if (this.duelo) return;
    this.vidaBase -= dano;
    const h = this.hechos.find((x) => x.t === 'base') as { t: 'base'; dano: number } | undefined;
    if (h) h.dano += dano;
    else this.hechos.push({ t: 'base', dano });
  }

  private mecanicas(dt: number) {
    for (const m of this.mons) {
      if (!m.jefe || m.vida <= 0) continue;
      m.relojMec += dt;
      if (m.escudo > 0) m.escudo -= dt;
      for (const q of m.mecanicas) {
        if (q === 'cargado') {
          if (m.cargando > 0) {
            if ((m.cargando -= dt) <= 0) this.danarBase(eco.ataque(this.nivel) * 6);
          } else if (Math.floor(m.relojMec / 9) !== Math.floor((m.relojMec - dt) / 9)) {
            m.cargando = 1;
            this.hechos.push({ t: 'aviso', id: m.id, x: m.x, y: m.y, r: m.r });
          }
        } else if (q === 'escudo') {
          if (Math.floor((m.relojMec + 5) / 12) !== Math.floor((m.relojMec + 5 - dt) / 12)) m.escudo = 3;
        } else if (q === 'invocacion') {
          if (m.invocados < 2 && m.relojMec > 7 + m.invocados * 9) {
            m.invocados++;
            const chicos = ZONAS[zonaDe(this.nivel)]!.monstruos.filter((e) => e.rasgo !== 'pesado');
            for (const s of [-1, 1]) {
              const ang = Math.atan2(m.y, m.x) + s * 0.6;
              const n = this.crear(this.azar.uno(chicos), m.max * 0.03, ang, { guardia: true, rasgo: 'comun', blindado: false });
              n.pesoAtaque = 0.5;
              this.caminar(n, P.viaje);
              this.mons.push(n);
              m.vida = Math.max(1, m.vida - n.max);
            }
          }
        } else if (q === 'division') {
          if (!m.dividido && m.vida < m.max * 0.5) {
            m.dividido = true;
            const ang = Math.atan2(m.y, m.x), d = Math.hypot(m.x, m.y);
            const otro: Monstruo = { ...m, id: this.ids++, mecanicas: m.mecanicas.filter((x) => x !== 'division'), pesoAtaque: m.pesoAtaque / 2, oro: m.oro / 2, vida: m.vida / 2, estado: null, quemado: null };
            otro.x = Math.cos(ang + 0.7) * d; otro.y = Math.sin(ang + 0.7) * d;
            m.x = Math.cos(ang - 0.3) * d; m.y = Math.sin(ang - 0.3) * d;
            m.vida /= 2; m.pesoAtaque /= 2; m.oro /= 2;
            this.mons.push(otro);
          }
        } else if (q === 'furia' && !m.furioso && m.vida < m.max * 0.3) m.furioso = true;
      }
    }
  }

  // ---------- blancos ----------
  private visibles(): Monstruo[] {
    return this.mons.filter((m) => m.vida > 0 && Math.hypot(m.x, m.y) - m.r <= C.alcanceVision - 8);
  }
  private esquiva(m: Monstruo) {
    return m.rasgo === 'etereo' && Math.hypot(m.x, m.y) > m.stop + 1;
  }
  private falta(m: Monstruo) {
    return Math.max(0, Math.hypot(m.x, m.y) - m.stop) / Math.max(1, m.paso);
  }
  /** El más cercano a la base, o el más cercano a la mira si se está apuntando. */
  private blanco(sinEtereos: boolean, excluir?: Set<number>): Monstruo | null {
    let mejor: Monstruo | null = null, v = Infinity;
    const a = this.apunte;
    for (const m of this.visibles()) {
      if (excluir?.has(m.id) || (sinEtereos && this.esquiva(m))) continue;
      const q = a ? dist(a.x, a.y, m.x, m.y) : this.falta(m);
      if (q < v) { v = q; mejor = m; }
    }
    return mejor;
  }

  // ---------- daño ----------
  private restar(m: Monstruo, dano: number, el: Elemento | null) {
    if (m.vida <= 0) return;
    if (m.jefe) this.danoJefe += Math.min(dano, m.vida); // todo daño pasa por acá
    m.vida -= dano;
    if (m.vida <= 1e-9) { m.vida = 0; this.morir(m, el); }
  }

  private morir(m: Monstruo, el: Elemento | null) {
    const oro = m.oro * this.reglas.multOro;
    this.oroGanado += oro;
    this.hechos.push({ t: 'muerte', x: m.x, y: m.y, r: m.r, clave: m.esp.clave, oro, jefe: m.jefe, el });
    if (m.estado?.el === 'sombra') this.explotar(m.x, m.y, 50, m.max * 0.25, 'sombra', m.id);
    if (m.rasgo === 'explosivo') {
      this.explotar(m.x, m.y, 55, m.max * 0.5, 'fuego', m.id);
      if (Math.hypot(m.x, m.y) < 140) this.danarBase(eco.ataque(this.nivel) * 3);
    }
  }

  private explotar(x: number, y: number, r: number, dano: number, el: Elemento, menos: number) {
    this.hechos.push({ t: 'explosion', x, y, r, el });
    for (const o of this.mons) if (o.id !== menos && o.vida > 0 && dist(x, y, o.x, o.y) <= r + o.r * 0.5) this.restar(o, dano, el);
  }

  /** Un golpe con todo aplicado. Devuelve el daño que sobró. */
  private golpear(m: Monstruo, base: number, o: { el: Elemento | null; perfecto: boolean; auto: boolean; rebote?: boolean; efectos?: Efecto[] }): number {
    if (m.vida <= 0) return base;
    let k = 1;
    const { el } = o;
    if (el) {
      const a = afinidad(this.nivel);
      if (a.debil.includes(el)) k *= 1.5;
      if (a.resiste.includes(el)) k *= 0.7;
    }
    if (o.perfecto) m.blindado = false;
    if (m.blindado) k *= 0.6;
    if (m.escudo > 0) k *= o.perfecto ? 1 : 0.4;
    if (o.perfecto && m.escudo > 0) m.escudo = 0;
    if (m.estado?.el === 'tierra') k *= 1.15;
    if (m.fragil) k *= 1 + m.fragil.k;
    if (m.jefe) k *= 1 + this.reglas.estudio;
    for (const e of o.efectos ?? []) {
      if (e.t === 'jefe' && (m.jefe || m.rasgo === 'pesado')) k *= 1 + e.k!;
      else if (e.t === 'herido' && m.vida < m.max * 0.5) k *= 1 + e.k!;
      else if (e.t === 'sano' && m.vida >= m.max * 0.9) k *= 1 + e.k!;
      else if (e.t === 'lejos') k *= 1 + e.k! * Math.min(1, Math.max(0, (Math.hypot(m.x, m.y) - 100) / 100));
    }
    // el estado que ya tenía
    if (!o.rebote && m.estado?.el === 'luz') { k *= 1.4; m.estado = null; }
    let dano = base * k;
    const sobra = Math.max(0, dano - m.vida) / k;
    this.mayorGolpe = Math.max(this.mayorGolpe, dano);
    m.golpeado = 0.12;
    this.hechos.push({ t: 'golpe', id: m.id, x: m.x, y: m.y, dano, perfecto: o.perfecto, auto: o.auto, el });
    if (!o.rebote && m.estado?.el === 'rayo') {
      m.estado = null;
      this.saltar(m, 1, dano * 0.4, 'rayo');
    }
    let reaccion = -1;
    if (el && !o.rebote) {
      if (m.estado && m.estado.el !== el && m.reaccionCd <= 0 && !this.reglas.juramentos.includes(PUREZA)) {
        const par = m.estado.el + '+' + el, alreves = el + '+' + m.estado.el;
        reaccion = PARES.findIndex((p) => p === par || p === alreves);
      }
      if (reaccion < 0 && this.reglas.juramentos.includes(ALQUIMIA)) dano *= 0.8;
    }
    const danoFinal = dano;
    const efectoMuerte = o.efectos ?? [];
    this.restar(m, danoFinal, el);
    if (m.vida <= 0) {
      for (const e of efectoMuerte) {
        if (e.t === 'curar') this.curar(e.k!);
        if (e.t === 'oro') { const extra = m.oro * this.reglas.multOro * e.k!; this.oroGanado += extra; }
      }
    } else {
      for (const e of efectoMuerte) if (e.t === 'remate' && !m.jefe && m.vida < m.max * e.u!) { this.restar(m, m.vida, el); break; }
    }
    if (reaccion >= 0) this.reaccionar(reaccion, m, danoFinal);
    else if (el && !o.rebote && m.vida > 0) this.marcar(m, el, danoFinal);
    else if (el && !o.rebote && el === 'sombra' && m.vida <= 0) this.explotar(m.x, m.y, 50, m.max * 0.25, 'sombra', m.id);
    return sobra;
  }

  private marcar(m: Monstruo, el: Elemento, golpe: number) {
    m.estado = { el, t: C.duraEstado, golpe };
    if (el === 'fuego') m.quemado = { dps: (golpe * 0.3) / 3, t: 3 };
    if (el === 'tierra') m.blindado = false;
  }

  private curar(k: number) {
    this.vidaBase = Math.min(this.vidaBaseMax, this.vidaBase + this.vidaBaseMax * k);
  }

  private saltar(desde: Monstruo, n: number, dano: number, el: Elemento) {
    const vistos = new Set([desde.id]);
    let de = desde;
    for (let i = 0; i < n; i++) {
      let mejor: Monstruo | null = null, v = 100;
      for (const m of this.mons) {
        const d = dist(m.x, m.y, de.x, de.y);
        if (m.vida > 0 && !vistos.has(m.id) && d < v) { v = d; mejor = m; }
      }
      if (!mejor) return;
      vistos.add(mejor.id);
      this.hechos.push({ t: 'salto', x: de.x, y: de.y, x2: mejor.x, y2: mejor.y, el });
      this.golpear(mejor, dano, { el, perfecto: false, auto: true, rebote: true });
      de = mejor;
    }
  }

  private cerca(x: number, y: number, r: number): Monstruo[] {
    return this.mons.filter((m) => m.vida > 0 && dist(x, y, m.x, m.y) <= r + m.r * 0.5);
  }
  private empujar(m: Monstruo, d: number) {
    if (m.jefe) d *= 0.2;
    const q = Math.hypot(m.x, m.y), n = Math.min(Math.max(q, C.nace), q + d);
    m.x *= n / q; m.y *= n / q;
  }
  private atraer(m: Monstruo, x: number, y: number, d: number) {
    if (m.jefe) return;
    const q = dist(x, y, m.x, m.y);
    if (q < 1) return;
    const k = Math.min(q, d) / q;
    m.x += (x - m.x) * k; m.y += (y - m.y) * k;
    const c = Math.hypot(m.x, m.y);
    if (c < m.stop) { m.x *= m.stop / c; m.y *= m.stop / c; }
  }

  private reaccionar(idx: number, m: Monstruo, golpe: number) {
    const R = SECRETOS.reacciones[idx]!;
    const doble = this.reglas.juramentos.includes(ALQUIMIA) ? 2 : 1;
    m.estado = null;
    m.reaccionCd = C.esperaReaccion;
    this.reaccionesVistas.add(idx);
    this.hechos.push({ t: 'reaccion', idx, x: m.x, y: m.y });
    const el = PARES[idx]!.split('+')[1] as Elemento;
    if (R.k) this.restar(m, golpe * R.k * doble, el);
    if (R.area) for (const o of this.cerca(m.x, m.y, R.area.r)) if (o !== m) this.golpear(o, golpe * R.area.k * doble, { el, perfecto: false, auto: true, rebote: true });
    if (R.cadena) this.saltar(m, R.cadena.n, golpe * R.cadena.k * doble, el);
    if (R.aturdir) m.aturdido = Math.max(m.aturdido, m.jefe ? R.aturdir * 0.3 : R.aturdir);
    if (R.atraer) for (const o of this.cerca(m.x, m.y, R.atraer.r)) this.atraer(o, m.x, m.y, 60);
    if (R.dot) m.quemado = { dps: (golpe * R.dot.k * doble) / R.dot.s, t: R.dot.s };
    if (R.lento) m.lento = { v: R.lento.v, t: R.lento.s };
    if (R.vuln) m.fragil = { k: R.vuln.k * doble, t: R.vuln.s };
    if (R.nube) this.zonas.push({ tipo: 'nube', x: m.x, y: m.y, r: R.nube.r, t: R.nube.s, dura: R.nube.s, prox: 0, dano: 0, el, slot: -1, hechizo: null, rango: 0, efectos: [] });
    if (R.oro) this.oroGanado += eco.oro(this.nivel) * this.reglas.multOro * R.oro;
    if (R.curar) this.curar(R.curar);
  }

  // ---------- armas ----------
  lanzador(slot: number) { return this.reglas.lanzadores.find((l) => l.slot === slot); }
  private periodo(l: Lanzador) {
    const base = l.slot === 0 ? C.recargaBaculo : l.slot === 5 ? MAYOR.recarga : FORMA[partes(l.hechizo!)[0]].recarga;
    return base * this.reglas.factorRecarga + (l.slot ? C.demoraAuto : 0);
  }
  /** Progreso de recarga (0 a 1) y si el anillo está dorado. */
  anillo(slot: number): { carga: number; dorado: boolean; usado: boolean } | null {
    const l = this.lanzador(slot);
    if (!l || !slot) return null;
    const a = this.armas[slot]!;
    return { carga: Math.max(0, Math.min(1, 1 - a.t / this.periodo(l))), dorado: !this.reglas.sinPulso && !a.usado && a.t <= this.reglas.ventana, usado: a.usado };
  }

  /** El Pulso: solo cuenta el primer toque de cada recarga. Devuelve los hechos del lanzamiento. */
  pulsar(slot: number): Hecho[] {
    const l = this.lanzador(slot), a = this.armas[slot];
    if (!l || !slot || !a || this.reglas.sinPulso || this.fin || a.usado || !this.visibles().length) return [];
    a.usado = true;
    if (a.t > this.reglas.ventana) return [];
    this.hechos = [{ t: 'perfecto', slot }];
    for (const m of this.mons) if (m.cargando > 0) { m.cargando = 0; this.hechos.push({ t: 'cortado', x: m.x, y: m.y }); }
    this.lanzar(l, true);
    a.t += this.periodo(l);
    a.usado = false;
    this.mons = this.mons.filter((m) => m.vida > 0);
    return this.hechos;
  }

  private pasoArmas(dt: number) {
    const hay = this.visibles().length > 0;
    for (const l of this.reglas.lanzadores) {
      const a = this.armas[l.slot]!;
      const T = this.periodo(l);
      if (a.t > T) a.t = T;
      a.t -= dt;
      if (!hay) {
        // sin blancos queda cargado, esperando
        const piso = l.slot ? this.reglas.ventana + 0.15 : 0; // apenas antes del dorado: tocar sin parar no regala Perfectos
        if (a.t < piso) { a.t = piso; a.usado = false; }
        continue;
      }
      if (a.t <= 0) {
        if (this.lanzar(l, false)) { a.t += T; a.usado = false; }
        else a.t = 0;
      }
    }
  }

  private lanzar(l: Lanzador, perfecto: boolean): boolean {
    const R = this.reglas, j = R.juramentos;
    const auto = !perfecto && !this.apunte;
    let k = l.resonancia;
    if (perfecto) k *= j.includes(VIGIA) ? 1 : j.includes(PULSO) ? 3 : 2;
    else { if (j.includes(VIGIA)) k *= 1.25; if (j.includes(PULSO)) k *= 0.8; }
    if (j.includes(AVARO)) k *= 0.7;
    if (l.slot === 0) {
      let m = this.blanco(true);
      if (!m) return false;
      let dano = l.dps * C.eficacia * C.recargaBaculo * k;
      this.hechos.push({ t: 'lanzamiento', slot: 0, hechizo: null, rango: 0, x: m.x, y: m.y, r: 8, perfecto, mayor: false });
      // lo que sobra sigue hacia el siguiente
      const vistos = new Set<number>();
      for (let i = 0; i < 6 && m && dano > 0; i++) {
        vistos.add(m.id);
        dano = this.golpear(m, dano, { el: null, perfecto, auto });
        if (dano > 0) m = this.blanco(true, vistos);
      }
      this.lanzados[0]!++;
      return true;
    }
    const [forma, el] = partes(l.hechizo!);
    const mayor = l.slot === 5;
    if (j.includes(PIEDRA)) k *= 0.65;
    const coef = mayor ? MAYOR.coef[forma] : FORMA[forma].coef[l.rango]!;
    const recarga = mayor ? MAYOR.recarga : FORMA[forma].recarga;
    const giro = SECRETOS.giros[l.hechizo!];
    const efectos = giro.rangos[l.rango]!;
    const hit = l.dps * C.eficacia * recarga * coef * ELEMENTO[el].dano * giro.base * (giro.ajuste?.[l.rango] ?? 1) * k;
    const tam = TAMANO_RANGO[l.rango]! * (mayor ? MAYOR.tamano : 1);
    const m = this.blanco(forma === 'orbe');
    if (!m && !this.apunte) return false;
    const medida = FORMA[forma].medida * tam;
    const punto = this.apunte ?? { x: m!.x, y: m!.y };
    if (forma === 'guardian') {
      this.guardianes.push({ ang: Math.atan2(punto.y, punto.x), t: 9, dura: 9, reach: medida, dano: hit / 15, el, slot: l.slot, hechizo: l.hechizo!, rango: l.rango, efectos, toques: new Map() });
      this.hechos.push({ t: 'lanzamiento', slot: l.slot, hechizo: l.hechizo, rango: l.rango, x: punto.x, y: punto.y, r: medida, perfecto, mayor });
    } else if (forma === 'huella') {
      let { x, y } = punto;
      if (!this.apunte && m && !m.atacando) {
        const d = Math.hypot(m.x, m.y), n = Math.max(m.stop, d - m.paso * 1.2);
        x = (m.x * n) / d; y = (m.y * n) / d;
      }
      this.zonas.push({ tipo: 'huella', x, y, r: medida, t: 5, dura: 5, prox: 0.1, dano: hit / 10, el, slot: l.slot, hechizo: l.hechizo, rango: l.rango, efectos });
      this.hechos.push({ t: 'lanzamiento', slot: l.slot, hechizo: l.hechizo, rango: l.rango, x, y, r: medida, perfecto, mayor });
    } else {
      this.hechos.push({ t: 'lanzamiento', slot: l.slot, hechizo: l.hechizo, rango: l.rango, x: punto.x, y: punto.y, r: medida, perfecto, mayor });
      this.impacto(l, forma, el, hit, medida, punto, forma === 'orbe' ? m : null, perfecto, auto, efectos);
    }
    this.lanzados[l.slot]!++;
    return true;
  }

  /** Orbe, Nova y Haz: el daño cae de una vez. */
  private impacto(l: Lanzador, forma: Forma, el: Elemento, hit: number, medida: number, punto: { x: number; y: number }, blanco: Monstruo | null, perfecto: boolean, auto: boolean, efectos: Efecto[], esEco = false) {
    const o = { el, perfecto, auto, efectos };
    const atraer = efectos.find((e) => e.t === 'atraer');
    if (atraer && !esEco) for (const m of this.cerca(punto.x, punto.y, atraer.r!)) this.atraer(m, punto.x, punto.y, atraer.d!);
    let golpeados: Monstruo[] = [];
    if (forma === 'orbe') {
      const m = blanco ?? this.cerca(punto.x, punto.y, medida)[0] ?? this.blanco(true);
      if (m) golpeados = [m];
    } else if (forma === 'nova') golpeados = this.cerca(punto.x, punto.y, medida);
    else {
      const a = Math.atan2(punto.y, punto.x), cx = Math.cos(a), cy = Math.sin(a);
      golpeados = this.mons.filter((m) => m.vida > 0 && m.x * cx + m.y * cy > 0 && m.x * cx + m.y * cy <= C.alcanceVision + m.r && Math.abs(m.x * cy - m.y * cx) <= medida + m.r * 0.6);
    }
    let k = 1;
    for (const e of efectos) {
      if (e.t === 'muchos') k *= 1 + e.k! * Math.max(0, golpeados.length - 1);
      if (e.t === 'solo' && golpeados.length === 1) k *= 1 + e.k!;
    }
    let muertes = 0;
    for (const m of golpeados) {
      const x = m.x, y = m.y;
      this.golpear(m, hit * k, o);
      if (m.vida <= 0) muertes++;
      for (const e of efectos) {
        if (e.t === 'area') {
          this.hechos.push({ t: 'explosion', x, y, r: e.r!, el });
          for (const n of this.cerca(x, y, e.r!)) if (n !== m) this.golpear(n, hit * e.k!, { el, perfecto: false, auto, rebote: true });
        }
        if (e.t === 'empuje' && m.vida > 0) this.empujar(m, e.d!);
        if (e.t === 'aturdir' && m.vida > 0) m.aturdido = Math.max(m.aturdido, m.jefe ? e.s! * 0.3 : e.s!);
      }
    }
    for (const e of efectos) {
      if (e.t === 'rebote' && golpeados[0]) this.saltar(golpeados[0], e.n!, hit * e.k!, el);
      if (e.t === 'recarga' && muertes) this.armas[l.slot]!.t -= Math.min(muertes, 3) * e.s!;
      if (e.t === 'charco' && !esEco) {
        const en = forma === 'haz' ? golpeados.slice(0, 3) : [punto];
        for (const p of en) this.zonas.push({ tipo: 'charco', x: p.x, y: p.y, r: e.r!, t: e.s!, dura: e.s!, prox: 0.5, dano: (hit * e.k!) / (e.s! * 2), el, slot: l.slot, hechizo: null, rango: l.rango, efectos: [] });
      }
      if (e.t === 'eco' && !esEco) {
        const p = { x: punto.x, y: punto.y };
        this.ecos.push({ t: e.s!, correr: () => {
          this.hechos.push({ t: 'lanzamiento', slot: l.slot, hechizo: l.hechizo, rango: l.rango, x: p.x, y: p.y, r: medida, perfecto: false, mayor: l.slot === 5 });
          this.impacto(l, forma, el, hit * e.k!, medida, p, null, false, true, efectos, true);
        } });
      }
    }
  }

  private pasoZonas(dt: number) {
    for (const z of this.zonas) {
      z.t -= dt;
      if (z.tipo === 'nube') continue;
      z.prox -= dt;
      if (z.prox > 0 || z.t < -0.01) continue;
      z.prox += 0.5;
      const atraer = z.efectos.find((e) => e.t === 'atraer');
      if (atraer) for (const m of this.cerca(z.x, z.y, atraer.r!)) this.atraer(m, z.x, z.y, atraer.d!);
      for (const m of this.cerca(z.x, z.y, z.r)) {
        this.golpear(m, z.dano, { el: z.el, perfecto: false, auto: true, efectos: z.efectos });
        for (const e of z.efectos) {
          if (e.t === 'aturdir' && m.vida > 0) m.aturdido = Math.max(m.aturdido, m.jefe ? e.s! * 0.3 : e.s!);
          if (e.t === 'rebote') this.saltar(m, e.n!, z.dano * e.k!, z.el);
          if (e.t === 'area') for (const n of this.cerca(m.x, m.y, e.r!)) if (n !== m) this.golpear(n, z.dano * e.k!, { el: z.el, perfecto: false, auto: true, rebote: true });
        }
      }
    }
    this.zonas = this.zonas.filter((z) => z.t > 0);
  }

  posGuardian(g: Guardian) { return { x: Math.cos(g.ang) * ORBITA, y: Math.sin(g.ang) * ORBITA }; }
  private pasoGuardianes(dt: number) {
    for (const g of this.guardianes) {
      g.t -= dt;
      g.ang += (dt * Math.PI * 2) / 2;
      const p = this.posGuardian(g);
      const charco = g.efectos.find((e) => e.t === 'charco');
      if (charco && Math.floor(g.t * 2.5) !== Math.floor((g.t + dt) * 2.5))
        this.zonas.push({ tipo: 'charco', x: p.x, y: p.y, r: charco.r!, t: charco.s!, dura: charco.s!, prox: 0.3, dano: (g.dano * charco.k!) / (charco.s! * 2), el: g.el, slot: g.slot, hechizo: null, rango: g.rango, efectos: [] });
      for (const m of this.cerca(p.x, p.y, g.reach)) {
        if (this.t - (g.toques.get(m.id) ?? -9) < 0.6) continue;
        g.toques.set(m.id, this.t);
        this.golpear(m, g.dano, { el: g.el, perfecto: false, auto: true, efectos: g.efectos });
        for (const e of g.efectos) {
          if (e.t === 'empuje' && m.vida > 0) this.empujar(m, e.d!);
          if (e.t === 'aturdir' && m.vida > 0) m.aturdido = Math.max(m.aturdido, m.jefe ? e.s! * 0.3 : e.s!);
          if (e.t === 'rebote') this.saltar(m, e.n!, g.dano * e.k!, g.el);
        }
      }
    }
    this.guardianes = this.guardianes.filter((g) => g.t > 0);
  }
}
