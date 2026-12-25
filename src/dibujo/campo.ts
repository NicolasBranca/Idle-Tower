// El campo en PixiJS: un solo tamaño de píxel, escala entera. Solo escucha a la simulación.
import { Application, Assets, Container, Graphics, Rectangle, Sprite, Text, Texture } from 'pixi.js';
import { CENTRO, RADIO } from '../arte/base.js';
import { aCampo, ajuste, APARIENCIA, CAMPO, escala } from '../arte/camara.js';
import { maleza, suelo } from '../arte/suelo.js';
import { C } from '../datos/balance';
import { partes, type Elemento, type HechizoId } from '../datos/hechizos';
import { zonaDe } from '../datos/monstruos';
import { SECRETOS } from '../datos/secretos';
import type { Monstruo, Zona } from '../sim/combate';
import type { Aviso, Juego } from '../sim/partida';
import { abreviar } from '../ui/numeros';
import * as H from './hechizos';
import { aCanvas } from './lienzos';
import { color as colorPix, Pix } from './pixel';

const ruta = (n: string) => `${import.meta.env.BASE_URL}arte/${n}`;
const TINTE: Record<Elemento, number> = { fuego: 0xffa070, hielo: 0x8fd0ff, rayo: 0xb8ccff, tierra: 0xd8b088, luz: 0xfff09a, sombra: 0xc88cff };
const HEX = (s: string) => parseInt(s.slice(1), 16);

function nitida(t: Texture) { t.source.scaleMode = 'nearest'; return t; }
function textura(c: HTMLCanvasElement) { return nitida(Texture.from(c, true)); }
const recorte = (t: Texture, x: number, y: number, w: number, h: number) => new Texture({ source: t.source, frame: new Rectangle(x, y, w, h) });

interface DatosSprite { cuadros: [number, number, number, number][]; anim: { caminar: number[]; golpe: number[]; ataque: number[] }; ax: number; ay: number; pie: number }
interface Atlas { sprites: Record<string, DatosSprite>; tex: Record<string, Texture[]>; blanco: Record<string, Texture[]> }
interface Bicho { cont: Container; sombra: Sprite; img: Sprite; barra: Graphics; marca: Graphics; vivo: boolean; vista: number; fase: number }
interface Efecto { n: Container; t: number; dura: number; paso: (k: number, t: number) => void }
interface Ajustes { sacudida: number; numeros: 'si' | 'no' | 'perfectos'; destellos: boolean }

export class Campo {
  private app = new Application();
  private listo = false;
  private muerto = false;
  private mundo = new Container();
  private capa = {
    fondo: new Container(), piso: new Container(), bajos: new Container(), base: new Container(), bichos: new Container(),
    copas: new Container(), colosos: new Container(), fx: new Container(),
  };
  private textos = new Container();
  private borde = new Graphics();
  private destello = new Graphics();
  private mira = new Graphics();
  private dpr = 1;
  private ancho = 390;
  private alto = 440;
  private e = 5; // píxeles de pantalla por píxel de arte
  private k = 0.6; // píxeles de arte por punto del campo
  private cx = 0;
  private cy = 0;
  private forma = -1;
  private firma = '';
  private atlas: (Atlas | null)[] = Array(10).fill(null);
  private cargando = new Set<number>();
  private bases: Texture[][] = [];
  private magos: Texture[][] = [];
  private datosBase: { alto: number; corrido: number }[] = [];
  private base = new Sprite();
  private mago = new Sprite();
  private mascara = new Graphics();
  private bichos = new Map<number, Bicho>();
  private libres: Bicho[] = [];
  private zonasVistas = new Map<Zona, Sprite>();
  private guardianes = new Map<object, Sprite>();
  private efectos: Efecto[] = [];
  private cache = new Map<string, Texture>();
  private numeros: { t: Text; vida: number; x: number; y: number }[] = [];
  private particulas: { s: Sprite; vx: number; vy: number; vida: number }[] = [];
  private t = 0;
  private lanzaT = 9;
  private sacude = 0;
  private bordeT = 0;
  private flash = 0;
  private cambio = 0; // animación de base y cámara
  private eAntes = 5;
  private estrella: Sprite | null = null;
  pausaImpacto = 0;
  private ultimaPausa = 0;
  private nombradas: number[] = [];
  ajustes: Ajustes = { sacudida: 1, numeros: 'si', destellos: true };
  alCambiarForma: () => void = () => {};

