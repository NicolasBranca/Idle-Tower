<script lang="ts">
  import { diasSinExportar, exportarTexto, importarTexto } from '../guardado/guardado';
  import { aplicarAjustes, errores, estado, guardarYa, juego, refrescar, reloj, ui, volverACero } from './control.svelte';
  import { tiempo } from './numeros';

  let texto = $state('');
  let nota = $state('');
  let borrar = $state(false);
  let a = $derived.by(() => { reloj.n; return { ...juego.g.ajustes, autoCompra: { ...juego.g.ajustes.autoCompra } }; });
  const sinExportar = diasSinExportar();

  function poner(f: () => void) { f(); aplicarAjustes(); guardarYa(); refrescar(); }
  const SI: [keyof typeof juego.g.ajustes, string][] = [
    ['musica', 'Música'], ['efectos', 'Efectos de sonido'], ['destellos', 'Destellos'], ['pantalla', 'Mantener la pantalla encendida'],
    ['zurdo', 'Modo zurdo'], ['ventanaLarga', 'Ventana del Pulso más larga'], ['autoAvanzar', 'Avanzar de nivel solo'],
  ];
  async function copiar(t: string, ok: string) {
    try { await navigator.clipboard.writeText(t); nota = ok; }
    catch { texto = t; nota = 'Copialo del cuadro de abajo.'; }
  }
  async function exportar() {
    const t = exportarTexto(juego.g);
    const archivo = new File([t], `torre-de-mago-${new Date().toISOString().slice(0, 10)}.txt`, { type: 'text/plain' });
    if (navigator.canShare?.({ files: [archivo] })) {
      try { await navigator.share({ files: [archivo] }); nota = 'Partida exportada.'; return; } catch { /* canceló */ }
    }
    await copiar(t, 'Partida copiada: pegala en Notas.');
  }
  function importar(t: string) {
    const g = importarTexto(t);
    if (!g) { nota = 'Ese texto no es una partida válida.'; return; }
    volverACero(g);
  }
  async function archivo(e: Event) {
    const f = (e.target as HTMLInputElement).files?.[0];
    if (f) importar(await f.text());
  }
  function diagnostico() {
    const c = juego.g.corrida;
    const niveles = c.marcas.map((s, L) => (s === undefined || s === null ? null : `${L}:${Math.round(s)}`)).filter(Boolean).slice(-20).join(' ');
    return [
      `Torre de Mago v${__VERSION__}${__BETA__ ? ' beta' : ''}`, navigator.userAgent, `Pantalla ${innerWidth}×${innerHeight} @${devicePixelRatio}`,
      `Cuadros por segundo: ${ui.fps.toFixed(0)}`, `Último guardado: ${estado.ultimo ? new Date(estado.ultimo).toLocaleTimeString('es-AR') : '—'} ${estado.error}`,
      `Almacenamiento protegido: ${estado.protegido ? 'sí' : 'no'}`, `Récord ${juego.record} · nivel ${c.nivel} · eclipses ${juego.g.permanente.eclipses} · jugado ${tiempo(juego.g.permanente.segundos)}`,
      `Segundos por nivel (nivel:segundo): ${niveles}`, `Errores: ${errores.join(' | ') || 'ninguno'}`,
    ].join('\n');
  }
</script>

