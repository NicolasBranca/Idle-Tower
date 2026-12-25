# Torre de Mago: plan de desarrollo

Idle de defensa con magia para iPhone, en pixel art y para uso personal. Versión 3 del plan, 25 de diciembre de 2026. El mapa pasa a verse desde arriba, con la base en el centro de un campo redondo y una torre nueva que nunca tapa a los enemigos.

Claude Code construye un hito por vez. Nicolas prueba en el teléfono, decide y aprueba. Nada de lo que le toca a Nicolas necesita una computadora.

## Cómo arrancar (Nicolas)

1. En github.com creá un repositorio **público** llamado `torre-de-mago`, con un README inicial.
2. Creá en Claude Code un proyecto con ese repositorio, o sumalo al que ya tengas para el juego. Adjuntá este archivo y las siete imágenes: `camara.png`, `mago.png`, `base.png`, `hechizos.png`, `enemigos.png`, `colosos.png` y `zonas.png`.
3. Pegá esto: «Leé plan.md hasta donde empiezan los anexos y ejecutá solo el hito H0. Antes de tocar nada, contame en cinco líneas qué vas a hacer y qué duda tenés».
4. Cuando termine un hito, probá la beta en el teléfono, uní el pull request y pedí el siguiente: «Ejecutá el hito H1 de docs/plan.md».

Hay dos paradas obligatorias. En **H1** se confirma que el iPhone aguanta y que la partida no se pierde. En **H3** jugás media hora y decidís si divierte. Si algo falla ahí, se corrige antes de seguir.

## 1. El juego en una página

Un joven aprendiz de mago está parado sobre una roca. Los monstruos llegan de todos lados y él los frena solo. Con cada zona superada crece lo que tiene bajo los pies: refugio, cabaña, torreón, torre, hasta la Gran Torre. Cada jefe vencido le deja escribir un hechizo nuevo. Y mientras se vuelve poderoso, la cámara se aleja: el mundo, los monstruos y los hechizos se vuelven enormes.

**Lo que decidió Nicolas**

- Es una defensa. La base arranca como una roca chica y, al avanzar de nivel, van cambiando la base y la zona.
- Pixel art, con diseños bien definidos.
- El mago es joven y cambia de apariencia a medida que se vuelve más poderoso.
- Al mejorar, los hechizos cambian de efecto y se agrandan.
- El mapa se ve desde arriba, para que se sienta circular y la torre no tape a los enemigos.
- Al avanzar, la cámara se aleja, porque los enemigos y los hechizos son cada vez más grandes.
- El juego es automático y premia el trabajo manual: tirar los hechizos en el momento justo y dirigir el ataque.
- Lo que engancha es armar builds, romper récords, y descubrir hechizos y mejorarlos.
- Es local, en su iPhone, y todo se gestiona desde el celular.
- Solo se usan librerías y repositorios conocidos, con muchas estrellas y mantenidos.
- Después viene un roguelike, como proyecto aparte.

**Reglas que no se rompen**

1. Sin tocar nada se llega al final. La mano suma y ningún nivel la exige.
2. Nada espera horas de reloj. Con el juego cerrado solo se junta oro.
3. La base nunca vuelve atrás.
4. Cambiar los hechizos equipados es gratis y se puede hacer en cualquier momento.
5. Todo hechizo se puede conseguir. Nada depende de un sorteo.
6. Siempre hay una próxima meta a la vista, con cuánto falta.
7. No hay rachas diarias, energía, anuncios ni monedas premium.
8. Hay tres capas permanentes y ninguna más: Cielo (estadísticas), Grimorio (hechizos) y Torre (base, récords y Pruebas).

El porqué de estas decisiones, con sus fuentes, está en el informe «Juegos idle para Torre de Mago».

**Qué está probado y qué no**

| Probado en computadora | Falta probar |
|---|---|
| La economía completa, con un bot que juega los 300 niveles | Que divierta |
| Un prototipo del combate en 2D, que coincide con la economía | Rendimiento, calor y batería en el iPhone |
| Las versiones de las librerías, juntas: tipos, pruebas, compilación y arranque | El guardado en el iPhone real |
| El paso que publica la beta y la estable, contra un repositorio local | El flujo completo dentro de GitHub |
| El mago, las 11 formas de la base, las 10 zonas y seis hechizos en sus cuatro rangos, como imagen | Los otros 24 hechizos y la lectura en movimiento |
| Base, mago y suelo en PixiJS, con la cámara en sus cuatro distancias | La animación entre una distancia y otra |

## 2. El ciclo de juego

| Cada… | Qué pasa |
|---|---|
| 15 segundos | Un **nivel**: una oleada de 8 a 30 monstruos. Los niveles ya dominados pasan hasta 5 veces más rápido |
| 10 niveles | Un **jefe**. La primera vez deja una Página para escribir un hechizo |
| 30 niveles | Una **zona** nueva: otro suelo, otros monstruos y la base sube de forma. En tres de esos cambios la cámara se aleja |
| 25 minutos de juego, más o menos | Un **Eclipse**: reinicia la corrida y paga esencia para el Cielo |
| 300 niveles | **Final** de la campaña. Después, modo infinito para los récords |

**Si la base cae o pasan 60 segundos.** Se pierde ese nivel y nada más. La base se recupera y el mago vuelve solo al último nivel superado que no sea de jefe, donde sigue juntando oro. Reintenta cuando la economía predice que pasa (función `nivel` del anexo D) o cuando Nicolas toca «Avanzar».

**Qué se abre y cuándo.** Los tiempos salen de la simulación, en automático y con cuatro sesiones de 8 minutos por día. En una sola sentada, el nivel 30 cae cerca del minuto 22.

| Nivel superado | Tiempo de juego | Se abre |
|---|---|---|
| 0 | 0 | Báculo y dirigir el ataque. Vitalidad, Fortuna y Potencia aparecen cuando alcanza el oro |
| 3 | 1 min | Foco 1, con el Orbe de Fuego de regalo, y el Pulso |
| 10 | 3 min | Grimorio y primera Página. Forma Nova |
| 20 | 8 min | Foco 2. Builds guardadas |
| 30 | 11 min | Refugio, foco 3, elemento Rayo y zona 2. El Eclipse se presenta la primera vez que te trabás |
| 50 | 25 min | Forma Haz |
| 60 | 45 min | Cabaña y elemento Tierra |
| 70 | 52 min | Foco 4 |
| 80 | 1,2 h | Forma Huella |
| 90 | 1,6 h | Casa de piedra, elemento Luz y los dos primeros Juramentos |
| 110 | 2,1 h | Forma Guardián |
| 120 | 2,5 h | Torreón, elemento Sombra, Juramentos 3 y 4, Pruebas 1 y 2 |
| 150 | 3,9 h | Torre, foco mayor, Juramentos 5 y 6 |
| 180 | 6,6 h | Torre alta, Pruebas 3 y 4 |
| 210 | 8 h | Observatorio: pistas de las resonancias |
| 240 | 11,2 h | Fortaleza, Pruebas 5 y 6 |
| 270 | 14,7 h | Ciudadela y dos Juramentos a la vez |
| 300 | 17,9 h | Gran Torre, final y modo infinito |

## 3. Combate

### Campo

- El campo es **un círculo visto desde arriba, con la base en el centro**. La simulación mide en puntos sobre un campo fijo de 390×440, con el (0, 0) en el centro. `aPantalla` y `aCampo`, en `camara.js`, pasan las posiciones a cualquier pantalla y vuelta, sin deformar el círculo.
- **La cámara es solo dibujo.** Alejarla cambia cuánto mundo entra en el campo, no las distancias ni el balance.
- Los monstruos nacen a 240 del centro, en un ángulo al azar, y caminan derecho hacia él. Eso cae en el borde de la pantalla o entre la maleza. Los grandes nacen un poco más lejos, y todos aparecen con un fundido de 0,2 segundos.
- La posición de un monstruo es la del **centro de su cuerpo**. Se frena a 92 del centro: 72 de la base y 20 suyos. Uno más grande se frena más lejos, según su tamaño, y nunca se dibuja sobre la base.
- Un monstruo común tarda 8 segundos en llegar (±10 % al azar) y un jefe, 16. «El más cercano» es al que le falta menos para llegar.
- La simulación avanza en pasos fijos de 1/30 de segundo.

