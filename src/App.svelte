<script lang="ts">
  import { onMount } from 'svelte';
  import { useRegisterSW } from 'virtual:pwa-register/svelte';
  import { MEJORAS_CAOS } from './datos/pruebas';
  import { SECRETOS } from './datos/secretos';
  import Barra from './ui/Barra.svelte';
  import Cielo from './ui/Cielo.svelte';
  import { campo, guardarYa, iniciar, juego, refrescar, reloj, sonido, ui } from './ui/control.svelte';
  import Eclipse from './ui/Eclipse.svelte';
  import Focos from './ui/Focos.svelte';
  import Franja from './ui/Franja.svelte';
  import Grimorio from './ui/Grimorio.svelte';
  import Menu from './ui/Menu.svelte';
  import Rotulos from './ui/Rotulos.svelte';
  import { abreviar, tiempo } from './ui/numeros';
  import Torre from './ui/Torre.svelte';

  let caja: HTMLDivElement;
  const { needRefresh, updateServiceWorker } = useRegisterSW({
    onRegisteredSW(_, r) { if (r) setInterval(() => void r.update(), 30 * 60_000); },
  });

  onMount(() => {
    let soltar: (() => void) | undefined;
    void iniciar(caja).then((f) => (soltar = f));
    return () => soltar?.();
  });

  // dirigir el ataque: la mira va 48 puntos por encima del dedo
  let toque: { x: number; y: number; arrastra: boolean } | null = null;
  function punto(e: PointerEvent, arriba = 48) {
    const r = caja.getBoundingClientRect();
    return campo.aSim(e.clientX - r.left, e.clientY - r.top - arriba);
  }
  function abajo(e: PointerEvent) {
    if (ui.hoja) { ui.hoja = null; return; }
    sonido.despertar();
    caja.setPointerCapture(e.pointerId);
    toque = { x: e.clientX, y: e.clientY, arrastra: false };
    // un toque directo sobre la estrella fugaz también la baja
    const p = punto(e, 0), s = juego.posEstrella();
    if (s && Math.hypot(p.x - s.x, p.y - s.y) <= 44) { juego.apuntar(s.x, s.y); toque.arrastra = true; }
  }
  function mover(e: PointerEvent) {
    if (!toque) return;
    if (!toque.arrastra && Math.hypot(e.clientX - toque.x, e.clientY - toque.y) < 10) return;
    toque.arrastra = true;
    const p = punto(e);
    juego.apuntar(p.x, p.y);
  }
  function arriba() {
    if (toque?.arrastra) juego.soltar();
    toque = null;
  }

  let v = $derived.by(() => {
    reloj.n;
    if (!ui.listo) return null;
    return {
      modo: juego.g.ajustes.compra, trabado: !juego.prueba && !juego.revancha && (juego.c.trabado > 0 || !juego.g.ajustes.autoAvanzar),
      conviene: !juego.prueba && juego.conviene(), paginas: juego.paginas(), ofertas: juego.prueba?.ofertas ?? null,
      estrellas: juego.g.permanente.esencia.saldo > 0,
    };
  });
  const MODOS = [1, 10, 'hito', 'max'] as const;
  const rotarModo = () => { juego.g.ajustes.compra = MODOS[(MODOS.indexOf(juego.g.ajustes.compra) + 1) % 4]!; refrescar(); };
  const abrir = (h: typeof ui.hoja) => { ui.hoja = ui.hoja === h ? null : h; sonido.despertar(); sonido.tocar('boton', { vol: 0.3 }); };
  const HOJAS = { grimorio: Grimorio, cielo: Cielo, torre: Torre, menu: Menu, eclipse: Eclipse };
  let Hoja = $derived(ui.hoja ? HOJAS[ui.hoja] : null);
</script>

