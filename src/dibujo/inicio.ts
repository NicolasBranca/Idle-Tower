// H0: el Aprendiz sobre la roca en la Pradera, con la cámara del plan.
import { Application, Assets, Container, Rectangle, Sprite, Texture } from 'pixi.js';
import { CENTRO, RADIO } from '../arte/base.js';
import { ajuste, CAMPO, escala } from '../arte/camara.js';
import { maleza, suelo } from '../arte/suelo.js';
import { aTextura } from './lienzos';

const ruta = (n: string) => `${import.meta.env.BASE_URL}arte/propio/${n}`;

async function tira(nombre: string, ancho: number): Promise<Texture[]> {
  const t = await Assets.load<Texture>(ruta(nombre));
  t.source.scaleMode = 'nearest';
  return Array.from({ length: t.width / ancho }, (_, i) => new Texture({ source: t.source, frame: new Rectangle(i * ancho, 0, ancho, t.height) }));
}

export class CampoInicial {
  private app = new Application();
  private listo = false;
  private muerto = false;

  async montar(el: HTMLElement) {
    const dpr = window.devicePixelRatio || 1;
    await this.app.init({ resizeTo: el, resolution: dpr, autoDensity: true, antialias: false, preference: 'webgl', background: '#245a3b' });
    if (this.muerto) return this.app.destroy(true);
    this.listo = true;
    el.appendChild(this.app.canvas);
    const ancho = el.clientWidth;
    const alto = el.clientHeight;
    const e = escala(0, ancho, alto, dpr);
    const k = (ajuste(ancho, alto) * dpr) / e; // puntos del campo -> píxeles de arte
    const w = Math.ceil((ancho * dpr) / e);
    const h = Math.ceil((alto * dpr) / e);
    const mundo = new Container();
    mundo.scale.set(e / dpr);
    const fondo = new Sprite(aTextura(suelo(w, h, Math.round(w / 2), Math.round(h / 2), 0, 7, Math.round(RADIO[0]! * 1.45), Math.round(CAMPO.arena * k))));
    mundo.addChild(fondo);
    const cx = Math.round(w / 2);
    const cy = Math.round(h / 2);
    const bajos = new Container();
    const altos = new Container();
    for (const a of maleza(w, h, cx, cy, 0, 7, Math.round(CAMPO.arena * k))) {
      const s = Sprite.from(await Assets.load<Texture>(ruta(`${a.tipo}-${a.color}-${a.chico ? 'chico' : 'grande'}.png`)));
      s.texture.source.scaleMode = 'nearest';
      s.position.set(a.x - 60, a.y - 60);
      (a.alto ? altos : bajos).addChild(s);
    }
    const bases = await tira('base-0.png', 260);
    const magos = await tira('mago-0.png', 72);
    const datos = (await (await fetch(ruta('base.json'))).json()) as { alto: number; corrido: number }[];
    const base = new Sprite(bases[0]!);
    base.position.set(cx - CENTRO[0]!, cy - CENTRO[1]!);
    const mago = new Sprite(magos[0]!);
    mago.position.set(cx - 36 + datos[0]!.corrido, cy - 54 - datos[0]!.alto);
    mundo.addChild(bajos, base, mago, altos);
    this.app.stage.addChild(mundo);
    let t = 0;
    this.app.ticker.add((tk) => {
      t += tk.deltaMS / 1000;
      base.texture = bases[Math.floor(t / 0.6) % bases.length]!;
      mago.texture = magos[Math.floor(t / 0.3) % 8]!;
    });
  }

  destruir() {
    this.muerto = true;
    if (this.listo) this.app.destroy(true);
    this.listo = false;
  }
}
