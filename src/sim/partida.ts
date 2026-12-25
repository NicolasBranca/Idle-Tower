// La partida: une economía, combate, desbloqueos, Eclipse, Grimorio, récords y Pruebas. Puro y con semilla.
import { C, P } from '../datos/balance';
import { ELEMENTO, ELEMENTOS, FORMA, FORMAS, INICIAL, id, partes, type Elemento, type Forma, type HechizoId } from '../datos/hechizos';
import { AVARO, DOS_A_LA_VEZ, JURAMENTOS, PUREZA } from '../datos/juramentos';
import { CAOS, MEJORAS_CAOS, PRUEBAS, type MejoraCaos } from '../datos/pruebas';
import { SECRETOS } from '../datos/secretos';
import { Azar } from './azar';
import { armasNuevas, Combate, DURA_DUELO, type Arma, type Hecho, type Lanzador, type Reglas } from './combate';
import * as eco from './economia';
import { corridaNueva, type Corrida, type Guardado } from './estado';

export type Linea = 'f0' | 'f1' | 'f2' | 'f3' | 'f4' | 'f5' | 'potencia' | 'fortuna' | 'vitalidad';
export type Aviso =
  | Hecho
  | { t: 'nivel'; nivel: number; gano: boolean }
  | { t: 'forma'; forma: number }
  | { t: 'desbloqueo'; texto: string }
  | { t: 'pagina' }
  | { t: 'resonancia'; idx: number }
  | { t: 'reaccionNueva'; idx: number }
  | { t: 'estrellaFugaz'; oro: number; x: number; y: number }
  | { t: 'eclipse'; esencia: number }
  | { t: 'revancha'; medalla: number; razon: number }
  | { t: 'prueba'; n: number; gano: boolean }
  | { t: 'final' };

interface EstadoPrueba { n: number; corrida: Corrida; meta: number; mejoras: MejoraCaos[]; ofertas: MejoraCaos[] | null; equipados: (HechizoId | null)[] }
export interface Estrella { t: number; x0: number; y0: number; x1: number; y1: number }

export const nivelMaestria = (puntos: number) => Math.min(C.maestriaMax, Math.floor(Math.sqrt(puntos / C.maestria)));
export const rangoDe = (m: number) => C.rangos.filter((r) => m >= r).length;
export const puntosDe = (nivel: number) => C.maestria * nivel * nivel;

export class Juego {
  g: Guardado;
  combate: Combate | null = null;
  armas: Arma[] = armasNuevas();
  private azar: Azar;
  private espera = 0.3;
  private resto = 0;
  private relojCompra = 0;
  private apunte: { x: number; y: number; queda: number } | null = null;
  estrella: Estrella | null = null;
  private proximaEstrella: number;
  rachaActual = 0;
  prueba: EstadoPrueba | null = null;
  revancha: { nivel: number; base: number } | null = null;
  private avisos: Aviso[] = [];
  nivelEnPelea = 1;

  constructor(g: Guardado, semilla = 1) {
    this.g = g;
    this.azar = new Azar(semilla);
    this.proximaEstrella = this.azar.entre(...C.estrella.cada);
  }

