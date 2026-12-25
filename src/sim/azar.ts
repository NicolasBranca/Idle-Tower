// Azar con semilla (mulberry32): la simulación nunca usa Math.random.
export class Azar {
  constructor(public semilla: number) {}
  num(): number {
    this.semilla = (this.semilla + 0x6d2b79f5) | 0;
    let r = Math.imul(this.semilla ^ (this.semilla >>> 15), 1 | this.semilla);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  }
  entre(a: number, b: number) { return a + (b - a) * this.num(); }
  uno<T>(lista: readonly T[]): T { return lista[Math.floor(this.num() * lista.length)]!; }
}
