<script lang="ts">
  import { ELEMENTO, ELEMENTOS, FORMA, FORMAS, id, nombreHechizo, partes, type HechizoId } from '../datos/hechizos';
  import { JURAMENTOS } from '../datos/juramentos';
  import { PARES, SECRETOS } from '../datos/secretos';
  import { nivelMaestria, puntosDe, rangoDe } from '../sim/partida';
  import { avisar, guardarYa, juego, nombreBuild, refrescar, reloj, sonido } from './control.svelte';
  import { icono } from './iconos';

  let ver = $state<'hechizos' | 'builds' | 'saber'>('hechizos');
  let elegido = $state<HechizoId | null>(null);

  let v = $derived.by(() => {
    reloj.n;
    const p = juego.g.permanente;
    const eq = [1, 2, 3, 4, 5].map((s) => (juego.abierto(s) ? juego.hechizoDe(s) : null));
    const celdas = FORMAS.map((f) => ({
      f,
      fila: ELEMENTOS.map((e) => {
        const h = id(f, e), visto = p.hechizos[h] !== undefined;
        return { h, visto, puede: !visto && juego.formaAbierta(f) && juego.elementoAbierto(e), rango: rangoDe(juego.maestria(h)), equipado: eq.includes(h) };
      }),
    }));
    let det = null;
    if (elegido) {
      const [f, e] = partes(elegido), puntos = p.hechizos[elegido];
      const m = puntos === undefined ? 0 : nivelMaestria(puntos);
      const giro = SECRETOS.giros[elegido];
      det = {
        nombre: nombreHechizo(elegido), visto: puntos !== undefined, m,
        avance: puntos === undefined || m >= 10 ? 1 : (puntos - puntosDe(m)) / (puntosDe(m + 1) - puntosDe(m)),
        rango: rangoDe(m), giro: giro.nombre, texto: giro.texto, forma: FORMA[f].texto, recarga: FORMA[f].recarga,
        estado: `${ELEMENTO[e].estado}: ${ELEMENTO[e].efecto}`,
        falta: !juego.formaAbierta(f) ? `La forma ${FORMA[f].nombre} se abre en el nivel ${FORMA[f].abre}.` : !juego.elementoAbierto(e) ? `${ELEMENTO[e].nombre} se abre en el nivel ${ELEMENTO[e].abre}.` : juego.paginas() ? '' : 'Necesitás una Página: vencé a un jefe nuevo.',
      };
    }
    const resonancias = SECRETOS.resonancias.map((r, i) => ({
      i, vista: p.resonancias.includes(i), nombre: r.nombre, mult: r.mult, a: nombreHechizo(r.a), b: nombreHechizo(r.b),
      pista: juego.record >= 210 ? r.pista : '',
    }));
    return {
      paginas: juego.paginas(), celdas, det, eq,
      reacciones: PARES.map((par, i) => ({ par: par.split('+').map((e) => ELEMENTO[e as keyof typeof ELEMENTO].nombre).join(' + '), vista: p.reacciones.includes(i), r: SECRETOS.reacciones[i]! })),
      resonancias,
      builds: juego.g.builds.map((b, i) => ({ i, b, texto: b ? b.hechizos.slice(0, 5).map((h, s) => (h && juego.abierto(s + 1) ? icono(h) : '')).filter(Boolean) : [] })),
      juramentos: juego.c.juramentos.map((j) => JURAMENTOS[j]!.nombre),
    };
  });

  function escribir() {
    if (!elegido) return;
    const [f, e] = partes(elegido);
    if (juego.escribir(f, e)) { sonido.tocar('pagina', { vol: 0.7 }); avisar(`Nuevo: ${nombreHechizo(elegido)}`); guardarYa(); }
    refrescar();
  }
  function equipar(s: number) {
    if (elegido) juego.equipar(s, elegido);
    sonido.tocar('boton');
    refrescar();
  }
  function guardarBuild(i: number) { juego.guardarBuild(i, nombreBuild()); guardarYa(); refrescar(); }
  function usar(i: number) { juego.usarBuild(i); sonido.tocar('boton'); refrescar(); }
</script>

<nav>
  <button class={{ on: ver === 'hechizos' }} onclick={() => (ver = 'hechizos')}>Hechizos</button>
  <button class={{ on: ver === 'builds' }} onclick={() => (ver = 'builds')}>Builds</button>
  <button class={{ on: ver === 'saber' }} onclick={() => (ver = 'saber')}>Saber</button>
  <b>📜 {v.paginas}</b>
</nav>