  // ---------- consultas ----------
  get c(): Corrida { return this.prueba?.corrida ?? this.g.corrida; }
  get record() { const r = this.g.permanente.record; return Math.max(r.automatico, r.mano); }
  get forma() { return this.prueba?.n === 3 ? 0 : Math.min(10, Math.floor(this.record / 30)); }
  get caos() { return this.prueba?.n === 5; }
  abierto(slot: number) {
    if (this.prueba) {
      if (this.prueba.n === 2) return slot <= 2;
      if (this.caos) return this.c.mejor >= P.abre[slot]!;
    }
    return slot === 0 || this.record >= P.abre[slot]!;
  }
  /** Hechizo del foco (slot 1 a 5). */
  hechizoDe(slot: number): HechizoId {
    const eq = this.prueba?.equipados ?? this.g.equipados;
    return eq[slot - 1] ?? eq[0] ?? INICIAL;
  }
  descubiertos(): HechizoId[] { return Object.keys(this.g.permanente.hechizos) as HechizoId[]; }
  paginas() {
    const total = Math.min(29, Math.floor(this.record / 10));
    return Math.max(0, total - (this.descubiertos().length - 1));
  }
  maestria(h: HechizoId) { return nivelMaestria(this.g.permanente.hechizos[h] ?? 0); }
  formaAbierta(f: Forma) { return this.record >= FORMA[f].abre; }
  elementoAbierto(e: Elemento) { return this.record >= ELEMENTO[e].abre; }
  resonanciasActivas(): number[] {
    const eq = [1, 2, 3, 4, 5].filter((s) => this.abierto(s)).map((s) => this.hechizoDe(s));
    const out: number[] = [];
    SECRETOS.resonancias.forEach((r, i) => {
      if (eq.includes(r.a) && eq.includes(r.b) && this.maestria(r.a) >= 3 && this.maestria(r.b) >= 3) out.push(i);
    });
    return out;
  }
  /** Multiplicador de daño que no se pierde con el Eclipse. */
  danoPermanente() {
    if (this.caos) return 1.6 ** this.prueba!.mejoras.filter((m) => m === 'dano').length;
    const p = this.g.permanente, rec = this.record, ci = p.cielo;
    const n = Math.min(30, Math.floor(rec / 10) + (rec >= 3 ? 1 : 0));
    return P.forma ** Math.min(10, Math.floor(rec / 30)) * (1 + P.porHechizo * n) * P.reliquia ** this.reliquias()
      * P.cielo.poder[2] ** ci.poder * 1.05 ** ci.ritmo * P.polar[2] ** ci.polar;
  }
  reliquias() {
    const pr = this.g.permanente.pruebas;
    return [[0, 1], [2, 3], [4, 5]].filter(([a, b]) => pr[a!] && pr[b!]).length;
  }
  private maestriaMedia() {
    const eq = [1, 2, 3, 4, 5].filter((s) => this.abierto(s)).map((s) => this.maestria(this.hechizoDe(s)));
    return eq.length ? eq.reduce((a, b) => a + b, 0) / eq.length : 0;
  }
  dpsDe(slot: number) {
    const c = this.c;
    if (!this.abierto(slot) || !c.focos[slot]) return 0;
    const m = this.caos ? 0 : slot === 0 ? this.maestriaMedia() : this.maestria(this.hechizoDe(slot));
    let d = eco.danoFoco(c.focos[slot]!) * P.potencia[2] ** c.potencia * this.danoPermanente() * (1 + P.porMaestria * m);
    if (c.juramentos.includes(PUREZA) && this.pureza()) d *= 1.6;
    return d;
  }
  private pureza() {
    const els = [1, 2, 3, 4, 5].filter((s) => this.abierto(s)).map((s) => partes(this.hechizoDe(s))[1]);
    return els.length > 0 && els.every((e) => e === els[0]);
  }
  dano() { return [0, 1, 2, 3, 4, 5].reduce((s, i) => s + this.dpsDe(i), 0); }
  vidaBaseMax() {
    let v = eco.vidaBase(this.c.vitalidad, this.caos || this.prueba?.n === 3 ? 1 : P.forma ** Math.min(10, Math.floor(this.record / 30)));
    if (this.prueba?.n === 3) v *= 0.1;
    if (this.caos) v *= 1.6 ** this.prueba!.mejoras.filter((m) => m === 'vida').length;
    return v;
  }
  multOro() {
    let m = 1 + P.fortuna[2] * this.c.fortuna;
    if (this.caos) m *= 1.8 ** this.prueba!.mejoras.filter((x) => x === 'oro').length;
    else m *= P.cielo.fortuna[2] ** this.g.permanente.cielo.fortuna;
    if (this.c.juramentos.includes(AVARO)) m *= 2.5;
    return m;
  }
  private estudioContra(L: number) {
    return !this.prueba && eco.esJefe(L) && L > this.record ? Math.min(1, P.estudio * this.g.permanente.estudio) : 0;
  }
  reglas(L: number): Reglas {
    const resonancias = this.resonanciasActivas().map((i) => SECRETOS.resonancias[i]!);
    const lanzadores: Lanzador[] = [];
    for (let slot = 0; slot <= 5; slot++) {
      const dps = this.dpsDe(slot);
      if (!dps) continue;
      const h = slot ? this.hechizoDe(slot) : null;
      let resonancia = 1;
      for (const r of resonancias) if (h === r.a || h === r.b) resonancia = Math.max(resonancia, r.mult);
      lanzadores.push({ slot, hechizo: h, dps, rango: h && !this.caos ? rangoDe(this.maestria(h)) : 0, resonancia });
    }
    let factorRecarga = this.caos ? 0.88 ** this.prueba!.mejoras.filter((m) => m === 'recarga').length : 1 - 0.05 * this.g.permanente.cielo.ritmo;
    factorRecarga = Math.max(0.4, factorRecarga);
    return {
      lanzadores, vidaBase: this.vidaBaseMax(), multOro: this.multOro(), factorRecarga, juramentos: this.c.juramentos,
      ventana: this.g.ajustes.ventanaLarga ? C.ventanaLarga : C.ventanaPulso, estudio: this.estudioContra(L),
      sinPulso: this.prueba?.n === 1, velocidad: this.prueba?.n === 4 ? 1.6 : 1,
    };
  }
  /** Nivel que se está jugando (puede ser el de repaso). */
  nivelAJugar() {
    const c = this.c;
    const quieto = !this.prueba && (c.trabado > 0 || !this.g.ajustes.autoAvanzar);
    return quieto ? eco.repaso(c.nivel) : c.nivel;
  }
  oroPorSegundo() {
    const L = eco.repaso(this.c.nivel);
    const D = this.dano();
    if (!D) return 0;
    const [dur, , oro] = eco.nivel(L, D);
    return (oro * this.multOro()) / dur;
  }