  async montar(el: HTMLElement) {
    this.dpr = window.devicePixelRatio || 1;
    await this.app.init({ resizeTo: el, resolution: this.dpr, autoDensity: true, antialias: false, preference: 'webgl', background: '#1a1c2c', autoStart: false });
    if (this.muerto) return this.app.destroy(true);
    el.appendChild(this.app.canvas);
    await Promise.all([
      H.cargarFx(import.meta.env.BASE_URL),
      document.fonts.load('16px Silkscreen'), document.fonts.load('20px "Jersey 10"'),
      (async () => {
        for (let f = 0; f < 11; f++) {
          const t = nitida(await Assets.load<Texture>(ruta(`propio/base-${f}.png`)));
          this.bases[f] = [0, 1, 2, 3].map((i) => recorte(t, i * 260, 0, 260, 260));
        }
        for (let r = 0; r < 6; r++) {
          const t = nitida(await Assets.load<Texture>(ruta(`propio/mago-${r}.png`)));
          this.magos[r] = Array.from({ length: 10 }, (_, i) => recorte(t, i * 72, 0, 72, 72));
        }
        this.datosBase = await (await fetch(ruta('propio/base.json'))).json();
      })(),
    ]);
    const c = this.capa;
    c.bichos.sortableChildren = true;
    c.colosos.sortableChildren = true;
    c.base.addChild(this.base, this.mago);
    this.mundo.addChild(c.fondo, c.piso, c.bajos, c.base, c.bichos, c.copas, c.colosos, c.fx, this.mira);
    this.app.stage.addChild(this.mundo, this.destello, this.borde, this.textos);
    this.listo = true;
  }

  destruir() {
    this.muerto = true;
    if (this.listo) this.app.destroy(true, { children: true });
    this.listo = false;
  }

  /** De un toque (en puntos de pantalla dentro del campo) a puntos de la simulación. */
  aSim(x: number, y: number) { return aCampo(x, y, this.ancho, this.alto) as { x: number; y: number }; }

