<script lang="ts">
  import { onMount } from 'svelte';
  import { useRegisterSW } from 'virtual:pwa-register/svelte';
  import { CampoInicial } from './dibujo/inicio';

  let campo: HTMLDivElement;
  const { needRefresh, updateServiceWorker } = useRegisterSW();

  onMount(() => {
    const vista = new CampoInicial();
    void vista.montar(campo);
    return () => vista.destruir();
  });
</script>

<main>
  <header>
    <span>Torre de Mago</span>
    <small>v{__VERSION__}{__BETA__ ? ' · Beta' : ''}</small>
  </header>
  <div class="campo" bind:this={campo}></div>
  <footer>
    {#if $needRefresh}
      <button onclick={() => updateServiceWorker(true)}>Actualizar</button>
    {/if}
  </footer>
</main>

<style>
  :global(html, body) { margin: 0; height: 100%; background: #15132a; overflow: hidden; overscroll-behavior: none; }
  :global(#app) { height: 100%; }
  main { height: 100%; display: flex; flex-direction: column; color: #fff; font-family: 'Jersey 10', sans-serif;
    padding: env(safe-area-inset-top) 0 env(safe-area-inset-bottom); box-sizing: border-box; }
  header { height: 44px; display: flex; align-items: center; justify-content: space-between; padding: 0 14px; font-size: 24px; }
  small { color: #a9b4d8; font-size: 18px; }
  .campo { height: min(440px, calc(100% - 44px)); position: relative; touch-action: none; }
  footer { flex: 1; display: flex; align-items: flex-start; justify-content: center; padding-top: 16px; }
  button { font: 22px 'Jersey 10', sans-serif; min-height: 44px; padding: 0 24px; background: #2f8f5b; color: #fff; border: 0; border-radius: 6px; }
</style>