<h3>Ajustes</h3>
{#each SI as [k, n]}
  <label><span>{n}</span><input type="checkbox" checked={a[k] as boolean} onchange={(e) => poner(() => ((juego.g.ajustes[k] as boolean) = e.currentTarget.checked))} /></label>
{/each}
<label><span>Sacudida</span>
  <select value={a.sacudida} onchange={(e) => poner(() => (juego.g.ajustes.sacudida = Number(e.currentTarget.value) as 0 | 0.5 | 1))}>
    <option value={0}>0 %</option><option value={0.5}>50 %</option><option value={1}>100 %</option>
  </select></label>
<label><span>Números de daño</span>
  <select value={a.numeros} onchange={(e) => poner(() => (juego.g.ajustes.numeros = e.currentTarget.value as 'si'))}>
    <option value="si">Todos</option><option value="perfectos">Solo Perfectos</option><option value="no">Ninguno</option>
  </select></label>

<h3>Automatizaciones</h3>
<p>La compra automática se activa con el primer Eclipse y el Eclipse automático, con el tercero.</p>
{#each [['focos', 'Comprar focos'], ['potencia', 'Comprar Potencia'], ['fortuna', 'Comprar Fortuna'], ['vitalidad', 'Comprar Vitalidad'], ['estrellas', 'Comprar estrellas tras un Eclipse automático']] as const as [k, n]}
  <label><span>{n}</span><input type="checkbox" checked={a.autoCompra[k]} onchange={(e) => poner(() => (juego.g.ajustes.autoCompra[k] = e.currentTarget.checked))} /></label>
{/each}
<label><span>Eclipse automático</span><input type="checkbox" checked={a.autoEclipse} onchange={(e) => poner(() => (juego.g.ajustes.autoEclipse = e.currentTarget.checked))} /></label>
<label><span>…tras minutos sin avanzar</span>
  <select value={a.minutosEclipse} onchange={(e) => poner(() => (juego.g.ajustes.minutosEclipse = Number(e.currentTarget.value)))}>
    {#each [4, 6, 8, 12] as m}<option value={m}>{m}</option>{/each}
  </select></label>

<h3>Partida</h3>
{#if sinExportar >= 7}<p class="ojo">Hace {Math.floor(sinExportar)} días que no exportás. Si borrás el ícono, la partida se pierde.</p>{/if}
<p>Almacenamiento protegido: {estado.protegido === null ? '…' : estado.protegido ? 'sí' : 'no'}. Borrar el ícono borra la partida.</p>
<div class="fila"><button onclick={exportar}>Exportar</button><button onclick={() => copiar(exportarTexto(juego.g), 'Partida copiada.')}>Copiar texto</button></div>
<textarea bind:value={texto} placeholder="Para importar, pegá acá el texto de la partida" rows="3"></textarea>
<div class="fila">
  <button onclick={() => importar(texto)} disabled={!texto}>Importar texto</button>
  <label class="archivo">Importar archivo<input type="file" accept=".txt,text/plain" onchange={archivo} /></label>
</div>
<button onclick={() => copiar(diagnostico(), 'Diagnóstico copiado: pegalo en el hilo.')}>Copiar diagnóstico</button>
{#if nota}<p class="ojo">{nota}</p>{/if}
{#if borrar}
  <p class="ojo">Se borra todo y no hay vuelta atrás. ¿Exportaste antes?</p>
  <div class="fila"><button onclick={() => (borrar = false)}>No</button><button class="rojo" onclick={() => volverACero()}>Sí, borrar todo</button></div>
{:else}
  <button class="rojo" onclick={() => (borrar = true)}>Empezar de cero</button>
{/if}
<p>v{__VERSION__}{__BETA__ ? ' · Beta' : ''} · {ui.fps.toFixed(0)} cuadros/s<br />Monstruos, efectos y sonido: superpowers-asset-packs de Pixel-boy (CC0).</p>

<style>
  h3 { margin: 10px 0 4px; font: 400 24px 'Jersey 15', sans-serif; color: var(--oro); }
  label { display: flex; justify-content: space-between; align-items: center; min-height: 44px; border-bottom: 1px solid var(--borde); font-size: 18px; gap: 8px; }
  input[type='checkbox'] { width: 26px; height: 26px; accent-color: #2f9e60; }
  select { font: 18px 'Jersey 10', sans-serif; background: var(--carta); color: #fff; min-height: 36px; border: 2px solid var(--borde); }
  p { font-size: 16px; line-height: 1.15; margin: 6px 0; color: var(--suave); }
  .ojo { color: var(--oro); }
  .fila { display: flex; gap: 8px; margin: 6px 0; }
  .fila > * { flex: 1; }
  textarea { width: 100%; box-sizing: border-box; background: #0d0b1a; color: #fff; border: 2px solid var(--borde); font-size: 16px; }
  .archivo { justify-content: center; background: var(--carta); border: 2px solid var(--borde); border-radius: 4px; }
  .archivo input { display: none; }
  button { margin: 4px 0; }
  .rojo { background: #8a3040; }
</style>