  // ---------- compras ----------
  nivelDe(l: Linea) {
    const c = this.c;
    return l === 'potencia' ? c.potencia : l === 'fortuna' ? c.fortuna : l === 'vitalidad' ? c.vitalidad : c.focos[Number(l[1])]!;
  }
  private costoEn(l: Linea, n: number) {
    return l === 'potencia' ? eco.costoPotencia(n) : l === 'fortuna' ? eco.costoFortuna(n) : l === 'vitalidad' ? eco.costoVitalidad(n) : eco.costoFoco(n);
  }
  oferta(l: Linea, modo = this.g.ajustes.compra): { cant: number; costo: number; puede: boolean } {
    const n = this.nivelDe(l), oro = this.c.oro;
    let cant = modo === 1 ? 1 : modo === 10 ? 10 : modo === 'hito' ? P.hito - (n % P.hito) : 0;
    let costo = 0;
    if (modo === 'max') {
      while (cant < 500 && costo + this.costoEn(l, n + cant) <= oro) costo += this.costoEn(l, n + cant++);
      if (!cant) return { cant: 1, costo: this.costoEn(l, n), puede: false };
    } else for (let i = 0; i < cant; i++) costo += this.costoEn(l, n + i);
    return { cant, costo, puede: costo <= oro };
  }
  private subir(l: Linea, k: number) {
    const c = this.c;
    if (l === 'potencia') c.potencia += k;
    else if (l === 'fortuna') c.fortuna += k;
    else if (l === 'vitalidad') {
      const antes = this.vidaBaseMax();
      c.vitalidad += k;
      if (this.combate) { const d = this.vidaBaseMax() - antes; this.combate.vidaBase += d; this.combate.vidaBaseMax += d; }
    } else c.focos[Number(l[1])]! += k;
  }
  comprar(l: Linea): boolean {
    const o = this.oferta(l);
    if (!o.puede || (l[0] === 'f' && l !== 'fortuna' && !this.abierto(Number(l[1])))) return false;
    this.c.oro -= o.costo;
    this.subir(l, o.cant);
    return true;
  }
  /** Compra automática: lo que antes se paga solo (misma regla que tools/balance.mjs). */
  compraSola() {
    const c = this.c, a = this.prueba ? { focos: true, potencia: true, fortuna: true, vitalidad: true } : this.g.ajustes.autoCompra;
    const D = this.dano();
    const L = c.nivel;
    const pagar = (costo: number, l: Linea) => { c.oro -= costo; this.subir(l, 1); };
    const pasa = () => eco.nivel(L, D)[1] < this.vidaBaseMax();
    if (a.vitalidad) for (let i = 0; i < 20 && !pasa() && eco.costoVitalidad(c.vitalidad) <= c.oro * 0.15; i++) pagar(eco.costoVitalidad(c.vitalidad), 'vitalidad');
    for (let vuelta = 0; vuelta < 200; vuelta++) {
      const tot = [0, 1, 2, 3, 4, 5].reduce((s, i) => s + (this.abierto(i) ? eco.danoFoco(c.focos[i]!) : 0), 0) || 1;
      let mejor: { v: number; costo: number; l: Linea } | null = null;
      const probar = (v: number, costo: number, l: Linea) => { if (!mejor || v < mejor.v) mejor = { v, costo, l }; };
      if (a.focos) c.focos.forEach((k, i) => {
        if (!this.abierto(i)) return;
        const costo = eco.costoFoco(k), h = P.hito - (k % P.hito), ch = (costo * (P.costoNivel ** h - 1)) / (P.costoNivel - 1);
        const sube = (m: number) => (eco.danoFoco(k + m) - eco.danoFoco(k)) / tot;
        probar(Math.min(costo + costo / sube(1), ch + ch / sube(h)), costo, `f${i}` as Linea);
      });
      if (a.potencia) { const cp = eco.costoPotencia(c.potencia); probar(cp + cp / (P.potencia[2] - 1), cp, 'potencia'); }
      if (a.fortuna) { const cf = eco.costoFortuna(c.fortuna); probar(cf + (cf * (1 + P.fortuna[2] * c.fortuna)) / P.fortuna[2], cf, 'fortuna'); }
      const m = mejor as { v: number; costo: number; l: Linea } | null;
      if (!m || m.costo > c.oro) return;
      pagar(m.costo, m.l);
    }
  }