### Focos y formas

El mago tiene un **báculo**, cuatro **focos** y un **foco mayor**. Cada foco lleva un hechizo. **El nivel comprado con oro es del foco, no del hechizo**: si cambiás de hechizo, el nuevo entra con el mismo nivel. Así cambiar de build no cuesta nada.

Cada foco tiene un daño por segundo que sale de la economía (`danoFoco`). El golpe es `daño por segundo × recarga × coeficiente`. El coeficiente compensa a cuántos alcanza cada forma, y salió del prototipo. Los hechizos crecen con su rango (sección 6), así que hay un coeficiente para cada uno:

| Forma | Recarga | Qué hace | Medidas en rango I, en puntos | Coeficiente en rango I / II / III / IV |
|---|---|---|---|---|
| Báculo | 0,8 s | Proyectil al más cercano | — | 1,00 |
| Orbe | 4 s | Un golpe pesado a un solo blanco | — | 1,23 en todos |
| Haz | 6 s | Línea del mago al borde, a través del blanco; pega a todos los que cruza | 18 a cada lado | 0,92 / 0,89 / 0,86 / 0,82 |
| Nova | 8 s | Explosión en un punto | radio 60 | 0,68 / 0,64 / 0,60 / 0,55 |
| Huella | 11 s | Zona en el piso: 5 s, un pulso cada 0,5 s | radio 46 | 1,17 / 1,07 / 0,99 / 0,88 |
| Guardián | 15 s | Esfera que gira alrededor de la base: 9 s, una vuelta cada 2 s, toca a cada monstruo cada 0,6 s como máximo | órbita de radio 100, alcance 40 | 0,65 / 0,66 / 0,67 / 0,69 |

- **Lo que se ve es lo que pega:** el borde del efecto coincide con el alcance. Por rango, las medidas se multiplican por 1, 1,15, 1,3 y 1,5. La órbita del Guardián no cambia.
- Cada monstruo alcanzado recibe el golpe completo. El de la Huella se divide en sus 10 pulsos y el del Guardián, en los 15 toques posibles.
- En automático, todo apunta al monstruo más cercano a la base. La Huella cae 1,2 segundos adelante en su camino.
- El foco mayor lanza cualquier hechizo en versión gigante: recarga de 30 s y 1,6 veces el tamaño. Su coeficiente se mide en el **banco de pruebas**: un programa que prueba cada hechizo en 200 peleas simuladas.
- Cinco focos de Guardián no sirven contra un jefe: piden más del doble de daño que una build variada, porque la esfera lo toca pocas veces. Es una debilidad buscada.

### El Pulso: tirar en el momento justo

- Un anillo se cierra alrededor del botón mientras el hechizo recarga. En los últimos 0,45 segundos se pone dorado.
- Un toque con el anillo dorado es un **Perfecto**: ese lanzamiento pega ×2.
- Si no tocás, el hechizo sale solo, 0,1 segundos después de estar listo, con el daño normal.
- **Solo cuenta el primer toque de cada recarga.** Tocar antes de tiempo no castiga, pero gasta la oportunidad. Así, tocar sin parar no sirve.
- No hay golpes críticos al azar. El crítico lo hace la mano.

### Dirigir el ataque

- Arrastrar en cualquier punto del campo mueve una mira que va 48 puntos por encima del dedo, para no taparla.
- El báculo y los hechizos van a ese punto mientras dura el arrastre y 4 segundos después. Luego vuelven solos al más cercano.
- Cada 60 a 120 segundos cruza una **estrella fugaz**. El automático la ignora. Si la bajás a mano, da el oro de 2 minutos.

**Cuánto rinde la mano**, medido en el prototipo como daño necesario para pasar un nivel. El 1 es lo que pide la economía, y menos es mejor. En oleadas, el primer número es del nivel 30 y el último, del 300. En jefes, el rango completo:

| Cómo se juega | Oleadas | Jefes |
|---|---|---|
| Automático | 1,16 a 0,90 | 0,84 a 0,99 |
| 60 % de Perfectos | 0,78 a 0,59 | 0,56 a 0,64 |
| 60 % de Perfectos y dirigiendo | 0,68 a 0,46 | 0,55 a 0,65 |
| 85 % de Perfectos y dirigiendo | 0,63 a 0,40 | 0,49 a 0,57 |

En la práctica, jugar bien a mano equivale a pegar entre ×1,5 y ×2 más fuerte.

### Elementos y estados

Cada elemento deja un estado que dura 4 segundos.

| Elemento | Estado | Efecto |
|---|---|---|
| Fuego | Quemado | Recibe otro 30 % del golpe a lo largo de 3 s |
| Hielo | Helado | Camina 40 % más lento; un jefe, 15 % |
| Rayo | Cargado | El próximo golpe salta a otro cercano con el 40 % de la fuerza |
| Tierra | Agrietado | Pierde el blindaje y recibe 15 % más |
| Luz | Marcado | El próximo golpe pega 40 % más y gasta la marca |
| Sombra | Maldito | Si muere así, explota por el 25 % de su vida máxima |

El daño base de cada elemento se ajusta para que los seis rindan parecido en el banco de pruebas (±10 %).

### Reacciones

Cuando un elemento golpea a un monstruo que tiene el estado de otro, el estado se gasta y ocurre una reacción. Hay 15, una por cada par, y cada una queda anotada en el Grimorio la primera vez que pasa. Tres de ejemplo:

- **Vapor** (Fuego y Hielo): una nube de 3 segundos. Los que están adentro pegan la mitad.
- **Imán** (Rayo y Tierra): junta en un punto a todos los que están a 80 puntos. Prepara una Nova.
- **Escarcha viva** (Hielo y Rayo): aturde 1 segundo y salta a otros tres.

Las otras 12 las define Claude Code en H6, dentro del presupuesto de poder de la sección 6, y son secretas.

### Monstruos

La vida total de un nivel es siempre `cantidad × vida(nivel)`. Los rasgos reparten esa vida, no la agregan.

| Rasgo | Qué hace | Cómo se le gana |
|---|---|---|
| Común | Nada especial | — |
| Veloz | Camina ×1,6 y tiene ×0,6 de vida | Orbe, Guardián |
| Blindado | Recibe 40 % menos por golpe | Tierra o un Perfecto le rompen el blindaje |
| Enjambre | Sale de a tres, con un tercio de la vida cada uno | Nova, Huella |
| Sanador | Cura 3 % por segundo a los que tiene a 60 puntos | Dirigir el ataque |
| Etéreo | Mientras camina, esquiva báculo y orbes | Haz, Huella, Guardián |
| Explosivo | Al morir daña a lo que tiene cerca, incluida la base | Matarlo lejos y acompañado |
| Pesado | Ocupa el lugar de tres: tiene la vida de los tres y camina ×0,7 | Orbe, foco mayor |

### Jefes

