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

## Anexos: archivos listos para copiar

Cada bloque va tal cual a la ruta de su título. No hace falta leerlos ni copiarlos a mano: este script los extrae todos en la carpeta actual. En H0 se corre y después se borran de este documento.

```python
# python3 extraer.py plan.md
import os, re, sys
for m in re.finditer(r'^#### `([^`]+)`\n\n(`{3,4})\w*\n(.*?)\n\2$', open(sys.argv[1]).read(), re.S | re.M):
    os.makedirs(os.path.dirname(m[1]) or '.', exist_ok=True)
    open(m[1], 'w').write(m[3] + '\n'); print(m[1])
```

### Anexo A. Instrucciones para Claude Code

Va en la raíz del repositorio.

#### `CLAUDE.md`

```markdown
# Torre de Mago

Idle de defensa con magia para iPhone, como web instalable. Uso personal de Nicolas. El plan está en `docs/plan.md`.

## Cómo trabajar con Nicolas

- Hablale en español rioplatense, corto y directo. Maneja todo desde el celular: no le pidas terminal, consola ni computadora.
- Tiene base técnica, pero es su primer juego web: lo propio de los juegos, explicalo en una frase.
- Un hito por vez. Un hito es un hilo, una rama y un pull request titulado «H3: El Pulso». No arranques el siguiente sin que lo pida.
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
```

### Anexo B. Configuración

Probada junta: tipos, pruebas, compilación y arranque en una pantalla de iPhone, para la estable y para la beta. En H0, `npm install` genera `package-lock.json`, que también se sube.

#### `package.json`

```json
{
  "name": "torre-de-mago",
  "private": true,
  "version": "0.0.1",
  "type": "module",
  "engines": { "node": ">=22" },
  "scripts": {
    "dev": "vite --host",
    "tipos": "svelte-check --tsconfig ./tsconfig.json --fail-on-warnings",
    "test": "vitest run",
    "arte": "node tools/arte.mjs",
    "build": "npm run arte && vite build",
    "humo": "node e2e/humo.mjs",
    "verificar": "npm run tipos && npm test && npm run build && npm run humo"
  },
  "dependencies": {
    "@fontsource/jersey-10": "5.3.1",
    "@fontsource/jersey-15": "5.3.1",
    "@fontsource/silkscreen": "5.3.1",
    "pixi.js": "8.24.0",
    "svelte": "5.63.0"
  },
  "devDependencies": {
    "@sveltejs/vite-plugin-svelte": "7.4.0",
    "@types/node": "22.20.8",
    "playwright-core": "1.66.1",
    "svelte-check": "4.8.2",
    "typescript": "6.0.3",
    "vite": "8.4.6",
    "vite-plugin-pwa": "2.0.0",
    "vitest": "5.1.2"
  }
}
```

#### `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2023", "module": "ESNext", "moduleResolution": "bundler",
    "lib": ["ES2023", "DOM", "DOM.Iterable"],
    "types": ["vite/client", "vite-plugin-pwa/client", "svelte", "node"],
    "strict": true, "noUncheckedIndexedAccess": true, "noUnusedLocals": true,
    "allowJs": true, "skipLibCheck": true, "noEmit": true,
    "verbatimModuleSyntax": true, "isolatedModules": true
  },
  "include": ["src", "tests", "vite.config.ts"]
}
```

#### `svelte.config.js`

```js
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
export default { preprocess: vitePreprocess() };
```

#### `vite.config.ts`

```ts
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
        globPatterns: ['**/*.{js,css,html,png,json,woff2,ogg,wav}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
  build: { target: 'safari17' },
});
```

#### `index.html`

```html
<!doctype html>
<html lang="es-AR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <link rel="icon" href="%BASE_URL%icono-192.png" />
    <link rel="apple-touch-icon" href="%BASE_URL%icono-180.png" />
    <title>Torre de Mago</title>
  </head>
  <body><div id="app"></div><script type="module" src="/src/main.ts"></script></body>
</html>
```

#### `e2e/humo.mjs`

```js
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
```

#### `.gitignore`

```text
node_modules/
dist/
captura.png
public/arte/propio/
public/icono-*.png
```

### Anexo C. Publicación

Cada pull request se publica en `/beta/`. Lo que se une a `main` se publica en la raíz y crea la versión. El paso de publicación se probó contra un repositorio local; falta verlo correr en GitHub.

#### `.github/workflows/publicar.yml`

```yaml
name: Publicar
on:
  pull_request: { branches: [main] } # cada pull request sale en /beta/
  push: { branches: [main] }         # lo que se une a main sale en la versión estable
permissions: { contents: write }
concurrency: { group: publicar, cancel-in-progress: false }
jobs:
  publicar:
    if: github.event_name == 'push' || github.event.pull_request.head.repo.full_name == github.repository
    runs-on: ubuntu-latest
    env:
      CARPETA: ${{ github.event_name == 'pull_request' && 'beta' || '.' }}
      BASE_PATH: /${{ github.event.repository.name }}/${{ github.event_name == 'pull_request' && 'beta/' || '' }}
      GH_TOKEN: ${{ github.token }}
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run verificar # incluye el build con BASE_PATH
      - name: Subir a gh-pages
        run: |
          set -e
          url="https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}.git"
          git clone --quiet --depth 1 --branch gh-pages "$url" sitio || { git init --quiet -b gh-pages sitio; git -C sitio remote add origin "$url"; }
          cd sitio
          if [ "$CARPETA" = beta ]; then rm -rf beta; else find . -mindepth 1 -maxdepth 1 ! -name .git ! -name beta -exec rm -rf {} +; fi
          mkdir -p "$CARPETA"; cp -R ../dist/. "$CARPETA/"; touch .nojekyll
          git add -A
          git -c user.name=publicador -c user.email=publicador@users.noreply.github.com commit --quiet -m "$CARPETA ${GITHUB_SHA::7}" || { echo "Sin cambios"; exit 0; }
          git push --quiet origin gh-pages
      - name: Crear la versión
        if: github.event_name == 'push'
        run: |
          v="v$(node -p "require('./package.json').version")"
          gh release view "$v" >/dev/null 2>&1 || gh release create "$v" --target "$GITHUB_SHA" --title "$v" --generate-notes
```

### Anexo D. Economía de referencia

Se ejecuta con `node tools/balance.mjs`. Imprime la tabla de tiempos de la sección 2.

#### `tools/balance.mjs`

```js
// Balance de Torre de Mago: la economía completa, sin combate ni dibujo. Uso: node balance.mjs
export const P = {
  niveles: 300, zona: 30, jefeCada: 10,
  vida0: 5, vidaZona1: 1.35, vidaResto: 1.25,            // la vida crece x1,35 por nivel en la zona 1 y x1,25 después
  ataque0: 2, ataqueNivel: 1.10, oroVida: 20,            // ataque: daño por segundo de contacto; oro por monstruo = vida / 20
  aparicion: 14, viaje: 8, viajeJefe: 16, limite: 60, carrera: 5, exigenciaJefe: 1.25,     // segundos
  dano0: 3, costo0: 4, costoNivel: 1.25, hito: 10,       // focos: el daño se duplica cada 10 niveles
  abre: [0, 3, 20, 30, 70, 150],                         // nivel récord que abre el báculo, los 4 focos y el foco mayor
  potencia: [20000, 4, 1.25], fortuna: [40, 1.30, 0.15], vitalidad: [8, 1.07],
  forma: 2, porHechizo: 0.05, porMaestria: 0.10, reliquia: 1.15, estudio: 0.10,
  esencia: [5, 1.7], cargaEclipse: 900,                  // el Eclipse se carga en los primeros 15 min de la corrida
  cielo: { poder: [16, 5, 1.6], ritmo: [8, 8, 1.10], fortuna: [12, 6, 1.6], umbral: [8, 7], vigilia: [6, 10] },   // estrellas, costo de la primera, efecto
  estrellaFinal: 2000, polar: [120, 1.07, 1.25],
  umbral: [0, .2, .35, .45, .55, .65, .7, .75, .8],      // desde qué parte del récord arranca la corrida
};

export const vida = (L, p = P) => p.vida0 * p.vidaZona1 ** Math.min(L - 1, p.zona - 1) * p.vidaResto ** Math.max(0, L - p.zona);
export const ataque = (L, p = P) => p.ataque0 * p.ataqueNivel ** (L - 1);
export const oro = (L, p = P) => Math.max(1, vida(L, p) / p.oroVida);
export const monstruos = (L) => Math.min(8 + Math.floor(L / 10), 30);
export const esJefe = (L, p = P) => L % p.jefeCada === 0;
export const vidaJefe = (L, p = P) => vida(L, p) * p.exigenciaJefe * monstruos(L) * p.viajeJefe / p.aparicion;
export const danoFoco = (n, p = P) => p.dano0 * n * 2 ** Math.floor(n / p.hito);           // daño por segundo de un foco en nivel n
export const costoFoco = (n, p = P) => p.costo0 * p.costoNivel ** n;                       // oro para pasar de n a n + 1
export const esencia = (L, segundos, p = P) => (L > 30 ? Math.floor(Math.floor(p.esencia[0] * ((L - 30) / 10) ** p.esencia[1]) * Math.min(1, segundos / p.cargaEclipse)) : 0);
export const costoEstrella = (rama, i, p = P) => { const [n, c] = p.cielo[rama]; return Math.round(c * (p.estrellaFinal / c) ** (i / (n - 1))); };
export const costoPolar = (i, p = P) => Math.round(p.polar[0] * p.polar[1] ** i);

// Un nivel jugado con D de daño por segundo: [segundos que dura, daño que recibe la base, oro sin bonos]
export function nivel(L, D, rapido = false, p = P) {
  if (esJefe(L, p)) {
    const s = vidaJefe(L, p) / D;
    return [s + 1, s <= p.limite ? 5 * ataque(L, p) * Math.max(0, s - p.viajeJefe) : Infinity, vidaJefe(L, p) / vida(L, p) * oro(L, p)];
  }
  const N = monstruos(L), s = vida(L, p) / D;                                              // s: segundos para matar a uno
  const f = rapido ? Math.min(1, Math.max(1 / p.carrera, 2 * N * s / p.aparicion)) : 1, dt = p.aparicion * f / N;
  let dur = (N - 1) * dt + s, contacto = N * Math.max(0, s - p.viaje);
  if (s > dt) { dur = N * s; contacto = 0; for (let k = 0; k < N; k++) contacto += Math.max(0, s + k * (s - dt) - p.viaje); }
  return [dur + f, dur <= p.limite ? ataque(L, p) * contacto : Infinity, N * oro(L, p)];
}

// Todo lo que no se pierde con el Eclipse
export function permanente(rec, horas, cielo, p = P) {
  const formas = Math.min(10, Math.floor(rec / p.zona)), hechizos = Math.min(30, Math.floor(rec / 10) + (rec >= 3 ? 1 : 0));
  const maestria = Math.min(10, Math.floor(2.6 * Math.sqrt(horas))), reliquias = [120, 180, 240].filter((z) => rec >= z).length;
  return {
    dano: p.forma ** formas * (1 + p.porHechizo * hechizos) * (1 + p.porMaestria * maestria) * p.reliquia ** reliquias
      * p.cielo.poder[2] ** cielo.poder * p.cielo.ritmo[2] ** cielo.ritmo * p.polar[2] ** cielo.polar,
    vida: p.forma ** formas, oro: p.cielo.fortuna[2] ** cielo.fortuna, umbral: p.umbral[cielo.umbral],
  };
}

export class Corrida {
  constructor(rec, perm, p = P) {
    Object.assign(this, { p, rec, perm, n: p.abre.map((_, i) => (i ? 0 : 1)), pot: 0, fort: 0, vit: 0, oro: 0, t: 0, compras: 0, mejor: 0, precio: 0, barato: 1 });
    this.L = Math.max(1, Math.floor(rec * perm.umbral / 10) * 10 + 1);
    if (this.L > 1) { this.mejor = this.L - 1; this.oro = 40 * oro(this.L, p) * monstruos(this.L); }
  }
  dano() { return this.n.reduce((s, n) => s + danoFoco(n, this.p), 0) * this.p.potencia[2] ** this.pot * this.perm.dano; }
  vidaBase() { return 100 * (1 + 0.1 * this.vit) * 2 ** Math.floor(this.vit / 25) * this.perm.vida; }
  multOro() { return (1 + this.p.fortuna[2] * this.fort) * this.perm.oro; }
  pasa(D) { return nivel(this.L, D, false, this.p)[1] < this.vidaBase(); }
  repaso() { const L = this.L - 1; return Math.max(1, esJefe(L, this.p) ? L - 1 : L); }    // dónde junta oro si no puede avanzar
  comprar(casual) {
    const { p, n } = this, D = this.dano(), record = Math.max(this.rec, this.mejor);
    const pagar = (c) => { this.oro -= c; this.compras++; };
    const cP = () => p.potencia[0] * p.potencia[1] ** this.pot, cF = () => p.fortuna[0] * p.fortuna[1] ** this.fort, cV = () => p.vitalidad[0] * p.vitalidad[1] ** this.vit;
    while (!this.pasa(D) && cV() <= Math.min(this.oro, Math.max(0.15 * this.barato, 0.05 * this.oro))) { pagar(cV()); this.vit++; }
    if (this.precio > this.oro) return;
    const poco = 0.002 * this.oro;                                                         // lo muy barato se compra de una
    n.forEach((_, i) => { if (record >= p.abre[i]) while (costoFoco(n[i], p) < poco) { pagar(costoFoco(n[i], p)); n[i]++; } });
    while (cP() < poco) { pagar(cP()); this.pot++; }
    while (cF() < poco) { pagar(cF()); this.fort++; }
    for (;;) {                                                                             // después, lo que antes se paga solo
      const tot = n.reduce((s, k) => s + danoFoco(k, p), 0), op = [];
      n.forEach((k, i) => {
        if (record < p.abre[i]) return;
        const c = costoFoco(k, p), h = p.hito - k % p.hito, ch = c * (p.costoNivel ** h - 1) / (p.costoNivel - 1);
        const sube = (m) => (danoFoco(k + m, p) - danoFoco(k, p)) / tot;
        op.push([Math.min(c + c / sube(1), ch + ch / sube(h)), c, () => { n[i]++; }]);
      });
      op.push([cP() + cP() / (p.potencia[2] - 1), cP(), () => { this.pot++; }]);
      op.push([cF() + cF() * this.multOro() / (p.fortuna[2] * this.perm.oro), cF(), () => { this.fort++; }]);
      this.barato = Math.min(...op.map((o) => o[1]));
      const m = op.reduce((a, b) => (b[casual ? 1 : 0] < a[casual ? 1 : 0] ? b : a));
      this.precio = m[1];
      if (m[1] > this.oro) return;
      pagar(m[1]); m[2]();
    }
  }
}