  // ---------- manos ----------
  apuntar(x: number, y: number) {
    if (this.prueba?.n === 1) return;
    this.apunte = { x, y, queda: Infinity };
    this.marcarManual();
  }
  soltar() { if (this.apunte) this.apunte.queda = C.duraApunte; }
  mira() { return this.apunte; }
  private marcarManual() { if (!this.revancha) this.c.manual = true; }
  pulsar(slot: number): Aviso[] {
    const cb = this.combate;
    if (!cb) return [];
    const antes = cb.anillo(slot);
    const hechos = cb.pulsar(slot);
    if (hechos.length) {
      this.marcarManual();
      this.rachaActual++;
      this.g.libro.racha = Math.max(this.g.libro.racha, this.rachaActual);
      const h = this.hechizoDe(slot);
      const rec = slot === 5 ? 30 : FORMA[partes(h)[0]].recarga;
      this.sumarMaestria(h, rec);
    } else if (antes && !antes.usado) this.rachaActual = 0;
    return this.tomar(hechos);
  }
  private sumarMaestria(h: HechizoId, puntos: number) {
    const p = this.g.permanente.hechizos;
    if (p[h] !== undefined && !this.caos) p[h] = Math.min(puntosDe(C.maestriaMax), p[h]! + puntos);
  }

  // ---------- reloj ----------
  avanzar(dt: number): Aviso[] {
    this.resto += dt;
    const out: Aviso[] = [];
    while (this.resto >= C.paso - 1e-9) {
      this.resto -= C.paso;
      out.push(...this.tick(C.paso));
    }
    return out;
  }
  private tomar(hechos: Hecho[]): Aviso[] {
    const out: Aviso[] = [...this.avisos, ...hechos];
    this.avisos = [];
    for (const h of hechos) if (h.t === 'reaccion' && !this.g.permanente.reacciones.includes(h.idx)) {
      this.g.permanente.reacciones.push(h.idx);
      out.push({ t: 'reaccionNueva', idx: h.idx });
    }
    return out;
  }

  private tick(dt: number): Aviso[] {
    const g = this.g, c = this.c;
    if (this.prueba?.ofertas) return this.tomar([]); // esperando que elijas
    if (this.apunte && (this.apunte.queda -= dt) <= 0) this.apunte = null;
    if (!this.revancha) {
      c.segundos += dt;
      g.permanente.segundos += dt;
      for (let s = 1; s <= 5; s++) if (this.abierto(s) && c.focos[s]) this.sumarMaestria(this.hechizoDe(s), dt);
      this.libro(dt);
    }
    if ((this.relojCompra += dt) >= 0.5) {
      this.relojCompra = 0;
      if (this.prueba || (g.permanente.eclipses >= 1 && !this.revancha)) this.compraSola();
      for (const i of this.resonanciasActivas()) if (!g.permanente.resonancias.includes(i)) { g.permanente.resonancias.push(i); this.avisos.push({ t: 'resonancia', idx: i }); }
      if (this.eclipseSolo()) this.eclipsar(c.juramentos);
    }
    this.pasoEstrella(dt);
    if (!this.combate) {
      this.espera -= dt;
      if (this.espera > 0) return this.tomar([]);
      this.empezarPelea();
    }
    const cb = this.combate!;
    const reglas = this.reglas(this.nivelEnPelea);
    cb.reglas = this.revancha ? this.soloHechizos(reglas) : reglas;
    cb.apunte = this.apunte;
    const hechos = cb.paso(dt);
    this.c.oro += cb.oroGanado - this.oroContado; // incluye lo ganado con el Pulso desde el paso anterior
    this.oroContado = cb.oroGanado;
    g.libro.golpe = Math.max(g.libro.golpe, cb.mayorGolpe);
    const out = this.tomar(hechos);
    if (cb.fin) out.push(...this.terminarPelea(cb));
    return out;
  }
  private oroContado = 0;

