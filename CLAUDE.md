# Torre de Mago

Idle de defensa con magia para iPhone, como web instalable. Uso personal de Nicolas. El plan está en `docs/plan.md`.

## Cómo trabajar con Nicolas

- Hablale en español rioplatense, corto y directo. Maneja todo desde el celular: no le pidas terminal, consola ni computadora.
- Tiene base técnica, pero es su primer juego web: lo propio de los juegos, explicalo en una frase.
- Los hitos se hacen seguidos, sin frenar entre uno y otro (ver `docs/decisiones.md`).
- Si algo del plan no cierra o es ambiguo, preguntá antes de cambiarlo. Lo que se decida va a `docs/decisiones.md`.
- Si ves un error o un riesgo, avisá aunque no te lo haya preguntado.

## Comandos

- `npm run verificar`: tipos, pruebas, compilación y prueba de humo. Tiene que pasar antes de abrir un pull request.
- `npm run arte`: genera en `public/` las imágenes propias y los íconos. Corré esto antes de `npm run dev`; el build lo hace solo.
- `npm test`: solo las pruebas. `node tools/balance.mjs`: la economía de referencia.

## Reglas de código

- `src/sim` es puro: no importa dibujo, interfaz ni sonido, y no usa `window`, `Date` ni `Math.random`.
- Los números del balance viven en `src/datos/balance.ts` y coinciden con `tools/balance.mjs`. Si cambiás uno, cambiá los dos y volvé a correr la simulación.
- Cambiar el formato de la partida exige subir `formato`, escribir la migración y probarla con una partida vieja.
- Todo efecto se mide en segundos, nunca en cuadros. Respetá los topes de la sección 10 del plan.
- La simulación trabaja en puntos del campo de referencia y no sabe de la cámara.
- Nombres y textos en español. Comentarios breves, solo donde ayudan.

## Arte

- La calidad de los diseños es prioridad de Nicolas. Antes de dibujar o cambiar algo, mirá las imágenes de `docs/referencia/`; al terminar, comparalas con una captura en tamaño iPhone.
- El mapa se ve desde arriba y es redondo. La base va siempre debajo de los monstruos, y nada de la maleza pisa la arena.
- El mago, la base, los suelos y los adornos se dibujan en `src/arte/`. No los reemplaces por sprites de otra fuente.
- Escala entera siempre, sin suavizado. Los monstruos cambian de tamaño solo con `mitad` y `epx`.
- No copies personajes, logos ni sprites de otros juegos.

## Dependencias y seguridad

- Usá las de `package.json`, con versión exacta. Para sumar otra: proyecto conocido y mantenido (referencia: más de 1.000 estrellas y cambios en los últimos seis meses), licencia libre, y el sí de Nicolas antes.
- No descargues ni ejecutes código de repositorios desconocidos. El arte sale de `sparklinlabs/superpowers-asset-packs` o es propio.
- El repositorio es público: nada de claves ni datos personales.

## Secretos del juego

- `src/datos/secretos.b64` guarda lo que Nicolas quiere descubrir jugando. No nombres ni resumas su contenido en el chat, los commits, los pull requests ni los registros. Usá solo números.
- Si Nicolas dice «mostrame los secretos», mostralos.

## Al abrir un pull request

- Subí la versión en `package.json` a la del hito.
- Incluí una captura en pantalla de iPhone, qué cambió en tres líneas y una lista corta de qué probar en la beta.
- No crees etiquetas de git: la versión la crea GitHub al unir.
