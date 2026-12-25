// Todo por Web Audio, para no cortar la música que se esté escuchando. Arranca con el primer toque.
const ruta = (n: string) => `${import.meta.env.BASE_URL}arte/${n}.mp3`;
const TEMA = [0, 1, 2, 3, 4, 5, 2, 3, 4, 5]; // qué tema va en cada zona

export class Sonido {
  private ctx: AudioContext | null = null;
  private buffers = new Map<string, Promise<AudioBuffer | null>>();
  private voces = 0;
  private ultimo = new Map<string, number>();
  private musica: { src: AudioBufferSourceNode; gan: GainNode; n: number } | null = null;
  private pedida = -1;
  efectos = true;
  conMusica = true;

  /** Hay que llamarlo desde un toque: iOS no deja sonar antes. */
  despertar() {
    if (!this.ctx) {
      const nav = navigator as Navigator & { audioSession?: { type: string } };
      if (nav.audioSession) nav.audioSession.type = 'ambient'; // respeta el silencio y mezcla con otra música
      this.ctx = new AudioContext();
    }
    if (this.ctx.state !== 'running') void this.ctx.resume();
  }
  pausar() { void this.ctx?.suspend(); }

  private cargar(n: string) {
    let b = this.buffers.get(n);
    if (!b) {
      b = fetch(ruta(n)).then((r) => r.arrayBuffer()).then((a) => this.ctx!.decodeAudioData(a)).catch(() => null);
      this.buffers.set(n, b);
    }
    return b;
  }

  tocar(nombre: string, { vol = 0.5, tono = 1, cada = 0.06 } = {}) {
    const ctx = this.ctx;
    if (!ctx || !this.efectos || ctx.state !== 'running' || this.voces >= 8) return;
    const ahora = ctx.currentTime;
    if (ahora - (this.ultimo.get(nombre) ?? -9) < cada) return;
    this.ultimo.set(nombre, ahora);
    void this.cargar(`sonido/${nombre}`).then((buf) => {
      if (!buf || this.voces >= 8) return;
      const src = ctx.createBufferSource(), g = ctx.createGain();
      src.buffer = buf;
      src.playbackRate.value = tono;
      g.gain.value = vol;
      src.connect(g).connect(ctx.destination);
      this.voces++;
      src.onended = () => this.voces--;
      src.start();
    });
  }

  ambientar(zona: number) {
    const ctx = this.ctx;
    const n = this.conMusica ? TEMA[zona]! : -1;
    if (!ctx || n === this.pedida) return;
    this.pedida = n;
    const vieja = this.musica;
    this.musica = null;
    if (vieja) {
      vieja.gan.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
      vieja.src.stop(ctx.currentTime + 1.1);
    }
    if (n < 0) return;
    void this.cargar(`musica/${n}`).then((buf) => {
      if (!buf || this.pedida !== n || this.musica) return;
      const src = ctx.createBufferSource(), gan = ctx.createGain();
      src.buffer = buf;
      src.loop = true;
      gan.gain.value = 0;
      gan.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 2);
      src.connect(gan).connect(ctx.destination);
      src.start();
      this.musica = { src, gan, n };
    });
  }
}