- **De la zona 7 en adelante son colosos:** el doble de grandes. Se frenan a unos 160 puntos del centro, con parte del cuerpo fuera de la pantalla, y así no tapan la base. El gigante es casi tan ancho como el campo: llega siempre de arriba o de abajo.
- El jefe tiene el 60 % de la vida de la pelea. El resto va en cuatro guardias abiertos en abanico, para que las builds de área también sirvan.
- **Estudio:** cada Eclipse hecho con la corrida trabada en un jefe que nunca venciste suma 10 % de daño contra él, hasta 100 %. Ningún jefe es un muro eterno.
- Cada jefe usa una o dos mecánicas de esta lista: ataque cargado con aviso de 1 segundo, escudo, invocación, división y furia con el 30 % de vida. Un Perfecto durante el aviso corta el ataque cargado.
- Toda mecánica se puede pasar en automático, aunque más lento, y **cada jefe se tiene que poder ganar con al menos dos builds distintas**.

## 4. Economía

El anexo D trae la economía completa y ejecutable. Es la referencia: el juego la porta a `src/sim/economia.ts` y una prueba compara las dos. Estos números reemplazan a los del informe de investigación, que eran una primera exploración.

| Qué | Fórmula o costo |
|---|---|
| Vida de un monstruo | 5 × 1,35^(nivel − 1) hasta el 30; después, ×1,25 por nivel |
| Ataque, por segundo de contacto | 2 × 1,10^(nivel − 1) |
| Oro por monstruo | vida / 20, mínimo 1 |
| Vida de la pelea con un jefe | vida × 1,25 × cantidad de monstruos × 16/14 |
| Daño por segundo de un foco en nivel n | 3 × n × 2^(n/10, redondeado hacia abajo) |
| Costo de pasar un foco de n a n + 1 | 4 × 1,25^n |
| Potencia: ×1,25 de daño por nivel | 20.000 × 4^k |
| Fortuna: +15 % de oro por nivel, sumado | 40 × 1,30^k |
| Vitalidad: más vida de la base | 8 × 1,07^k |
| Vida de la base con Vitalidad en nivel k | 100 × (1 + 0,1 × k) × 2^(k/25, hacia abajo) × 2^(formas ganadas) |
| Esencia de un Eclipse | 5 × ((nivel − 30) / 10)^1,7, con carga completa a los 15 minutos |

**Cuánto dura.** En automático, unas 18 horas de juego y 45 Eclipses: algo más de un mes a media hora por día.

**Lo que mostró la simulación y no hay que perder**

1. **Todos los focos cuestan lo mismo.** Por eso ninguno pasa del 35 % del daño y la build importa. En el primer modelo, un solo hechizo hacía más del 80 %.
2. **Pegar más fuerte a mano casi no acorta la campaña** (17,3 horas contra 17,9), porque cada nivel pide ×1,25. La mano necesita además un premio permanente: las medallas de la sección 8, que la bajan a unas 14 horas.
3. **Estirar una corrida trabada sale caro.** Con Eclipse a los 4 minutos sin avanzar, la campaña dura 18 horas; a los 6, 25; a los 8, 46. El juego tiene que avisar «Conviene el Eclipse» y poder hacerlo solo.
4. **Hay perillas muy sensibles.** Con la vida a ×1,24 por nivel la campaña baja a 16 horas y con ×1,26 sube a 22. Se mueve una por vez y se vuelve a correr la simulación.

**Automatizaciones**

| Qué | Desde cuándo | Cómo funciona |
|---|---|---|
| Avanzar de nivel | Siempre | Se puede pausar para quedarse juntando oro |
| Comprar de a ×1, ×10, hasta el próximo ×2 («Hito») o el máximo | Siempre | Un solo botón que rota |
| Compra automática | Primer Eclipse | Compra lo que antes se paga solo; cada línea se puede apagar |
| Eclipse automático | Tercer Eclipse | Tras N minutos sin avanzar; por defecto, 4 |

**Con el juego cerrado** se gana `50 % × oro por segundo del último nivel superado × tiempo`, con tope de 8 horas. La constelación Vigilia lo lleva a 100 % y 24 horas. No suma récords ni maestría. Al volver, un resumen muestra cuánto y por qué.

## 5. Eclipse y Cielo

**La pantalla previa al Eclipse muestra tres columnas y un botón para volver:**

| Perdés | Conservás | Ganás |
|---|---|---|
| Oro y nivel de la corrida | Forma de la base y zonas | Esencia, con el número exacto |
| Niveles de los focos | Hechizos, maestría y builds | Cuántas estrellas te alcanzan |
| Potencia, Fortuna y Vitalidad | Cielo, medallas, reliquias y récords | Si conviene ahora o sigue rindiendo |

**Cuándo conviene.** El cartel y el Eclipse automático usan la misma regla: 4 minutos sin pasar un nivel nuevo, y la esencia por minuto 10 % por debajo del mejor valor de esa corrida.

**El Cielo** es un mapa de cinco constelaciones que se encienden en orden. La estrella `i` de una rama de `n` estrellas cuesta `c × (2000 / c)^(i / (n − 1))`, redondeado, donde `c` es el costo de la primera.

| Constelación | Estrellas | Cada una da | Primera |
|---|---|---|---|
| Poder | 16 | ×1,6 de daño | 5 |
| Fortuna | 12 | ×1,6 de oro | 6 |
| Umbral | 8 | La corrida arranca al 20, 35, 45, 55, 65, 70, 75 y 80 % del récord | 7 |
| Ritmo | 8 | 5 % menos de recarga y 5 % más de daño | 8 |
| Vigilia | 6 | Con el juego cerrado, de 50 % y 8 h a 100 % y 24 h, en partes iguales | 10 |
| Polar | Sin tope | ×1,25 de daño; cuesta 120 × 1,07^k | 120 |

El primer Eclipse llega cerca del minuto 33, en el nivel 55, y paga unas 23 de esencia: alcanza para tres estrellas.

## 6. Grimorio y builds

### Descubrir

- El Grimorio es una grilla de **6 elementos por 5 formas: 30 hechizos**. Lo que falta se ve como silueta.
- La primera victoria contra cada jefe, del nivel 10 al 290, da una **Página**. Nicolas elige un elemento y una forma que ya tenga, y el hechizo se revela. Son 29 Páginas y el Orbe de Fuego inicial: alcanza justo para los 30, en el orden que él quiera.
- Cada hechizo es su forma, el estado de su elemento y un **giro** propio que lo hace distinto.
- Cada hechizo descubierto suma 5 % de daño para siempre, aunque no se use.

### Mejorar

- **Nivel del foco:** se compra con oro y se pierde con el Eclipse.
- **Maestría del hechizo:** sube con el uso y queda. Gana un punto por segundo equipado con el juego abierto, más los segundos de su recarga por cada Perfecto. El nivel `m` pide `530 × m²` puntos: 9 minutos para el primero, 80 para el tercero.
- Cada nivel de maestría da 10 % de daño a ese hechizo. En los niveles **3, 6 y 10** sube de **rango**: cambia lo que hace, cómo se ve y cuánto ocupa.

| Rango | Maestría | Tamaño | Cómo se ve (`hechizos.png`) |
|---|---|---|---|
| I | Al descubrirlo | ×1 | Solo el núcleo: una bola, un aro, un rayo fino |
| II | 3 | ×1,15 | Núcleo grande y primeros detalles: cristales, ramas, órbita |
| III | 6 | ×1,3 | Satélites, aro cortado y chispas. Se reconoce de lejos |
| IV | 10 | ×1,5 | Círculo mágico completo con runas, núcleo doble y muchas partículas |

- Que ocupe más no lo vuelve más fuerte por sí solo, porque el coeficiente lo compensa. Lo que suma poder es el cambio de comportamiento, dentro del presupuesto de más abajo.
- El tamaño en pantalla depende del rango y no de la cámara. Un hechizo descubierto tarde se ve en rango I, pero no diminuto: se dibuja con más píxeles de arte.

### Armar builds

- Una build son los hechizos de los focos y un Juramento. Hay cinco lugares para guardarlas y se cambian en tres toques o menos.
- Cada zona es débil a un elemento (×1,5) y resiste otro (×0,7). Cada elemento nuevo llega justo antes de una zona débil a él, para poder usarlo bien enseguida.
- **Juramentos:** una regla que se elige al hacer un Eclipse y dura toda esa corrida. Se abren dos en el nivel 90, dos en el 120 y dos en el 150.

