<script lang="ts">
  import { nombreHechizo } from '../datos/hechizos';
  import { rangoDe } from '../sim/partida';
  import { juego, pulsar, reloj } from './control.svelte';
  import { icono } from './iconos';

  let botones = $derived.by(() => {
    reloj.n;
    return [1, 2, 3, 4, 5].map((s) => {
      const abierto = juego.abierto(s), h = juego.hechizoDe(s), q = juego.combate?.anillo(s);
      const sinNivel = abierto && !juego.c.focos[s];
      return { s, abierto, sinNivel, nombre: abierto ? nombreHechizo(h) : 'Foco cerrado', img: abierto ? icono(h, Math.max(1, rangoDe(juego.maestria(h)))) : '', carga: q?.carga ?? 0, dorado: !!q?.dorado, usado: !!q?.usado, rango: rangoDe(juego.maestria(h)) + 1 };
    });
  });
</script>

<div class={['franja', { zurdo: juego.g.ajustes.zurdo }]}>
  {#each botones as b (b.s)}
    <button class={{ dorado: b.dorado, mayor: b.s === 5, apagado: b.sinNivel }} aria-label={b.nombre}
      onpointerdown={(e) => { e.preventDefault(); pulsar(b.s); }}>
      {#if b.abierto}
        <img src={b.img} alt="" />
        <span class="sombra" style:height="{(1 - b.carga) * 100}%"></span>
        <span class={['anillo', { usado: b.usado }]} style:--c="{b.carga * 360}deg"></span>
        <span class="rango">{#each { length: b.rango } as _}<i></i>{/each}</span>
        {#if b.sinNivel}<span class="aviso">Nv 0</span>{/if}
      {:else}
        <span class="candado">🔒</span>
      {/if}
    </button>
  {/each}
</div>

<style>
  .franja { height: 80px; display: flex; justify-content: center; align-items: center; gap: 10px; }
  .franja.zurdo { flex-direction: row-reverse; }
  button { width: 64px; height: 64px; padding: 0; position: relative; background: #0d0b1a; border: 2px solid #4a4880; border-radius: 4px; overflow: visible; }
  button.mayor { border-color: #8a6ad0; }
  img { width: 60px; height: 60px; image-rendering: pixelated; display: block; }
  .sombra { position: absolute; left: 0; right: 0; top: 0; background: rgba(13, 11, 26, 0.6); }
  .anillo { position: absolute; inset: -6px; border-radius: 50%; pointer-events: none;
    background: conic-gradient(#c3cdf0 var(--c), transparent 0);
    -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px));
    mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px)); opacity: 0.55; }
  .anillo.usado { opacity: 0.2; }
  .dorado { border-color: var(--oro); box-shadow: 0 0 10px 2px var(--oro); transform: scale(1.06); }
  .dorado .anillo { background: var(--oro); opacity: 1; }
  .rango { position: absolute; left: 3px; bottom: 3px; display: flex; gap: 2px; }
  .rango i { width: 5px; height: 4px; background: var(--oro); box-shadow: 0 0 0 1px #0d0b1a; }
  .candado { font-size: 18px; opacity: 0.35; filter: grayscale(1); }
  .aviso { position: absolute; inset: 0; display: grid; place-content: center; font: 10px Silkscreen, monospace; color: #fff; }
  .apagado img { filter: grayscale(0.8); }
</style>
