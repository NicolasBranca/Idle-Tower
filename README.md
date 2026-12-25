# Torre de Mago

Idle de defensa con magia para iPhone (web instalable). El plan está en `docs/plan.md` y lo que se fue decidiendo, en `docs/decisiones.md`.

## Jugar

1. Abrí https://nicolasbranca.github.io/Idle-Tower/ en Safari.
2. Tocá Compartir y «Agregar a inicio».
3. Abrilo siempre desde el ícono: ahí se guarda la partida.

Cuando hay una versión nueva aparece el botón «Actualizar». En Menú podés exportar la partida y copiar el diagnóstico.

## Desarrollo

- `npm run verificar`: tipos, pruebas, compilación y prueba de humo.
- `npm run arte && npm run dev`: servidor local.
- `python3 tools/atlas.py <pack>`: rehace los sprites y sonidos desde `superpowers-asset-packs`.