  /** En el duelo el báculo no pega: no tiene Pulso y la Revancha mide solo la mano. */
  private soloHechizos(r: Reglas): Reglas {
    const hechizos = r.lanzadores.filter((l) => l.slot);
    return hechizos.length ? { ...r, lanzadores: hechizos } : r;
  }

  private empezarPelea() {
    const L = this.revancha ? this.revancha.nivel : this.nivelAJugar();
    this.nivelEnPelea = L;
    this.oroContado = 0;
    const rapido = !this.prueba && L <= this.record;
    this.combate = new Combate(
      { nivel: L, semilla: Math.floor(this.azar.num() * 1e9), rapido, duelo: this.revancha ? this.revancha.base * 1.6 : undefined },
      this.revancha ? this.soloHechizos(this.reglas(L)) : this.reglas(L), this.armas,
    );
  }

  private terminarPelea(cb: Combate): Aviso[] {
    const out: Aviso[] = [];
    this.combate = null;
    this.espera = cb.nivel <= this.record ? 0.35 : 0.7;
    const L = cb.nivel, gano = cb.fin === 'gana', c = this.c;
    if (this.revancha) {
      // si el jefe cayó, hizo el daño del oro (parte llega por caminos que no se cuentan)
      const razon = cb.fin === 'gana' ? 1.6 : cb.danoJefe / this.revancha.base;
      const medalla = razon >= 1.6 - 1e-6 ? 2 : razon >= 1.3 ? 1 : 0;
      const med = this.g.permanente.medallas;
      if (medalla > (med[L] ?? 0)) med[L] = medalla as 1 | 2;
      this.revancha = null;
      this.armas = armasNuevas();
      return [{ t: 'revancha', medalla, razon }];
    }
    out.push({ t: 'nivel', nivel: L, gano });
    if (!gano) this.rachaActual = 0;
    if (this.prueba) return [...out, ...this.terminarNivelPrueba(L, gano)];
    if (!gano) {
      // si cae el de repaso, se baja un escalón más
      if (L !== c.nivel) c.nivel = L;
      c.trabado = c.nivel > 1 ? Math.max(1e-9, this.dano()) : 0;
    } else if (L === c.nivel && !(c.trabado > 0)) {
      out.push(...this.pasarNivel(L));
    } else if (c.trabado > 0) {
      const D = this.dano() * (1 + this.estudioContra(c.nivel));
      if (D > c.trabado * 1.08 && eco.nivel(c.nivel, D)[1] < this.vidaBaseMax()) c.trabado = 0;
    }
    return out;
  }

  private pasarNivel(L: number): Aviso[] {
    const g = this.g, c = g.corrida, p = g.permanente, out: Aviso[] = [];
    const formaAntes = this.forma, recordAntes = this.record;
    c.marcas[L] = c.segundos;
    if (L > c.mejor) { c.mejor = L; c.avance = c.segundos; }
    c.nivel = L + 1;
    const r = p.record;
    if (c.manual) r.mano = Math.max(r.mano, L);
    else r.automatico = Math.max(r.automatico, L);
    if (this.record > recordAntes) {
      if (eco.esJefe(this.record)) {
        p.estudio = 0;
        if (this.record <= 290) out.push({ t: 'pagina' });
      }
      out.push(...this.desbloqueos(recordAntes, this.record));
      if (this.forma > formaAntes) { out.push({ t: 'forma', forma: this.forma }); this.espera = 2; }
      if (this.record >= 300 && !p.finVisto) { p.finVisto = true; out.push({ t: 'final' }); }
    }
    return out;
  }
  private desbloqueos(antes: number, ahora: number): Aviso[] {
    const out: Aviso[] = [];
    const cruza = (n: number) => antes < n && ahora >= n;
    P.abre.forEach((n, i) => { if (i && cruza(n)) out.push({ t: 'desbloqueo', texto: i === 5 ? 'Foco mayor' : `Foco ${i}` }); });
    for (const f of FORMAS) if (FORMA[f].abre && cruza(FORMA[f].abre)) out.push({ t: 'desbloqueo', texto: `Forma ${FORMA[f].nombre}` });
    for (const e of ELEMENTOS) if (ELEMENTO[e].abre && cruza(ELEMENTO[e].abre)) out.push({ t: 'desbloqueo', texto: `Elemento ${ELEMENTO[e].nombre}` });
    for (const j of JURAMENTOS) if (cruza(j.abre)) out.push({ t: 'desbloqueo', texto: `Juramento ${j.nombre}` });
    for (const pr of PRUEBAS) if (cruza(pr.abre)) out.push({ t: 'desbloqueo', texto: `Prueba: ${pr.nombre}` });
    return out;
  }

