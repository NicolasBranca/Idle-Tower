// Prueba de humo: abre el juego compilado en una pantalla de iPhone, espera el campo y falla si hay errores.
import { chromium } from 'playwright-core';
import { preview } from 'vite';
const base = process.env.BASE_PATH ?? '/';
const servidor = await preview({ base, preview: { port: 4199, strictPort: true } });
const nav = await chromium.launch({
  executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const errores = [];
try {
  const pag = await nav.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'es-AR' });
  pag.on('pageerror', (e) => errores.push(String(e)));
  pag.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
  await pag.goto(`http://localhost:4199${base}`);
  await pag.waitForSelector('canvas', { timeout: 20000 });
  await pag.waitForTimeout(4000);
  await pag.screenshot({ path: 'captura.png' });
} catch (e) { errores.push(String(e)); }
await nav.close();
await servidor.close();
console.log(errores.length ? errores.join('\n') : 'humo: sin errores');
process.exit(errores.length ? 1 : 0);
