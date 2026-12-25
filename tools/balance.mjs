// Balance de Torre de Mago: la economía completa, sin combate ni dibujo. Uso: node balance.mjs
export const P = {
  niveles: 300, zona: 30, jefeCada: 10,
  vida0: 5, vidaZona1: 1.35, vidaResto: 1.25,            // la vida crece x1,35 por nivel en la zona 1 y x1,25 después
  ataque0: 2, ataqueNivel: 1.10, oroVida: 20,            // ataque: daño por segundo de contacto; oro por monstruo = vida / 20
  aparicion: 14, viaje: 8, viajeJefe: 16, limite: 60, carrera: 5, exigenciaJefe: 1.25,     // segundos
  dano0: 3, costo0: 4, costoNivel: 1.25, hito: 10,       // focos: el daño se duplica cada 10 niveles
  abre: [0, 3, 20, 30, 70, 150],                         // nivel récord que abre el báculo, los 4 focos y el foco mayor
  potencia: [20000, 4, 1.25], fortuna: [40, 1.30, 0.15], vitalidad: [8, 1.07],
  forma: 2, porHechizo: 0.05, porMaestria: 0.10, reliquia: 1.15, estudio: 0.10,
  esencia: [5, 1.7], cargaEclipse: 900,                  // el Eclipse se carga en los primeros 15 min de la corrida
  cielo: { poder: [16, 5, 1.6], ritmo: [8, 8, 1.10], fortuna: [12, 6, 1.6], umbral: [8, 7], vigilia: [6, 10] },   // estrellas, costo de la primera, efecto
  estrellaFinal: 2000, polar: [120, 1.07, 1.25],
  umbral: [0, .2, .35, .45, .55, .65, .7, .75, .8],      // desde qué parte del récord arranca la corrida
};

export const vida = (L, p = P) => p.vida0 * p.vidaZona1 ** Math.min(L - 1, p.zona - 1) * p.vidaResto ** Math.max(0, L - p.zona);
export const ataque = (L, p = P) => p.ataque0 * p.ataqueNivel ** (L - 1);
export const oro = (L, p = P) => Math.max(1, vida(L, p) / p.oroVida);
export const monstruos = (L) => Math.min(8 + Math.floor(L / 10), 30);
export const esJefe = (L, p = P) => L % p.jefeCada === 0;
export const vidaJefe = (L, p = P) => vida(L, p) * p.exigenciaJefe * monstruos(L) * p.viajeJefe / p.aparicion;
export const danoFoco = (n, p = P) => p.dano0 * n * 2 ** Math.floor(n / p.hito);           // daño por segundo de un foco en nivel n
export const costoFoco = (n, p = P) => p.costo0 * p.costoNivel ** n;                       // oro para pasar de n a n + 1
export const esencia = (L, segundos, p = P) => (L > 30 ? Math.floor(Math.floor(p.esencia[0] * ((L - 30) / 10) ** p.esencia[1]) * Math.min(1, segundos / p.cargaEclipse)) : 0);
export const costoEstrella = (rama, i, p = P) => { const [n, c] = p.cielo[rama]; return Math.round(c * (p.estrellaFinal / c) ** (i / (n - 1))); };
export const costoPolar = (i, p = P) => Math.round(p.polar[0] * p.polar[1] ** i);

// Un nivel jugado con D de daño por segundo: [segundos que dura, daño que recibe la base, oro sin bonos]
export function nivel(L, D, rapido = false, p = P) {
  if (esJefe(L, p)) {
    const s = vidaJefe(L, p) / D;
    return [s + 1, s <= p.limite ? 5 * ataque(L, p) * Math.max(0, s - p.viajeJefe) : Infinity, vidaJefe(L, p) / vida(L, p) * oro(L, p)];
  }
  const N = monstruos(L), s = vida(L, p) / D;                                              // s: segundos para matar a uno
  const f = rapido ? Math.min(1, Math.max(1 / p.carrera, 2 * N * s / p.aparicion)) : 1, dt = p.aparicion * f / N;
  let dur = (N - 1) * dt + s, contacto = N * Math.max(0, s - p.viaje);
  if (s > dt) { dur = N * s; contacto = 0; for (let k = 0; k < N; k++) contacto += Math.max(0, s + k * (s - dt) - p.viaje); }
  return [dur + f, dur <= p.limite ? ataque(L, p) * contacto : Infinity, N * oro(L, p)];
}