// Juega días enteros. habilidad: 1 = automático; 1,5 = jugando bien a mano. medallas: esencia extra por jefe superado a mano.
export function campana({ p = P, dias = 160, horas = [9, 13, 18, 22], minutos = 8, habilidad = 1, medallas = 0, casual = false, hasta = p.niveles, trabado = 240 } = {}) {
  const cielo = { poder: 0, ritmo: 0, fortuna: 0, umbral: 0, vigilia: 0, polar: 0 }, jefes = {}, corridas = [];
  let rec = 0, act = 0, saldo = 0, total = 0, tasa = 0, pico = 0, avance = 0, estudio = 0, previo = null;
  const nueva = () => { tasa = pico = avance = 0; return new Corrida(rec, permanente(rec, act / 3600, cielo, p), p); };
  const fin = () => ({ rec, horas: act / 3600, jefes, corridas, cielo, dano: permanente(rec, act / 3600, cielo, p).dano });
  let c = nueva();
  for (let d = 0; d < dias; d++) for (const h of horas) {
    const ahora = 24 * d + h, v = cielo.vigilia / p.cielo.vigilia[0];
    if (previo !== null) c.oro += (0.5 + 0.5 * v) * tasa * Math.min(ahora - previo, 8 + 16 * v) * 3600;    // lo ganado con el juego cerrado
    avance = c.t;
    for (let ts = 0; ts < minutos * 60;) {
      c.comprar(casual);
      const contraJefe = esJefe(c.L, p) && c.L > rec ? 1 + p.estudio * Math.min(10, estudio) : 1;
      const D = c.dano() * habilidad * contraJefe, ok = c.pasa(D), L = ok ? c.L : c.repaso(), [dur, , g] = nivel(L, D, L <= c.rec, p);
      c.oro += g * c.multOro(); c.t += dur; ts += dur; act += dur;
      if (ok) { if (L > c.mejor) { c.mejor = L; c.precio = 0; avance = c.t; } c.L++; }
      if (c.mejor > rec) {
        rec = c.mejor;
        if (esJefe(rec, p)) { estudio = 0; jefes[rec] = { min: act / 60, dia: (ahora + ts / 3600 - horas[0]) / 24, eclipses: corridas.length }; }
        if (rec >= hasta) return fin();
      }
      c.perm = { ...permanente(rec, act / 3600, cielo, p), umbral: c.perm.umbral };
      const [du, , go] = nivel(c.repaso(), c.dano(), false, p); tasa = go * c.multOro() / du;
      const e = Math.floor(esencia(c.mejor, c.t, p) * (1 + medallas * Math.floor(rec / 10)));
      if (!e) continue;
      const ritmo = Math.log(1 + e / (10 + total)) / (c.t + 60); pico = Math.max(pico, ritmo);
      if (c.t - avance > trabado && ritmo < 0.9 * pico) {                                  // Eclipse
        if (c.mejor === rec && esJefe(rec + 1, p)) estudio++;
        saldo += e; total += e; corridas.push({ nivel: c.mejor, min: c.t / 60, esencia: e, compras: c.compras });
        for (;;) {                                                                         // compra siempre la estrella más barata
          const op = Object.keys(p.cielo).filter((k) => cielo[k] < p.cielo[k][0]).map((k) => [costoEstrella(k, cielo[k], p), k]);
          op.push([costoPolar(cielo.polar, p), 'polar']);
          const [costo, k] = op.reduce((a, b) => (b[0] < a[0] ? b : a));
          if (costo > saldo) break;
          saldo -= costo; cielo[k]++;
        }
        c = nueva();
      }
    }
    previo = ahora + minutos / 60;
  }
  return fin();
}

