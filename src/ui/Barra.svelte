<script lang="ts">
  import { juego, reloj, ui } from './control.svelte';
  import { abreviar } from './numeros';

  let v = $derived.by(() => {
    reloj.n;
    const nivel = juego.revancha ? juego.revancha.nivel : juego.nivelEnPelea;
    const cb = juego.combate;
    return {
      oro: abreviar(juego.c.oro), porSeg: abreviar(juego.oroPorSegundo()), nivel,
      pips: Array.from({ length: 10 }, (_, i) => i < (nivel - 1) % 10),
      base: cb ? Math.max(0, cb.vidaBase / cb.vidaBaseMax) : 1,
    };
  });
</script>

<header>
  <div class="oro"><b>{v.oro}</b><small>+{v.porSeg}/s</small></div>
  <div class="centro">
    <b>Nivel {v.nivel}</b>
    <div class="pips">{#each v.pips as lleno, i}<i class={{ lleno, jefe: i === 9 }}></i>{/each}</div>
  </div>
  <button onclick={() => (ui.hoja = ui.hoja === 'menu' ? null : 'menu')}>MENÚ</button>
  <div class={['vida', { baja: v.base < 0.35 }]}><span style:width="{v.base * 100}%"></span></div>
</header>
<style>
  header { height: 44px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; padding: 0 10px; position: relative; }
  .oro { display: flex; flex-direction: column; line-height: 0.9; }
  .oro b { color: var(--oro); font-size: 24px; font-family: 'Jersey 15', sans-serif; font-weight: 400; }
  small { font: 9px Silkscreen, monospace; color: var(--suave); }
  .centro { text-align: center; }
  .centro b { font: 400 22px 'Jersey 15', sans-serif; }
  .pips { display: flex; gap: 3px; justify-content: center; }
  .pips i { width: 8px; height: 4px; background: #3b3a6a; }
  .pips i.lleno { background: var(--oro); }
  .pips i.jefe { background: #a8405a; }
  button { justify-self: end; min-height: 44px; min-width: 52px; background: none; border: 0; color: #fff; font: 20px 'Jersey 10', sans-serif; }
  .vida { position: absolute; left: 0; right: 0; bottom: -3px; height: 3px; background: #0d0b1a; z-index: 2; }
  .vida span { display: block; height: 100%; background: #62d99a; }
  .vida.baja span { background: #e0526a; }
</style>