| Juramento | Regla |
|---|---|
| Vigía | Lo automático pega 25 % más. Los Perfectos no duplican. Para los días de mirar |
| Pulso | Los Perfectos pegan ×3. Lo automático pega 20 % menos |
| Pureza | Si todos los focos son del mismo elemento, 60 % más de daño. No hay reacciones |
| Alquimia | Las reacciones pegan el doble. Los golpes sin reacción, 20 % menos |
| Piedra | Los que tocan la base reciben, entre todos, el 60 % de tu daño por segundo. Tus hechizos pegan 35 % menos |
| Avaro | ×2,5 de oro y 30 % menos de daño |

- **Resonancias:** diez pares de hechizos esconden un bonus si van equipados juntos y los dos tienen maestría 3.

### Presupuesto de poder

| Contenido | Límite, medido en el banco de pruebas |
|---|---|
| Giro de un hechizo | Entre 0,90 y 1,15 del daño nominal |
| Maestría 3, 6 y 10 | +10 a 15 %, +15 a 20 % y +20 a 30 % |
| Reacción | +25 a 60 % del golpe que la dispara, o un control equivalente. Una por monstruo cada 1,5 s |
| Resonancia | ×1,15 a ×1,35 |
| Todo junto, contra una build sin sinergias | ×2,5 como máximo: unos 4 niveles de ventaja |

**Prueba de variedad:** un bot arma 300 builds al azar en los niveles 60, 150 y 300. Entre las 20 mejores, ningún hechizo aparece en más del 60 % y hay al menos tres Juramentos, una vez abiertos.

### Secretos

Nicolas diseña y también juega. Para que haya algo que descubrir, este plan no cuenta todo. Son secretos: los giros y las evoluciones de los hechizos (salvo el Orbe de Fuego), 12 reacciones, las 10 resonancias, las mecánicas de los jefes desde la zona 3 y el final.

- Claude Code los inventa respetando los límites de arriba.
- Van en `src/datos/secretos.b64`, un JSON codificado para que no se lea de casualidad en un pull request.
- No se nombran en el chat, los commits, los pull requests ni los registros de pruebas. Ahí se usa solo el número.
- Las pruebas controlan que todos se puedan alcanzar y que respeten el presupuesto.
- Si Nicolas dice «mostrame los secretos», se muestran.

## 7. Mundo

### La vista

- **El mapa se ve desde arriba.** La base ocupa el centro exacto y todo pasa a su alrededor.
- **La torre nunca tapa a un enemigo.** Se dibuja siempre por debajo de ellos, y ellos se frenan antes de llegar a ella.
- El mago también se ve desde arriba: la cabeza adelante y el cuerpo corto. Los monstruos se ven de costado y se espejan según de qué lado vienen, como es común en los juegos con esta vista.
- La pelea ocurre en una arena redonda de 196 puntos de radio. Afuera el suelo es más oscuro y hay árboles, rocas o cristales (función `maleza` de `suelo.js`). Ninguno pisa la arena, así que enmarcan el círculo sin tapar la pelea.

### La cámara se aleja

Un píxel de arte ocupa siempre una cantidad entera de píxeles de la pantalla, para que nada se vea borroso. La distancia depende de la forma de la base (función `escala` de `camara.js`). En un iPhone de 390×844:

| Niveles | Formas | Píxeles de pantalla por píxel de arte | Mundo que entra | Los monstruos comunes son |
|---|---|---|---|---|
| 1 a 30 | Roca | 5 | 234×264 | Crías, más bajas que el mago |
| 31 a 90 | Refugio, Cabaña | 4 | 293×330 | Crías |
| 91 a 180 | Casa de piedra a Torre | 3 | 390×440 | Crías y los primeros adultos |
| 181 en adelante | Torre alta a Gran Torre | 2 | 585×660 | Adultos, más grandes que el mago, y pesados |

- El cambio dura 1,5 segundos, junto con el de la base, y termina en la escala entera. Durante ese rato la pelea espera.
- La función baja un escalón más si la pantalla es chica, para que la base no pise el lugar de los monstruos. Hay una prueba para cuatro tamaños de pantalla.
- La cámara no vuelve a acercarse, ni siquiera después de un Eclipse. En las primeras zonas, las crías que antes costaban ahora se ven chiquitas. Es a propósito.
- `camara.png` muestra los niveles 8, 128 y 287.

### El mago

Es joven en todas sus apariencias. Cambian la ropa, el pelo y el bastón. De cada una hay dos dibujos, que se ven en `mago.png`: el **retrato** de frente, para la pestaña Torre y el festejo del cambio, y la vista **desde arriba**, para el campo.

| Apariencia | Desde el nivel | Cómo se lo ve |
|---|---|---|
| Aprendiz | 1 | Ropa de viaje, bufanda roja y un palo como bastón |
| Iniciado | 30 | Túnica azul y primera gema |
| Mago | 90 | Sombrero y túnica violetas |
| Hechicero | 150 | Mechón blanco, hombreras y capa |
| Archimago | 210 | Pelo plateado, tiara, blanco y oro |
| Señor del Eclipse | 300 | Pelo dorado, manto negro y un eclipse detrás |

Va atada al récord, así que no se pierde con el Eclipse. El cambio se festeja junto con el de la base.

### Zonas y monstruos

`zonas.png` muestra las diez y `enemigos.png`, todas las criaturas. El suelo y su maleza salen de `suelo.js`. Cada enemigo tiene dos paletas (1 y 2), salvo el yeti y el pulpo, y dos edades: **cría**, a mitad de tamaño, y **adulto**. El monstruo que hoy es jefe, más adelante es uno más.

| Zona | Niveles | Monstruos (paleta, edad y rasgo) | Jefe de zona | Débil a / resiste |
|---|---|---|---|---|
| 1 Pradera | 1 a 30 | Limo 1 cría, común; limo 2 cría, enjambre; murciélago 1 cría, veloz; hongo 1 cría, común | Serpiente 1 | — |
| 2 Bosque | 31 a 60 | Serpiente 1 cría, común; murciélago 2 cría, veloz; mímico 1 cría, blindado | Jabalí 1 | Rayo / Tierra |
| 3 Ruinas | 61 a 90 | Fantasma 1 cría, común; mímico 2 cría, blindado; hongo 1 cría, sanador | Reptil 1 | Tierra / Fuego |
| 4 Desierto | 91 a 120 | Dino 1 cría, común; reptil 1 cría, blindado; murciélago 2 cría, veloz | Dragón 1 | Luz / Rayo |
| 5 Nieve | 121 a 150 | Limo 1 adulto, blindado; murciélago 1 cría, veloz; fantasma 1 cría, etéreo | Yeti | Sombra / Hielo |
| 6 Cavernas | 151 a 180 | Limo 1 cría, enjambre; reptil 2 cría, blindado; hongo 2 adulto, sanador | Jabalí 2 | Fuego / Sombra |
| 7 Pantano | 181 a 210 | Serpiente 2 adulta, común; limo 2 cría, enjambre; hongo 1 adulto, sanador; jabalí 1, pesado | Pulpo, coloso | Rayo / Tierra |
| 8 Volcán | 211 a 240 | Dino 1 adulto, explosivo; fantasma 2 adulto, etéreo; mímico 1 adulto, blindado; dragón 1, pesado | Dragón 2, coloso | Hielo / Fuego |
| 9 Cumbre | 241 a 270 | Limo 1 adulto, explosivo; murciélago 1 adulto, veloz; fantasma 1 adulto, etéreo; reptil 1 adulto, común; yeti, pesado | Gigante 1, coloso | Fuego y Luz / Hielo |
| 10 Umbral | 271 a 300 | Mezcla de adultos en paleta 2; dragón 2, pesado | Gigante 2, coloso. Es el final | Cambia cada 5 niveles y se avisa |