{#snippet pestanas()}
  <nav>
    <button class={{ on: !ui.hoja }} onclick={() => (ui.hoja = null)}>Focos</button>
    <button class={{ on: ui.hoja === 'grimorio', punto: (v?.paginas ?? 0) > 0 }} onclick={() => abrir('grimorio')}>Grimorio</button>
    <button class={{ on: ui.hoja === 'cielo' || ui.hoja === 'eclipse' }} onclick={() => abrir('cielo')}>Cielo</button>
    <button class={{ on: ui.hoja === 'torre' }} onclick={() => abrir('torre')}>Torre</button>
    {#if ui.hoja}
      <button aria-label="Cerrar" onclick={() => (ui.hoja = null)}>✕</button>
    {:else}
      <button class="cant" onclick={rotarModo}>{v?.modo === 'hito' ? 'Hito' : v?.modo === 'max' ? 'Máx' : `×${v?.modo}`}</button>
    {/if}
  </nav>
{/snippet}

<main>
  {#if v}<Barra />{:else}<header class="vacia"></header>{/if}
  <div class="medio">
    <div class="campo" bind:this={caja} role="application" aria-label="Campo de batalla" onpointerdown={abajo} onpointermove={mover} onpointerup={arriba} onpointercancel={arriba}></div>
    {#if v}
      <Rotulos />
      <div class="flotan">
        {#if v.trabado}<button class="verde" onclick={() => { juego.avanzarYa(); refrescar(); }}>▲ Avanzar</button>{/if}
        {#if v.conviene}<button class="violeta" onclick={() => (ui.hoja = 'eclipse')}>◐ Conviene el Eclipse</button>{/if}
      </div>
      {#if ui.frase}<button class="frase" onclick={() => (ui.frase = null)}>{ui.frase}</button>{/if}
      <div class="avisos">{#each ui.avisos as a (a.id)}<div>{a.texto}</div>{/each}</div>
    {/if}
  </div>
  {#if v}
    <Franja />
    <div class={{ oculta: !!Hoja }}>{@render pestanas()}</div>
    <section class="panel"><Focos /></section>
    {#if Hoja}
      <div class={['hoja', { alta: ui.hoja === 'menu' || ui.hoja === 'eclipse' }]}>
        {@render pestanas()}
        <div class="contenido"><Hoja /></div>
      </div>
    {/if}
    {#if v.ofertas}
      <div class="capa">
        <h2>Elegí una mejora</h2>
        {#each v.ofertas as o}
          <button onclick={() => { juego.elegirMejora(o); refrescar(); }}>{MEJORAS_CAOS.find((m) => m.id === o)!.texto}</button>
        {/each}
      </div>
    {/if}
  {/if}
  {#if ui.offline}
    <div class="capa">
      <h2>Mientras no estabas</h2>
      <p>Pasaron {tiempo(ui.offline.segundos)}.</p>
      <p class="grande">+{abreviar(ui.offline.oro)} de oro</p>
      <p>El mago juntó al {Math.round(ui.offline.parte * 100)} % del ritmo del último nivel superado.</p>
      <button onclick={() => { ui.offline = null; guardarYa(); }}>Seguir</button>
    </div>
  {/if}
  {#if ui.final}
    <div class="capa">
      <h2>La Gran Torre</h2>
      {#each SECRETOS.final as f}<p>{f}</p>{/each}
      <button onclick={() => (ui.final = false)}>Seguir jugando</button>
    </div>
  {/if}
  {#if $needRefresh}
    <button class="actualizar" onclick={() => { guardarYa(); void updateServiceWorker(true); }}>Hay una versión nueva · Actualizar</button>
  {/if}
  <div class="girar">Girá el teléfono 📱</div>
</main>

<style>
  :global(:root) { --carta: #27264a; --borde: #3b3a6a; --oro: #ffd766; --suave: #a9b4d8; --verde: #2f9e60; --violeta: #6b3fb0; }
  :global(html, body) { margin: 0; height: 100%; background: #15132a; overflow: hidden; overscroll-behavior: none;
    -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; }
  :global(#app) { height: 100%; }
  :global(textarea) { -webkit-user-select: text; user-select: text; }
  :global(button) { font: 19px 'Jersey 10', sans-serif; color: #fff; background: var(--carta); border: 2px solid var(--borde); border-radius: 4px; min-height: 44px; padding: 0 10px; touch-action: manipulation; cursor: pointer; }
  :global(button:disabled) { opacity: 0.45; }
  :global(button.on) { background: var(--violeta); border-color: #9468dc; }
  main { position: fixed; inset: 0; max-width: 520px; margin: 0 auto; display: flex; flex-direction: column; color: #fff; font-family: 'Jersey 10', sans-serif;
    padding: env(safe-area-inset-top) 0 env(safe-area-inset-bottom); box-sizing: border-box; }
  .vacia { height: 44px; }
  .medio { flex: 1; min-height: 0; position: relative; }
  .campo { position: absolute; inset: 0; touch-action: none; overflow: hidden; }
  nav { flex: none; height: 44px; display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; padding: 0 6px; }
  nav button { padding: 0; }
  .cant { background: #1f7a7a; }
  .punto { border-color: var(--oro); box-shadow: 0 0 6px var(--oro); }
  .oculta { visibility: hidden; }
  .panel { height: 155px; overflow-y: auto; -webkit-overflow-scrolling: touch; }
  .flotan { position: absolute; right: 6px; bottom: 6px; display: flex; flex-direction: column; gap: 6px; align-items: flex-end; }
  .verde { background: var(--verde); }
  .violeta { background: var(--violeta); box-shadow: 0 0 8px var(--oro); }
  .frase { position: absolute; left: 12px; right: 12px; bottom: 64px; background: rgba(21, 19, 42, 0.92); border-color: var(--oro); padding: 8px 12px; font-size: 20px; }
  .avisos { position: absolute; left: 0; right: 0; top: 40px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none; }
  .avisos div { background: rgba(21, 19, 42, 0.9); border: 2px solid var(--borde); padding: 4px 12px; font-size: 18px; max-width: 90%; text-align: center; }
  .hoja { position: absolute; left: 0; right: 0; bottom: env(safe-area-inset-bottom); top: max(calc(env(safe-area-inset-top) + 230px), 42%); background: #1a1833; border-top: 3px solid var(--violeta); z-index: 5; display: flex; flex-direction: column; padding-top: 6px; }
  .hoja.alta { top: calc(env(safe-area-inset-top) + 48px); }
  .contenido { flex: 1; min-height: 0; overflow-y: auto; -webkit-overflow-scrolling: touch; padding: 8px 10px 30px; }
  .capa { position: absolute; inset: 0; z-index: 10; background: rgba(13, 11, 26, 0.94); display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 24px; text-align: center; gap: 10px; }
  .capa h2 { font: 400 34px 'Jersey 15', sans-serif; color: var(--oro); margin: 0; }
  .capa p { margin: 0; font-size: 20px; }
  .capa button { min-width: 220px; min-height: 56px; background: var(--violeta); }
  .grande { font-size: 34px !important; color: var(--oro); }
  .actualizar { position: absolute; left: 12px; right: 12px; top: calc(env(safe-area-inset-top) + 50px); z-index: 20; background: var(--verde); }
  .girar { display: none; position: fixed; inset: 0; z-index: 30; background: #15132a; place-content: center; font-size: 28px; }
  @media (orientation: landscape) and (max-height: 520px) { .girar { display: grid; } }
  @media (max-height: 700px) { .panel { height: 131px; } }
</style>
