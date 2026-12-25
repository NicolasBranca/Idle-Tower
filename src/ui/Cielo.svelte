<script lang="ts">
  import { P } from '../datos/balance';
  import type { Cielo } from '../sim/estado';
  import { guardarYa, juego, refrescar, reloj, sonido, ui } from './control.svelte';
  import { abreviar } from './numeros';

  const RAMAS: { r: keyof Cielo; nombre: string; efecto: (n: number) => string }[] = [
    { r: 'poder', nombre: 'Poder', efecto: (n) => `daño ×${abreviar(1.6 ** n)}` },
    { r: 'fortuna', nombre: 'Fortuna', efecto: (n) => `oro ×${abreviar(1.6 ** n)}` },
    { r: 'umbral', nombre: 'Umbral', efecto: (n) => `arrancás al ${Math.round(P.umbral[n]! * 100)} % del récord` },
    { r: 'ritmo', nombre: 'Ritmo', efecto: (n) => `${n * 5} % menos de recarga y ${n * 5} % más de daño` },
    { r: 'vigilia', nombre: 'Vigilia', efecto: (n) => `cerrado: ${Math.round(50 + (50 * n) / 6)} % hasta ${Math.round(8 + (16 * n) / 6)} h` },
    { r: 'polar', nombre: 'Polar', efecto: (n) => `daño ×${abreviar(1.25 ** n)}` },
  ];
  let v = $derived.by(() => {
    reloj.n;
    const p = juego.g.permanente;
    return {
      saldo: abreviar(p.esencia.saldo), ganancia: juego.esenciaAhora(), eclipses: p.eclipses, conviene: juego.conviene(),
      ramas: RAMAS.map((x) => {
        const n = p.cielo[x.r], costo = juego.costoEstrella(x.r), max = x.r === 'polar' ? 0 : P.cielo[x.r as keyof typeof P.cielo][0];
        return { ...x, n, max, costo: Number.isFinite(costo) ? abreviar(costo) : null, puede: costo <= p.esencia.saldo, texto: x.efecto(n), sig: x.efecto(n + 1) };
      }),
    };
  });
  function comprar(r: keyof Cielo) {
    if (juego.comprarEstrella(r)) { sonido.tocar('estrella', { vol: 0.5 }); guardarYa(); }
    refrescar();
  }
</script>

<div class="cab">
  <b>✦ {v.saldo} <small>esencia</small></b>
  <button class={['eclipse', { conviene: v.conviene }]} disabled={!v.ganancia} onclick={() => (ui.hoja = 'eclipse')}>
    {v.ganancia ? `Eclipse: +${abreviar(v.ganancia)}` : 'Eclipse: pasá el nivel 30'}
  </button>
</div>
{#each v.ramas as x}
  <div class="rama">
    <div>
      <b>{x.nombre}</b> <small>{x.n}{x.max ? `/${x.max}` : ''}</small>
      <div class="estrellas">{#each { length: x.max || Math.min(x.n + 1, 30) } as _, i}<i class={{ lleno: i < x.n }}>★</i>{/each}</div>
      <small>{x.texto}{#if x.costo} → {x.sig}{/if}</small>
    </div>
    <button class={{ puede: x.puede }} disabled={!x.costo} onclick={() => comprar(x.r)}>{x.costo ? `✦ ${x.costo}` : 'Lleno'}</button>
  </div>
{/each}

<style>
  .cab { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
  .cab b { color: #d9a6ff; font-size: 24px; }
  small { font-size: 15px; color: var(--suave); }
  .eclipse { background: var(--violeta); }
  .conviene { box-shadow: 0 0 10px 2px var(--oro); }
  .rama { display: flex; justify-content: space-between; align-items: center; gap: 8px; background: var(--carta); border: 2px solid var(--borde); padding: 6px 8px; margin-bottom: 5px; }
  .rama b { font-size: 20px; }
  .estrellas { display: flex; flex-wrap: wrap; font-size: 12px; }
  .estrellas i { font-style: normal; color: #3b3a6a; }
  .estrellas i.lleno { color: var(--oro); }
  button { min-width: 84px; }
  button.puede { background: var(--verde); }
</style>