// Todo lo que no se pierde con el Eclipse
export function permanente(rec, horas, cielo, p = P) {
  const formas = Math.min(10, Math.floor(rec / p.zona)), hechizos = Math.min(30, Math.floor(rec / 10) + (rec >= 3 ? 1 : 0));
  const maestria = Math.min(10, Math.floor(2.6 * Math.sqrt(horas))), reliquias = [120, 180, 240].filter((z) => rec >= z).length;
  return {
    dano: p.forma ** formas * (1 + p.porHechizo * hechizos) * (1 + p.porMaestria * maestria) * p.reliquia ** reliquias
      * p.cielo.poder[2] ** cielo.poder * p.cielo.ritmo[2] ** cielo.ritmo * p.polar[2] ** cielo.polar,
    vida: p.forma ** formas, oro: p.cielo.fortuna[2] ** cielo.fortuna, umbral: p.umbral[cielo.umbral],
  };
}

export class Corrida {
  constructor(rec, perm, p = P) {
    Object.assign(this, { p, rec, perm, n: p.abre.map((_, i) => (i ? 0 : 1)), pot: 0, fort: 0, vit: 0, oro: 0, t: 0, compras: 0, mejor: 0, precio: 0, barato: 1 });
    this.L = Math.max(1, Math.floor(rec * perm.umbral / 10) * 10 + 1);
    if (this.L > 1) { this.mejor = this.L - 1; this.oro = 40 * oro(this.L, p) * monstruos(this.L); }
  }
  dano() { return this.n.reduce((s, n) => s + danoFoco(n, this.p), 0) * this.p.potencia[2] ** this.pot * this.perm.dano; }
  vidaBase() { return 100 * (1 + 0.1 * this.vit) * 2 ** Math.floor(this.vit / 25) * this.perm.vida; }
  multOro() { return (1 + this.p.fortuna[2] * this.fort) * this.perm.oro; }
  pasa(D) { return nivel(this.L, D, false, this.p)[1] < this.vidaBase(); }
  repaso() { const L = this.L - 1; return Math.max(1, esJefe(L, this.p) ? L - 1 : L); }    // dónde junta oro si no puede avanzar
  comprar(casual) {
    const { p, n } = this, D = this.dano(), record = Math.max(this.rec, this.mejor);
    const pagar = (c) => { this.oro -= c; this.compras++; };
    const cP = () => p.potencia[0] * p.potencia[1] ** this.pot, cF = () => p.fortuna[0] * p.fortuna[1] ** this.fort, cV = () => p.vitalidad[0] * p.vitalidad[1] ** this.vit;
    while (!this.pasa(D) && cV() <= Math.min(this.oro, Math.max(0.15 * this.barato, 0.05 * this.oro))) { pagar(cV()); this.vit++; }
    if (this.precio > this.oro) return;
    const poco = 0.002 * this.oro;                                                         // lo muy barato se compra de una
    n.forEach((_, i) => { if (record >= p.abre[i]) while (costoFoco(n[i], p) < poco) { pagar(costoFoco(n[i], p)); n[i]++; } });
    while (cP() < poco) { pagar(cP()); this.pot++; }
    while (cF() < poco) { pagar(cF()); this.fort++; }
    for (;;) {                                                                             // después, lo que antes se paga solo
      const tot = n.reduce((s, k) => s + danoFoco(k, p), 0), op = [];
      n.forEach((k, i) => {
        if (record < p.abre[i]) return;
        const c = costoFoco(k, p), h = p.hito - k % p.hito, ch = c * (p.costoNivel ** h - 1) / (p.costoNivel - 1);
        const sube = (m) => (danoFoco(k + m, p) - danoFoco(k, p)) / tot;
        op.push([Math.min(c + c / sube(1), ch + ch / sube(h)), c, () => { n[i]++; }]);
      });
      op.push([cP() + cP() / (p.potencia[2] - 1), cP(), () => { this.pot++; }]);
      op.push([cF() + cF() * this.multOro() / (p.fortuna[2] * this.perm.oro), cF(), () => { this.fort++; }]);
      this.barato = Math.min(...op.map((o) => o[1]));
      const m = op.reduce((a, b) => (b[casual ? 1 : 0] < a[casual ? 1 : 0] ? b : a));
      this.precio = m[1];
      if (m[1] > this.oro) return;
      pagar(m[1]); m[2]();
    }
  }
}

