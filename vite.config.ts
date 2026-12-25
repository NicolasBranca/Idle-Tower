import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { VitePWA } from 'vite-plugin-pwa';
import { readFileSync } from 'node:fs';

const base = process.env.BASE_PATH ?? '/';
const beta = base.endsWith('/beta/');
const nombre = beta ? 'Torre β' : 'Torre de Mago';
const { version } = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string };

export default defineConfig({
  base,
  define: { __VERSION__: JSON.stringify(version), __BETA__: JSON.stringify(beta) },
  plugins: [
    svelte(),
    VitePWA({
      registerType: 'prompt', // la versión nueva se instala solo si el jugador toca "Actualizar"
      manifest: {
        id: base, start_url: base, scope: base, name: nombre, short_name: beta ? 'Torre β' : 'Torre',
        lang: 'es-AR', display: 'standalone', background_color: '#1a1c2c', theme_color: '#1a1c2c',
        icons: [192, 512].map((t) => ({ src: `icono-${t}.png`, sizes: `${t}x${t}`, type: 'image/png', purpose: 'any' })),
      },
      workbox: {
        navigateFallback: `${base}index.html`,
        navigateFallbackDenylist: beta ? [] : [/\/beta\//], // la estable no se mete con la beta
        globPatterns: ['**/*.{js,css,html,png,json,woff2,ogg,wav,mp3}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
  build: { target: 'safari17' },
});