- **Jefes intermedios**, en los niveles 10 y 20 de cada zona: en las zonas 1 a 6, el adulto de una criatura de esa zona; de la 7 a la 10, un adulto al doble de tamaño. Llevan corona y aura.
- **Mitad y doble:** para la cría se usa `mitad` y para el coloso, `epx` (el algoritmo Scale2x). Las dos están en `hechizos.py` y conservan el contorno. No escalar de ninguna otra forma.
- Los pesados aparecen de a uno, en una de cada tres oleadas.

### La base

Tiene 11 formas, la Roca inicial y una más por cada zona superada: Roca, Refugio, Cabaña, Casa de piedra, Torreón, Torre, Torre alta, Observatorio, Fortaleza, Ciudadela y Gran Torre. Están en `base.png` y las dibuja la función `base` del anexo E, siempre desde arriba: murallas en anillo, torretas con techo en cono y el mago en la terraza del centro. Cada forma duplica el daño y la vida de la base. El cambio es el único momento largo del juego: 1 a 2 segundos en los que la torre se arma por anillos, de afuera hacia adentro.

## 8. Récords, Revanchas y Pruebas

- **Dos récords de nivel: automático y a mano.** Una corrida cuenta como automática hasta el primer Pulso o arrastre.
- **Fantasma:** el juego guarda en qué segundo pasó cada nivel de tu mejor corrida. Las dos se alinean en el nivel donde arrancaste, y en pantalla se ve si vas adelante o atrás, como en una carrera.
- **Libro de récords:** más niveles subidos en los primeros 10 y 20 minutos de una corrida, mayor golpe, racha de Perfectos más larga, Eclipse que más pagó y build más usada.
- **Revanchas:** cualquier jefe ya vencido se puede volver a pelear en un duelo de 16 segundos, lo que tarda en llegar a la base. Su vida se ajusta a lo que tu automático pega en ese tiempo, así que solo mide la mano: ×1,3 para la medalla de plata (cerca de 40 % de Perfectos) y ×1,6 para la de oro (cerca de 75 %).
- **Cada medalla da 1 % más de esencia para siempre.** Son 60. Es el premio permanente por jugar bien a mano.
- **Modo infinito:** desde el nivel 301, con la misma fórmula de vida. Los números comunes de JavaScript aguantan hasta pasado el nivel 3100.

**Pruebas:** intentos cortos con una regla cambiada, donde caer sí termina el intento. Las cinco primeras arrancan 50 niveles por debajo del récord que las abre y se ganan venciendo al jefe que está 30 niveles más arriba.

| Prueba | Se abre | Regla |
|---|---|---|
| 1 Un solo elemento | 120 | Todos los focos del mismo |
| 2 Manos quietas | 120 | Sin tocar nada durante el combate |
| 3 Dos focos | 180 | Báculo y dos focos |
| 4 Roca viva | 180 | La base vuelve a ser una roca, con el 10 % de la vida |
| 5 Noche corta | 240 | Los monstruos caminan ×1,6 |
| 6 Caos | 240 | Empieza en el nivel 1, sin oro ni bonus. Cada 5 niveles se elige 1 mejora entre 3. Meta: nivel 40 |

Completar cada par da una **reliquia** de ×1,15 de daño. La Prueba 6 es el banco de pruebas del roguelike que viene después.

## 9. Pantalla y controles

Medidas en puntos, sobre un iPhone de 390×844. La referencia es `camara.png`.

| Zona | Alto | Contenido |
|---|---|---|
| Área segura | 47 | Solo fondo |
| Barra superior | 44 | Oro y oro por segundo; nivel y camino al jefe; menú |
| **Campo** | **440** | La pelea. Se dirige arrastrando |
| **Hechizos** | **80** | Cinco botones de 64: cuatro focos y el foco mayor |
| Pestañas | 44 | Focos, Grimorio, Cielo, Torre, y el botón de cantidad |
| Panel | 155 | Dos columnas de mejoras, con desplazamiento |
| Área segura | 34 | Solo fondo |

- La pelea sigue con cualquier panel abierto. Grimorio y Cielo suben hasta cubrir el panel y parte del campo, y siempre dejan ver la base.
- Lo que sobra de alto en pantallas más grandes va al campo. En un iPhone SE el campo baja a 324.
- Todo lo que se toca mide 44 puntos o más; los botones de apuro, 64. Opción para zurdos que espeja la franja.
- En horizontal, un cartel pide girar el teléfono: iOS no deja fijar la orientación.
- **Números:** hasta 999, exactos. Después K y M, y desde mil millones pares de letras: 1,25 aa, 1,25 ab. No usar la B, que en español y en inglés vale distinto. Coma decimal.
- **Tutorial:** cinco frases, cada una la primera vez que hace falta:
  1. «El mago ataca solo. Mejorá el báculo.»
  2. «Tocá cuando el anillo se pone dorado: pega doble.»
  3. «Arrastrá para elegir dónde pega.»
  4. «Ganaste una Página: combiná un elemento y una forma.»
  5. «Te trabaste. El Eclipse reinicia la corrida y te deja más fuerte.»

## 10. Arte, efectos y sonido