if (process.argv[1]?.endsWith('balance.mjs')) {
  const r = campana();
  for (const L of [10, 20, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300]) console.log(`nivel ${L}: ${r.jefes[L] ? `${r.jefes[L].min.toFixed(0)} min de juego, día ${Math.floor(r.jefes[L].dia) + 1}, ${r.jefes[L].eclipses} eclipses` : 'no llega'}`);
  const [a] = r.corridas;
  console.log(`total: ${r.horas.toFixed(1)} h y ${r.corridas.length} eclipses. Primer Eclipse: nivel ${a.nivel}, minuto ${a.min.toFixed(0)}, ${a.esencia} de esencia, ${a.compras} compras`);
}
```

### Anexo E. Arte propio y cámara

Dibuja lo que se ve en `mago.png` y `base.png`, y los suelos y adornos de `zonas.png`. `npm run arte` lo convierte en tiras de cuadros: el mago en el campo, ocho de reposo y dos de lanzamiento; su retrato, ocho; la base, cuatro.

#### `src/arte/lienzo.js`

```js
// Lienzo de píxeles: cada parte se dibuja con contorno, sombra y luz, para que todo comparta el mismo estilo.
const num = (h) => (parseInt(h.slice(1), 16) | 0xff000000) >>> 0;
export const TINTA = '#0d0b1a';
export class Lienzo {
  constructor(w, h) { this.w = w; this.h = h; this.px = new Uint32Array(w * h); }
  punto(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.px[y * this.w + x] = c ? num(c) : 0; }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.punto(x + i, y + j, c); }
  // Máscaras: polígono, curva cerrada suave y elipse
  poli(p) {
    const m = new Uint8Array(this.w * this.h), X = p.map((q) => q[0]), Y = p.map((q) => q[1]);
    const caja = (m.caja = [Math.max(0, Math.floor(Math.min(...X)) - 1), Math.max(0, Math.floor(Math.min(...Y)) - 1), Math.min(this.w, Math.ceil(Math.max(...X)) + 2), Math.min(this.h, Math.ceil(Math.max(...Y)) + 2)]);
    for (let y = caja[1]; y < caja[3]; y++) {
      const xs = [];
      for (let i = 0; i < p.length; i++) { const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % p.length], c = y + 0.5; if ((y1 <= c) !== (y2 <= c)) xs.push(x1 + ((c - y1) / (y2 - y1)) * (x2 - x1)); }
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.max(0, Math.ceil(xs[i] - 0.5)); x < Math.min(this.w, xs[i + 1] - 0.5); x++) m[y * this.w + x] = 1;
    }
    return m;
  }
  curva(p, n = 6) {
    const q = [], L = p.length;
    for (let i = 0; i < L; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map((k) => p[(i + k + L) % L]); for (let k = 0; k < n; k++) { const t = k / n; q.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t ** 3))); } }
    return this.poli(q);
  }
  elipse(cx, cy, rx, ry = rx) { const n = Math.max(40, Math.ceil(rx * 2)); return this.poli(Array.from({ length: n }, (_, i) => [cx + rx * Math.cos((i * 2 * Math.PI) / n), cy + ry * Math.sin((i * 2 * Math.PI) / n)])); }
  // Oscurece lo ya dibujado dentro de una máscara: sirve para sombras proyectadas
  oscurecer(m, k = 0.6) { this.px.forEach((v, i) => { if (m[i] && v) this.px[i] = ((255 << 24) | (Math.round(((v >> 16) & 255) * k) << 16) | (Math.round(((v >> 8) & 255) * k) << 8) | Math.round((v & 255) * (k + (1 - k) * 0.25))) >>> 0; }); }
  arco(x, y, w, h) { return this.poli([[x - w / 2, y + h], ...Array.from({ length: 13 }, (_, i) => [x - (w / 2) * Math.cos((i * Math.PI) / 12), y + w / 2 - (w / 2) * Math.sin((i * Math.PI) / 12)]), [x + w / 2, y + h]]); }
  // Pinta una máscara con [sombra, base, luz]. s y l son los corrimientos que definen el ancho de la sombra y de la luz.
  parte(m, [so, ba, lu], { s = [3, 2], l = [1, 1], borde = 1, dentro = null } = {}) {
    const { w, h } = this, [x0, y0, x1, y1] = m.caja; s = s.map(Math.round); l = l.map(Math.round);
    const en = (x, y) => x >= 0 && y >= 0 && x < w && y < h && m[y * w + x];
    if (borde) for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (!en(x, y) && (en(x - 1, y) || en(x + 1, y) || en(x, y - 1) || en(x, y + 1)) && (!dentro || dentro[y * w + x])) this.punto(x, y, TINTA);
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (en(x, y) && (!dentro || dentro[y * w + x])) this.punto(x, y, so && !en(x + s[0], y + s[1]) ? so : lu && !en(x - l[0], y - l[1]) ? lu : ba);
    return m;
  }
  linea(p, c, g = 1) { for (let i = 0; i + 1 < p.length; i++) { const [a, b] = [p[i], p[i + 1]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])) || 1; for (let k = 0; k <= n; k++) this.rect(Math.round(a[0] + ((b[0] - a[0]) * k) / n), Math.round(a[1] + ((b[1] - a[1]) * k) / n), g, g, c); } }
  // Contorno exterior: engrosa la silueta un píxel, como en los monstruos del pack
  contorno(c = TINTA) { const b = this.px.slice(), { w, h } = this, v = num(c); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!b[y * w + x]) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + i, Y = y + j; if (X >= 0 && Y >= 0 && X < w && Y < h && b[Y * w + X] && b[Y * w + X] !== 1) { this.px[y * w + x] = v; break; } } }
  pegar(o, x0, y0) { for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) { const v = o.px[y * o.w + x], X = x + x0, Y = y + y0; if (v && X >= 0 && Y >= 0 && X < this.w && Y < this.h) this.px[Y * this.w + X] = v; } }
}
```

#### `src/arte/mago.js`

```js
// El mago: siempre joven, con seis apariencias. Lienzo de 96x104; los pies van en x = 46, y = 94.
import { Lienzo } from './lienzo.js';
export const APARIENCIAS = [
  { nombre: 'Aprendiz', nivel: 1 }, { nombre: 'Iniciado', nivel: 30 }, { nombre: 'Mago', nivel: 90 },
  { nombre: 'Hechicero', nivel: 150 }, { nombre: 'Archimago', nivel: 210 }, { nombre: 'Señor del Eclipse', nivel: 300 },
];
export const CICLO = (2 * Math.PI) / 2.4; // la animación se repite cada 2,4 segundos
export const PIEL = ['#d98a66', '#f8c49c', '#ffe2c4'], ORO = ['#b8752a', '#ffc94d', '#fff0a8'];
export const COLORES = [
  { pelo: ['#5a2c1f', '#8f4a2b', '#c2703a'], ropa: ['#5b4636', '#8a6b4c', '#b08e64'], borde: '#d9c39a', capa: null, ojo: '#4a2c1a', gema: ['#2f8f6b', '#62d99a', '#d6ffe4'] },
  { pelo: ['#5a2c1f', '#8f4a2b', '#c2703a'], ropa: ['#24407a', '#3566b8', '#5f97e6'], borde: '#dfe9ff', capa: ['#7a2438', '#b8394f', '#e2646c'], ojo: '#2a4ba0', gema: ['#1f7fa8', '#4fd0f0', '#e2fbff'] },
  { pelo: ['#4d2436', '#8a3b3b', '#d0713f'], ropa: ['#432a78', '#6a43b5', '#9b72e0'], borde: '#ffc94d', capa: ['#2c1c55', '#432a78', '#6a43b5'], ojo: '#6a43b5', gema: ['#8a2fa8', '#d25cf0', '#ffdcff'] },
  { pelo: ['#3a2547', '#6b3f63', '#e07a4a'], ropa: ['#1c2350', '#2f3c85', '#5668c4'], borde: '#ffc94d', capa: ['#7a1f4d', '#b8326b', '#ec6690'], ojo: '#d25cf0', gema: ['#b8752a', '#ffc94d', '#fff6d0'] },
  { pelo: ['#7d86b8', '#c3cdf0', '#ffffff'], ropa: ['#a9b4d8', '#eef2ff', '#ffffff'], borde: '#ffc94d', capa: ['#1d2a70', '#2f49b0', '#5f86f0'], ojo: '#2fb4f0', gema: ['#2f7fd0', '#73eff7', '#ffffff'] },
  { pelo: ['#c9a25a', '#ffeeb0', '#ffffff'], ropa: ['#120f26', '#241d45', '#453a7a'], borde: '#ffc94d', capa: ['#0d0b1a', '#1b1538', '#3a2b6e'], ojo: '#ffb020', gema: ['#e0602a', '#ffc94d', '#ffffff'] },
];
// r: apariencia 0 a 5. t: segundos (respira y mueve la capa; se repite cada 2,4). lanza: 0 a 1, levanta el bastón. halo: solo para retratos.
export function mago(r, t = 0, lanza = 0, halo = false) {
  const L = new Lienzo(96, 104), c = COLORES[r], cx = 46, o = Math.round(Math.sin(t * CICLO)), v = Math.sin(t * CICLO + 0.6) * 1.5, y0 = 20 + (r === 5 ? -3 + o : 0), b = -Math.round((o + 1) / 2);
  const P = (pts) => pts.map(([x, y]) => [cx + x, y + y0]), B = (pts) => pts.map(([x, y]) => [cx + x, y + y0 + b]);
  // capa
  if (c.capa) {
    const a = [0, 13, 16, 19, 21, 24][r], h = [0, 64, 70, 72, 74, 76][r];
    const m = L.curva(P([[-8, 41], [0, 39], [8, 41], [a - 3, 54], [a + v, h - 4], [a * 0.55 + v, h - 1], [a * 0.2, h - 5], [-a * 0.25, h], [-a * 0.65 + v, h - 3], [-a + v, h - 2], [-a + 2, 54]]));
    L.parte(m, c.capa, { s: [4, 3], l: [2, 1] });
    if (r === 5) for (const [x, y] of [[-17, 66], [-12, 58], [15, 62], [18, 69], [-19, 72], [11, 70]]) { L.punto(cx + x, y + y0, '#ffffff'); if ((x + y) % 2) L.punto(cx + x + 1, y + y0, '#ffc94d'); }
    if (r >= 4) L.linea(P([[-a + 1 + v, h - 4], [-a * 0.65 + v, h - 5], [-a * 0.25, h - 2], [a * 0.2, h - 7], [a * 0.55 + v, h - 3], [a - 1 + v, h - 6]]), c.borde);
  }
  // pantalón y botas
  for (const x of [-6, 1]) L.parte(L.poli(P([[x, 52], [x + 5, 52], [x + 5, 66], [x, 66]])), r === 4 ? ['#3a4a86', '#5468b8', '#7f94e0'] : r < 1 ? ['#33291f', '#54452f', '#6e5c40'] : ['#17132b', '#2b2447', '#443a6b'], { s: [2, 0] });
  for (const x of [-6, 2]) { L.parte(L.poli(P([[x, 64], [x + 5, 64], [x + 5, 71], [x + (x < 0 ? 5 : 7), 74], [x - (x < 0 ? 2 : 0), 74]])), r < 1 ? ['#3b2a22', '#5e4433', '#82614a'] : r === 4 ? ORO : ['#1b1530', '#352a55', '#5a4a86'], { s: [2, 1] }); }
  // túnica corta al principio; después, un abrigo abierto que se alarga
  const largo = [60, 62, 66, 68, 70, 70][r], w = [9, 10, 12, 13, 14, 14][r];
  if (r >= 2) for (const s of [-1, 1]) {
    const cola = L.curva(B([[s * 1, 50], [s * 8, 50], [s * (w - 1), largo - 8], [s * w + v * 0.6, largo], [s * (w * 0.5) + v * 0.6, largo + 2], [s * 4 + v * 0.4, largo - 1], [s * 2, 58]]), 5);
    L.parte(cola, c.ropa, { s: [4, 1], l: [2, 1] });
    L.linea(B([[s * 2, 56], [s * 4 + v * 0.4, largo - 2], [s * (w * 0.5) + v * 0.6, largo], [s * w - s + v * 0.6, largo - 2]]), c.borde);
  }
  const cuerpo = r < 2 ? L.curva(B([[-7, 40], [0, 38], [7, 40], [8, 50], [w, largo - 1], [0, largo + 1], [-w, largo - 1], [-8, 50]]), 5) : L.curva(B([[-7, 40], [0, 38], [7, 40], [8, 50], [7, 56], [0, 57], [-7, 56], [-8, 50]]), 5);
  L.parte(cuerpo, c.ropa, { s: [5, 1], l: [2, 1] });
  const dentro = { borde: 0, dentro: cuerpo };
  if (r < 2) L.parte(L.poli(B([[-w - 2, largo - 2], [w + 2, largo - 2], [w + 2, largo + 2], [-w - 2, largo + 2]])), [null, c.borde, null], dentro);
  else { L.parte(L.poli(B([[-3, 40], [3, 40], [2, 52], [-2, 52]])), [c.ropa[0], r === 4 ? '#ccd6f5' : c.ropa[2], null], { ...dentro, s: [2, 0] }); L.linea(B([[-4, 41], [-2, 51]]), c.borde); L.linea(B([[3, 41], [2, 51]]), c.borde); }
  L.parte(L.poli(B([[-10, 51], [10, 51], [10, 54], [-10, 54]])), r < 2 ? ['#3b2a22', '#6b4a33', '#8a6448'] : ['#8a5420', '#d9963a', '#ffc94d'], { ...dentro, s: [4, 0], l: [0, 1] });
  L.rect(cx - 2, 51 + y0 + b, 4, 3, '#ffc94d'); L.punto(cx - 1, 52 + y0 + b, '#fff6d0');
  if (r === 0) L.parte(L.poli(B([[4, 53], [9, 53], [10, 59], [4, 59]])), ['#4a3325', '#7a563a', '#a87c52'], { s: [1, 1] });   // morral
  // bufanda o cuello
  if (r <= 1) { L.parte(L.curva(B([[-7, 38], [0, 36], [7, 38], [6, 42], [0, 44], [-6, 42]])), ['#8a2b2f', '#cf4640', '#f27a5e'], { s: [3, 1] }); if (r === 0) L.parte(L.poli(B([[-7, 41], [-3, 42], [-6 + v, 52], [-11 + v, 50]])), ['#8a2b2f', '#cf4640', '#f27a5e'], { s: [2, 1] }); }
  if (r >= 3) for (const s of [-1, 1]) L.parte(L.curva(B([[s * 5, 40], [s * 9, 36 - (r - 3)], [s * (14 + (r - 3)), 40], [s * 12, 46], [s * 6, 45]])), r === 3 ? ['#8a5420', '#d9963a', '#ffe08a'] : ORO, { s: [3, 2] });
  // brazo libre, con magia en la mano
  L.parte(L.curva(B([[-8, 41], [-13, 46], [-16, 51], [-12, 54], [-8, 49], [-5, 45]])), c.ropa, { s: [2, 2] });
  L.parte(L.elipse(cx - 15, 53.5 + y0 + b, 2.6, 2.6), PIEL, { s: [1, 1] });
  if (r >= 2) { const m = L.elipse(cx - 18, 47 + y0 - o, 1.5 + r * 0.6, 1.5 + r * 0.6); L.parte(m, c.gema, { s: [1, 1], borde: 0 }); }
  // bastón: rama, cristal, media luna, doble aro, alas y sol
  const by = y0 + b - Math.round(lanza * 9), bx = cx + [17, 18, 25, 22, 23, 25][r] + Math.round(lanza * 3), alto = [34, 28, 22, 19, 15, 13][r];
  L.parte(L.poli([[bx - 1, alto + 6 + by], [bx + 1.6, alto + 6 + by], [bx + 1.6, 72 + by], [bx - 1, 72 + by]]), r < 4 ? ['#4a2c1a', '#8a5a3a', '#b98552'] : ORO, { s: [1, 0], l: [1, 0] });
  if (r === 0) { L.parte(L.curva([[bx - 3, alto + 8 + by], [bx - 4, alto + 2 + by], [bx, alto - 2 + by], [bx + 5, alto + 1 + by], [bx + 4, alto + 5 + by], [bx + 1, alto + 3 + by], [bx, alto + 8 + by]]), ['#4a2c1a', '#8a5a3a', '#b98552'], { s: [1, 1] }); L.punto(bx + 1, alto + 1 + by, '#62d99a'); }
  if (r >= 2) L.parte(L.curva([[bx - 6 - r, alto - 4 + by], [bx - 5, alto + 4 + by], [bx, alto + 8 + by], [bx + 6, alto + 4 + by], [bx + 7 + r, alto - 4 + by], [bx + 4, alto + 1 + by], [bx, alto + 4 + by], [bx - 4, alto + 1 + by]]), ORO, { s: [1, 1] });
  if (r >= 1) { const g = 3 + r * 0.7; L.parte(L.poli([[bx + 0.5, alto - g - 3 + by], [bx + g + 0.5, alto + by], [bx + 0.5, alto + g + 2 + by], [bx - g + 0.5, alto + by]]), c.gema, { s: [2, 2], l: [2, 1] }); }
  if (r === 5) { for (let i = 0; i < 40; i++) { const a = (i * Math.PI) / 20; L.punto(bx + 0.5 + 9.5 * Math.cos(a), alto + by + 9.5 * Math.sin(a), i % 5 ? '#ffc94d' : '#ffffff'); } }
  // mano y manga del bastón
  L.parte(L.curva(B([[7, 41], [12, 44], [bx - cx - 1, 48 - lanza * 8], [bx - cx - 2, 52 - lanza * 8], [9, 50], [6, 46]])), c.ropa, { s: [2, 2] });
  L.parte(L.elipse(bx, 50 + by + lanza * 3, 2.8, 2.6), PIEL, { s: [1, 1] });
  // cabeza
  const hy = y0 + b;
  if (r >= 4) L.parte(L.curva([[cx - 13, 22 + hy], [cx - 15, 29 + hy], [cx - 14.5 + v * 0.5, 37 + hy], [cx - 9, 35 + hy], [cx, 34 + hy], [cx + 9, 35 + hy], [cx + 14 + v * 0.5, 37 + hy], [cx + 15, 29 + hy], [cx + 13, 22 + hy]]), c.pelo, { s: [3, 2] });
  else L.parte(L.curva([[cx - 12, 20 + hy], [cx - 13.5, 28 + hy], [cx - 11, 33 + hy], [cx, 32 + hy], [cx + 11, 33 + hy], [cx + 13.5, 28 + hy], [cx + 12, 20 + hy]]), c.pelo, { s: [3, 2] });
  for (const s of [-1, 1]) L.parte(L.elipse(cx + s * 11.5, 30 + hy, 2, 2.6), PIEL, { s: [1, 1] });
  L.parte(L.curva([[cx - 10.5, 24 + hy], [cx, 19 + hy], [cx + 10.5, 24 + hy], [cx + 10, 32 + hy], [cx + 5, 37.4 + hy], [cx, 38.6 + hy], [cx - 5, 37.4 + hy], [cx - 10, 32 + hy]]), PIEL, { s: [2, 2], l: [0, 0] });
  // cara
  const cierra = t % 3.4 > 3.25;
  for (const s of [-1, 1]) {
    const x = cx + (s < 0 ? -7 : 4), y = 28 + hy;
    if (cierra) { L.rect(x, y + 3, 4, 1, '#2a1520'); continue; }
    L.rect(x, y - 1, 4, 1, '#2a1520'); L.rect(x, y, 4, 5, '#ffffff'); L.rect(x + (s < 0 ? 1 : 0), y, 3, 5, c.ojo); L.rect(x + (s < 0 ? 2 : 1), y + 1, 1, 3, '#150a14'); L.rect(x + (s < 0 ? 1 : 0), y, 1, 2, '#ffffff'); L.rect(x, y + 5, 4, 1, PIEL[0]);
    L.linea([[x, y - 4 + (s < 0 ? 0 : 1)], [x + 3, y - 4 + (s < 0 ? 1 : 0)]], c.pelo[0]);
  }
  L.punto(cx, 33 + hy, PIEL[0]); L.rect(cx - 1, 35 + hy, 3, 1, '#9c4a3c'); L.punto(cx + 2, 34 + hy, '#9c4a3c');
  for (const x of [-9, 7]) L.rect(cx + x, 34 + hy, 2, 1, '#f59a80');
  // flequillo despeinado
  const punta = r === 5 ? 3 : 0;
  L.parte(L.poli([[-13, 28], [-14.5, 20], ...(r === 2 ? [[-10, 16], [10, 16]] : [[-12, 13], [-15 - punta, 9 - punta], [-7, 9], [-6, 4 - punta], [0, 8], [5, 3 - punta * 1.4], [7, 9], [13 + punta, 7 - punta], [12, 14]]), [15, 20], [13, 28], [10.5, 23], [8, 26], [5, 21], [2, 25], [-1, 21], [-5, 26], [-7, 22], [-10.5, 26]].map(([x, y]) => [cx + x, y + hy])), c.pelo, { s: [3, 3], l: [2, 2] });
  if (r !== 2) L.linea([[cx - 8, 14 + hy], [cx - 4, 11 + hy], [cx + 1, 11 + hy]], c.pelo[2]);
  if (r === 3) L.linea([[cx - 5, 9 + hy], [cx - 6, 16 + hy], [cx - 5, 23 + hy]], '#ffe9f2', 2);   // mechón marcado por la magia
  if (r === 2) {   // sombrero
    L.parte(L.curva([[cx - 11, 14 + hy], [cx - 8, 5 + hy], [cx - 3, -1 + hy], [cx + 7, -5 + hy], [cx + 13 + v, -1 + hy], [cx + 7, 0 + hy], [cx + 8, 6 + hy], [cx + 11, 14 + hy]].map(([x, y]) => [x, y + 6])), c.ropa, { s: [5, 2], l: [2, 1] });
    L.parte(L.curva([[cx - 20, 21 + hy], [cx - 10, 17 + hy], [cx, 18 + hy], [cx + 10, 17 + hy], [cx + 20, 21 + hy], [cx + 10, 23 + hy], [cx, 23 + hy], [cx - 10, 23 + hy]]), c.ropa, { s: [6, 1], l: [2, 1] });
    L.rect(cx - 10, 16 + hy, 21, 2, '#ffc94d'); L.rect(cx - 1, 15 + hy, 4, 4, '#ffc94d'); L.rect(cx, 16 + hy, 2, 2, '#d25cf0');
  }
  if (r >= 4) { L.linea([[cx - 12, 20 + hy], [cx - 6, 18 + hy], [cx, 19 + hy], [cx + 6, 18 + hy], [cx + 12, 20 + hy]], '#ffc94d', 2); L.parte(L.poli([[cx + 0.5, 13 + hy], [cx + 3.5, 18 + hy], [cx + 0.5, 22 + hy], [cx - 2.5, 18 + hy]]), c.gema, { s: [1, 1] }); }
  L.contorno();
  if (halo) {
    const H = new Lienzo(96, 104), hx = cx, y = 24 + hy;
    for (let i = 0; i < 160; i++) { const a = (i * Math.PI) / 80, k = i % 20 === 0 ? 33 : i % 10 === 0 ? 29 : 26; for (let q = 22; q < k; q += 0.5) H.punto(hx + q * Math.cos(a), y + q * Math.sin(a), q < 23.2 ? '#fff6d0' : q < 25 ? '#ffc94d' : '#e0602a'); }
    H.pegar(L, 0, 0); return H;
  }
  return L;
}
```

#### `src/arte/mago-arriba.js`

```js
// El mago tal como se ve en el campo: desde arriba, con la cabeza adelante y el cuerpo acortado. Lienzo de 72x72; los pies van en (36, 54).
// Usa los mismos colores que mago.js, que queda para retratos y festejos.
import { Lienzo, TINTA } from './lienzo.js';
import { CICLO, COLORES, PIEL } from './mago.js';
const ORO = ['#b8752a', '#ffc94d', '#fff0a8'];
// r: apariencia 0 a 5. t: segundos. lanza: 0 a 1, adelanta el bastón
export function magoArriba(r, t = 0, lanza = 0) {
  const L = new Lienzo(72, 72), c = COLORES[r], cx = 36, o = Math.round((Math.sin(t * CICLO) + 1) / 2), v = Math.sin(t * CICLO + 0.6) * 1.2, y0 = -o - (r === 5 ? 2 : 0);
  const P = (p, s = 1) => p.map(([x, y]) => [cx + x * s, y + y0]);
  // capa abierta alrededor del cuerpo
  if (c.capa) { const a = [0, 14, 16, 18, 19, 21][r], h = [0, 52, 53, 54, 55, 56][r]; const m = L.curva(P([[-9, 34], [0, 31], [9, 34], [a - 1, 43], [a + v, h - 3], [a * 0.5 + v, h + 1], [0, h - 1], [-a * 0.5 + v, h + 1], [-a + v, h - 3], [-a + 1, 43]])); L.parte(m, c.capa, { s: [4, 3], l: [2, 2] }); if (r >= 4) L.linea(P([[-a + 1 + v, h - 4], [-a * 0.5 + v, h - 1], [0, h - 3], [a * 0.5 + v, h - 1], [a - 1 + v, h - 4]]), c.borde); if (r === 5) for (const [x, y] of [[-16, 47], [-13, 52], [15, 46], [17, 51], [12, 53]]) L.punto(cx + x, y + y0, (x + y) % 2 ? '#ffffff' : '#ffc94d'); }
  for (const s of [-1, 1]) L.parte(L.elipse(cx + s * 4, 54 + y0 + o, 3.4, 2.6), r === 4 ? ORO : r < 1 ? ['#3b2a22', '#5e4433', '#82614a'] : ['#1b1530', '#352a55', '#5a4a86'], { s: [1, 1] });
  // túnica
  const w = [9, 10, 11.5, 12, 12.5, 12.5][r], tu = L.parte(L.curva(P([[-9, 37], [0, 34], [9, 37], [w, 46], [w - 1 + v * 0.5, 52], [0, 54], [-w + 1 + v * 0.5, 52], [-w, 46]])), c.ropa, { s: [4, 2], l: [2, 1] }), d = { borde: 0, dentro: tu };
  L.linea(P([[-w + 1 + v * 0.5, 51], [-w * 0.4, 53], [w * 0.4, 53], [w - 1 + v * 0.5, 51]]), c.borde);
  if (r >= 2) { L.parte(L.poli(P([[-2.5, 38], [2.5, 38], [3.5, 55], [-3.5, 55]])), [c.ropa[0], r === 4 ? '#ccd6f5' : c.ropa[0], null], { ...d, s: [1, 0] }); for (const s of [-1, 1]) L.linea(P([[s * 3, 40], [s * 4, 52]]), c.borde); }
  L.parte(L.poli(P([[-14, 44], [14, 44], [14, 47], [-14, 47]])), r < 2 ? ['#3b2a22', '#6b4a33', '#8a6448'] : ['#8a5420', '#d9963a', '#ffc94d'], { ...d, s: [4, 0], l: [0, 1] }); L.rect(cx - 2, 44 + y0, 4, 3, '#ffc94d'); L.punto(cx - 1, 45 + y0, '#fff6d0');
  if (r === 0) L.parte(L.poli(P([[5, 45], [10, 45], [10, 50], [5, 50]])), ['#4a3325', '#7a563a', '#a87c52'], { s: [1, 1] });
  if (r <= 1) L.parte(L.curva(P([[-9, 37], [0, 35], [9, 37], [7, 41], [0, 43], [-7, 41]])), ['#8a2b2f', '#cf4640', '#f27a5e'], { s: [3, 1] });
  // bastón
  const by = y0 - Math.round(lanza * 6), bx = cx + [17, 17, 19, 19, 20, 21][r] + Math.round(lanza * 2), al = [27, 25, 24, 22, 21, 20][r], pal = r < 4 ? ['#4a2c1a', '#8a5a3a', '#b98552'] : ORO;
  L.parte(L.poli([[bx - 1, al + 4 + by], [bx + 2, al + 4 + by], [bx + 2, 57 + by], [bx - 1, 57 + by]]), pal, { s: [1, 0], l: [1, 0] });
  if (r === 0) { L.parte(L.curva([[bx - 2, al + 6 + by], [bx - 4, al + by], [bx, al - 3 + by], [bx + 5, al + by], [bx + 4, al + 4 + by], [bx + 1, al + 2 + by], [bx + 1, al + 6 + by]]), pal, { s: [1, 1] }); L.punto(bx + 1, al + by, '#62d99a'); }
  if (r >= 2) L.parte(L.curva([[bx - 5 - r * 0.6, al - 4 + by], [bx - 5, al + 3 + by], [bx, al + 7 + by], [bx + 6, al + 3 + by], [bx + 6 + r * 0.6, al - 4 + by], [bx + 3.5, al + 1 + by], [bx, al + 3 + by], [bx - 3, al + 1 + by]]), ORO, { s: [1, 1] });
  if (r >= 1) { const g = 3 + r * 0.5; L.parte(L.poli([[bx + 0.5, al - g - 3 + by], [bx + g + 0.5, al - 1 + by], [bx + 0.5, al + g + by], [bx - g + 0.5, al - 1 + by]]), c.gema, { s: [2, 2], l: [2, 1] }); }
  if (r === 5) for (let i = 0; i < 32; i++) { const a = (i * Math.PI) / 16; L.punto(bx + 0.5 + 8.5 * Math.cos(a), al - 1 + by + 8.5 * Math.sin(a), i % 4 ? '#ffc94d' : '#ffffff'); }
  // brazos y manos
  for (const s of [-1, 1]) { const m = s > 0 ? [bx - cx, 45 - lanza * 6] : [-15, 46]; L.parte(L.curva(P([[s * 7, 37], [s * 11, 38], [m[0] - s, m[1] - 3], [m[0] - s * 2, m[1] + 2], [s * 9, 44], [s * 6, 41]])), c.ropa, { s: [2, 2] }); L.parte(L.elipse(cx + m[0], m[1] + y0, 2.6), PIEL, { s: [1, 1] }); }
  if (r >= 2) L.parte(L.elipse(cx - 17, 40 + y0 - o, 1.5 + r * 0.5), c.gema, { s: [1, 1], borde: 0 });
  if (r >= 3) for (const s of [-1, 1]) L.parte(L.curva(P([[s * 4, 36], [s * 8, 32], [s * (13 + (r - 3)), 35], [s * 12, 41], [s * 6, 41]])), r === 3 ? ['#8a5420', '#d9963a', '#ffe08a'] : ORO, { s: [2, 2] });
  // cabeza: se ve sobre todo el pelo, y la cara abajo
  const hy = y0 + 1;
  if (r >= 4) L.parte(L.curva([[cx - 14, 20 + hy], [cx - 15.5, 30 + hy], [cx - 13 + v * 0.5, 38 + hy], [cx, 35 + hy], [cx + 13 + v * 0.5, 38 + hy], [cx + 15.5, 30 + hy], [cx + 14, 20 + hy]]), c.pelo, { s: [3, 2] });
  for (const s of [-1, 1]) L.parte(L.elipse(cx + s * 12, 30 + hy, 2, 2.4), PIEL, { s: [1, 1] });
  L.parte(L.elipse(cx, 24 + hy, 13.5, 13), c.pelo, { s: [3, 3], l: [3, 3] });
  L.parte(L.curva([[cx - 11, 27 + hy], [cx, 24 + hy], [cx + 11, 27 + hy], [cx + 9.5, 34 + hy], [cx + 4, 38 + hy], [cx - 4, 38 + hy], [cx - 9.5, 34 + hy]]), PIEL, { s: [2, 2], l: [0, 0] });
  for (const s of [-1, 1]) { const x = cx + (s < 0 ? -7 : 4), y = 30 + hy; L.rect(x, y - 1, 4, 1, '#2a1520'); L.rect(x, y, 4, 4, '#ffffff'); L.rect(x + (s < 0 ? 1 : 0), y, 3, 4, c.ojo); L.rect(x + (s < 0 ? 2 : 1), y + 1, 1, 3, '#150a14'); L.rect(x + (s < 0 ? 1 : 0), y, 1, 2, '#ffffff'); }
  L.rect(cx - 1, 36 + hy, 3, 1, '#a8503f');
  if (r === 2) {
    // sombrero visto desde arriba: ala casi redonda y punta doblada
    L.parte(L.elipse(cx, 18.5 + hy, 19.5, 9.5), c.ropa, { s: [3, 4], l: [2, 2] }); L.oscurecer(L.elipse(cx + 2, 18.5 + hy, 13, 7.5), 0.72);
    L.parte(L.curva([[cx - 11, 17 + hy], [cx - 9, 9 + hy], [cx - 1, 3 + hy], [cx + 7, 1 + hy], [cx + 14, 4 + hy], [cx + 9, 6 + hy], [cx + 10, 11 + hy], [cx + 11, 17 + hy], [cx, 21 + hy]]), c.ropa, { s: [5, 2], l: [3, 2] });
    L.linea([[cx - 10, 15 + hy], [cx - 5, 18 + hy], [cx, 19 + hy], [cx + 5, 18 + hy], [cx + 10, 15 + hy]], '#ffc94d', 2); L.rect(cx - 2, 17 + hy, 5, 5, '#b8752a'); L.rect(cx - 1, 18 + hy, 3, 3, c.gema[1]);
  } else {
    // mechones que salen del remolino de la coronilla
    const n = [9, 9, 0, 10, 11, 12][r], lar = [15, 14, 0, 15.5, 15.5, 18][r], k0 = [cx - 1, 19 + hy];
    const p = []; for (let i = 0; i <= n; i++) { const a = Math.PI * (0.98 + (i / n) * 1.04), q = lar + (i % 2) * 1.5; p.push([k0[0] + 1 + q * Math.cos(a), k0[1] + 5 + q * Math.sin(a) * 0.98]); if (i < n) { const b = a + (Math.PI * 1.04) / n / 2; p.push([k0[0] + 1 + (lar - 4) * Math.cos(b), k0[1] + 5 + (lar - 4) * Math.sin(b)]); } }
    const fl = [[12, 29], [9, 26], [7, 31], [3, 26], [0, 30], [-4, 26], [-7, 31], [-10, 26], [-13, 30]].map(([x, y]) => [cx + x, y + hy]);
    const m = L.parte(L.poli([...p, ...fl]), c.pelo, { s: [3, 3], l: [2, 2] }), e = { borde: 0, dentro: m };
    for (const [a, l] of [[3.5, 10], [4.2, 11], [5, 10], [5.8, 11], [0.4, 9], [1.2, 7], [2, 7], [2.7, 9]]) { const x = k0[0] + l * Math.cos(a), y = k0[1] + l * Math.sin(a); L.linea([[k0[0] + 2 * Math.cos(a), k0[1] + 2 * Math.sin(a)], [x, y]], a > 3.2 && a < 5.2 ? c.pelo[2] : c.pelo[0]); }
    if (r === 3) L.parte(L.poli([[k0[0], k0[1] - 1], [cx - 4, 30 + hy], [cx - 7, 31 + hy], [cx - 7, 24 + hy]]), [null, '#ffffff', null], e);
    if (r >= 4) { for (const x of [-11, -10, -9, -8, -7, -6, -5, -4, 4, 5, 6, 7, 8, 9, 10, 11]) L.rect(cx + x, 25 + hy + Math.round(2 - Math.abs(x) * 0.25), 1, 2, ORO[1]); L.parte(L.poli([[cx, 21 + hy], [cx + 4, 26 + hy], [cx, 30 + hy], [cx - 4, 26 + hy]]), c.gema, { s: [1, 1] }); }
  }
  L.contorno(); return L;
}
```

#### `src/arte/base.js`

```js
// La base vista desde arriba: 11 formas, de la Roca a la Gran Torre. Lienzo de 260x260; el centro del campo es (130, 134).
// Cada cuerpo es un cilindro: se ve su techo redondo y apenas el borde de abajo del muro, que le da volumen.
import { Lienzo, TINTA } from './lienzo.js';
export const FORMAS = ['Roca', 'Refugio', 'Cabaña', 'Casa de piedra', 'Torreón', 'Torre', 'Torre alta', 'Observatorio', 'Fortaleza', 'Ciudadela', 'Gran Torre'];
export const RADIO = [40, 44, 50, 58, 64, 70, 88, 94, 100, 105, 107]; // en píxeles de arte
export const CENTRO = [130, 134];
const CICLO = (2 * Math.PI) / 2.4; // la animación se repite cada 2,4 segundos
const GRIS = ['#262a45', '#3a4364', '#536187', '#7386ab', '#9db1ce', '#cbd9ea'], CLARA = ['#3b3a5e', '#5b5f8c', '#8189b8', '#abb5d8', '#d3dbf0', '#f4f7ff'];
const MADERA = ['#4a2c1f', '#7d4c32', '#a86f45', '#cf9a63'], ORO = ['#a8641f', '#f0a93a', '#ffd766', '#fff3b8'];
const TEJA = { roja: ['#6b1f33', '#a83244', '#d9525a', '#f08a7a'], violeta: ['#3d2170', '#6b3fb0', '#9468dc', '#c3a0f5'], azul: ['#1c2f75', '#2f5cc4', '#5a94ee', '#a3cbff'], paja: ['#7a5230', '#b98a4a', '#e0b86a', '#f7dc9a'] };
const PASTO = ['#245a3b', '#3a8350', '#5cab5c'];
const TAU = Math.PI * 2, tono = (S, i) => S[Math.max(0, Math.min(S.length - 1, Math.round(i)))];
export function base(f, t = 0) {
  const L = new Lienzo(260, 260), [cx, cy] = CENTRO, S = f >= 9 ? CLARA : GRIS, az = (a, b = 0) => { const n = Math.sin(a * 127.1 + b * 311.7 + f * 17.3) * 43758.5453; return n - Math.floor(n); };
  const cada = (x, y, r, fn) => { for (let j = Math.floor(y - r - 1); j <= y + r + 1; j++) for (let i = Math.floor(x - r - 1); i <= x + r + 1; i++) { const dx = i - x, dy = j - y, d = Math.hypot(dx, dy); if (d <= r + 0.3) { const c = fn(dx, dy, d, (Math.atan2(dy, dx) + TAU) % TAU); if (c) L.punto(i, j, c); } } };
  const luz = (dx, dy, d) => (d ? -(dx * 0.62 + dy * 0.78) / d : 0); // 1 mira a la luz (arriba a la izquierda), -1 le da la espalda
  const sombra = (x, y, r, k = 0.6) => L.oscurecer(L.elipse(x, y, r), k);
  // Pared curva de un cilindro: lo que asoma debajo del techo
  const pared = (x, y, r, h, C, alto = 4) => {
    for (let i = Math.floor(-r - 1); i <= r + 1; i++) { const e = Math.sqrt(Math.max(0, (r + 0.3) ** 2 - i * i)), u = Math.asin(Math.max(-1, Math.min(1, i / (r + 0.3)))); if (Math.abs(i) > r + 0.3) continue;
      for (let j = 0; j <= h; j++) { const fila = Math.floor(j / alto), ancho = 7 / r, k = Math.floor((u + (fila % 2) * ancho * 0.5) / ancho), junta = j % alto === alto - 1 || Math.abs((u + (fila % 2) * ancho * 0.5) / ancho - k) < 0.7 / (ancho * r); L.punto(x + i, y + e + j, tono(C, (junta ? 0.6 : 2.1) - Math.sin(u) * 1.1 + (az(k + x, fila + r) > 0.75 && !junta ? 0.8 : 0))); }
      L.punto(x + i, y + e + h + 1, TINTA); }
    for (const s of [-1, 1]) L.rect(x + s * (r + 1), y, 1, h + 2, TINTA);
  };
  // Piso de lajas en anillos
  const lajas = (x, y, r, C, o = 0, paso = 7) => cada(x, y, r, (dx, dy, d, a) => { const an = Math.floor(d / paso), n = Math.max(4, Math.round((an + 0.5) * paso * 0.7)), q = ((a / TAU) * n + (an % 2) * 0.5) % n, k = Math.floor(q), junta = d % paso < 1 || (q - k) * ((TAU * d) / n) < 1; return tono(C, (junta ? 1.7 : 2.9) + o + (junta ? 0 : az(k, an + r) * 0.9 - 0.2)); });
  // Almenas alrededor de un borde
  const almenas = (x, y, r, g, C) => { const n = Math.max(8, Math.round((r * TAU) / 11)); cada(x, y, r, (dx, dy, d, a) => { if (d < r - g) return null; const q = (a / TAU) * n * 2 + 0.5, k = Math.floor(q) % 2, bo = (q - Math.floor(q)) * ((TAU * d) / (n * 2)) < 1; if (d < r - g + 1.1) return C[0]; return k ? tono(C, 1.5) : bo ? C[0] : tono(C, 3.7 + luz(dx, dy, d) * 1.3); }); };
  const borde = (x, y, r) => cada(x, y, r + 1, (dx, dy, d) => (d > r + 0.3 ? TINTA : null));
  // Cilindro con terraza. y es el nivel del suelo donde apoya; devuelve el y de su techo
  const torre = (x, y, r, h, C = S, { alm = 5, piso = 0 } = {}) => { const Y = y - h; sombra(x + h * 0.5, y + h * 0.35, r + 1); borde(x, Y, r); pared(x, Y, r, h, C); lajas(x, Y, r, C, piso); if (alm) almenas(x, Y, r, alm, C); return Y; };
  // Techo en cono: la punta queda corrida hacia arriba y cada cara toma luz según mira
  const cono = (x, y, r, C, { punta = 0.3, bola = true, filas = 4 } = {}) => {
    borde(x, y, r); const py = y - r * punta;
    cada(x, y, r, (dx, dy, d) => { const ex = dx, ey = dy + r * punta, D = Math.hypot(ex, ey) || 1, ux = ex / D, uy = ey / D, b = -(uy * r * punta), c = r * r * (punta * punta - 1), lim = -b + Math.sqrt(Math.max(0, b * b - c)), q = D / Math.max(1, lim), fila = Math.floor(q * filas), an = (Math.atan2(uy, ux) / TAU + 1) % 1, cas = Math.floor(an * (10 + fila * 5) + (fila % 2) * 0.5), v = luz(ux, uy, 1); const j = q * filas - fila; return tono(C, 1.35 + v * 1.25 + (j > 0.78 ? -0.9 : 0) + (az(cas, fila + x) > 0.72 ? 0.5 : 0)); });
    if (bola) { L.rect(x - 2, py - 3, 5, 5, TINTA); L.rect(x - 1, py - 2, 3, 3, ORO[1]); L.punto(x - 1, py - 2, ORO[3]); }
  };
  const torreta = (x, y, r, h, C, techo) => { const Y = torre(x, y, r, h, C, { alm: techo ? 0 : 4 }); if (techo) { cono(x, Y - 1, r + 2, TEJA[techo]); if (h >= 9) L.rect(x - 1, y + r - h * 0.5 - 2, 3, 5, TINTA), L.rect(x, y + r - h * 0.5 - 1, 1, 3, ORO[2]); } return Y; };
  // Muralla en anillo: camino de ronda arriba, cara interior al norte y cara exterior al sur
  const muralla = (r, g, h, C, patio) => {
    const Y = cy - h; borde(cx, Y, r); pared(cx, Y, r, h, C); const ri = r - g;
    cada(cx, Y, r, (dx, dy, d, a) => { if (d < ri) { const piso = Math.hypot(dx, dy - h) <= ri; return piso ? null : tono(C, 1.2 + (Math.floor(dy / 3) % 2 ? 0.6 : 0)); } const n = Math.round(d * 0.8), q = (a / TAU) * n, k = Math.floor(q); return tono(C, q - k < 0.16 ? 2 : 3 + az(k, 3) * 0.7); });
    cada(cx, cy, ri, (dx, dy, d, a) => (Math.hypot(dx, dy + h) <= ri ? patio(dx, dy, d, a) : null));
    almenas(cx, Y, r, 4, C); cada(cx, Y, ri + 1, (dx, dy, d) => (d > ri ? TINTA : null)); L.oscurecer((() => { const m = L.elipse(cx, cy, ri), q = L.elipse(cx + 3, cy + 5, ri); m.forEach((v, i) => { if (q[i]) m[i] = 0; }); return m; })(), 0.72);
    return Y;
  };
  const pastoP = (dx, dy) => { const n = az(Math.floor(dx / 5), Math.floor(dy / 4)); return n > 0.8 ? PASTO[2] : n < 0.3 ? PASTO[0] : PASTO[1]; };
  const tierraP = (dx, dy) => { const n = az(Math.floor(dx / 6), Math.floor(dy / 5)); return n > 0.75 ? '#ad895f' : n < 0.3 ? '#7a5a3f' : '#94704d'; };
  const losaP = (C, o) => (dx, dy, d, a) => { const an = Math.floor(d / 8), n = Math.max(6, Math.round(an * 5.5)), q = (a / TAU) * n + (an % 2) * 0.5, k = Math.floor(q); return tono(C, d % 8 < 1 || (q - k) * ((TAU * d) / n) < 1 ? 1.1 + o : 2 + o + az(k, an) * 0.8); };
  const puerta = (y, w, h, C = MADERA) => { L.parte(L.arco(cx, y - h, w + 4, h), [S[1], S[4], S[5]], { s: [2, 0] }); L.parte(L.arco(cx, y - h + 2, w, h - 2), [C[0], C[1], C[2]], { s: [2, 0] }); L.rect(cx, y - h + 3, 1, h - 3, TINTA); L.punto(cx + 2, y - h / 2, ORO[2]); };
  const ventana = (x, y, C = ORO) => { L.rect(x - 2, y - 3, 5, 7, TINTA); L.rect(x - 1, y - 2, 3, 5, C[1]); L.rect(x - 1, y - 2, 2, 2, C[3]); };
  const pendon = (x, y, C, h = 13) => { L.parte(L.poli([[x - 4, y], [x + 4, y], [x + 4, y + h], [x, y + h - 4], [x - 4, y + h]]), [C[0], C[1], C[2]], { s: [2, 0] }); L.rect(x - 5, y - 1, 11, 2, ORO[1]); L.rect(x - 1, y + 4, 2, 2, ORO[2]); };
  const bandera = (x, y, C) => { const v = Math.sin(t * CICLO * 2 + x) * 1.5; L.linea([[x, y], [x, y - 13]], TINTA, 2); L.parte(L.poli([[x + 1, y - 14], [x + 7, y - 13 + v], [x + 13, y - 12 - v], [x + 11, y - 9 - v], [x + 13, y - 6 - v], [x + 7, y - 7 + v], [x + 1, y - 7]]), [C[0], C[1], C[2]], { s: [1, 2] }); };
  const cristal = (x, y, k, C) => { y += Math.sin(t * CICLO + x) * 2; L.parte(L.poli([[x, y - 9 * k], [x + 4.5 * k, y - 2 * k], [x, y + 9 * k], [x - 4.5 * k, y - 2 * k]]), C, { s: [2 * k, 1], l: [2, 2] }); L.punto(x - 1, y - 3 * k, '#ffffff'); };
  const AZUL = ['#2a7fc4', '#73eff7', '#ffffff'], ROSA = ['#8a4fd0', '#d9a6ff', '#ffffff'];
  const roca = (x, y, r, C = GRIS) => {
    const p = Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * TAU + 0.2, q = r * (0.88 + az(i, x) * 0.16); return [x + q * Math.cos(a), y + q * 0.94 * Math.sin(a)]; }), m = L.parte(L.poli(p), [C[1], C[2], C[4]], { s: [r * 0.24, r * 0.3], l: [2, 2] }), d = { borde: 0, dentro: m };
    const q = p.map(([a, b]) => [x + (a - x) * 0.6 - r * 0.07, y + (b - y) * 0.58 - r * 0.12]); L.parte(L.poli(q), [C[3], C[3], C[5]], { ...d, l: [r > 20 ? 2 : 1, r > 20 ? 2 : 1] });
    if (r > 14) { for (const i of [1, 4, 6, 9]) L.linea([q[i], p[i]], i > 6 ? C[4] : C[1]); L.linea([[x - r * 0.3, y - r * 0.1], [x - r * 0.08, y + r * 0.06], [x - r * 0.14, y + r * 0.24]], C[2]); }
  };
  const mata = (x, y) => { for (const [q, z] of [[-3, 4], [-1, 7], [1, 6], [3, 4]]) L.linea([[x + q, y], [x + q * 1.6, y - z]], PASTO[q < 0 ? 2 : 1]); };
  const arbusto = (x, y, r) => L.parte(L.poli(Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * TAU, q = r * (0.9 + 0.12 * Math.abs(Math.sin(a * 3.5))); return [x + q * Math.cos(a), y + q * 0.9 * Math.sin(a)]; })), PASTO, { s: [r * 0.4, r * 0.45], l: [r * 0.25, r * 0.25] });
  const polar = (r, g) => [cx + r * Math.cos((g * Math.PI) / 180), cy + r * Math.sin((g * Math.PI) / 180)];
  const valla = (r, n, sinSur) => { for (let i = 0; i < n; i++) { const g = -90 + (i / n) * 360; if (sinSur && Math.abs(((g - 90 + 540) % 360) - 180) < sinSur) continue; const [x, y] = polar(r, g); L.parte(L.poli([[x - 3, y - 4], [x + 3, y - 4], [x + 3, y + 4], [x - 3, y + 4]]), [MADERA[0], MADERA[1], MADERA[2]], { s: [2, 0] }); L.parte(L.elipse(x, y - 4, 3, 2.4), [MADERA[2], MADERA[3], '#efc48c'], { s: [1, 1], l: [1, 1] }); } };
  const tarima = (y, r) => { sombra(cx + 2, y + 3, r + 1, 0.65); borde(cx, y, r); pared(cx, y, r, 3, [MADERA[0], MADERA[0], MADERA[1], MADERA[1], MADERA[2], MADERA[2]], 9); cada(cx, y, r, (dx, dy, d) => (d > r - 2 ? tono(MADERA, 2 + luz(dx, dy, d)) : tono(MADERA, (dy + 40) % 5 === 0 ? 0.6 : 1.8 + az(Math.floor((dy + 40) / 5), Math.floor(dx / 17 + az(Math.floor((dy + 40) / 5)))) * 1.2))); };
  const puente = (r1, r2, g, w, z1, z2, C) => { const n = Math.ceil(r2 - r1); for (let i = 0; i <= n; i++) { const [x, y] = polar(r1 + i, g), z = z1 + ((z2 - z1) * i) / n, a = (g * Math.PI) / 180, nx = -Math.sin(a), ny = Math.cos(a); for (let k = -w - 1; k <= w + 1; k += 0.5) L.punto(x + nx * k, y - z + ny * k, Math.abs(k) > w ? TINTA : Math.abs(k) > w - 2 ? C[4] : i % 5 === 0 ? C[2] : C[3]); } };
  let alto = 0; const R = RADIO[f];
  if (f === 0) { for (const [r, g, k] of [[33, 28, 9], [35, 160, 8], [34, 215, 6], [34, 70, 7]]) roca(...polar(r, g), k); roca(cx, cy, 35); alto = 3; for (const g of [20, 65, 110, 150, 200, 250, 330]) mata(...polar(37, g)); }
  if (f === 1) {
    cada(cx, cy, 42, (dx, dy, d, a) => (d < 40 + 2 * Math.sin(a * 9) ? tierraP(dx, dy) : null)); valla(41, 26, 24); roca(cx, cy - 2, 25); alto = 5;
    const [x, y] = polar(29, 30); borde(x, y, 12); cada(x, y, 12, (dx, dy, d, a) => { const k = Math.floor((a / TAU) * 10); return tono(TEJA.paja, (k % 2 ? 1.2 : 2.2) + luz(dx, dy, d) * 0.9); }); L.rect(x - 1, y - 1, 3, 3, MADERA[0]);
    const [u, v] = polar(30, 128); for (let i = 0; i < 8; i++) L.parte(L.elipse(u + 8 * Math.cos(i * 0.785), v + 6.5 * Math.sin(i * 0.785), 2.6, 2.2), [GRIS[1], GRIS[3], GRIS[4]], { s: [1, 1] }); const k = Math.sin(t * CICLO * 3); L.parte(L.elipse(u, v, 4.5 + k * 0.6, 4 - k * 0.5), ['#d9412f', '#ff8a30', '#ffc94d'], { s: [1, 1], borde: 0 }); L.rect(u - 1, v - 2, 3, 3, '#fff3b8');
  }
  if (f === 2) {
    cada(cx, cy, 49, (dx, dy, d, a) => (d < 47 + 2 * Math.sin(a * 11) ? (Math.abs(dx) < 7 && dy > 0 ? tierraP(dx, dy) : pastoP(dx, dy)) : null)); valla(47, 30, 14);
    for (const [r, g, k] of [[41, 205, 6], [40, 155, 7], [41, -25, 6], [40, 30, 7], [41, 60, 5]]) arbusto(...polar(r, g), k);
    const Y = cy - 9; sombra(cx + 5, cy + 4, 34); borde(cx, Y, 31); pared(cx, Y, 31, 9, [MADERA[0], MADERA[0], MADERA[1], MADERA[2], MADERA[2], MADERA[3]], 3); puerta(cy + 32, 9, 11); ventana(cx - 16, cy + 22); ventana(cx + 16, cy + 22);
    cono(cx, Y - 1, 34, TEJA.roja, { punta: 0.12, bola: false, filas: 6 }); L.parte(L.poli([[cx + 18, Y - 24], [cx + 26, Y - 24], [cx + 26, Y - 13], [cx + 18, Y - 13]]), [GRIS[1], GRIS[2], GRIS[4]], { s: [3, 2] }); L.rect(cx + 20, Y - 22, 4, 4, TINTA); tarima(Y - 3, 17); alto = 12;
  }
  if (f === 3) {
    cada(cx, cy, 55, pastoP); muralla(57, 6, 4, S, (dx, dy, d) => (Math.abs(dx) < 7 && dy > 0 ? tierraP(dx, dy) : pastoP(dx, dy)));
    for (const [r, g, k] of [[44, 200, 6], [44, 250, 7], [43, 140, 6]]) arbusto(...polar(r, g), k);
    const [x, y] = polar(37, 14); sombra(x + 3, y + 3, 15); borde(x, y - 6, 13); pared(x, y - 6, 13, 6, [MADERA[0], MADERA[0], MADERA[1], MADERA[2], MADERA[2], MADERA[3]], 3); cono(x, y - 7, 15, TEJA.roja);
    const Y = torre(cx - 4, cy, 32, 13); puerta(cy + 33, 10, 12); ventana(cx - 22, cy + 21); ventana(cx + 14, cy + 22); alto = 13;
  }
  if (f === 4) { muralla(63, 8, 7, S, (dx, dy, d, a) => (d < 48 ? losaP(S, -0.2)(dx, dy, d, a) : pastoP(dx, dy))); for (const g of [215, 325, 150, 30]) arbusto(...polar(48, g), 5); puerta(cy + 63, 13, 11); torre(cx, cy, 36, 17); puerta(cy + 36, 11, 14); for (const x of [-22, 22]) ventana(cx + x, cy + 21); alto = 17; }
  const torretas = (r, gs, tr, h, C, techo, sur) => { for (const g of gs) { const [x, y] = polar(r, g); if ((y > cy) === sur) { const k = Array.isArray(techo) ? techo[gs.indexOf(g) % techo.length] : techo; const Y = torreta(x, y, tr, h, C, k); if (!k && f === 5) bandera(x, Y, TEJA.roja); } } };
  if (f === 5) { const gs = [225, 315, 135, 45]; muralla(66, 9, 8, S, losaP(S, -0.2)); torretas(58, gs, 13, 14, S, null, false); torre(cx, cy, 35, 20); puerta(cy + 35, 11, 14); for (const x of [-1, 1]) pendon(cx + x * 19, cy + 12, TEJA.roja); torretas(58, gs, 13, 14, S, null, true); puerta(cy + 66, 13, 12); alto = 20; }
  if (f === 6) { const gs = [225, 315, 135, 45]; muralla(84, 10, 8, S, (dx, dy, d, a) => (d > 62 ? pastoP(dx, dy) : losaP(S, -0.2)(dx, dy, d, a))); for (const g of [180, 0, 250, 290, 110, 70]) arbusto(...polar(67, g), 5); torretas(72, gs, 16, 17, S, 'violeta', false); torre(cx, cy, 48, 14); torre(cx, cy - 14, 34, 13); puerta(cy + 48, 13, 14); for (const x of [-1, 1]) { pendon(cx + x * 27, cy + 30, TEJA.violeta); ventana(cx + x * 17, cy + 9); } torretas(72, gs, 16, 17, S, 'violeta', true); puerta(cy + 84, 15, 13); alto = 27; }
  if (f === 7) { const gs = [225, 315, 135, 45]; muralla(90, 10, 9, S, (dx, dy, d, a) => (d > 66 ? pastoP(dx, dy) : losaP(S, -0.2)(dx, dy, d, a))); for (const g of [180, 0, 250, 290, 110, 70]) arbusto(...polar(72, g), 5); torretas(77, gs, 17, 18, S, 'violeta', false); const Y = torre(cx, cy, 53, 15, S, { alm: 0 }); cada(cx, Y, 53, (dx, dy, d, a) => (d > 50 ? tono(ORO, 1.4 + luz(dx, dy, d)) : d > 48 ? ORO[0] : null)); for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; L.rect(cx + 51 * Math.cos(a) - 1, Y + 51 * Math.sin(a) - 1, 3, 3, ORO[2]); } const [x, y] = [cx + 41, Y - 12]; L.parte(L.poli([[x - 6, y + 5], [x + 6, y + 5], [x + 4, y - 1], [x - 4, y - 1]]), [MADERA[0], MADERA[1], MADERA[2]]); L.parte(L.poli([[x - 9, y + 3], [x + 8, y - 14], [x + 13, y - 9], [x - 5, y + 7]]), [ORO[0], ORO[1], ORO[3]], { s: [2, 2] }); L.parte(L.elipse(x + 11, y - 12, 4), AZUL, { s: [1, 1] }); torre(cx, Y, 34, 14); puerta(cy + 53, 13, 15); for (const x1 of [-1, 1]) { ventana(cx + x1 * 30, cy + 38, ['#2a7fc4', '#73eff7', '#ffffff', '#ffffff']); ventana(cx + x1 * 16, cy + 13, ['#2a7fc4', '#73eff7', '#ffffff', '#ffffff']); } torretas(77, gs, 17, 18, S, 'violeta', true); puerta(cy + 90, 15, 13); cristal(cx - 68, cy - 8, 1.1, AZUL); alto = 29; }
  if (f === 8) { const gs = [225, 270, 315, 135, 45]; muralla(96, 10, 9, S, (dx, dy, d, a) => losaP(S, -0.4)(dx, dy, d, a)); torretas(84, gs, 16, 18, S, 'violeta', false); muralla(70, 8, 13, S, losaP(S, 0)); torre(cx, cy, 48, 22); torre(cx, cy - 22, 33, 11); for (const x of [-1, 1]) { pendon(cx + x * 26, cy + 23, TEJA.violeta, 15); bandera(cx + x * 36, cy - 32, TEJA.roja); ventana(cx + x * 15, cy + 2); } puerta(cy + 48, 13, 16); torretas(84, gs, 16, 18, S, 'violeta', true); torretas(84, [180, 0], 13, 14, S, 'violeta', false); puerta(cy + 96, 16, 14); alto = 33; }
  if (f >= 9) {
    const g10 = f === 10, gs = [225, 315, 135, 45]; muralla(f === 9 ? 101 : 103, 10, 10, S, (dx, dy, d, a) => (d > 78 ? pastoP(dx, dy) : g10 && Math.abs(d - 70) < 1.2 ? ORO[2] : g10 && Math.abs(d - 60) < 0.8 ? ORO[1] : losaP(S, -0.2)(dx, dy, d, a)));
    if (g10) for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU, x = cx + 65 * Math.cos(a), y = cy + 65 * Math.sin(a); L.linea([[x - 2, y - 2], [x, y + 2], [x + 2, y - (i % 2 ? 2 : 0)]], ORO[2]); }
    torretas(86, [270], 14, 17, S, 'violeta', false); torretas(84, [225, 315], 18, 22, S, 'azul', false); for (const g of gs) puente(44, 78, g, 5, 18, 14, S); torretas(88, [180, 0], 14, 17, S, 'violeta', false);
    const Y = torre(cx, cy, 50, 20); if (g10) cada(cx, Y, 50, (dx, dy, d) => (d > 47.5 ? tono(ORO, 1.5 + luz(dx, dy, d)) : null)); const Y2 = torre(cx, Y, 36, 13); if (g10) cada(cx, Y2, 36, (dx, dy, d) => (d > 33.5 ? tono(ORO, 1.6 + luz(dx, dy, d)) : null));
    if (g10) { const k = Math.sin(t * CICLO) * 1.2; cada(cx, Y2, 28, (dx, dy, d) => (d > 25 + k * 0.4 ? '#ffd766' : d > 22 + k ? '#ff8a30' : d > 20 + k ? '#c23a2c' : d < 20 ? tono(['#171334', '#221b48', '#2d2460'], az(Math.floor(dx / 3), Math.floor(dy / 3)) * 2) : null)); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, q = 29 + (i % 2) * 2; L.linea([[cx + 28 * Math.cos(a), Y2 + 28 * Math.sin(a)], [cx + (q + 2) * Math.cos(a), Y2 + (q + 2) * Math.sin(a)]], '#ffd766'); } }
    puerta(cy + 50, 14, 17); for (const x of [-1, 1]) { pendon(cx + x * 28, cy + 24, TEJA.azul, 16); ventana(cx + x * 16, cy + 6, ['#2a7fc4', '#73eff7', '#ffffff', '#ffffff']); bandera(cx + x * 37, Y - 8, TEJA.roja); }
    torretas(84, [135, 45], 18, 22, S, 'azul', true); for (const x of [-1, 1]) pendon(cx + x * 30, cy + 84, TEJA.roja, 11); puerta(cy + (f === 9 ? 101 : 103), 18, 16);
    cristal(cx - 64, cy - 24, 1.2, AZUL); cristal(cx + 64, cy - 24, 1.2, ROSA); alto = 33;
  }
  return { lienzo: L, alto, radio: R, corrido: f === 3 ? -4 : 0 }; // alto y corrido: dónde se para el mago
}
```

#### `src/arte/suelo.js`

```js
// Suelo de cada zona visto desde arriba: una arena redonda con un claro de tierra en el centro, una huella en anillo y la maleza oscura afuera.
import { Lienzo } from './lienzo.js';
// suelo y tierra: [oscuro, medio, claro, sombra del detalle, luz del detalle]; tierra usa los cuatro primeros
export const ZONAS = [
  { nombre: 'Pradera', tipo: 'pasto', suelo: ['#2f7046', '#3a8350', '#479459', '#245a3b', '#6cbb66'], tierra: ['#7a5a3f', '#94704d', '#ad895f', '#5b4030'], flor: '#ffd766', adornos: [['arbol', 'verde'], ['roca', 'gris']] },
  { nombre: 'Bosque', tipo: 'pasto', suelo: ['#1c4a3c', '#235a46', '#2c6b50', '#143830', '#4a9468'], tierra: ['#54402f', '#6a523b', '#80664a', '#3d2c22'], flor: '#ff9a5c', adornos: [['pino', 'pino'], ['arbol', 'otono']] },
  { nombre: 'Ruinas', tipo: 'losa', suelo: ['#4b5f55', '#586e62', '#677e70', '#35463f', '#8aa392'], tierra: ['#5d6472', '#70788a', '#858ea1', '#434957'], flor: '#a6e07a', adornos: [['columna', 'gris'], ['roca', 'gris']] },
  { nombre: 'Desierto', tipo: 'arena', suelo: ['#b57a45', '#c98f55', '#dba468', '#96602f', '#f2c88c'], tierra: ['#94603a', '#a97248', '#be8759', '#754828'], flor: '#ff7f6b', adornos: [['cactus', 'verde'], ['roca', 'arena']] },
  { nombre: 'Nieve', tipo: 'nieve', suelo: ['#6f93c8', '#86aadb', '#9dbfe9', '#5c7fb5', '#cfe4fa'], tierra: ['#5a6a94', '#6f80ab', '#8697bf', '#45527a'], flor: '#ffffff', adornos: [['pino', 'nieve'], ['roca', 'gris']] },
  { nombre: 'Cavernas', tipo: 'runa', suelo: ['#2b2f4a', '#353a5a', '#42486c', '#1d2036', '#626a96'], tierra: ['#4a4560', '#5a5574', '#6d6789', '#353148'], flor: '#73eff7', adornos: [['cristal', 'cian'], ['roca', 'oscura']] },
  { nombre: 'Pantano', tipo: 'pasto', suelo: ['#2c4030', '#374f38', '#445f41', '#1f2f26', '#7a9a4e'], tierra: ['#4a4030', '#5b503b', '#6d6148', '#352d22'], flor: '#d9a6ff', adornos: [['seco', 'marron'], ['roca', 'oscura']] },
  { nombre: 'Volcán', tipo: 'lava', suelo: ['#2a1a24', '#36222b', '#442b33', '#ff6a2a', '#ffc24d'], tierra: ['#4a3036', '#5c3c40', '#704a4b', '#2e1c22'], flor: '#ff8a30', adornos: [['roca', 'oscura'], ['seco', 'marron']] },
  { nombre: 'Cumbre', tipo: 'nieve', suelo: ['#26345f', '#304273', '#3c518a', '#1a2547', '#7f9ad6'], tierra: ['#3b4468', '#4a547c', '#5c6792', '#2a3150'], flor: '#d6e6ff', adornos: [['pino', 'nieve'], ['cristal', 'cian']] },
  { nombre: 'Umbral', tipo: 'runa', suelo: ['#241742', '#2e1e52', '#3a2764', '#160d2c', '#5f429c'], tierra: ['#3a3157', '#4a3f6b', '#5d5082', '#241c3d'], flor: '#ff7ad9', adornos: [['seco', 'violeta'], ['cristal', 'violeta']] },
];
const azar = (s) => () => { s = (s + 0x6d2b79f5) | 0; let r = Math.imul(s ^ (s >>> 15), 1 | s); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
const ruido = (w, h, e, s) => { const a = azar(s), n = Math.ceil(w / e) + 2, g = Array.from({ length: n * (Math.ceil(h / e) + 2) }, a), k = (t) => t * t * (3 - 2 * t); return (x, y) => { const i = Math.floor(x / e), j = Math.floor(y / e), u = k(x / e - i), v = k(y / e - j), q = (a1, b) => g[(j + b) * n + i + a1]; return (q(0, 0) * (1 - u) + q(1, 0) * u) * (1 - v) + (q(0, 1) * (1 - u) + q(1, 1) * u) * v; }; };
// w y h en píxeles de arte; (cx, cy) es el centro del campo; radio, el del claro de la base; arena, el del campo de batalla
export function suelo(w, h, cx, cy, zona, semilla, radio, arena) {
  const L = new Lienzo(w, h), Z = ZONAS[zona], S = Z.suelo, T = Z.tierra, a = ruido(w, h, 70, semilla), b = ruido(w, h, 24, semilla + 1), c = ruido(w, h, 7, semilla + 2), r1 = ruido(w, h, 14, semilla + 3), r2 = ruido(w, h, 9, semilla + 5), R = azar(semilla + 9);
  const dist = (x, y) => Math.hypot(x - cx, y - cy), claro = (x, y) => dist(x, y) + r1(x, y) * 12 - 6 < radio, tono = (c, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
  const F = S.map((c, i) => tono(c, Z.tipo === 'lava' && i > 2 ? 0.8 : 0.72)), anillo = radio + (arena - radio) * 0.56;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (claro(x, y)) { const k = r2(x, y); L.punto(x, y, y > 2 && !claro(x, y - 3) ? T[3] : k < 0.36 ? T[0] : k > 0.66 ? T[2] : T[1]); }
    else { const n = a(x, y) * 0.55 + b(x, y) * 0.3 + c(x, y) * 0.15, d = dist(x, y) + r1(x, y) * 14 - 7, i = n < 0.4 ? 0 : n > 0.62 ? 2 : 1; const huella = Math.abs(dist(x, y) + a(x, y) * 14 - 7 - anillo) < 1 + b(x, y) * 9 - r2(x, y) * 4; L.punto(x, y, d > arena ? F[i] : d > arena - 3 ? S[3] : huella ? S[r2(x, y) > 0.5 ? 0 : 3] : S[i]); }
  }
  const ent = (n, m) => n + Math.floor(R() * (m - n + 1));
  for (let i = 0; i < (w * h) / 900; i++) {
    const x = ent(0, w - 1), y = ent(0, h - 1), t = R();
    const D = dist(x, y); if (Math.abs(D - arena) < 8) continue;
    if (D < radio + 6) { if (t < 0.5) { L.rect(x, y, 5, 3, T[3]); L.rect(x, y - 1, 4, 1, T[2]); } continue; }
    if (Z.tipo === 'pasto' && t < 0.8) { for (const [q, z] of [[-3, 5], [0, 8], [3, 5]]) L.linea([[x + q, y], [x + q + Math.sign(q), y - z]], S[q < 1 ? 4 : 3]); L.linea([[x - 3, y + 1], [x + 3, y + 1]], S[3]); }
    else if ((Z.tipo === 'nieve' || Z.tipo === 'arena') && t < 0.8) { const k = ent(9, 18); L.linea([[x, y + 2], [x + 3, y], [x + k - 3, y], [x + k, y + 2]], S[4]); L.linea([[x + 2, y + 2], [x + 4, y + 1], [x + k - 3, y + 1]], S[3]); }
    else if (Z.tipo === 'losa' && t < 0.5) { const k = ent(12, 20), j = ent(8, 12); L.rect(x, y, k, j, S[3]); L.rect(x, y, k - 1, j - 1, S[4]); L.rect(x + 1, y + 1, k - 2, j - 2, S[2]); if (t < 0.25) L.linea([[x + 3, y + 1], [x + 6, y + j / 2], [x + 5, y + j - 2]], S[3]); }
    else if ((Z.tipo === 'runa' || Z.tipo === 'lava') && t < (Z.tipo === 'lava' ? 0.4 : 0.55)) { const p = [[x, y], [x + ent(6, 12), y + ent(-3, 4)], [x + ent(14, 26), y + ent(-6, 6)]]; L.linea(p, S[3], Z.tipo === 'lava' ? 2 : 1); L.linea(p.map(([u, v]) => [u, v + (Z.tipo === 'lava' ? 0 : 1)]), S[4]); }
    else if (t < 0.92) { const o = Z.tipo === 'lava' ? S[2] : S[4], q = Z.tipo === 'lava' ? S[0] : S[3]; L.rect(x + 1, y - 1, 5, 1, o); L.rect(x, y, 7, 3, o); L.rect(x + 1, y + 2, 7, 2, q); }
    else { L.rect(x - 1, y - 1, 3, 3, Z.flor); L.punto(x, y, '#fff3b8'); }
  }
  return L;
}
// Maleza alrededor de la arena: qué adorno va en cada lugar. Ninguno pisa la arena, así que no tapan la pelea: los monstruos salen de abajo de las copas.
export function maleza(w, h, cx, cy, zona, semilla, arena) {
  const R = azar(semilla + 77), Z = ZONAS[zona], sale = [];
  for (let r = arena + 50, fila = 0; r < Math.hypot(w, h) / 2 + 60; r += 58, fila++) for (let a = fila * 0.3; a < fila * 0.3 + 6.283; a += 66 / r) {
    const d = r + (R() - 0.3) * 14, q = a + (R() - 0.5) * 0.08, x = Math.round(cx + d * Math.cos(q)), y = Math.round(cy + d * Math.sin(q)), t = R(), chico = R() < 0.35, v = R();
    if (x > -50 && y > -50 && x < w + 50 && y < h + 50 && v > 0.08) { const [tipo, color] = Z.adornos[t < 0.72 ? 0 : 1]; sale.push({ tipo, color, chico, x, y, alto: tipo === 'arbol' || tipo === 'pino' || tipo === 'seco' }); }
  }
  return sale.sort((p, q) => p.y - q.y);
}
```

#### `src/arte/adornos.js`

```js
// Adornos vistos desde arriba, a la misma escala que el mago. Lienzo de 120x120, centrado en (60, 60).
import { Lienzo, TINTA } from './lienzo.js';
const HOJA = { verde: ['#1c4f38', '#2f7d45', '#5fb556'], pino: ['#123c38', '#1f6350', '#3f9870'], otono: ['#6b2a24', '#b8502f', '#ef8f45'], nieve: ['#6f93c2', '#cfe2f7', '#ffffff'] };
const TRONCO = ['#3a2218', '#6b432c', '#96633f'], ROCA = { gris: ['#333a58', '#5b6a8c', '#93a5c6'], arena: ['#8a5a3a', '#c98f5a', '#f0c48a'], oscura: ['#1c1830', '#3a3157', '#64558c'] }, TAU = Math.PI * 2;
export function adorno(tipo, color, semilla = 1, k = 1) {
  const L = new Lienzo(120, 120), x = 60, y = 60; let s = semilla * 7919 + 13; const az = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const copa = (X, Y, R, C, n = 4) => { const g = az() * TAU, m = L.parte(L.poli(Array.from({ length: 60 }, (_, i) => { const q = (i / 60) * TAU, d = R * (0.9 + 0.12 * Math.abs(Math.sin(q * 3.5 + g))); return [X + d * Math.cos(q), Y + d * Math.sin(q)]; })), C, { s: [R * 0.35, R * 0.4], l: [R * 0.2, R * 0.22] }); for (let i = 0; i < n; i++) { const u = X + (az() - 0.6) * R, v = Y + (az() - 0.55) * R; L.linea([[u, v + 1], [u + 2, v], [u + 4, v + 1]], i % 2 ? C[0] : C[2]); } return m; };
  if (tipo === 'arbol') {
    // copa redonda en tres pisos: el de arriba queda corrido hacia la luz
    const C = HOJA[color]; for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + 0.3; copa(x + 29 * k * Math.cos(a), y + 3 * k + 29 * k * Math.sin(a), 14 * k, C, 2); }
    L.oscurecer(L.elipse(x, y + 3 * k, 45 * k), 0.8); for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; copa(x - 1 * k + 16 * k * Math.cos(a), y - 2 * k + 16 * k * Math.sin(a), 14 * k, C, 4); } copa(x - 3 * k, y - 5 * k, 15 * k, C, 6);
  } else if (tipo === 'pino') {
    // ramas en estrella, una capa sobre otra
    const C = HOJA[color]; [[42, 13], [32, 11], [22, 9], [12, 7]].forEach(([r, n], j) => { const g = j * 0.35, X = x - j * 1.2 * k, Y = y + (4 - j * 3.4) * k, p = []; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU + g, q = (i % 2 ? r * 0.68 : r) * k; p.push([X + q * Math.cos(a), Y + q * Math.sin(a)]); } if (j) L.oscurecer(L.elipse(X + 3 * k, Y + 5 * k, r * 0.85 * k), 0.75); L.parte(L.poli(p), C, { s: [r * 0.22 * k, r * 0.3 * k], l: [r * 0.12 * k, r * 0.14 * k] }); for (let i = 0; i < n; i++) { const a = (i / n) * TAU + g; L.linea([[X + r * 0.4 * k * Math.cos(a), Y + r * 0.4 * k * Math.sin(a)], [X + r * 0.75 * k * Math.cos(a), Y + r * 0.75 * k * Math.sin(a)]], Math.cos(a) + Math.sin(a) < 0 ? C[2] : C[0]); } });
  } else if (tipo === 'seco') {
    const C = color === 'violeta' ? ['#1a1230', '#3a2a5c', '#6a4f96'] : TRONCO, rama = (X, Y, a, l, g) => { const p = [X + l * Math.cos(a), Y + l * Math.sin(a)], nx = -Math.sin(a), ny = Math.cos(a); L.parte(L.poli([[X + nx * g, Y + ny * g], [p[0], p[1]], [X - nx * g, Y - ny * g]]), C, { s: [1, 2], l: [1, 1] }); return p; };
    for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU + az() * 0.5, l = (30 + az() * 16) * k; rama(x, y, a, l, 5 * k); for (const [q, d] of [[0.45, 0.7], [0.62, -0.6]]) rama(x + l * q * Math.cos(a), y + l * q * Math.sin(a), a + d, l * 0.42, 2.4 * k); }
    L.parte(L.elipse(x, y, 8 * k), C, { s: [2, 3], l: [2, 2] }); L.parte(L.elipse(x - 1, y - 2, 4 * k), [C[0], C[0], C[1]]);
  } else if (tipo === 'roca') {
    const C = ROCA[color], r = 27 * k, p = Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * TAU, q = r * (0.84 + az() * 0.2); return [x + q * 1.08 * Math.cos(a), y + q * 0.94 * Math.sin(a)]; }), m = L.parte(L.poli(p), C, { s: [r * 0.25, r * 0.36], l: [2, 2] });
    L.parte(L.poli(p.map(([a, b]) => [x - r * 0.1 + (a - x) * 0.56, y - r * 0.15 + (b - y) * 0.54])), [C[2], C[2], '#ffffff'], { borde: 0, dentro: m, l: [1, 1] }); for (const i of [1, 4, 8]) L.linea([p[i], [x - r * 0.1 + (p[i][0] - x) * 0.56, y - r * 0.15 + (p[i][1] - y) * 0.54]], C[0]);
  } else if (tipo === 'cristal') {
    const C = color === 'cian' ? ['#1f6fa8', '#4fc4ee', '#d6fbff'] : ['#5a2a9c', '#a45cf0', '#f0d0ff'];
    for (const [g, l, w] of [[-90, 40, 8], [-148, 30, 6], [-32, 31, 6.5], [-118, 27, 6], [-62, 28, 6], [168, 20, 5], [12, 21, 5], [140, 14, 5], [40, 15, 5], [90, 13, 6]]) { const a = (g * Math.PI) / 180, f = (u, v) => [x + (u * Math.cos(a) - v * Math.sin(a)) * k, y + 8 * k + (u * Math.sin(a) + v * Math.cos(a)) * k]; L.parte(L.poli([f(0, -w * 0.8), f(l * 0.72, -w * 0.9), f(l, 0), f(l * 0.72, w * 0.9), f(0, w * 0.8)]), C, { s: [4 * k, 2 * k], l: [2, 1] }); L.linea([f(3, 0), f(l - 2, 0)], C[2]); }
  } else if (tipo === 'columna') {
    const C = ROCA.gris, r = 17 * k, h = 14 * k; L.parte(L.poli([[x - r * 1.3, y + h - r], [x + r * 1.3, y + h - r], [x + r * 1.3, y + h + r * 1.1], [x - r * 1.3, y + h + r * 1.1]]), C, { s: [4, 4], l: [2, 2] });
    for (let j = h; j >= 0; j--) L.parte(L.elipse(x, y + j, r), [C[0], j % 5 ? C[1] : C[0], null], { s: [r * 0.7, 0], borde: j === Math.round(h) || !j ? 1 : 0 }); L.parte(L.elipse(x, y, r), C, { s: [2, 2], l: [2, 2] }); L.parte(L.elipse(x, y, r * 0.62), [C[2], C[1], C[0]], { s: [1, 1] }); for (let i = 0; i < 6; i++) L.rect(x + (az() - 0.5) * r * 2.4, y + az() * h * 2, 4, 2, i % 2 ? '#4f8f5a' : '#7fbf6a');
  } else if (tipo === 'cactus') {
    const C = ['#1f5b3c', '#3a8f52', '#7fcf74'], bola = (X, Y, r) => { L.parte(L.elipse(X, Y, r), C, { s: [r * 0.3, r * 0.4], l: [2, 2] }); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; L.linea([[X + 2 * Math.cos(a), Y + 2 * Math.sin(a)], [X + (r - 1) * Math.cos(a), Y + (r - 1) * Math.sin(a)]], C[0]); L.punto(X + (r - 2) * Math.cos(a + 0.35), Y + (r - 2) * Math.sin(a + 0.35), '#f2ffd0'); } };
    for (const [a, l, r] of [[2.6, 25, 10], [0.2, 26, 9], [4.4, 24, 8]]) bola(x + l * k * Math.cos(a), y + l * k * Math.sin(a), r * k); bola(x, y, 17 * k); for (let i = 0; i < 5; i++) L.parte(L.elipse(x + 3.5 * k * Math.cos(i * 1.257), y - 1 + 3.5 * k * Math.sin(i * 1.257), 2.6 * k), ['#b8326b', '#ff6f9a', '#ffc9d9'], { s: [1, 1] }); L.rect(x - 1, y - 2, 3, 3, '#ffd766');
  }
  L.contorno(TINTA); return L;
}
```

#### `src/arte/camara.js`

```js
// Cámara: cuántos píxeles de la pantalla ocupa cada píxel de arte. Siempre un entero, para que nada se vea borroso.
// La simulación mide en puntos sobre un campo redondo con la base en (0, 0); la cámara solo cambia cuánto mundo de arte entra.
import { RADIO } from './base.js';
export const CAMPO = { ancho: 390, alto: 440, base: 72, contacto: 92, arena: 196, nace: 240 };
const TOPE = [5, 4, 4, 3, 3, 3, 2, 2, 2, 2, 2]; // por forma de la base, en pantallas de 3x
export const APARIENCIA = [0, 1, 1, 2, 2, 3, 3, 4, 4, 4, 5]; // qué mago va con cada forma de la base
// Cuánto se agranda o se achica el campo para entrar entero en esta pantalla. ancho y alto, en puntos
export const ajuste = (ancho, alto) => Math.min(ancho / CAMPO.ancho, alto / CAMPO.alto);
// densidad = window.devicePixelRatio
export function escala(forma, ancho, alto, densidad) {
  const k = ajuste(ancho, alto) * densidad;
  return Math.max(1, Math.min(Math.round((TOPE[forma] * k) / 3), Math.floor((CAMPO.base * k) / RADIO[forma])));
}
// de la simulación a puntos de esta pantalla, y al revés
export const aPantalla = (x, y, ancho, alto) => { const k = ajuste(ancho, alto); return { x: ancho / 2 + x * k, y: alto / 2 + y * k }; };
export const aCampo = (x, y, ancho, alto) => { const k = ajuste(ancho, alto); return { x: (x - ancho / 2) / k, y: (y - alto / 2) / k }; };
```

#### `tools/arte.mjs`

```js
// Genera las imágenes propias en public/: mago, base, adornos e íconos. Uso: node tools/arte.mjs
import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { Lienzo } from '../src/arte/lienzo.js';
import { mago } from '../src/arte/mago.js';
import { magoArriba } from '../src/arte/mago-arriba.js';
import { base } from '../src/arte/base.js';
import { adorno } from '../src/arte/adornos.js';
import { ZONAS } from '../src/arte/suelo.js';

