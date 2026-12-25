<script lang="ts">
  import { P } from '../datos/balance';
  import { nombreHechizo } from '../datos/hechizos';
  import type { Linea } from '../sim/partida';
  import { juego, reloj, refrescar, sonido } from './control.svelte';
  import { abreviar } from './numeros';

  let lineas = $derived.by(() => {
    reloj.n;
    const out: { l: Linea; nombre: string; nivel: number; pips: number | null; costo: string; cant: number; puede: boolean; sub: string }[] = [];
    const agregar = (l: Linea, nombre: string, sub: string, pips: boolean) => {
      const o = juego.oferta(l), nivel = juego.nivelDe(l);
      out.push({ l, nombre, nivel, pips: pips ? nivel % P.hito : null, costo: abreviar(o.costo), cant: o.cant, puede: o.puede, sub });
    };
    for (let i = 0; i <= 5; i++) {
      if (!juego.abierto(i)) continue;
      agregar(`f${i}` as Linea, i === 0 ? 'Báculo' : (i === 5 ? '★ ' : '') + nombreHechizo(juego.hechizoDe(i)), abreviar(juego.dpsDe(i)) + ' dps', true);
    }
    agregar('vitalidad', 'Vitalidad', abreviar(juego.vidaBaseMax()) + ' vida', false);
    agregar('fortuna', 'Fortuna', 'oro ×' + abreviar(juego.multOro()), false);
    agregar('potencia', 'Potencia', '×1,25 daño', false);
    return out;
  });
  function comprar(l: Linea) {
    if (juego.comprar(l)) sonido.tocar('compra', { vol: 0.25, cada: 0.05 });
    refrescar();
  }
  // mantener apretado repite la compra
  let reloj2: ReturnType<typeof setTimeout> | undefined;
  function apretar(l: Linea) {
    comprar(l);
    const repetir = () => { comprar(l); reloj2 = setTimeout(repetir, 90); };
    reloj2 = setTimeout(repetir, 400);
  }
  const soltar = () => clearTimeout(reloj2);
</script>

<svelte:window onpointerup={soltar} onpointercancel={soltar} />
<div class="grilla">
  {#each lineas as f (f.l)}
    <div class="carta">
      <div class="nombre">{f.nombre}</div>
      <div class="dato">
        <span>Nv {f.nivel}</span>
        {#if f.pips !== null}<div class="pips">{#each { length: 10 } as _, i}<i class={{ lleno: i < f.pips }}></i>{/each}</div>
        {:else}<span class="sub">{f.sub}</span>{/if}
      </div>
      <button class={{ puede: f.puede }} onpointerdown={() => apretar(f.l)} onpointerleave={soltar} oncontextmenu={(e) => e.preventDefault()}>
        {f.costo}{#if f.cant > 1}<small>×{f.cant}</small>{/if}
      </button>
    </div>
  {/each}
</div>

<style>
  .grilla { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding: 6px; }
  .carta { background: var(--carta); border: 2px solid var(--borde); border-radius: 4px; padding: 3px 6px; display: grid; grid-template-columns: 1fr auto; grid-template-rows: auto auto; column-gap: 4px; }
  .nombre { grid-column: 1 / -1; font-size: 18px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .dato { align-self: end; font: 9px Silkscreen, monospace; color: var(--suave); display: flex; flex-direction: column; gap: 3px; overflow: hidden; white-space: nowrap; }
  .pips { display: flex; gap: 1px; }
  .pips i { width: 5px; height: 4px; background: #3b3a6a; }
  .pips i.lleno { background: var(--oro); }
  button { min-width: 78px; min-height: 44px; background: #3b3a5e; color: #c3cdf0; border: 2px solid #0d0b1a; border-radius: 4px; font: 19px 'Jersey 10', sans-serif; touch-action: pan-y; }
  button.puede { background: var(--verde); color: #fff; }
  small { font: 8px Silkscreen, monospace; display: block; }
</style>
