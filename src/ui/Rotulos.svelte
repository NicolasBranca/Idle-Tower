<script lang="ts">
  import { PRUEBAS } from '../datos/pruebas';
  import { ZONAS, zonaDe } from '../datos/monstruos';
  import { juego, reloj } from './control.svelte';
  import { tiempo } from './numeros';

  let v = $derived.by(() => {
    reloj.n;
    const nivel = juego.revancha ? juego.revancha.nivel : juego.nivelEnPelea;
    const cb = juego.combate;
    return {
      zona: ZONAS[zonaDe(nivel)]!.nombre,
      jefe: cb?.jefe ? Math.max(0, cb.mons.filter((m) => m.jefe || m.guardia).reduce((s, m) => s + m.vida, 0) / cb.vidaTotal) : null,
      limite: cb && !cb.duelo ? Math.ceil(60 - cb.t) : cb ? Math.ceil(16 - cb.t) : 60,
      fantasma: juego.fantasma(),
      modo: juego.revancha ? 'Revancha' : juego.prueba ? PRUEBAS[juego.prueba.n]!.nombre : juego.c.trabado ? 'Juntando oro' : !juego.g.ajustes.autoAvanzar ? 'En pausa' : '',
      meta: juego.prueba?.meta,
    };
  });
</script>

<div class="rotulos">
  <span>{v.zona}{v.modo ? ` · ${v.modo}` : ''}{v.meta ? ` · meta ${v.meta}` : ''}</span>
  <span>
    {#if v.fantasma !== null}<em class={{ atras: v.fantasma < 0 }}>{v.fantasma >= 0 ? '▲' : '▼'} {tiempo(Math.abs(v.fantasma))}</em>{/if}
    {#if v.limite <= 20}<em class="atras">⏱ {v.limite}</em>{/if}
  </span>
  {#if v.jefe !== null}<div class="vidajefe"><span style:width="{v.jefe * 100}%"></span></div>{/if}
</div>

<style>
  .rotulos { position: absolute; left: 0; right: 0; top: 0; pointer-events: none; }
  .rotulos > span { position: absolute; top: 6px; left: 8px; font-size: 16px; white-space: nowrap; }
  .rotulos > span:first-child, em { background: rgba(13, 11, 26, 0.7); padding: 0 5px; border-radius: 3px; }
  .rotulos > span + span { left: auto; right: 8px; }
  em { font-style: normal; color: #62d99a; margin-left: 8px; }
  em.atras { color: #ff9a8a; }
  .vidajefe { position: absolute; left: 60px; right: 60px; top: 26px; height: 8px; border: 2px solid #0d0b1a; background: #2a1420; }
  .vidajefe span { display: block; height: 100%; background: #e0526a; }
</style>