const TABLA = new Int32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n; });
const crc = (b) => { let c = -1; for (const x of b) c = TABLA[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
const bloque = (t, d) => { const b = Buffer.concat([Buffer.from(t), d]), r = Buffer.alloc(d.length + 12); r.writeUInt32BE(d.length); b.copy(r, 4); r.writeUInt32BE(crc(b), d.length + 8); return r; };
// Guarda un lienzo como PNG, agrandado k veces sin suavizar
function guardar(L, ruta, k = 1) {
  const w = L.w * k, h = L.h * k, cab = Buffer.alloc(13), f = Buffer.alloc(h * (w * 4 + 1)); cab.writeUInt32BE(w); cab.writeUInt32BE(h, 4); cab[8] = 8; cab[9] = 6;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = L.px[Math.floor(y / k) * L.w + Math.floor(x / k)]; f.writeUInt32BE(((v << 8) | (v >>> 24)) >>> 0, y * (w * 4 + 1) + 1 + x * 4); }
  for (let y = 0; y < h; y++) f[y * (w * 4 + 1)] = 0;
  writeFileSync(ruta, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), bloque('IHDR', cab), bloque('IDAT', deflateSync(f, { level: 9 })), bloque('IEND', Buffer.alloc(0))]));
}
const tira = (cuadros) => { const L = new Lienzo(cuadros[0].w * cuadros.length, cuadros[0].h); cuadros.forEach((c, i) => L.pegar(c, i * c.w, 0)); return L; };
const DIR = 'public/arte/propio'; mkdirSync(DIR, { recursive: true });

