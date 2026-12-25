<script lang="ts">
  import { APARIENCIAS } from '../arte/mago.js';
  import { FORMAS } from '../arte/base.js';
  import { APARIENCIA } from '../arte/camara.js';
  import { nombreHechizo, type HechizoId } from '../datos/hechizos';
  import { ZONAS, zonaDe } from '../datos/monstruos';
  import { PRUEBAS } from '../datos/pruebas';
  import { guardarYa, juego, refrescar, reloj, ui } from './control.svelte';
  import { abreviar, tiempo } from './numeros';

  const base = import.meta.env.BASE_URL;
  let ver = $state<'torre' | 'records' | 'revanchas' | 'pruebas'>('torre');
  let v = $derived.by(() => {
    reloj.n;
    const p = juego.g.permanente, l = juego.g.libro, forma = juego.forma;
    const uso = Object.entries(l.uso).sort((a, b) => b[1] - a[1])[0]?.[0];
    return {
      forma, apariencia: APARIENCIA[forma]!, record: juego.record, auto: p.record.automatico, mano: p.record.mano, falta: forma < 10 ? (forma + 1) * 30 - juego.record : 0,
      zona: ZONAS[zonaDe(juego.nivelEnPelea)]!, infinito: juego.record >= 300,
      libro: [
        ['Récord automático', p.record.automatico], ['Récord a mano', p.record.mano], ['Niveles en 10 minutos', l.subidos10], ['Niveles en 20 minutos', l.subidos20],
        ['Mayor golpe', abreviar(l.golpe)], ['Racha de Perfectos', l.racha], ['Mejor Eclipse', `✦ ${abreviar(l.eclipse)}`], ['Eclipses', p.eclipses], ['Tiempo jugado', tiempo(p.segundos)],
      ] as [string, string | number][],
      build: uso ? uso.split('|').map((h) => nombreHechizo(h as HechizoId)).join(', ') : '—',
      jefes: juego.jefesVencidos().reverse().map((n) => ({ n, m: p.medallas[n] ?? 0 })), medallas: juego.medallasTotal(),
      pruebas: PRUEBAS.map((pr, i) => ({ ...pr, i, abierta: juego.record >= pr.abre, hecha: !!p.pruebas[i] })), reliquias: juego.reliquias(),
      enPrueba: !!juego.prueba, enRevancha: !!juego.revancha, final: p.finVisto,
      siguiente: [3, 10, 20, 30, 50, 60, 70, 80, 90, 110, 120, 150, 180, 210, 240, 270, 300].find((n) => n > juego.record),
    };
  });
  function revancha(n: number) { if (juego.empezarRevancha(n)) ui.hoja = null; refrescar(); }
  function prueba(n: number) { if (juego.empezarPrueba(n)) ui.hoja = null; guardarYa(); refrescar(); }
  function abandonar() { juego.abandonar(); ui.hoja = null; refrescar(); }
</script>

<nav>
  {#each [['torre', 'Torre'], ['records', 'Récords'], ['revanchas', 'Revanchas'], ['pruebas', 'Pruebas']] as const as [k, n]}
    <button class={{ on: ver === k }} onclick={() => (ver = k)}>{n}</button>
  {/each}
</nav>
{#if v.enPrueba || v.enRevancha}<button class="salir" onclick={abandonar}>Abandonar la {v.enPrueba ? 'prueba' : 'revancha'}</button>{/if}

{#if ver === 'torre'}
  <div class="vista">
    <div class="base" style:background-image="url({base}arte/propio/base-{v.forma}.png)"></div>
    <div class="retrato" style:background-image="url({base}arte/propio/retrato-{v.apariencia}.png)"></div>
  </div>
  <h3>{FORMAS[v.forma]} <small>· {APARIENCIAS[v.apariencia]!.nombre}</small></h3>
  <p>Zona: {v.zona.nombre}. {#if v.zona.debil.length}Débil a {v.zona.debil.join(' y ')}, resiste {v.zona.resiste.join(' y ')}.{/if}</p>
  {#if v.falta > 0}<p>Faltan {v.falta} niveles para {FORMAS[v.forma + 1]}. Cada forma duplica el daño y la vida.</p>{/if}
  {#if v.siguiente}<p class="meta">Próxima meta: nivel {v.siguiente} (faltan {v.siguiente - v.record}).</p>{:else}<p class="meta">Modo infinito: a romper récords.</p>{/if}
  {#if v.final}<button onclick={() => (ui.final = true)}>Ver el final otra vez</button>{/if}
{:else if ver === 'records'}
  {#each v.libro as [n, x]}<div class="linea"><span>{n}</span><b>{x}</b></div>{/each}
  <p>Build más usada: {v.build}</p>
{:else if ver === 'revanchas'}
  <p>Duelo de 16 s que solo mide tu mano: ×1,3 del automático da plata y ×1,6, oro. Cada medalla suma 1 % de esencia. Tenés {v.medallas}.</p>
  <div class="jefes">
    {#each v.jefes as j}<button class={{ plata: j.m === 1, dorada: j.m === 2 }} onclick={() => revancha(j.n)}>{j.n} {j.m === 2 ? '🥇' : j.m === 1 ? '🥈' : ''}</button>{:else}<p>Todavía no venciste a ningún jefe.</p>{/each}
  </div>
{:else}
  <p>Acá caer termina el intento; tu corrida queda como estaba. Cada par completo da una reliquia (×1,15 de daño). Tenés {v.reliquias}.</p>
  {#each v.pruebas as p}
    <div class="prueba">
      <div><b>{p.i + 1}. {p.nombre} {p.hecha ? '✔' : ''}</b><br /><small>{p.abierta ? p.texto : `Se abre en el nivel ${p.abre}`}</small></div>
      <button disabled={!p.abierta || v.enPrueba || v.enRevancha} onclick={() => prueba(p.i)}>Jugar</button>
    </div>
  {/each}
{/if}

<style>
  nav { display: flex; gap: 4px; margin-bottom: 8px; }
  nav button { flex: 1; padding: 0 4px; }
  .salir { width: 100%; background: #8a3040; margin-bottom: 8px; }
  .vista { display: flex; justify-content: center; align-items: end; gap: 12px; }
  .base { width: 260px; height: 260px; background-position: 0 0; image-rendering: pixelated; margin: -20px -20px -20px -40px; }
  .retrato { width: 96px; height: 104px; image-rendering: pixelated; transform: scale(1.5); transform-origin: bottom center; margin-bottom: 20px; }
  h3 { margin: 6px 0; font: 400 24px 'Jersey 15', sans-serif; }
  small { font-size: 15px; color: var(--suave); }
  p { margin: 5px 0; font-size: 17px; line-height: 1.15; }
  .meta { color: var(--oro); }
  .linea { display: flex; justify-content: space-between; border-bottom: 1px solid var(--borde); padding: 5px 0; font-size: 18px; }
  b { font-weight: 400; }
  .jefes { display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; }
  .plata { border-color: #c3cdf0; }
  .dorada { border-color: var(--oro); }
  .prueba { display: flex; justify-content: space-between; gap: 8px; align-items: center; background: var(--carta); border: 2px solid var(--borde); padding: 6px 8px; margin-bottom: 5px; }
</style>