  private async cargarZona(z: number) {
    if (this.atlas[z] || this.cargando.has(z)) return;
    this.cargando.add(z);
    const [img, sprites] = await Promise.all([
      Assets.load<Texture>(ruta(`monstruos/zona-${z}.png`)),
      fetch(ruta(`monstruos/zona-${z}.json`)).then((r) => r.json() as Promise<Record<string, DatosSprite>>),
    ]);
    nitida(img);
    // copia en blanco para el destello del golpe
    const c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const ctx = c.getContext('2d')!;
    ctx.drawImage(img.source.resource as CanvasImageSource, 0, 0);
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, c.width, c.height);
    const b = textura(c);
    const tex: Atlas['tex'] = {}, blanco: Atlas['blanco'] = {};
    for (const [n, d] of Object.entries(sprites)) {
      tex[n] = d.cuadros.map((q) => recorte(img, ...q));
      blanco[n] = d.cuadros.map((q) => recorte(b, ...q));
    }
    this.atlas[z] = { sprites, tex, blanco };
  }

  private async armarSuelo(zona: number, forma: number) {
    const w = Math.ceil((this.ancho * this.dpr) / this.e), h = Math.ceil((this.alto * this.dpr) / this.e);
    this.cx = Math.round(w / 2);
    this.cy = Math.round(h / 2);
    const { cx, cy } = this;
    const radio = Math.round(Math.min(RADIO[forma]! * 1.45, CAMPO.contacto * this.k));
    const arena = Math.round(CAMPO.arena * this.k);
    const margen = 16; // para que la sacudida no muestre el borde
    const fondo = new Sprite(textura(aCanvas(suelo(w + margen * 2, h + margen * 2, cx + margen, cy + margen, zona, 7 + zona, radio, arena))));
    fondo.position.set(-margen, -margen);
    const bajos: Sprite[] = [], copas: Sprite[] = [];
    for (const a of maleza(w, h, cx, cy, zona, 7 + zona, arena)) {
      const t = nitida(await Assets.load<Texture>(ruta(`propio/${a.tipo}-${a.color}-${a.chico ? 'chico' : 'grande'}.png`)));
      const s = new Sprite(t);
      s.position.set(a.x - 60, a.y - 60);
      (a.alto ? copas : bajos).push(s);
    }
    for (const [c, l] of [[this.capa.fondo, [fondo]], [this.capa.bajos, bajos], [this.capa.copas, copas]] as const) {
      for (const viejo of c.removeChildren()) { if (c === this.capa.fondo) viejo.destroy({ texture: true, textureSource: true }); else viejo.destroy(); }
      if (l.length) c.addChild(...l);
    }
    const d = this.datosBase[forma]!;
    this.base.position.set(cx - CENTRO[0]!, cy - CENTRO[1]!);
    this.mago.position.set(cx - 36 + d.corrido, cy - 54 - d.alto);
  }

  private medir(forma: number) {
    this.ancho = this.app.screen.width;
    this.alto = this.app.screen.height;
    this.e = escala(forma, this.ancho, this.alto, this.dpr);
    this.k = (ajuste(this.ancho, this.alto) * this.dpr) / this.e;
  }
  private X(x: number) { return this.cx + x * this.k; }
  private Y(y: number) { return this.cy + y * this.k; }
  /** De píxeles de arte a puntos de pantalla (para los textos). */
  private pantalla(x: number, y: number) { const s = this.mundo.scale.x; return { x: this.mundo.x + x * s, y: this.mundo.y + y * s }; }

  private tex(clave: string, crear: () => Pix): Texture {
    let t = this.cache.get(clave);
    if (!t) {
      t = textura(crear().canvas());
      this.cache.set(clave, t);
      if (this.cache.size > 260) { // se descartan los más viejos
        const [k, v] = this.cache.entries().next().value!;
        this.cache.delete(k);
        setTimeout(() => v.destroy(true), 2000);
      }
    }
    return t;
  }

  private radioOrbe(rango: number, mayor: boolean) { return Math.max(5, Math.round([9, 16, 23, 34][rango]! * (mayor ? 1.6 : 1) * this.k)); }

  private efecto(n: Container, dura: number, paso: Efecto['paso'], capa: Container = this.capa.fx) {
    if (this.efectos.length > 70) { n.destroy(); return; }
    capa.addChild(n);
    paso(0, 0);
    this.efectos.push({ n, t: 0, dura, paso });
  }

  private chispas(x: number, y: number, col: number, n: number, vel = 40) {
    for (let i = 0; i < n && this.particulas.length < 150; i++) {
      const s = new Sprite(Texture.WHITE);
      s.width = s.height = i % 3 ? 2 : 3;
      s.tint = col;
      s.position.set(x, y);
      this.capa.fx.addChild(s);
      const a = Math.random() * Math.PI * 2, v = vel * (0.4 + Math.random());
      this.particulas.push({ s, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 20, vida: 0.35 + Math.random() * 0.25 });
    }
  }

  private numero(x: number, y: number, texto: string, tipo: 'auto' | 'mano' | 'perfecto' | 'oro' | 'nombre') {
    if (this.numeros.length >= 12) {
      if (tipo === 'auto' || tipo === 'oro') return;
      this.numeros.shift()!.t.destroy();
    }
    const grande = tipo === 'perfecto' || tipo === 'nombre';
    const t = new Text({
      text: texto,
      style: {
        fontFamily: grande ? 'Jersey 10' : 'Silkscreen', fontSize: grande ? 24 : tipo === 'auto' ? 10 : 13,
        fill: tipo === 'perfecto' || tipo === 'oro' ? 0xffd766 : tipo === 'nombre' ? 0x73eff7 : tipo === 'auto' ? 0xd8dcf0 : 0xffffff,
        stroke: { color: 0x0d0b1a, width: grande ? 4 : 3 },
      },
    });
    t.anchor.set(0.5);
    if (tipo === 'auto') t.alpha = 0.75;
    this.textos.addChild(t);
    this.numeros.push({ t, vida: tipo === 'nombre' ? 1.3 : grande ? 0.9 : 0.6, x, y });
  }

  private lanzamiento(a: Extract<Aviso, { t: 'lanzamiento' }>) {
    const origen = { x: this.mago.x + 36, y: this.mago.y + 36 };
    const x = this.X(a.x), y = this.Y(a.y), alfa = a.perfecto ? 1 : 0.72;
    this.lanzaT = 0;
    if (!a.hechizo) {
      const s = new Sprite(this.tex('baculo', () => {
        const p = new Pix(9, 9);
        p.elipse(4, 4, 4, 4, colorPix('#ffc94d', 120)); p.elipse(4, 4, 2.4, 2.4, colorPix('#fff3b8')); p.punto(4, 4, colorPix('#ffffff'));
        return p;
      }));
      s.anchor.set(0.5);
      this.efecto(s, 0.11, (k) => s.position.set(origen.x + (x - origen.x) * k, origen.y + (y - origen.y) * k));
      return;
    }
    const [forma, el] = partes(a.hechizo);
    const r = a.rango, R = Math.max(8, Math.round(a.r * this.k));
    if (forma === 'orbe') {
      const radio = this.radioOrbe(r, a.mayor);
      const cuadros = [0, 1, 2, 3].map((f) => this.tex(`orbe|${el}|${r}|${radio}|${f}`, () => H.orbe(el, r, radio, f)));
      const s = new Sprite(cuadros[0]!);
      s.anchor.set(0.6, 0.5);
      s.alpha = alfa;
      const ang = Math.atan2(y - origen.y, x - origen.x);
      s.rotation = ang;
      this.efecto(s, 0.2, (k, t) => {
        s.texture = cuadros[Math.floor(t * 20) % 4]!;
        s.position.set(Math.round(origen.x + (x - origen.x) * k), Math.round(origen.y + (y - origen.y) * k));
        if (k >= 1) this.estallido(x, y, el, radio * 1.3, alfa);
      });
    } else if (forma === 'haz') {
      const medio = Math.max(3, Math.round(a.r * this.k));
      const desde = { x: this.cx, y: this.cy };
      const largo = Math.round(C.alcanceVision * this.k);
      const cuadros = [0, 1, 2, 3].map((f) => this.tex(`haz|${el}|${r}|${medio}|${largo}|${f}`, () => H.haz(el, r, largo, medio, f)));
      const s = new Sprite(cuadros[0]!);
      s.anchor.set(0, 0.5);
      s.position.set(desde.x, desde.y);
      s.rotation = Math.atan2(y - desde.y, x - desde.x);
      this.efecto(s, 0.38, (k, t) => { s.texture = cuadros[Math.floor(t * 18) % 4]!; s.alpha = alfa * (k > 0.7 ? (1 - k) / 0.3 : 1); });
    } else if (forma === 'nova') {
      const cuadros = [0, 1, 2, 3].map((f) => this.tex(`nova|${el}|${r}|${R}|${f}`, () => H.nova(el, r, R, f)));
      const s = new Sprite(cuadros[0]!);
      s.anchor.set(0.5);
      s.position.set(Math.round(x), Math.round(y));
      this.efecto(s, 0.55, (k, t) => { s.texture = cuadros[Math.floor(t * 10) % 4]!; s.alpha = alfa * (k < 0.12 ? k / 0.12 : k > 0.6 ? (1 - k) / 0.4 : 1); });
    }
    if (a.perfecto) {
      const aro = new Graphics().circle(0, 0, R + 4).stroke({ width: 2, color: 0xffd766 });
      aro.position.set(x, y);
      this.efecto(aro, 0.35, (k) => { aro.scale.set(1 + k * 0.25); aro.alpha = 1 - k; });
    }
  }

  private estallido(x: number, y: number, el: Elemento, radio: number, alfa = 0.8) {
    const R = Math.max(6, Math.round(radio));
    const s = new Sprite(this.tex(`boom|${el}|${R}`, () => H.nova(el, 0, R, 0)));
    s.anchor.set(0.5);
    s.position.set(Math.round(x), Math.round(y));
    this.efecto(s, 0.28, (k) => { s.alpha = alfa * (1 - k); });
    this.chispas(x, y, HEX(H.PALETA[el].cols[0]!), 4);
  }

  private aviso(a: Aviso) {
    switch (a.t) {
      case 'lanzamiento': this.lanzamiento(a); break;
      case 'golpe': {
        if (this.ajustes.numeros === 'no' || (this.ajustes.numeros === 'perfectos' && !a.perfecto)) break;
        if (a.auto && !a.perfecto && Math.random() > 0.3) break;
        const p = { x: this.X(a.x) + (Math.random() - 0.5) * 8, y: this.Y(a.y) - 12 };
        this.numero(p.x, p.y, abreviar(a.dano), a.perfecto ? 'perfecto' : a.auto ? 'auto' : 'mano');
        break;
      }
      case 'perfecto':
        this.sacude = 0.15;
        if (this.t - this.ultimaPausa > 0.5) { this.pausaImpacto = 0.04; this.ultimaPausa = this.t; }
        this.numero(this.cx, this.cy - 70 * this.k - 20, '¡PERFECTO!', 'perfecto');
        break;
      case 'muerte': {
        const col = a.el ? HEX(H.PALETA[a.el].cols[0]!) : 0xffffff;
        this.chispas(this.X(a.x), this.Y(a.y), col, a.jefe ? 40 : 6, a.jefe ? 90 : 40);
        if (a.jefe) {
          if (this.t - this.ultimaPausa > 0.5) { this.pausaImpacto = 0.1; this.ultimaPausa = this.t; }
          this.sacude = 0.25;
          if (this.ajustes.destellos) this.flash = 0.25;
          this.numero(this.X(a.x), this.Y(a.y), '+' + abreviar(a.oro), 'oro');
        }
        break;
      }
      case 'explosion': this.estallido(this.X(a.x), this.Y(a.y), a.el, a.r * this.k, 0.6); break;
      case 'salto': {
        const g = new Graphics();
        const x0 = this.X(a.x), y0 = this.Y(a.y), x1 = this.X(a.x2), y1 = this.Y(a.y2);
        g.moveTo(x0, y0);
        for (let i = 1; i < 4; i++) g.lineTo(x0 + ((x1 - x0) * i) / 4 + (Math.random() - 0.5) * 8, y0 + ((y1 - y0) * i) / 4 + (Math.random() - 0.5) * 8);
        g.lineTo(x1, y1).stroke({ width: 2, color: HEX(H.PALETA[a.el].cols[0]!) });
        this.efecto(g, 0.14, (k) => { g.alpha = 1 - k * 0.6; });
        break;
      }
      case 'reaccion':
        // el nombre no se repite mientras todavía se está leyendo
        if (this.t - (this.nombradas[a.idx] ?? -9) < 1.2) break;
        this.nombradas[a.idx] = this.t;
        this.numero(this.X(a.x), this.Y(a.y) - 18, SECRETOS.reacciones[a.idx]!.nombre, 'nombre');
        break;
      case 'base': this.bordeT = 0.25; if (this.sacude < 0.05) this.sacude = 0.05; break;
      case 'aviso': {
        const R = a.r * this.k + 6;
        const g = new Graphics().circle(0, 0, R).stroke({ width: 2, color: 0xff5060 });
        const lleno = new Graphics().circle(0, 0, R).fill({ color: 0xff5060, alpha: 0.25 });
        const n = new Container();
        n.addChild(lleno, g);
        n.position.set(this.X(a.x), this.Y(a.y));
        this.efecto(n, 1, (k) => lleno.scale.set(Math.max(0.01, k)), this.capa.piso);
        this.numero(this.X(a.x), this.Y(a.y) - R, '¡!', 'perfecto');
        break;
      }
      case 'cortado': this.numero(this.X(a.x), this.Y(a.y) - 24, '¡Cortado!', 'nombre'); break;
      case 'estrellaFugaz': this.chispas(this.X(a.x), this.Y(a.y), 0xffd766, 40, 100); this.numero(this.X(a.x), this.Y(a.y), '+' + abreviar(a.oro), 'perfecto'); break;
    }
  }

  private nuevoBicho(): Bicho {
    const cont = new Container(), sombra = new Sprite(), img = new Sprite(), barra = new Graphics(), marca = new Graphics();
    cont.addChild(sombra, img, barra, marca);
    return { cont, sombra, img, barra, marca, vivo: true, vista: -1, fase: Math.random() * 9 };
  }

  private bicho(m: Monstruo, zona: number) {
    const at = this.atlas[zona];
    if (!at) return;
    const d = at.sprites[m.esp.clave];
    if (!d) return;
    let b = this.bichos.get(m.id);
    if (!b) {
      b = this.libres.pop() ?? this.nuevoBicho();
      this.bichos.set(m.id, b);
      (m.esp.edad === 'coloso' && m.jefe ? this.capa.colosos : this.capa.bichos).addChild(b.cont);
      const sw = Math.max(8, Math.round(d.cuadros[0]![2] * 0.55));
      b.sombra.texture = this.tex(`sombra|${sw}`, () => { const p = new Pix(sw, Math.max(4, Math.round(sw * 0.3))); p.elipse((p.w - 1) / 2, (p.h - 1) / 2, p.w / 2, p.h / 2, colorPix('#000000', 70)); return p; });
      b.sombra.anchor.set(0.5);
      b.barra.clear(); b.marca.clear();
      if (m.jefe) { // corona y aura
        const y = -d.ay - 9;
        b.marca.poly([-9, y, -9, y - 9, -4, y - 4, 0, y - 11, 4, y - 4, 9, y - 9, 9, y]).fill(0xffc94d).stroke({ width: 1, color: 0x0d0b1a });
      }
    }
    b.vivo = true;
    const flota = m.esp.criatura === 'yeti' || m.esp.criatura === 'pulpo';
    const anim = m.golpeado > 0 ? d.anim.golpe : m.atacando ? d.anim.ataque : d.anim.caminar;
    const vel = m.aturdido > 0 ? 0 : m.estado?.el === 'hielo' ? 0.6 : 1;
    b.fase += this.dt * vel;
    const i = anim[Math.floor(b.fase / 0.12) % anim.length]!;
    const blanco = m.golpeado > 0.04 && this.ajustes.destellos;
    b.img.texture = (blanco ? at.blanco : at.tex)[m.esp.clave]![i]!;
    const izq = m.x <= 0; // a la izquierda mira a la derecha
    b.img.anchor.set(0);
    b.img.scale.x = izq ? 1 : -1;
    let dy = 0, dx = 0;
    if (flota) {
      dy = Math.round(Math.sin(b.fase * 4) * 3);
      if (m.atacando) { const s = Math.max(0, Math.sin(b.fase * 6)); dy -= Math.round(s * 8); dx = Math.round(s * 6 * (izq ? 1 : -1)); }
    }
    b.img.position.set((izq ? -d.ax : d.ax) + dx, -d.ay + dy);
    b.img.tint = m.estado ? TINTE[m.estado.el] : m.furioso ? 0xff9090 : 0xffffff;
    b.sombra.position.set(0, d.pie - d.ay);
    const x = Math.round(this.X(m.x)), y = Math.round(this.Y(m.y));
    b.cont.position.set(x, y);
    b.cont.zIndex = y;
    b.cont.alpha = Math.min(1, m.nacido / 0.2) * (m.rasgo === 'etereo' && !m.atacando ? 0.65 : 1);
    const vida = Math.max(0, m.vida / m.max);
    if (Math.abs(vida - b.vista) > 0.02 || m.escudo > 0 || vida !== b.vista) {
      b.vista = vida;
      b.barra.clear();
      if (vida < 0.995 || m.jefe) {
        const w = m.jefe ? 44 : Math.max(16, Math.round(d.cuadros[0]![2] * 0.45)), yb = -d.ay - 5;
        b.barra.rect(-w / 2 - 1, yb - 1, w + 2, 5).fill(0x0d0b1a).rect(-w / 2, yb, Math.ceil(w * vida), 3).fill(m.escudo > 0 ? 0x73eff7 : 0xe0526a);
        if (m.blindado) b.barra.rect(-w / 2 - 6, yb - 2, 4, 6).fill(0x9db1ce);
      }
      if (m.escudo > 0) b.barra.circle(0, 0, d.cuadros[0]![2] * 0.55).stroke({ width: 2, color: 0x73eff7, alpha: 0.7 });
    }
  }

  private dt = 0;

  /** Un cuadro de dibujo. */
  dibujar(juego: Juego, avisos: Aviso[], dt: number) {
    if (!this.listo) return;
    this.dt = dt;
    this.t += dt;
    const forma = juego.forma;
    const zona = zonaDe(juego.combate ? juego.nivelEnPelea : juego.nivelAJugar());
    void this.cargarZona(zona);
    if (zona < 9 && juego.c.nivel % 30 > 24) void this.cargarZona(zona + 1);
    const firma = `${zona}|${forma}|${this.app.screen.width}x${this.app.screen.height}`;
    if (firma !== this.firma) {
      const antes = this.e, formaAntes = this.forma, mismaPantalla = this.firma.endsWith(`|${this.app.screen.width}x${this.app.screen.height}`);
      this.firma = firma;
      this.medir(forma);
      if (formaAntes >= 0 && forma > formaAntes && mismaPantalla) { this.cambio = 1.5; this.eAntes = antes; this.alCambiarForma(); }
      this.forma = forma;
      for (const e of this.efectos) e.n.destroy();
      this.efectos = [];
      for (const s of this.zonasVistas.values()) s.destroy();
      this.zonasVistas.clear();
      void this.armarSuelo(zona, forma);
    }
    // cámara: se aleja en 1,5 s y termina en la escala entera
    let s = this.e / this.dpr;
    if (this.cambio > 0) {
      this.cambio = Math.max(0, this.cambio - dt);
      const k = 1 - this.cambio / 1.5, q = k * k * (3 - 2 * k);
      s = (this.eAntes + (this.e - this.eAntes) * q) / this.dpr;
      // la torre se arma por anillos, de afuera hacia adentro
      this.mascara.clear();
      if (this.cambio > 0) {
        this.mascara.circle(this.cx, this.cy, 150).fill(0xffffff).circle(this.cx, this.cy, Math.max(0, 140 * (1 - q * 1.15))).cut();
        if (!this.mascara.parent) this.capa.base.addChild(this.mascara);
        this.base.mask = this.mascara;
      } else { this.base.mask = null; this.mascara.removeFromParent(); }
    }
    this.mundo.scale.set(s);
    let ox = (this.ancho - ((this.ancho * this.dpr) / this.e) * s) / 2, oy = (this.alto - ((this.alto * this.dpr) / this.e) * s) / 2;
    ox += this.ancho / 2 - (this.cx * s + ox);
    oy += this.alto / 2 - (this.cy * s + oy);
    if (this.sacude > 0) {
      this.sacude -= dt;
      const q = 4 * this.ajustes.sacudida;
      ox += (Math.random() - 0.5) * q * 2; oy += (Math.random() - 0.5) * q * 2;
    }
    this.mundo.position.set(Math.round(ox * this.dpr) / this.dpr, Math.round(oy * this.dpr) / this.dpr);

    this.base.texture = this.bases[forma]![Math.floor(this.t / 0.6) % 4]!;
    this.lanzaT += dt;
    const ap = APARIENCIA[forma]!;
    this.mago.texture = this.magos[ap]![this.lanzaT < 0.12 ? 8 : this.lanzaT < 0.24 ? 9 : Math.floor(this.t / 0.3) % 8]!;

    for (const a of avisos) this.aviso(a);

    const cb = juego.combate;
    for (const b of this.bichos.values()) b.vivo = false;
    if (cb) for (const m of cb.mons) this.bicho(m, zonaDe(cb.nivel));
    for (const [id, b] of this.bichos) if (!b.vivo) { b.cont.removeFromParent(); b.vista = -1; this.libres.push(b); this.bichos.delete(id); }

    this.zonasYGuardianes(juego);
    this.miraYEstrella(juego);

    for (const e of this.efectos) {
      e.t += dt;
      e.paso(Math.min(1, e.t / e.dura), e.t);
      if (e.t >= e.dura) e.n.destroy();
    }
    this.efectos = this.efectos.filter((e) => e.t < e.dura);
    for (const p of this.particulas) {
      p.vida -= dt; p.vy += 90 * dt; p.s.x += p.vx * dt; p.s.y += p.vy * dt;
      if (p.vida <= 0) p.s.destroy();
    }
    this.particulas = this.particulas.filter((p) => p.vida > 0);
    for (const n of this.numeros) {
      n.vida -= dt;
      n.y -= dt * 18;
      const q = this.pantalla(n.x, n.y);
      n.t.position.set(Math.max(n.t.width / 2, Math.min(this.ancho - n.t.width / 2, Math.round(q.x))), Math.max(10, Math.round(q.y)));
      if (n.vida < 0.2) n.t.alpha = Math.max(0, n.vida * 5);
      if (n.vida <= 0) n.t.destroy();
    }
    this.numeros = this.numeros.filter((n) => n.vida > 0);

    this.borde.clear();
    if (this.bordeT > 0) {
      this.bordeT -= dt;
      this.borde.rect(5, 5, this.ancho - 10, this.alto - 10).stroke({ width: 10, color: 0x0d0b1a, alpha: Math.max(0, this.bordeT * 2) });
    }
    this.destello.clear();
    if (this.flash > 0) {
      this.flash -= dt;
      this.destello.rect(0, 0, this.ancho, this.alto).fill({ color: 0xffffff, alpha: Math.max(0, this.flash) * 0.9 });
    }
    this.app.render();
  }

  private zonasYGuardianes(juego: Juego) {
    const cb = juego.combate;
    const vivas = new Set<Zona>(cb?.zonas ?? []);
    for (const z of vivas) {
      let s = this.zonasVistas.get(z);
      const R = Math.max(5, Math.round(z.r * this.k)), f = Math.floor(this.t * 7) % 4;
      const tex = z.tipo === 'huella'
        ? this.tex(`huella|${z.el}|${z.rango}|${R}|${f}`, () => H.huella(z.el, z.rango, R, f))
        : this.tex(`${z.tipo}|${z.el}|${R}|${f}`, () => {
          const p = new Pix(R * 2 + 2, R * 2 + 2), c = p.w / 2, col = z.tipo === 'nube' ? '#d8e4f4' : H.PALETA[z.el].cols[1]!;
          p.elipse(c, c, R, R, colorPix(col, 70));
          for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + f * 0.4; p.elipse(c + R * 0.55 * Math.cos(a), c + R * 0.55 * Math.sin(a), R * 0.28, R * 0.24, colorPix(col, 90)); }
          p.aro(c, c, R, colorPix(col, 160), 1, 1, 10, f / 4);
          return p;
        });
      if (!s) {
        s = new Sprite(tex);
        s.anchor.set(0.5);
        s.position.set(Math.round(this.X(z.x)), Math.round(this.Y(z.y)));
        this.capa.piso.addChild(s);
        this.zonasVistas.set(z, s);
      }
      s.texture = tex;
      s.alpha = Math.min(1, z.t * 2, (z.dura - z.t) * 6 + 0.2) * 0.9;
    }
    for (const [z, s] of this.zonasVistas) if (!vivas.has(z)) { s.destroy(); this.zonasVistas.delete(z); }

    const gs = new Set<object>(cb?.guardianes ?? []);
    for (const g of cb?.guardianes ?? []) {
      let s = this.guardianes.get(g);
      const R = Math.max(8, Math.round(g.reach * this.k)), f = Math.floor(this.t * 8) % 4, [, el] = partes(g.hechizo as HechizoId);
      const tex = this.tex(`guardian|${el}|${g.rango}|${R}|${f}`, () => H.guardian(el, g.rango, R, f));
      if (!s) {
        s = new Sprite(tex);
        s.anchor.set(0.5);
        this.capa.fx.addChild(s);
        this.guardianes.set(g, s);
      }
      const p = cb!.posGuardian(g);
      s.texture = tex;
      s.position.set(Math.round(this.X(p.x)), Math.round(this.Y(p.y)));
      s.alpha = Math.min(0.9, g.t, (g.dura - g.t) * 4 + 0.2);
    }
    for (const [g, s] of this.guardianes) if (!gs.has(g)) { s.destroy(); this.guardianes.delete(g); }
  }

  private miraYEstrella(juego: Juego) {
    this.mira.clear();
    const a = juego.mira();
    if (a) {
      const x = Math.round(this.X(a.x)), y = Math.round(this.Y(a.y)), alfa = a.queda === Infinity ? 1 : Math.min(1, a.queda / 2);
      this.mira.circle(x, y, 9).stroke({ width: 4, color: 0x0d0b1a, alpha: alfa }).circle(x, y, 9).stroke({ width: 2, color: 0xffd766, alpha: alfa });
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) this.mira.rect(x + dx! * 11 - 2, y + dy! * 11 - 2, 4, 4).fill({ color: 0xffd766, alpha: alfa });
    }
    const p = juego.posEstrella();
    if (!p) { this.estrella?.destroy(); this.estrella = null; return; }
    if (!this.estrella) {
      this.estrella = new Sprite(this.tex('estrella', () => H.nucleo('luz', 26, 0)));
      this.estrella.anchor.set(0.5);
      this.capa.fx.addChild(this.estrella);
    }
    this.estrella.position.set(Math.round(this.X(p.x)), Math.round(this.Y(p.y)));
    if (Math.random() < 0.6) this.chispas(this.X(p.x), this.Y(p.y), 0xfff3b8, 1, 12);
  }
}