// Mago en el campo: 8 cuadros de reposo (0,3 s cada uno) y 2 de lanzamiento. Retrato de frente: 8 cuadros de reposo
for (let r = 0; r < 6; r++) {
  guardar(tira([...Array.from({ length: 8 }, (_, i) => magoArriba(r, i * 0.3)), magoArriba(r, 0, 0.5), magoArriba(r, 0, 1)]), `${DIR}/mago-${r}.png`);
  guardar(tira(Array.from({ length: 8 }, (_, i) => mago(r, i * 0.3, 0, r === 5))), `${DIR}/retrato-${r}.png`);
}
// Base: 4 cuadros (0,6 s cada uno), y dónde se para el mago
const datos = [];
for (let f = 0; f < 11; f++) { const c = Array.from({ length: 4 }, (_, i) => base(f, i * 0.6)); guardar(tira(c.map((q) => q.lienzo)), `${DIR}/base-${f}.png`); datos.push({ alto: c[0].alto, corrido: c[0].corrido }); }
writeFileSync(`${DIR}/base.json`, JSON.stringify(datos));
// Adornos de cada zona, en dos tamaños
for (const z of ZONAS) for (const [tipo, color] of z.adornos) for (const [k, nombre] of [[1, 'grande'], [0.6, 'chico']]) guardar(adorno(tipo, color, 1, k), `${DIR}/${tipo}-${color}-${nombre}.png`);
// Íconos de la app: 60 x 3, 64 x 3 y 64 x 8
for (const [lado, k] of [[60, 3], [64, 3], [64, 8]]) {
  const L = new Lienzo(lado, lado), c = lado / 2;
  for (let y = 0; y < lado; y++) for (let x = 0; x < lado; x++) { const d = Math.hypot(x - c, y - c - 2); L.punto(x, y, d < 21 ? '#5a3a9c' : d < 27 ? '#3d2a78' : '#241d4a'); }
  L.pegar(mago(2, 0), Math.round(c) - 52, Math.round(c) - 40); guardar(L, `public/icono-${lado * k}.png`, k);
}
```

#### `tests/camara.test.ts`

```ts
import { expect, test } from 'vitest';
import { RADIO } from '../src/arte/base.js';
import { aCampo, ajuste, aPantalla, CAMPO, escala } from '../src/arte/camara.js';