**Fuentes.** El mago, la base, los suelos y los adornos son propios (anexo E). Los monstruos, los efectos y el sonido salen de [sparklinlabs/superpowers-asset-packs](https://github.com/sparklinlabs/superpowers-asset-packs), de Pixel-boy, licencia CC0, 1.338 estrellas. No cambia desde 2019, y no importa: son imágenes, audio y textos, sin nada que ejecutar. Usar el commit `e8674a03ab4456802f71f848c4df79eccca23f7a`. Copiar a `public/arte/` solo lo que se use, junto con su licencia.

**Monstruos**, en `rpg-battle-system/monster/`. Todos miran a la derecha, menos el fantasma, y se espejan según el lado. Los cuadros se cuentan desde 0, de izquierda a derecha y de arriba abajo.

| Criatura | Carpeta y cuadro | Columnas | Caminar | Golpeado | Ataque |
|---|---|---|---|---|---|
| Limo | `slime`, 141×107 | 5 | 0 a 4 | 22 | 5 a 9 |
| Murciélago | `bat`, 121×89 | 5 | 0 a 4 | 17 | 5 a 8 |
| Serpiente | `snake`, 147×94 | 5 | 0 a 4 | 17 | 5 a 9 |
| Fantasma | `ghost`, 112×93 | 6 | 0 a 5 | 26 a 29 | 6 a 11 |
| Hongo | `mushroom`, 192×153 | 5 | 0 a 6 | 29 a 32 | 8 a 19 |
| Dino | `dino`, 154×118 | 5 | 0 a 3 | 18 | 4 a 12 |
| Mímico | `mimic`, 213×172 | 6 | 0 a 6 | 23 y 24 | 7 a 10 |
| Reptil | `reptile`, 248×151 | 5 | 0 a 4 | 13 | 5 a 10 |
| Jabalí | `boar`, 239×178 | 6 | 0 a 6 | 20 a 22 | 8 a 18 |
| Dragón | `dragon`, 258×209 | 5 | 0 a 4 | 20 | 5 a 11 |
| Gigante | `giant`, 385×318 | 8 | 0 a 6 | 28 a 31 | 7 a 13 |
| Yeti y pulpo | `yeti.png` y `octopus.png` | Una sola imagen | Balanceo por código | Destello | Salto por código |

- **El hongo y el mímico tienen mal la medida en el nombre del archivo.** Valen las de esta tabla.
- La paleta 2 es el archivo que lleva `-2-` en el nombre. Dos nombres de la paleta 1 vienen raros: `sprite-sheet- 248x151.png` (con un espacio) y `sprite-sheet-258x209 - Copie.png`.
- `tools/atlas.py` (Python con pillow) recorta cada cuadro, arma las crías y los colosos, y junta todo en un atlas por zona. Se corre en la sesión cuando cambia algo y el resultado se sube al repositorio. El juego carga solo el de la zona actual y el de la próxima.

**Efectos de hechizos**, en `rpg-battle-system/fx/`. Son tiras horizontales; el número es el ancho de cada cuadro. La versión `-b` cambia el color.

| Archivo | Ancho | Uso |
|---|---|---|
| `9` | 79 | Bola de fuego |
| `11-b`, `11` | 83 | Llama roja y amarilla |
| `1-b`, `1` | 112 | Aro de hielo y aro dorado |
| `2`, `2-b` | 140 | Rayo azul y rosa |
| `8-b`, `8` | 193 | Rocas naranjas y grises |
| `4-b`, `4` | 102 | Medialuna de sombra, magenta y violeta |
| `3`, `13`, `14` | 127, 126, 81 | Chispa, humo y viento |

- `docs/referencia/hechizos.py` (anexo F) es la receta exacta de `hechizos.png`: seis hechizos en sus cuatro rangos, con núcleo del pack y aros, runas, cristales y rayos dibujados por código. Se porta a `src/dibujo/hechizos.ts`, sumando el radio como parámetro.
- Los otros 24 hechizos combinan esas piezas: la forma define la composición y el elemento, el núcleo y los colores.
- No usar `12.png`: es una cruz. La Luz se dibuja por código.

**Otros**

| Qué | De dónde |
|---|---|
| Íconos de hechizos | Un recorte de su efecto sobre un fondo oscuro del elemento, como en `camara.png` |
| Sonidos y música | `*/sounds/`, `*/musics/`, `medieval-fantasy/music/`, `rpg-battle-system/sound/` y `music/`. Ogg y wav. El ogg anda desde iOS 18.4; con uno anterior hay que convertirlo |
| Letras | Jersey 10 (textos), Jersey 15 (títulos), Silkscreen (números chicos). Paquetes `@fontsource`, licencia OFL |

**Reglas para que todo se vea definido**

1. Un solo tamaño de píxel en el campo, con escala entera y sin suavizado. La interfaz va aparte, a un punto por píxel.
2. Contorno oscuro de dos píxeles en el mago, la base y los adornos, como el de los monstruos.
3. Tres tonos por material: sombra, base y luz. La luz viene siempre de arriba a la izquierda.
4. El mago y los monstruos no se giran, solo se espejan. Los haces sí se giran, sin suavizar.
5. El suelo tiene menos contraste que los personajes, y cada uno lleva su sombra abajo.
6. **Orden, de abajo hacia arriba:** suelo, hechizos de piso, sombras y rocas, base y mago, monstruos (el que está más abajo en la pantalla tapa al de arriba), copas de los árboles, colosos, hechizos y números.

**Efectos:** fuertes para lo que hace la mano, casi mudos para lo automático.

| Momento | Efecto |
|---|---|
| Golpe automático | Destello blanco de 0,08 s. El hechizo, a 60 % de opacidad. Número chico y apagado, o ninguno |
| Perfecto | El hechizo a pleno color, aro dorado, número grande, tono más agudo, pausa de 0,04 s y sacudida de 4 puntos |
| Ataque cargado de un jefe | Aro en el piso, 1 segundo antes |
| Golpe a la base | Sacudida de 4 puntos y borde apagado. Nunca un destello rojo |
| Jefe vencido | Pausa de 0,1 s, explosión y un destello suave |

**Topes:** 60 monstruos a la vista (el resto espera afuera), 12 números, 150 partículas, 12 luces, 8 sonidos a la vez y una pausa de impacto cada medio segundo. Nunca más de tres destellos por segundo. Todo efecto se mide en segundos, no en cuadros.

**Ajustes:** sacudida (0, 50, 100 %), números (sí, no, solo Perfectos), destellos, música, efectos, mantener la pantalla encendida, modo zurdo y ventana del Pulso más larga. Respetar `prefers-reduced-motion`.

**Sonido:** todo por Web Audio, para no cortar la música que Nicolas esté escuchando. Arranca con el primer toque.

## 11. Arquitectura

**Decisión:** juego web instalable en la pantalla de inicio (PWA), sin servidor. Una app nativa pide una Mac.

| Pieza | Elección | Por qué |
|---|---|---|
| Reglas del juego | TypeScript puro | El mismo código juega, calcula lo offline y prueba el balance sin pantalla |
| Dibujo del campo | PixiJS 8, solo WebGL | Liviano y con soporte de pixel art. WebGPU falla en algunas versiones de Safari 27 |
| Menús | Svelte 5 | Texto y botones nítidos, sin cargar el dibujo |
| Números grandes | El `number` común | Alcanza hasta pasado el nivel 3100 |

```
src/
  sim/        reglas: economia, combate, hechizos, estados, jefes, corrida, permanente, offline, azar
  datos/      balance, zonas, monstruos, juramentos, pruebas, textos, secretos.b64
  dibujo/     PixiJS: campo, sprites, base, hechizos, efectos
  arte/       lienzo, mago (retrato), mago-arriba, base, suelo, adornos y camara (anexo E)
  sonido/     Web Audio
  ui/         Svelte: barra, franja, paneles, Grimorio, Cielo, Eclipse, ajustes
  guardado/   formato, migraciones, copias, exportar
  juego.ts    reloj, entrada y unión de todo
tools/        balance.mjs, arte.mjs (imágenes propias e íconos), atlas.py (monstruos), bot, banco de pruebas
tests/  e2e/  docs/  public/arte/
```

**Reglas de código**

- `src/sim` no importa nada de `dibujo`, `ui` ni `sonido`, y no usa `window`, `Date` ni `Math.random`. El azar lleva semilla.
- `src/sim` no sabe de la cámara. Trabaja en puntos del campo de referencia, y las órdenes de la mano pasan antes por `aCampo`.
- La simulación recibe órdenes y devuelve hechos: `avanzar(partida, dt, ordenes): Hecho[]`. Dibujo y sonido solo escuchan esos hechos.
- Todos los números del balance viven en `src/datos/balance.ts`.
- Si pasó mucho tiempo entre cuadros, se simulan como máximo 0,25 segundos. El resto se paga como offline.
- Metas: un paso de simulación en menos de 1 ms con 60 monstruos, 60 cuadros por segundo, un atlas por zona y menos de 60 MB de imágenes en memoria.
- El suelo se dibuja una sola vez al entrar a una zona (unos 0,2 s en computadora) y queda como imagen.

**Pruebas automáticas** (`npm run verificar`): tipos, reglas, economía contra el anexo D, combate contra la economía, guardado y migraciones, y una prueba de humo que abre el juego compilado en una pantalla de iPhone.

**Dependencias.** Todas confirmadas el 25/12/2026 en GitHub y npm. Van con versión exacta.

| Librería | Versión | Estrellas | Licencia |
|---|---|---|---|
| [TypeScript](https://github.com/microsoft/TypeScript) | 6.0.3 | 112.000 | Apache-2.0 |
| [Playwright](https://github.com/microsoft/playwright) (`playwright-core`) | 1.66.1 | 103.000 | Apache-2.0 |
| [Svelte](https://github.com/sveltejs/svelte) | 5.63.0 | 90.000 | MIT |
| [Vite](https://github.com/vitejs/vite) | 8.4.6 | 85.000 | MIT |
| [PixiJS](https://github.com/pixijs/pixijs) | 8.24.0 | 49.000 | MIT |
| [Vitest](https://github.com/vitest-dev/vitest) | 5.1.2 | 17.700 | MIT |
| [Fontsource](https://github.com/fontsource/fontsource) | 5.3.1 | 6.400 | MIT; letras OFL |
| [vite-plugin-pwa](https://github.com/vite-pwa/vite-plugin-pwa) | 2.0.0 | 4.300 | MIT |
| [svelte-check](https://github.com/sveltejs/language-tools) | 4.8.2 | 1.500 | MIT |
| [vite-plugin-svelte](https://github.com/sveltejs/vite-plugin-svelte) | 7.4.0 | 1.000 | MIT |

- Las dos últimas tienen menos estrellas, pero son del equipo oficial de Svelte. Se suman los tipos de Node (`@types/node`, de DefinitelyTyped) y dos acciones oficiales de GitHub, `checkout` y `setup-node`.
- **TypeScript 6.0.3 y no la 7**: `svelte-check` todavía la soporta solo de forma experimental.
- **Para sumar una dependencia:** proyecto conocido y mantenido (como referencia, más de 1.000 estrellas y cambios en los últimos seis meses), licencia libre, y el sí de Nicolas antes de instalarla.

## 12. Guardado

El riesgo más grande del proyecto es perder la partida. En iPhone, cada ícono tiene su propio almacenamiento: **borrar el ícono equivale a borrar la partida**, y no vuelve con un respaldo del teléfono.

1. **`localStorage`, dos copias alternadas**, con número de secuencia y suma de control. Se guarda cada 5 segundos, en cada compra hecha a mano y cuando la app pasa a segundo plano. Al abrir se usa la copia válida más nueva.
2. **IndexedDB**, una copia por día de los últimos siete, escritas con el juego abierto.
3. **Exportar e importar**: archivo `.txt` por la hoja de compartir, y texto para copiar y pegar. Si pasaron siete días sin exportar, el juego lo recuerda.

- Llamar a `navigator.storage.persist()` y mostrar el resultado en Ajustes.
- Las claves llevan la dirección como prefijo, para que la beta y la estable nunca se mezclen.
- El guardado tiene número de formato. Cambiarlo exige una migración y una prueba con una partida vieja.
- Si el reloj del teléfono se atrasó, el tiempo offline es cero, nunca negativo.
- Convertir `Infinity` a JSON da `null` y rompe la partida: validar antes de escribir.

```ts
interface Guardado {
  formato: 1; version: string; hora: number; secuencia: number; suma: string;
  permanente: {
    record: { automatico: number; mano: number }; esencia: { saldo: number; total: number };
    cielo: { poder: number; ritmo: number; fortuna: number; umbral: number; vigilia: number; polar: number };
    paginas: number; hechizos: Record<string, number>; // puntos de maestría de cada hechizo descubierto
    reacciones: number[]; resonancias: number[]; medallas: Record<number, 0 | 1 | 2>; reliquias: number[];
    pruebas: Record<number, number>; segundos: number; eclipses: number; estudio: number;
  };
  corrida: {
    nivel: number; mejor: number; oro: number; focos: number[]; potencia: number; fortuna: number; vitalidad: number;
    segundos: number; juramentos: number[]; manual: boolean; marcas: number[]; // segundo en que pasó cada nivel
  };
  builds: { nombre: string; hechizos: (string | null)[]; juramentos: number[] }[];
  fantasma: number[]; libro: Record<string, number>; ajustes: Record<string, unknown>;
}
```

## 13. Cómo se trabaja desde el celular

1. Nicolas pide un hito en un hilo del proyecto. Un hito es un hilo, una rama y un pull request.
2. Claude Code trabaja, corre `npm run verificar` y abre el pull request con una captura y una lista corta de qué probar.
3. GitHub publica solo esa versión en la **beta**: `https://nicolasbranca.github.io/torre-de-mago/beta/`.
4. Nicolas abre el ícono «Torre β», toca «Actualizar» y prueba. En Ajustes, «Copiar diagnóstico» junta versión, cuadros por segundo, guardado, tiempos por nivel y errores en un texto para pegar en el hilo.
5. Si está bien, une el pull request. La **estable** sale sola en `https://nicolasbranca.github.io/torre-de-mago/`, con su número de versión.

- La beta y la estable son dos íconos con partidas separadas. Se juega en serio en la estable.
- Un solo pull request abierto por vez: cada uno reemplaza a la beta anterior.
- La publicación puede tardar unos minutos en verse, por la caché de GitHub.
- Las versiones las crea GitHub al unir. No hace falta crear etiquetas a mano.
- Las decisiones nuevas se anotan en `docs/decisiones.md`: qué, por qué y cuándo.

## 14. Hitos

Van por objetivo, sin fechas. Cada uno deja algo que se puede jugar o medir en el teléfono.

### H0. Cimientos (versión 0.0.1)

**Construir**
- Extraer los anexos con el script que está al principio de esa sección y dejarlos fuera de `docs/plan.md`, que guarda el resto. Imágenes a `docs/referencia/`.
- Proyecto compilando, con una pantalla que muestra al Aprendiz sobre la roca en la Pradera, con la cámara de la sección 7, la versión y «Beta» si corresponde.
- Íconos de 180, 192 y 512, que salen de `npm run arte`, instalación, uso sin conexión y botón «Actualizar».

**Listo cuando**
- `npm run verificar` pasa en la sesión y en GitHub.
- La captura se ve como la primera pantalla de `camara.png`, sin monstruos ni hechizos.
- El pull request se publica solo en la beta.
- El ícono abre en modo avión.

**Vos, desde el celular**
- Después del primer pull request: en el repositorio, Settings → Pages → «Deploy from a branch» → `gh-pages` y carpeta raíz → Save.
- Abrí la beta en Safari, tocá Compartir → «Agregar a inicio». Después de unir, repetilo con la estable.
- Confirmá nombre e ícono ahora. Cambiarlos más adelante obliga a reinstalar.

Si GitHub rechaza el archivo de publicación por permisos, Claude Code le pasa a Nicolas el contenido y los pasos para crearlo desde github.com.

### H1. Prueba de fuego en el iPhone (0.1.0) — parada obligatoria

**Construir:** una escena de prueba con 60 y 200 monstruos del pack caminando hacia la base, 150 partículas, números y sonido, y un botón que recorre las 11 formas con su cámara, su mago y su zona; el guardado completo con un contador; y el panel de diagnóstico.

**Listo cuando** Nicolas completa esta lista en su teléfono:

| Prueba | Tiene que pasar |
|---|---|
| Sumar al contador y cerrar la app enseguida, tres veces | No se pierde más de lo último |
| Lo mismo en modo avión y tras reiniciar el teléfono | El contador sigue |
| Ver «Almacenamiento protegido» en Ajustes | Dice que sí. Si dice que no, se anota y se sigue |
| Exportar, borrar el ícono, reinstalar e importar | La partida vuelve entera |
| Volver tras un minuto, una hora y una noche | La pantalla no queda negra y el tiempo calculado es correcto |
| Recorrer las 11 formas | La cámara se aleja sin saltos y todo queda nítido al terminar |
| 30 minutos con 60 monstruos en la cámara más lejana, normal y en bajo consumo | 55 cuadros o más en normal, 28 o más en bajo consumo, sin calor molesto |
| Sonido con el interruptor de silencio y con música de fondo | Respeta el silencio y no corta la música |
| Salir de la beta, publicar otra versión y volver | Aparece «Actualizar» |

### H2. La Roca (0.2.0)

**Construir**
- Economía portada desde el anexo D y combate con el báculo.
- Zona 1 completa: 30 niveles, cuatro monstruos, jefes del 10, 20 y 30, y el primer gran cambio: de Roca a Refugio, de Aprendiz a Iniciado y la cámara que se aleja.
- Mejoras con oro, botón de cantidad, caída y vuelta al nivel anterior, ganancia con el juego cerrado.
- Bot que juega solo y a máxima velocidad.

**Listo cuando**
- La economía del juego da los mismos números que `tools/balance.mjs` en los 300 niveles.
- En automático, el combate pasa un nivel con entre 0,75 y 1,20 del daño que pide la economía. Esta prueba se extiende a cada zona nueva.
- El bot vence al primer jefe entre los minutos 2 y 5, y al del 30 antes del 25, de corrido.

### H3. El Pulso (0.3.0) — parada obligatoria

**Construir**
- Focos 1 a 3 con cuatro hechizos en rango I: Orbe y Nova, de Fuego y de Hielo.
- El Pulso, dirigir el ataque y la estrella fugaz.
- Efectos y sonidos básicos, con sus topes. Récords automático y a mano. Las tres primeras frases del tutorial.

**Listo cuando**
- Un bot que acierta 60 % de los Perfectos y dirige necesita entre 0,45 y 0,70 del daño del automático.
- Un bot que toca sin parar rinde igual o menos que el automático.
- Se distingue de un vistazo un Perfecto de un golpe común.
- El borde de cada efecto coincide con su alcance, con 6 puntos de margen como máximo.

**Vos, desde el celular:** jugá media hora, en dos o tres ratos, y contestá: ¿te dieron ganas de volver?, ¿el Pulso se siente justo?, ¿se entiende la pantalla?, ¿qué te aburrió?, ¿qué querías hacer y no pudiste? **Si no divierte, se ajusta acá.** Agregar sistemas no lo arregla.

### H4. El Eclipse (0.4.0)

**Construir:** Eclipse con pantalla previa, Cielo completo, compra y Eclipse automáticos, Estudio de jefes, cartel «Conviene el Eclipse», foco 4, y las zonas 2 a 4 con sus formas de base, sus apariencias del mago y sus cambios de cámara. Los monstruos todavía sin rasgos y los jefes sin mecánicas. Las Páginas ya se juntan y suman su 5 %; se gastan desde H5.

**Listo cuando**
- El bot repite la tabla de la sección 2 hasta el nivel 120, con ±25 % de margen.
- Cerrar la app en medio de un Eclipse no pierde ni duplica nada.
- Se puede volver atrás desde la pantalla previa.
- El cartel aparece a los 4 minutos sin avanzar.

### H5. El Grimorio (0.5.0)

**Construir:** los 30 hechizos con sus giros, los seis estados, las Páginas, la maestría con sus cuatro rangos, cada uno con su aspecto y su tamaño, la pantalla del Grimorio y el banco de pruebas de hechizos.

**Listo cuando**
- En 1.000 órdenes de elección al azar siempre se llega a los 30, y nunca falta una combinación disponible.
- Cada hechizo rinde entre 0,90 y 1,15 en los niveles 60, 150 y 300, en los cuatro rangos.
- Una lámina con los 30 hechizos en sus cuatro rangos, para que Nicolas la apruebe. Los giros secretos no se muestran.
- Ningún texto secreto aparece en el repositorio sin codificar ni en pantalla antes de tiempo.

### H6. Builds (0.6.0)

**Construir:** las 15 reacciones, los seis Juramentos, las builds guardadas, las afinidades de zona, los rasgos de los monstruos y las 10 resonancias.

**Listo cuando**
- Pasa la prueba de variedad de la sección 6.
- Cambiar de build lleva tres toques o menos.
- Cada Juramento, con una build pensada para él, queda a menos de 20 % de los demás.

### H7. El mundo (0.7.0)

**Construir:** zonas 5 a 10 con los monstruos pesados, las formas de la base y las apariencias que faltan, los 30 jefes con sus mecánicas, los colosos, el foco mayor y el final.

**Listo cuando**
- El bot termina la campaña en automático entre 15 y 22 horas de juego simulado.
- Cada jefe se gana con al menos dos builds distintas.
- Entre dos jefes nunca pasan más de 3 horas de juego.
- En ningún momento la base o un árbol tapa a un monstruo dentro de la arena.
- Con un coloso en pantalla se siguen viendo el mago, la barra de vida y los avisos de ataque.

### H8. Récords y Pruebas (0.8.0)

**Construir:** Revanchas y medallas, las seis Pruebas y sus reliquias, el fantasma, el Libro de récords y el modo infinito.

**Listo cuando**
- En las Revanchas, un bot sin Perfectos casi nunca gana la plata (menos del 10 %); con 50 % de aciertos gana la plata y con 85 %, el oro, en la mayoría de los intentos.
- La Prueba 6 se puede jugar entera y se siente distinta.

### H9. Pulido (0.9.0)

**Construir:** todos los efectos, música por zona, tutorial completo, modo zurdo, 30 cuadros por segundo cuando nadie toca la pantalla, y ajuste del balance con los diagnósticos de las partidas reales de Nicolas.

**Listo cuando**
- Media hora de juego no calienta el teléfono y el gasto de batería le parece razonable a Nicolas.
- La primera hora real queda a menos de 25 % de la simulada, o se corrige la simulación.

### H10. Versión 1.0 (1.0.0)

**Construir:** migración probada desde todas las versiones publicadas, limpieza, y `docs/roguelike.md` con lo que se reutiliza.

**Listo cuando** Nicolas juega una semana en la estable sin errores ni partidas perdidas.

### Después: el roguelike

Proyecto aparte, con su propio plan. Reutiliza `src/sim`, los 30 hechizos, las reacciones y la Prueba 6, que ya es una partida corta con mejoras a elección. Se decide después de jugar la 1.0.

## 15. Riesgos

| Riesgo | Cómo se controla |
|---|---|
| Perder la partida | Tres capas de guardado, exportar desde H1 y dos íconos separados |
| Que no divierta | Parada en H3, antes de hacer contenido |
| Alcance: 30 hechizos, 15 reacciones y 30 jefes | Todo sale de cinco formas, seis estados y cinco mecánicas, combinados como datos |
| Una build domina | Focos con el mismo costo, presupuesto de poder y prueba de variedad |
| El balance se desarma al sumar sistemas | Bot y banco de pruebas en cada pull request |
| Claude Code cambia algo ya acordado | `CLAUDE.md`, pruebas y `docs/decisiones.md` |
| Quedar pegado a una versión vieja | Número de versión a la vista y botón «Actualizar» |
| Lo grande tapa la pelea | Vista desde arriba con la base debajo de todos, hechizos automáticos translúcidos, topes y colosos que se frenan antes |
| Las imágenes grandes llenan la memoria | Un atlas por zona, y se mide en H1 |
| Los 24 hechizos que faltan no quedan al nivel de los seis de muestra | Receta en el anexo F y lámina para aprobar en H5 |
| Rojo sobre rojo en el Volcán | Suelo muy oscuro; revisarlo en el teléfono en H7 |

## 16. Decisiones abiertas

Cada una tiene un valor por defecto. Si Nicolas no dice nada, va ese.

| Decisión | Por defecto | Alternativa |
|---|---|---|
| Repositorio | Público, con GitHub Pages gratis | Privado, publicando con Cloudflare Pages: pide otra cuenta y cambiar el anexo C |
| Nombre e ícono | «Torre de Mago», con el mago de sombrero violeta | Cualquiera, pero antes de H1 |
| Apariencia del mago | La última ganada | Elegir en Ajustes cualquiera ya ganada, en H8 |
| Cámara | Se aleja sola en tres momentos | Fijarla en Ajustes en una distancia ya alcanzada |
| Secretos | Ocultos | Verlos todos y opinar antes |
| Duración de la campaña | 18 horas | Más corta: vida ×1,24 por nivel. Más larga: ×1,26 |
| Mano | Derecha, con opción zurda en H9 | Adelantar la opción a H3 |
| Avisos con el juego cerrado | No hay: exigen un servidor | Sumarlos después de la 1.0 |