  // ---------- estrella fugaz ----------
  private pasoEstrella(dt: number) {
    if (this.revancha || this.prueba) { this.estrella = null; return; }
    if (!this.estrella) {
      if ((this.proximaEstrella -= dt) > 0) return;
      const lado = this.azar.num() < 0.5 ? -1 : 1, y = this.azar.entre(-170, -40);
      this.estrella = { t: 0, x0: -210 * lado, y0: y, x1: 210 * lado, y1: y + this.azar.entre(30, 120) };
      this.proximaEstrella = this.azar.entre(...C.estrella.cada);
      return;
    }
    const e = this.estrella;
    if ((e.t += dt) >= C.estrella.dura) { this.estrella = null; return; }
    const a = this.apunte, p = this.posEstrella()!;
    if (a && a.queda === Infinity && Math.hypot(a.x - p.x, a.y - p.y) <= C.estrella.radio) {
      const oro = this.oroPorSegundo() * C.estrella.oroSegundos;
      this.c.oro += oro;
      this.estrella = null;
      this.avisos.push({ t: 'estrellaFugaz', oro, x: p.x, y: p.y });
    }
  }
  posEstrella() {
    const e = this.estrella;
    if (!e) return null;
    const k = e.t / C.estrella.dura;
    return { x: e.x0 + (e.x1 - e.x0) * k, y: e.y0 + (e.y1 - e.y0) * k };
  }

  // ---------- Eclipse y Cielo ----------
  medallasTotal() { return Object.values(this.g.permanente.medallas).reduce((a, b) => a + b, 0 as number); }
  esenciaAhora() {
    if (this.prueba) return 0;
    return Math.floor(eco.esencia(this.c.mejor, this.c.segundos) * (1 + 0.01 * this.medallasTotal()));
  }
  private ritmoEclipse() {
    const e = this.esenciaAhora();
    return e ? Math.log(1 + e / (10 + this.g.permanente.esencia.total)) / (this.c.segundos + 60) : 0;
  }
  /** La regla del cartel y del Eclipse automático. */
  conviene(espera = 240) {
    const c = this.g.corrida, r = this.ritmoEclipse();
    if (!r) return false;
    c.pico = Math.max(c.pico, r);
    return c.segundos - c.avance > espera && r < 0.9 * c.pico;
  }
  private eclipseSolo() {
    if (this.prueba || this.revancha) return false;
    const a = this.g.ajustes, conviene = this.conviene(a.minutosEclipse * 60);
    return a.autoEclipse && this.g.permanente.eclipses >= 3 && conviene;
  }
  juramentosDisponibles() { return JURAMENTOS.map((j, i) => ({ ...j, i })).filter((j) => this.record >= j.abre); }
  maximoJuramentos() { return this.record >= DOS_A_LA_VEZ ? 2 : this.record >= JURAMENTOS[0]!.abre ? 1 : 0; }
  /** Nivel en que arranca la próxima corrida. */
  nivelUmbral() { return Math.max(1, Math.floor((this.record * P.umbral[this.g.permanente.cielo.umbral]!) / 10) * 10 + 1); }
  eclipsar(juramentos: number[] = []) {
    const e = this.esenciaAhora();
    if (!e) return false;
    const g = this.g, p = g.permanente, c = g.corrida;
    if (c.trabado > 0 && eco.esJefe(c.nivel) && c.nivel > this.record) p.estudio++;
    p.esencia.saldo += e;
    p.esencia.total += e;
    p.eclipses++;
    g.libro.eclipse = Math.max(g.libro.eclipse, e);
    if (c.mejor >= g.libro.fantasmaNivel) { g.libro.fantasmaNivel = c.mejor; g.fantasma = [...c.marcas]; }
    const L = this.nivelUmbral();
    g.corrida = corridaNueva(L, L > 1 ? 40 * eco.oro(L) * eco.monstruos(L) : 0, juramentos.slice(0, this.maximoJuramentos()));
    if (g.ajustes.autoCompra.estrellas && g.ajustes.autoEclipse) this.comprarEstrellasSolas();
    this.combate = null;
    this.armas = armasNuevas();
    this.espera = 0.8;
    this.avisos.push({ t: 'eclipse', esencia: e });
    return true;
  }
  costoEstrella(r: keyof Guardado['permanente']['cielo']) {
    const i = this.g.permanente.cielo[r];
    if (r === 'polar') return eco.costoPolar(i);
    return i >= P.cielo[r][0] ? Infinity : eco.costoEstrella(r, i);
  }
  comprarEstrella(r: keyof Guardado['permanente']['cielo']) {
    const p = this.g.permanente, costo = this.costoEstrella(r);
    if (costo > p.esencia.saldo) return false;
    p.esencia.saldo -= costo;
    p.cielo[r]++;
    return true;
  }
  private comprarEstrellasSolas() {
    const ramas = Object.keys(this.g.permanente.cielo) as (keyof Guardado['permanente']['cielo'])[];
    for (let i = 0; i < 100; i++) {
      const r = ramas.reduce((a, b) => (this.costoEstrella(b) < this.costoEstrella(a) ? b : a));
      if (!this.comprarEstrella(r)) return;
    }
  }