const PANTALLAS = [[390, 440, 3], [430, 528, 3], [414, 480, 2], [375, 324, 2]] as const; // campo en puntos y densidad
test('la cámara es entera, nunca se acerca y la base no pisa el lugar de los monstruos', () => {
  for (const [ancho, alto, densidad] of PANTALLAS) {
    let previa = Infinity;
    RADIO.forEach((radio, forma) => {
      const e = escala(forma, ancho, alto, densidad);
      expect(Number.isInteger(e) && e >= 1 && e <= previa).toBe(true);
      expect((radio * e) / densidad).toBeLessThan(CAMPO.contacto * ajuste(ancho, alto) - 10);
      previa = e;
    });
  }
});
test('del campo a la pantalla y de vuelta', () => {
  const p = aPantalla(-120, 60, 430, 528), q = aCampo(p.x, p.y, 430, 528);
  expect(q.x).toBeCloseTo(-120); expect(q.y).toBeCloseTo(60);
});
```

### Anexo F. Receta de los hechizos

Genera los 24 efectos de `hechizos.png` a partir del pack. Es la referencia para portarlos, no parte del juego. También trae `mitad` y `epx`.

#### `docs/referencia/hechizos.py`

```python
# Receta de referencia de hechizos.png: seis hechizos en sus cuatro rangos (r = 0 a 3). Se porta a src/dibujo/hechizos.ts.
# Uso: python3 hechizos.py <carpeta de superpowers-asset-packs>   (necesita pillow y numpy)
from PIL import Image, ImageDraw
import numpy as np, math, random, sys
B=sys.argv[1].rstrip('/')+'/rpg-battle-system/'
def H(h,a=255): return tuple(int(h[i:i+2],16) for i in (1,3,5))+(a,)
def limpio(im):
    A=np.array(im.convert('RGBA')); A[A[...,3]<128]=0; A[A[...,3]>=128,3]=255; return Image.fromarray(A)
