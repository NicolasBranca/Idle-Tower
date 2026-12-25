<script lang="ts">
  import { guardarYa, juego, refrescar, reloj, ui } from './control.svelte';
  import { abreviar, tiempo } from './numeros';

  let elegidos = $state<number[]>([...juego.g.corrida.juramentos]);
  let v = $derived.by(() => {
    reloj.n;
    const p = juego.g.permanente, e = juego.esenciaAhora(), saldo = p.esencia.saldo + e;
    let resto = saldo, estrellas = 0;
    const cielo = { ...p.cielo };
    for (let i = 0; i < 100; i++) { // cuántas estrellas alcanzan comprando la más barata
      const costos = (Object.keys(cielo) as (keyof typeof cielo)[]).map((r) => {
        const guardado = p.cielo[r]; p.cielo[r] = cielo[r]; const c = juego.costoEstrella(r); p.cielo[r] = guardado; return [c, r] as const;
      });
      const [c, r] = costos.reduce((a, b) => (b[0] < a[0] ? b : a));
      if (c > resto) break;
      resto -= c; cielo[r]++; estrellas++;
    }
    return { e, estrellas, conviene: juego.conviene(), juramentos: juego.juramentosDisponibles(), max: juego.maximoJuramentos(), desde: juego.nivelUmbral(), corrida: tiempo(juego.c.segundos), carga: Math.min(1, juego.c.segundos / 900) };
  });
  function alternar(i: number) {
    elegidos = elegidos.includes(i) ? elegidos.filter((x) => x !== i) : [...elegidos, i].slice(-v.max);
  }
  function hacer() {
    juego.eclipsar(elegidos);
    guardarYa();
    refrescar();
    ui.hoja = 'cielo';
  }
</script>

<h2>Eclipse</h2>
<div class="tres">
  <div><b>Perdés</b><p>Oro y nivel de la corrida<br />Niveles de los focos<br />Potencia, Fortuna y Vitalidad</p></div>
  <div><b>Conservás</b><p>Forma de la base y zonas<br />Hechizos, maestría y builds<br />Cielo, medallas y récords</p></div>
  <div class="ganas"><b>Ganás</b><p><strong>✦ {abreviar(v.e)}</strong><br />{v.estrellas} estrella{v.estrellas === 1 ? '' : 's'} al alcance</p></div>
</div>
<p class={{ conviene: v.conviene }}>{v.conviene ? 'Conviene el Eclipse.' : 'Todavía rinde seguir.'} La corrida lleva {v.corrida}{v.carga < 1 ? ` (la esencia está al ${Math.round(v.carga * 100)} %)` : ''}. La próxima arranca en el nivel {v.desde}.</p>
{#if v.max}
  <h3>Juramento para la próxima corrida <small>(hasta {v.max})</small></h3>
  {#each v.juramentos as j}
    <button class={['jur', { on: elegidos.includes(j.i) }]} onclick={() => alternar(j.i)}><b>{j.nombre}</b> {j.texto}</button>
  {/each}
{/if}
<div class="botones">
  <button onclick={() => (ui.hoja = null)}>Volver</button>
  <button class="hacer" disabled={!v.e} onclick={hacer}>Hacer el Eclipse</button>
</div>

<style>
  h2 { margin: 0 0 8px; text-align: center; font: 400 32px 'Jersey 15', sans-serif; color: #d9a6ff; }
  .tres { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; }
  .tres > div { background: var(--carta); border: 2px solid var(--borde); padding: 6px; }
  p { font-size: 16px; line-height: 1.15; margin: 6px 0; }
  strong { color: #d9a6ff; font-size: 26px; font-weight: 400; }
  .ganas { border-color: #8a6ad0 !important; }
  .conviene { color: var(--oro); }
  h3 { font: 400 20px 'Jersey 15', sans-serif; margin: 8px 0 4px; }
  .jur { display: block; width: 100%; text-align: left; margin-bottom: 4px; font-size: 16px; line-height: 1.1; padding: 5px 8px; }
  .botones { display: flex; gap: 8px; margin-top: 10px; }
  .botones button { flex: 1; min-height: 56px; }
  .hacer { background: var(--violeta); }
</style>