// Juega días enteros. habilidad: 1 = automático; 1,5 = jugando bien a mano. medallas: esencia extra por jefe superado a mano.
export function campana({ p = P, dias = 160, horas = [9, 13, 18, 22], minutos = 8, habilidad = 1, medallas = 0, casual = false, hasta = p.niveles, trabado = 240 } = {}) {
  const cielo = { poder: 0, ritmo: 0, fortuna: 0, umbral: 0, vigilia: 0, polar: 0 }, jefes = {}, corridas = [];
  let rec = 0, act = 0, saldo = 0, total = 0, tasa = 0, pico = 0, avance = 0, estudio = 0, previo = null;
  const nueva = () => { tasa = pico = avance = 0; return new Corrida(rec, permanente(rec, act / 3600, cielo, p), p); };
  const fin = () => ({ rec, horas: act / 3600, jefes, corridas, cielo, dano: permanente(rec, act / 3600, cielo, p).dano });
  let c = nueva();
  for (let d = 0; d < dias; d++) for (const h of horas) {
    const ahora = 24 * d + h, v = cielo.vigilia / p.cielo.vigilia[0];
    if (previo !== null) c.oro += (0.5 + 0.5 * v) * tasa * Math.min(ahora - previo, 8 + 16 * v) * 3600;    // lo ganado con el juego cerrado
    avance = c.t;
    for (let ts = 0; ts < minutos * 60;) {
      c.comprar(casual);
      const contraJefe = esJefe(c.L, p) && c.L > rec ? 1 + p.estudio * Math.min(10, estudio) : 1;
      const D = c.dano() * habilidad * contraJefe, ok = c.pasa(D), L = ok ? c.L : c.repaso(), [dur, , g] = nivel(L, D, L <= c.rec, p);
      c.oro += g * c.multOro(); c.t += dur; ts += dur; act += dur;
      if (ok) { if (L > c.mejor) { c.mejor = L; c.precio = 0; avance = c.t; } c.L++; }
      if (c.mejor > rec) {
        rec = c.mejor;
        if (esJefe(rec, p)) { estudio = 0; jefes[rec] = { min: act / 60, dia: (ahora + ts / 3600 - horas[0]) / 24, eclipses: corridas.length }; }
        if (rec >= hasta) return fin();
      }
      c.perm = { ...permanente(rec, act / 3600, cielo, p), umbral: c.perm.umbral };
      const [du, , go] = nivel(c.repaso(), c.dano(), false, p); tasa = go * c.multOro() / du;
      const e = Math.floor(esencia(c.mejor, c.t, p) * (1 + medallas * Math.floor(rec / 10)));
      if (!e) continue;
      const ritmo = Math.log(1 + e / (10 + total)) / (c.t + 60); pico = Math.max(pico, ritmo);
      if (c.t - avance > trabado && ritmo < 0.9 * pico) {                                  // Eclipse
        if (c.mejor === rec && esJefe(rec + 1, p)) estudio++;
        saldo += e; total += e; corridas.push({ nivel: c.mejor, min: c.t / 60, esencia: e, compras: c.compras });
        for (;;) {                                                                         // compra siempre la estrella más barata
          const op = Object.keys(p.cielo).filter((k) => cielo[k] < p.cielo[k][0]).map((k) => [costoEstrella(k, cielo[k], p), k]);
          op.push([costoPolar(cielo.polar, p), 'polar']);
          const [costo, k] = op.reduce((a, b) => (b[0] < a[0] ? b : a));
          if (costo > saldo) break;
          saldo -= costo; cielo[k]++;
        }
        c = nueva();
      }
    }
    previo = ahora + minutos / 60;
  }
  return fin();
}

if (process.argv[1]?.endsWith('balance.mjs')) {
  const r = campana();
  for (const L of [10, 20, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300]) console.log(`nivel ${L}: ${r.jefes[L] ? `${r.jefes[L].min.toFixed(0)} min de juego, día ${Math.floor(r.jefes[L].dia) + 1}, ${r.jefes[L].eclipses} eclipses` : 'no llega'}`);
  const [a] = r.corridas;
  console.log(`total: ${r.horas.toFixed(1)} h y ${r.corridas.length} eclipses. Primer Eclipse: nivel ${a.nivel}, minuto ${a.min.toFixed(0)}, ${a.esencia} de esencia, ${a.compras} compras`);
}