def mitad(im):
    A=np.array(im).astype(int); h,w=A.shape[0]//2*2,A.shape[1]//2*2; O=np.zeros((h//2,w//2,4),np.uint8)
    for y in range(h//2):
        for x in range(w//2):
            v=[tuple(p) for p in A[y*2:y*2+2,x*2:x*2+2].reshape(-1,4) if p[3]]
            if len(v)<2: continue
            o=[p for p in v if sum(p[:3])<60]; O[y,x]=o[0] if len(o)>1 else max(v,key=[p for p in v].count) if not [p for p in v if p not in o] else max([p for p in v if p not in o],key=v.count)
    return Image.fromarray(O)
def epx(im):   # Scale2x: duplica el tamaño redondeando las diagonales
    A=np.array(im); P=np.pad(A,((1,1),(1,1),(0,0)),'edge'); C=P[1:-1,1:-1]; N,S,W,E=P[:-2,1:-1],P[2:,1:-1],P[1:-1,:-2],P[1:-1,2:]
    q=lambda a,b:(a==b).all(-1)[...,None]; O=np.zeros((A.shape[0]*2,A.shape[1]*2,4),np.uint8)
    O[0::2,0::2]=np.where(q(W,N)&~q(W,S)&~q(N,E),N,C); O[0::2,1::2]=np.where(q(N,E)&~q(N,W)&~q(E,S),E,C); O[1::2,0::2]=np.where(q(S,W)&~q(S,E)&~q(W,N),W,C); O[1::2,1::2]=np.where(q(E,S)&~q(E,N)&~q(S,W),S,C); return Image.fromarray(O)
# --- dibujo de efectos
def nuevo(w,h): return Image.new('RGBA',(w,h))
def aro(im,cx,cy,r,c,g=1,achat=1,cortes=0,fase=0):
    px=im.load(); n=int(r*8)
    for i in range(n):
        a=i/n*6.2832
        if cortes and (a*cortes/6.2832+fase)%1>.62: continue
        for q in range(g):
            x=int(round(cx+(r-q)*math.cos(a))); y=int(round(cy+(r-q)*achat*math.sin(a)))
            if 0<=x<im.width and 0<=y<im.height: px[x,y]=H(c) if isinstance(c,str) else c
def brillo(im,cx,cy,r,c,pasos=4,achat=1,a0=36):
    for i in range(pasos):
        k=nuevo(*im.size); R=r*(1-i/pasos*.75); ImageDraw.Draw(k).ellipse((cx-R,cy-R*achat,cx+R,cy+R*achat),fill=H(c,a0)); im.alpha_composite(k)
def pegar(im,o,cx,cy): 
    x,y=int(cx-o.width/2),int(cy-o.height/2); im.alpha_composite(o.crop((max(0,-x),max(0,-y),o.width,o.height)),(max(0,x),max(0,y)))
def chispas(im,cx,cy,r0,r1,n,cols,R,g=1):
    d=ImageDraw.Draw(im)
    for _ in range(n):
        a=R.random()*6.283; r=R.uniform(r0,r1); x,y=cx+r*math.cos(a),cy+r*math.sin(a); k=R.choice([0,g,g]); d.rectangle((x,y,x+k,y+k),fill=H(R.choice(cols)))
def poli(im,p,rampa,borde='#0d0b1a'):   # polígono con sombra, base y luz
    d=ImageDraw.Draw(im)
    if borde: d.polygon(p,fill=H(borde)); d.line(list(p)+[p[0]],fill=H(borde),width=3)
    d.polygon(p,fill=H(rampa[1])); cx=sum(a for a,_ in p)/len(p); cy=sum(b for _,b in p)/len(p)
    d.polygon([p[0],(cx,cy)]+[p[-1]],fill=H(rampa[2])); d.polygon([p[len(p)//2],(cx,cy),p[1]],fill=H(rampa[0]))
def cristal(im,x,y,l,ang,w=None,rampa=('#2f8fd0','#8fe6fb','#ffffff')):
    w=w or l*.22; c,s=math.cos(ang),math.sin(ang); f=lambda u,v:(x+u*c-v*s,y+u*s+v*c); poli(im,[f(l,0),f(l*.55,w),f(-l*.12,w*.6),f(-l*.12,-w*.6),f(l*.55,-w)],rampa)
def rayo(im,a,b,R,g,cols,ramas=0,desvio=.16):
    n=max(3,int(math.dist(a,b)/16)); p=[a]; nx,ny=-(b[1]-a[1]),b[0]-a[0]
    for i in range(1,n): t=i/n; k=R.uniform(-desvio,desvio)*(1 if n<8 else .55); p.append((a[0]+(b[0]-a[0])*t+nx*k,a[1]+(b[1]-a[1])*t+ny*k))
    p.append(b); d=ImageDraw.Draw(im)
    for c,w in zip(cols,(g+4,g+1,max(1,g-2))): d.line(p,fill=H(c),width=w,joint='curve')
    for _ in range(ramas): q=R.choice(p[1:-1]); an=math.atan2(b[1]-a[1],b[0]-a[0])+R.choice([-1,1])*R.uniform(.5,1); L=R.uniform(18,34); rayo(im,q,(q[0]+L*math.cos(an),q[1]+L*math.sin(an)),R,max(1,g-3),cols)
    return p
def runas(im,cx,cy,r,c,n,achat=1):
    d=ImageDraw.Draw(im); G=[[(0,0),(0,4),(3,4)],[(0,4),(2,0),(4,4)],[(0,0),(4,0),(2,4)],[(0,2),(4,2)],[(2,0),(2,4),(4,2)],[(0,0),(4,4)]]
    for i in range(n): a=i/n*6.283; x,y=cx+r*math.cos(a)-2,cy+r*achat*math.sin(a)-2; d.line([(x+u,y+v) for u,v in G[i%6]],fill=H(c))
FUEGO=['#ffd766','#ff8a30','#e0402a','#fff3b8']; HIELO=['#73eff7','#ffffff','#4aa8e8']; RAYO=['#fff3b8','#ffffff','#73c4ff']; LUZ=['#ffffff','#fff3b8','#ffc94d']; SOM=['#d25cf0','#ff7ad9','#6a2fb0','#ffffff']
fx=lambda n,w,i: limpio(Image.open(B+f'fx/{n}.png').crop((i*w,0,i*w+w,999)).crop((0,0,w,Image.open(B+f'fx/{n}.png').height)))
def orbe_fuego(r):
    R=random.Random(r); im=nuevo([90,130,170,250][r],[60,80,110,170][r]); w,h=im.size; cy=h/2
    bola=fx('9',79,1); 
    if r==0: b=mitad(bola); brillo(im,w*.6,cy,17,'#ff8a30'); pegar(im,b,w*.52,cy); chispas(im,w*.25,cy,2,14,6,FUEGO,R)
    if r==1: brillo(im,w*.6,cy,30,'#ff8a30'); pegar(im,bola,w*.52,cy); chispas(im,w*.22,cy,2,22,12,FUEGO,R)
    if r==2:
        brillo(im,w*.62,cy,48,'#ff7a28')
        for dy in (-22,22): pegar(im,mitad(bola),w*.36,cy+dy)
        pegar(im,bola,w*.55,cy); pegar(im,mitad(bola),w*.84,cy); aro(im,w*.66,cy,44,'#ffc94d',2,1,7); aro(im,w*.66,cy,50,'#ff8a30',1,1,11,.4); chispas(im,w*.2,cy,4,34,22,FUEGO,R)
    if r==3:
        brillo(im,w*.6,cy,82,'#ff6a20',5); big=epx(bola); 
        for a in (0,1,2,3,4): q=a*1.2566+.3; pegar(im,mitad(bola),w*.6+72*math.cos(q),cy+62*math.sin(q))
        pegar(im,big,w*.48,cy); aro(im,w*.6,cy,60,'#ffc94d',2,1,0); aro(im,w*.6,cy,54,'#ff8a30',1,1,12); runas(im,w*.6,cy,66,'#fff3b8',16); chispas(im,w*.18,cy,4,46,46,FUEGO,R,2)
    return im
def nova_hielo(r):
    R=random.Random(r+9); T=[64,130,176,250][r]; im=nuevo(T,T); cx=cy=T/2; a=fx('1-b',112,3); b=fx('1-b',112,4)
    brillo(im,cx,cy,T*.45,'#4aa8e8',4)
    if r==0: pegar(im,mitad(a),cx,cy)
    if r==1:
        for i in range(6): q=i*1.047; cristal(im,cx+22*math.cos(q),cy+22*math.sin(q),20,q)
        pegar(im,b,cx,cy)
    if r==2:
        for i in range(10): q=i*.628+.2; cristal(im,cx+38*math.cos(q),cy+38*math.sin(q),36 if i%2 else 26,q)
        pegar(im,b,cx,cy); aro(im,cx,cy,82,'#73eff7',2,1,14); chispas(im,cx,cy,50,84,26,HIELO,R)
    if r==3:
        aro(im,cx,cy,120,'#ffffff',2); aro(im,cx,cy,114,'#4aa8e8',2,1,24); runas(im,cx,cy,106,'#d6f6ff',22)
        for i in range(16): q=i*.3927; cristal(im,cx+56*math.cos(q),cy+56*math.sin(q),46 if i%2 else 30,q)
        pegar(im,b,cx,cy)
        for i in range(8): q=i*.785+.39; cristal(im,cx+10*math.cos(q),cy+10*math.sin(q),24,q)
        chispas(im,cx,cy,60,118,60,HIELO,R,2)
    return im
def haz_rayo(r,largo=None):
    R=random.Random(r+4); L=largo or [80,130,190,250][r]; im=nuevo(L,[36,56,84,130][r]); cy=im.height/2; C=['#3a6fe0','#73c4ff','#ffffff']
    if r==0: rayo(im,(4,cy),(L-6,cy),R,3,C)
    if r==1: rayo(im,(4,cy),(L-10,cy),R,5,C,3); aro(im,L-14,cy,9,'#ffffff',2)
    if r==2:
        brillo(im,L/2,cy,L*.5,'#3a6fe0',2,.22); rayo(im,(4,cy-8),(L-16,cy),R,5,C,2); rayo(im,(4,cy+8),(L-16,cy),R,6,C,4); pegar(im,mitad(fx('2',140,1)),L-26,cy); chispas(im,L-24,cy,8,34,18,RAYO,R)
    if r==3:
        for c,w,a in (('#3a6fe0',46,70),('#5a94f5',34,110),('#73c4ff',22,170),('#d6f0ff',13,255),('#ffffff',7,255)): k=nuevo(*im.size); ImageDraw.Draw(k).rounded_rectangle((8,cy-w/2,L-30,cy+w/2),w//2,fill=H(c,a)); im.alpha_composite(k)
        for s in (-1,1): rayo(im,(6,cy+s*18),(L-26,cy+s*12),R,4,C,4)
        for x in (52,104,156): aro(im,x,cy,26,'#d6f0ff',1,1.5)
        pegar(im,fx('2',140,1),L-44,cy-4); chispas(im,L-40,cy,12,56,40,RAYO,R,2)
    return im
def huella_tierra(r):
    R=random.Random(r+2); T=[66,112,156,220][r]; im=nuevo(T,T); c=T/2; d=ImageDraw.Draw(im); q=c-[4,6,8,10][r]; s=(lambda q:q.crop(q.getbbox()))(fx('8-b' if r<3 else '8',193,9)); m=mitad(s); mm=mitad(m)
    for k,a in ((1,60),(.8,60),(.5,70)): e=nuevo(T,T); ImageDraw.Draw(e).ellipse((c-q*k,c-q*k,c+q*k,c+q*k),fill=H('#1a0d14',a)); im.alpha_composite(e)
    for k in range([6,9,12,16][r]):
        a=k*6.283/[6,9,12,16][r]+R.uniform(-.15,.15); l=q*R.uniform(.8,.98); p=[(c,c),(c+l*.5*math.cos(a+.16),c+l*.5*math.sin(a+.16)),(c+l*math.cos(a),c+l*math.sin(a))]; d.line(p,fill=H('#2a1420'),width=2+(r>1))
        if r>1: d.line(p,fill=H('#ff8a30' if r==3 else '#8f5030'))
    n,pz,dist=[(3,mm,.42),(5,mm,.62),(6,m,.62),(9,m,.68)][r]
    for k in sorted(range(n),key=lambda k:math.sin(k*6.283/n-1.2)): a=k*6.283/n-1.2; pegar(im,pz if k%2 or r<2 else pz.transpose(0),c+q*dist*math.cos(a),c+q*dist*math.sin(a)-2)
    if r==1: pegar(im,m,c,c-3)
    if r==3: pegar(im,s,c,c-8)
    if r>=1: aro(im,c,c,q,['','#c98f5a','#f0c48a','#ffc94d'][r],1+(r>1),1,[0,12,16,0][r])
    if r==3: aro(im,c,c,q-7,'#ff8a30',1,1,24); runas(im,c,c,q-13,'#ffe08a',20)
    if r>1: chispas(im,c,c,q*.2,q*.95,[0,0,18,44][r],['#c98f5a','#ffc94d','#8f5030'],R,2)
    return im
def guardian_luz(r):
    T=[44,84,130,220][r]; im=nuevo(T,T); c=T/2; R=random.Random(r); d=ImageDraw.Draw(im); n=[0,8,12,16][r]; k=[7,12,17,26][r]; brillo(im,c,c,T*.48,'#ffc94d',5,1,30)
    for i in range(n):
        a=i/n*6.283; l=k+[0,14,26,48][r]*(1 if i%2==0 else .6); w=.13 if r>1 else .16; d.polygon([(c+l*math.cos(a),c+l*math.sin(a)),(c+k*math.cos(a+w*1.6),c+k*math.sin(a+w*1.6)),(c+k*math.cos(a-w*1.6),c+k*math.sin(a-w*1.6))],fill=H('#ffc94d' if i%2 else '#fff3b8'))
    if r>=2:
        for s in (-1,1):
            for q in range(3): x0=c+s*k*.7; poli(im,[(x0,c-2+q*7),(c+s*(k+(38-q*9)*(1+(r>2)*.75)),c-(22-q*13)*(1+(r>2)*.6)),(c+s*(k+(28-q*6)*(1+(r>2)*.75)),c+(q*8)),(x0,c+6+q*7)],('#e0b050','#fff3b8','#ffffff'))
    for q,col in ((k+2,'#0d0b1a'),(k,'#f0a93a'),(k-2,'#ffd766'),(k*.62,'#ffffff')): d.ellipse((c-q,c-q,c+q,c+q),fill=H(col))
    if r>=1: aro(im,c,c,k+[0,18,30,58][r],'#fff3b8',1+(r>2),.4)
    if r==3: aro(im,c,c,104,'#ffc94d',2); runas(im,c,c,96,'#fff3b8',18); chispas(im,c,c,40,100,34,LUZ,R,2)
    return im
def nova_sombra(r):
    T=[60,116,170,250][r]; im=nuevo(T,T); c=cy=T/2; R=random.Random(r+7); lu=fx('4-b',102,2); lu1=fx('4-b',102,1); brillo(im,c,cy,T*.46,'#4a1a86',5,1,60); d=ImageDraw.Draw(im)
    if r==0: pegar(im,mitad(lu1),c,cy)
    if r==1: pegar(im,lu,c,cy); d.ellipse((c-13,cy-13,c+13,cy+13),fill=H('#0d0b1a')); aro(im,c,cy,14,'#ff7ad9',1)
    if r>=2:
        for i in range([0,0,3,5][r]): q=lu1.rotate(i*[0,0,120,72][r],0); m=[0,0,24,62][r]; pegar(im,q,c+m*math.cos(i*6.283/[1,1,3,5][r]-1.2),cy+m*math.sin(i*6.283/[1,1,3,5][r]-1.2))
        k=[0,0,30,46][r]; d.ellipse((c-k,cy-k,c+k,cy+k),fill=H('#0d0b1a')); aro(im,c,cy,k+1,'#ffffff',1); aro(im,c,cy,k+4,'#ff7ad9',3); aro(im,c,cy,k+8,'#8a2fd0',2,1,9); chispas(im,c,cy,k,T*.46,[0,0,24,60][r],SOM,R,2)
        if r==3: aro(im,c,cy,112,'#d25cf0',2); runas(im,c,cy,104,'#ffc9f4',22)
    return im
HECHIZOS=[('Orbe de Fuego',orbe_fuego),('Nova de Hielo',nova_hielo),('Haz de Rayo',haz_rayo),('Huella de Tierra',huella_tierra),('Guardián de Luz',guardian_luz),('Nova de Sombra',nova_sombra)]
if __name__=='__main__':
    for n,f in HECHIZOS:
        for r in range(4): f(r).save(f"{n.replace(' ','_')}_{r+1}.png")
```