{#if ver === 'hechizos'}
  <div class="grilla">
    <span></span>
    {#each ELEMENTOS as e}<span class="cab" style:color={ELEMENTO[e].color}>{ELEMENTO[e].nombre}</span>{/each}
    {#each v.celdas as fila}
      <span class="cab fila">{FORMA[fila.f].nombre}</span>
      {#each fila.fila as c}
        <button class={['celda', { sel: elegido === c.h, puede: c.puede && v.paginas > 0, equipado: c.equipado }]} aria-label={nombreHechizo(c.h)} onclick={() => (elegido = c.h)}>
          <img class={{ silueta: !c.visto }} src={icono(c.h, Math.max(1, c.rango))} alt="" />
        </button>
      {/each}
    {/each}
  </div>
  {#if v.det}
    <div class="detalle">
      <h3>{v.det.nombre} {#if v.det.visto}<small>rango {['I', 'II', 'III', 'IV'][v.det.rango]} · maestría {v.det.m}</small>{/if}</h3>
      <p>{v.det.forma} Recarga {v.det.recarga} s.</p>
      <p>{v.det.estado}</p>
      {#if v.det.visto}
        <div class="barra"><span style:width="{v.det.avance * 100}%"></span></div>
        <p><b>{v.det.giro}.</b> {v.det.texto}</p>
        <div class="poner">
          <span>Poner en</span>
          {#each v.eq as h, i}
            {#if h}<button class={{ on: h === elegido }} onclick={() => equipar(i + 1)}>{i === 4 ? '★' : i + 1}</button>{/if}
          {/each}
        </div>
      {:else if v.det.falta}
        <p class="falta">{v.det.falta}</p>
      {:else}
        <button class="escribir" onclick={escribir}>Escribir (1 Página)</button>
      {/if}
    </div>
  {:else}
    <p class="falta">Tocá un hechizo. Cambiar los equipados es gratis.</p>
  {/if}
{:else if ver === 'builds'}
  {#if v.juramentos.length}<p>Juramento de esta corrida: {v.juramentos.join(' y ')}.</p>{/if}
  {#each v.builds as b}
    <div class="build">
      <b>{b.i + 1}</b>
      <span class="iconos">{#each b.texto as src}<img {src} alt="" />{:else}<em>vacía</em>{/each}</span>
      {#if b.b}<button class="on" onclick={() => usar(b.i)}>Usar</button>{/if}
      <button onclick={() => guardarBuild(b.i)}>Guardar</button>
    </div>
  {/each}
{:else}
  <h3>Reacciones <small>{v.reacciones.filter((r) => r.vista).length} de 15</small></h3>
  {#each v.reacciones as r}
    <p class={{ oculta: !r.vista }}>{#if r.vista}<b>{r.r.nombre}</b> ({r.par}). {r.r.texto}{:else}??? ({r.par}){/if}</p>
  {/each}
  <h3>Resonancias <small>{v.resonancias.filter((r) => r.vista).length} de 10</small></h3>
  <p class="falta">Dos hechizos juntos, los dos con maestría 3.</p>
  {#each v.resonancias as r}
    <p class={{ oculta: !r.vista }}>{#if r.vista}<b>{r.nombre}</b>: {r.a} y {r.b}, ×{String(r.mult).replace('.', ',')}.{:else}??? {r.pista}{/if}</p>
  {/each}
{/if}

<style>
  nav { display: flex; gap: 6px; align-items: center; margin-bottom: 8px; }
  nav b { margin-left: auto; color: var(--oro); font-size: 20px; }
  .grilla { display: grid; grid-template-columns: 52px repeat(6, 1fr); gap: 3px; align-items: center; }
  .cab { text-align: center; font-size: 14px; }
  .fila { text-align: left; font-size: 15px; }
  .celda { padding: 0; aspect-ratio: 1; min-height: 44px; background: #0d0b1a; border: 2px solid var(--borde); overflow: hidden; }
  .celda img { width: 100%; height: 100%; object-fit: cover; image-rendering: pixelated; display: block; }
  .silueta { filter: brightness(0) invert(0.25); }
  .puede { border-color: var(--oro); border-style: dashed; }
  .equipado { border-color: #62d99a; }
  .sel { border-color: #fff; }
  .detalle { margin-top: 10px; }
  h3 { margin: 6px 0; font: 400 22px 'Jersey 15', sans-serif; }
  small { font-size: 15px; color: var(--suave); }
  p { margin: 5px 0; font-size: 17px; line-height: 1.1; }
  .barra { height: 6px; background: #0d0b1a; }
  .barra span { display: block; height: 100%; background: var(--oro); }
  .poner { display: flex; gap: 6px; align-items: center; margin-top: 8px; }
  .poner button { min-width: 44px; }
  .escribir { background: var(--verde); width: 100%; }
  .falta, .oculta { color: var(--suave); }
  .build { display: flex; gap: 6px; align-items: center; margin: 8px 0; }
  .iconos { flex: 1; display: flex; gap: 3px; }
  .iconos img { width: 34px; height: 34px; image-rendering: pixelated; }
  em { color: var(--suave); font-style: normal; }
</style>