  // ---------- Grimorio y builds ----------
  escribir(f: Forma, e: Elemento) {
    const h = id(f, e), p = this.g.permanente.hechizos;
    if (!this.paginas() || p[h] !== undefined || !this.formaAbierta(f) || !this.elementoAbierto(e)) return false;
    p[h] = 0;
    // entra en el primer foco repetido
    const vistos = new Set<HechizoId>();
    for (let s = 1; s <= 5; s++) {
      if (!this.abierto(s)) continue;
      const actual = this.hechizoDe(s);
      if (vistos.has(actual) || this.g.equipados[s - 1] === null) { this.equipar(s, h); break; }
      vistos.add(actual);
    }
    return true;
  }
  equipar(slot: number, h: HechizoId) {
    if (this.g.permanente.hechizos[h] === undefined) return false;
    if (this.prueba) {
      // Un solo elemento: cambiar de elemento cambia todos
      if (this.prueba.n === 0 && partes(h)[1] !== partes(this.hechizoDe(1))[1]) this.prueba.equipados = this.prueba.equipados.map(() => h);
      else this.prueba.equipados[slot - 1] = h;
    } else {
      // los focos vacíos siguen mostrando lo mismo que antes
      for (let s = 1; s <= 5; s++) if (this.g.equipados[s - 1] === null && this.abierto(s)) this.g.equipados[s - 1] = this.hechizoDe(s);
      this.g.equipados[slot - 1] = h;
    }
    return true;
  }
  guardarBuild(i: number, nombre: string) {
    this.g.builds[i] = { nombre, hechizos: [1, 2, 3, 4, 5].map((s) => this.hechizoDe(s)), juramentos: [...this.c.juramentos] };
  }
  usarBuild(i: number) {
    const b = this.g.builds[i];
    if (!b || this.prueba) return false;
    this.g.equipados = b.hechizos.map((h) => (h && this.g.permanente.hechizos[h] !== undefined ? h : INICIAL));
    return true;
  }
  private libro(dt: number) {
    const c = this.c, l = this.g.libro;
    if (this.prueba) return;
    if (c.segundos >= 600 && c.segundos - dt < 600) l.subidos10 = Math.max(l.subidos10, c.mejor - c.inicio + 1);
    if (c.segundos >= 1200 && c.segundos - dt < 1200) l.subidos20 = Math.max(l.subidos20, c.mejor - c.inicio + 1);
    const clave = [1, 2, 3, 4, 5].filter((s) => this.abierto(s)).map((s) => this.hechizoDe(s)).sort().join('|');
    if (clave) l.uso[clave] = (l.uso[clave] ?? 0) + dt;
    const claves = Object.keys(l.uso);
    if (claves.length > 20) delete l.uso[claves.reduce((a, b) => (l.uso[b]! < l.uso[a]! ? b : a))];
  }
  /** Segundos de ventaja (positivo) contra la mejor corrida, o null. */
  fantasma(): number | null {
    const c = this.c, f = this.g.fantasma, L = c.mejor;
    if (this.prueba || L < c.inicio || f[L] === undefined || c.marcas[L] === undefined) return null;
    const cero = c.inicio - 1;
    return f[L]! - (f[cero] ?? 0) - c.marcas[L]!;
  }

  // ---------- Revanchas ----------
  jefesVencidos() { return Array.from({ length: Math.floor(Math.min(this.record, 300) / 10) }, (_, i) => (i + 1) * 10); }
  /** Daño que hace el automático a ese jefe en lo que tarda en llegar. */
  private medirAuto(L: number) {
    const reglas = { ...this.soloHechizos(this.reglas(L)), sinPulso: true, estudio: 0 };
    const cb = new Combate({ nivel: L, semilla: 7, rapido: false, duelo: 1e300 }, reglas);
    while (!cb.fin && cb.t < DURA_DUELO) cb.paso(C.paso);
    return Math.max(1, cb.danoJefe);
  }
  empezarRevancha(L: number) {
    if (this.prueba || !this.jefesVencidos().includes(L)) return false;
    this.apunte = null;
    this.revancha = { nivel: L, base: this.medirAuto(L) };
    this.combate = null;
    this.armas = armasNuevas();
    this.espera = 0.5;
    return true;
  }

  // ---------- Pruebas ----------
  empezarPrueba(n: number) {
    const pr = PRUEBAS[n];
    if (!pr || this.record < pr.abre || this.prueba || this.revancha) return false;
    const caos = n === 5;
    const L = caos ? 1 : pr.abre - 50;
    const corrida = corridaNueva(L, caos ? 0 : 200 * eco.oro(L) * eco.monstruos(L));
    let equipados = [1, 2, 3, 4, 5].map((s) => this.hechizoDe(s)) as (HechizoId | null)[];
    if (n === 0) {
      const el = partes(this.hechizoDe(1))[1];
      const delElemento = this.descubiertos().filter((h) => partes(h)[1] === el);
      equipados = equipados.map((h, i) => (h && partes(h)[1] === el ? h : delElemento[i % delElemento.length]!));
    }
    this.prueba = { n, corrida, meta: caos ? 40 : pr.abre - 20, mejoras: [], ofertas: null, equipados };
    this.apunte = null;
    this.combate = null;
    this.armas = armasNuevas();
    this.espera = 0.8;
    return true;
  }
  abandonar() {
    this.prueba = null;
    this.revancha = null;
    this.combate = null;
    this.armas = armasNuevas();
    this.espera = 0.5;
  }
  private terminarNivelPrueba(L: number, gano: boolean): Aviso[] {
    const pr = this.prueba!;
    if (!gano) { const n = pr.n; this.abandonar(); return [{ t: 'prueba', n, gano: false }]; }
    const c = pr.corrida;
    c.mejor = L;
    c.nivel = L + 1;
    if (L >= pr.meta) {
      const n = pr.n;
      this.g.permanente.pruebas[n] = 1;
      this.abandonar();
      return [{ t: 'prueba', n, gano: true }];
    }
    if (pr.n === 5 && L % CAOS === 0) {
      const resto = MEJORAS_CAOS.map((m) => m.id) as MejoraCaos[];
      pr.ofertas = [0, 1, 2].map(() => resto.splice(Math.floor(this.azar.num() * resto.length), 1)[0]!);
    }
    return [];
  }
  elegirMejora(m: MejoraCaos) {
    const pr = this.prueba;
    if (!pr?.ofertas?.includes(m)) return;
    pr.ofertas = null;
    pr.mejoras.push(m);
    const c = pr.corrida;
    if (m === 'niveles') c.focos = c.focos.map((n, i) => (this.abierto(i) ? n + 6 : n));
    if (m === 'bolsa') c.oro += 120 * eco.oro(c.nivel) * eco.monstruos(c.nivel) * this.multOro();
  }

  /** El botón «Avanzar»: reintenta sin esperar. */
  avanzarYa() {
    this.c.trabado = 0;
    this.g.ajustes.autoAvanzar = true;
    this.combate = null;
    this.espera = 0.3;
  }

  // ---------- con el juego cerrado ----------
  offline(segundos: number): { segundos: number; oro: number; parte: number } {
    const v = this.g.permanente.cielo.vigilia / P.cielo.vigilia[0];
    const parte = 0.5 + 0.5 * v;
    const t = Math.max(0, Math.min(segundos, (8 + 16 * v) * 3600));
    const oro = parte * this.oroPorSegundo() * t;
    this.g.corrida.oro += oro;
    return { segundos: t, oro, parte };
  }
}
