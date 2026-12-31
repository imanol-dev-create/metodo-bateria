# Método de Batería · Imanol García

App web para aprender a tocar la batería paso a paso: el alumno mira el dibujo, escucha el ritmo y practica a su velocidad.

- **App de los alumnos:** https://imanol-dev-create.github.io/metodo-bateria/
- **Repositorio:** https://github.com/imanol-dev-create/metodo-bateria
- **Estado:** completa y en uso, con 16 etapas, 110 fills (83 ordenados por figura y 27 más) y 16 en seisillos, siete estilos (reggae, jazz, cumbia, ritmos latinos, folklore, candombe y flamenco), técnica (palillos, acentos, bombo, bombo y tambor, stickings, paradiddle, flam y fraseos lineales) con cronómetro, un metrónomo, un creador de ritmos que se puede musicalizar y hojas para imprimir (diciembre de 2026).

Esta nota explica qué es la app, cómo está hecha y cómo se trabaja en ella. Está escrita para que cualquiera que llegue de cero, persona o asistente de IA, pueda seguir sin romper nada.

> **Para arrancar un chat nuevo, pegá esto:**
> Leé completo el README de https://github.com/imanol-dev-create/metodo-bateria y trabajemos como dice ahí. Quiero hacer este cambio: …

## Índice

1. [Lo primero que hay que saber](#1-lo-primero-que-hay-que-saber)
2. [Cómo trabajamos](#2-cómo-trabajamos)
3. [Principios de la app](#3-principios-de-la-app)
4. [Reglas musicales](#4-reglas-musicales)
5. [Contenido: las 16 etapas, los fills y los estilos](#5-contenido-las-16-etapas-los-fills-y-los-estilos)
6. [Qué hace la app](#6-qué-hace-la-app)
7. [Links: no se pueden romper](#7-links-no-se-pueden-romper)
8. [Marcas de aprendido: no se pueden perder](#8-marcas-de-aprendido-no-se-pueden-perder)
9. [Cómo está hecho el código](#9-cómo-está-hecho-el-código)
10. [Diseño](#10-diseño)
11. [Recetas para los cambios más comunes](#11-recetas-para-los-cambios-más-comunes)
12. [Qué revisar antes de publicar](#12-qué-revisar-antes-de-publicar)
13. [Publicar](#13-publicar)
14. [Decisiones tomadas y por qué](#14-decisiones-tomadas-y-por-qué)
15. [Límites conocidos](#15-límites-conocidos)
16. [Lo que sigue](#16-lo-que-sigue)

---

## 1. Lo primero que hay que saber

- **El dueño es Imanol García**, profesor de batería, de Argentina. Él decide todo lo musical y lo pedagógico.
- **Hablarle en español rioplatense, con voseo:** cálido, breve y claro. Primero el resultado, después el detalle. Sin tecnicismos que no hagan falta.
- **La usan alumnos reales.** Todo lo que se sube a `index.html` les llega a ellos en minutos.
- **Trabajar solo en este repositorio.** Para subir cambios hace falta permiso de escritura acá, y en ningún otro lado. No tocar los demás proyectos de su cuenta de GitHub.
- **Tres cosas no se rompen nunca:** los links ya compartidos (sección 7), las marcas de aprendido (sección 8) y lo que ya funciona.

## 2. Cómo trabajamos

1. **Explicar o dibujar la propuesta** y esperar el OK de Imanol. Si es contenido musical, mostrar un dibujo de los ritmos, no una lista de números.
2. **Armarla en una copia de prueba:** copiar `index.html` como `ensayo.html`, hacer ahí el cambio y subirla. Se ve en `https://imanol-dev-create.github.io/metodo-bateria/ensayo.html`. La app de los alumnos no cambia. Lo único que comparten son las marcas de aprendido y «Mis ritmos», si se abren en el mismo navegador.
3. **Revisarla** (sección 12) y pasarle el link, con dos o tres cosas concretas para que pruebe.
4. **Con su OK, pasarla a la app:** copiar `ensayo.html` sobre `index.html`, volver a revisar y subir.
5. **Abrir la app ya publicada** y confirmar que se ve el cambio.
6. **Dejar `ensayo.html` igual a `prueba.html`:** una página que solo lleva a la app, en el mismo ritmo. No borrarlas: si Imanol le mandó a un alumno un link de la prueba, así le sigue andando (ya pasó, el 30 de diciembre de 2026).
7. **Actualizar esta nota** si cambió algo de lo que dice.

Además:

- Se sube directo a la rama `main`, sin ramas ni pull requests.
- Los mensajes de los commits van en español y dicen qué cambió para el alumno.
- Si una idea puede empeorar la app, decírselo con franqueza y proponer una alternativa.
- Informar con honestidad: qué se probó, qué no se pudo probar y qué quedó pendiente.
- **No hay avisos a los alumnos, cambie lo que cambie.** No se les escribe ni se les prepara ningún mensaje. Lo decidió Imanol. La única excepción es el código de la puerta: si cambia, tienen que saberlo antes, y el mensaje lo manda él.

## 3. Principios de la app

- **Esencialista.** Cada botón y cada palabra tienen que ganarse su lugar. Ante la duda, se saca.
- **Sin ruido visual.** El dibujo del ritmo es el protagonista.
- **Sin complejidad innecesaria.** Ni en la pantalla ni en el código. No reescribir por gusto lo que ya funciona.
- **Pensada primero para el celular**, porque ahí la usan los alumnos. También tiene que andar en tablet y computadora.
- **Textos como los diría Imanol en clase:** cortos, concretos, cálidos, sin solemnidad.

## 4. Reglas musicales

- **Palabras:** tambor (no «redoblante» ni «caja»), bombo, hi-hat, ride, crash, chancha (tom de piso), tom, hi-hat pisado, palillo, aro (no «cross stick» ni «rim»), pulso, ritmo, compás, ostinato.
- **Sin golpes fantasma ni acentos.** Todos los tambores suenan igual de fuerte. Las únicas diferencias son la de las dos manos, en las etapas 15 y 16, los tambores suaves de la 14 (ritmos 21 a 24) y la «y» del hi-hat, que en el reggae va apenas más fuerte. El jazz, la cumbia, los ritmos latinos, el folklore, el flamenco y los fills son la excepción: ahí los volúmenes son parte del estilo (sección 5). **Los acentos con «>» son seis:** el del bombo de la zamba, con el signo abajo; los de «Fuerte y suave», en Bombo; los de Acentos, los de Stickings y los de «En el tambor», en Paradiddle, con el signo arriba, y los del hi-hat en el flamenco, arriba a la derecha.
- **El tambor suave (golpe fantasma) existe solo en la Etapa 14, en los ritmos latinos, en el folklore, en el flamenco, en un fill, en un ejercicio de Paradiddle y en Acentos:** en los ritmos 21 a 24 de la 14, en la samba, en el songo, en la base del estribillo de la chacarera en el fill «Paradiddle a los toms» (en Más fills), en «Acentos a los toms» de Paradiddle y en los golpes sin acento de Acentos, cuando van a los toms o a los platos. Se dibuja más chico y entre paréntesis.
- **El flam existe solo en el creador, en seis de Más fills y en Técnica · Flam.** Se dibuja con la notita tachada de la partitura, a la izquierda del tambor: la eligió Imanol. En el creador y en los fills no se escribe qué mano la toca; en Técnica sí, porque ahí la mano es el ejercicio.
- **«Fraseo lineal» va escrito siempre,** en todo el método, donde las manos y el bombo suenan de a uno y nunca juntos: en Técnica y también en los fills. Lo pidió Imanol, con ese nombre: «Fraseo lineal», no «frase lineal». La app lo calcula sola (sección 9).
- **Sin puntillos.** Cuando un pulso está en semicorcheas, lo que no suena se escribe con silencios de semicorchea.
- **Los pulsos en corcheas o negras quedan limpios.** El único silencio que llevan es el de corchea, cuando el pulso arranca vacío.
- **La cuenta en semicorcheas es 1 2 3 4** dentro de cada pulso. Arriba, más grande, va la cuenta en corcheas: el número del pulso sobre el 1 y la «y» sobre el 3, también en la hoja impresa. En corcheas es 1 y 2 y.
- **En los tresillos y en el shuffle se cuenta 1 2 3** dentro de cada pulso, con el número del pulso arriba, más grande, y un 3 chico en el medio de la barra.
- **En los tresillos se escribe un solo silencio:** el del medio, cuando hay golpe en el 1 y en el 3 pero no en el 2. En el shuffle, además, va siempre el del hi-hat, en el 2 de cada pulso. Así está en las hojas de Imanol.
- **En el ostinato a dos manos** las semicorcheas van siempre D I D I: la derecha en el 1 y el 3 de cada pulso, la izquierda en el 2 y el 4. La mano que baja al tambor no toca el hi-hat, y ese lugar queda vacío, **sin silencio escrito**, porque las manos no paran. Debajo de cada número va la letra de la mano.
- **En los tresillos a dos manos** las manos también alternan: D I D, I D I. Por eso el 2 y el 4 caen con la izquierda. La que baja al tambor deja el hi-hat, y ese lugar queda vacío.
- **En la Etapa 14 el hi-hat cae siempre a tierra,** en el 1, 2, 3 y 4, y los tresillos pasan abajo. La barra del tresillo se dibuja solo en los pulsos donde hay algo además del hi-hat; en los demás, el hi-hat queda como negra.
- **En la Etapa 8 el hi-hat no para nunca:** hace las cuatro semicorcheas con una sola mano, y el tambor va con la otra. Así cada bombo cae junto con un golpe de hi-hat.
- **En el reggae la caída va en el 2 y el 4,** como lo cuenta Imanol. Otros métodos la escriben en el 3: es el mismo ritmo contado al doble. Solo los atresillados se cuentan así, con la caída en el 3.
- **Un pulso entero sin hi-hat lleva silencio de negra** (solo en el reggae). Si se toca el crash, ocupa el lugar del hi-hat y la «y» que sigue queda vacía, sin silencio.
- **En el jazz se cuenta como en los tresillos,** 1 2 3 dentro de cada pulso. El ostinato se dice «tin, chin, ti», con las palabras de Imanol: los dos «chin» son el 2 y el 4, donde cae el hi-hat pisado.
- **En la cumbia la cuenta es la de semicorcheas.** Donde toca otra mano o el pie no se escribe el silencio del hi-hat. Las manos (D, I) van escritas solo cuando la figura se toca a dos manos.
- **En los ritmos latinos se escribe como en la cumbia,** y donde toca el pie tampoco va el silencio. Un ritmo de 2 compases se ve siempre entero, con la raya de compás bien marcada: la clave dura dos compases y partida no se entiende.
- **En el folklore (6/8) se cuenta como en las hojas de Imanol:** dos pulsos de tres corcheas, 1 2 3 | 1 2 3, con el número del pulso arriba. Si el compás tiene semicorcheas (la zamba), cada corchea ocupa dos columnas y se cuenta 1 y 2 y 3 y. Si el platillo toca solo en el 1 del pulso, va solo la plica, sin silencios (en las hojas es una negra con puntillo); si no, corcheas y silencios, salvo donde toca otra mano o el pie. La cuenta de entrada dice 1 2 1 2.
- **En el flamenco, los acentos del compás van en amarillo, en la cuenta,** y todo lo que cae ahí tiene que escucharse más fuerte que lo demás. La rumba y los tangos se cuentan 1 y 2 y 3 y 4 y; la bulería, desde el 12 (12 1 2 3 … 11), y la seguiriya, 1 · 2 · 3 · · 4 · · 5 ·
- **En los fills la base es siempre la misma,** la de rock: hi-hat en corcheas, tambor en el 2 y el 4, bombo en el 1 y el 3. Donde empieza el fill, la columna va más clara. Como el ritmo vuelve en loop, el 1 lleva crash y bombo: así se practica la llegada. La D y la I van escritas debajo de la cuenta. Toca un tambor por vez: la app no hace sonar dos tambores juntos, e Imanol lo aceptó así. Un compás sin semicorcheas (la base de los fills de compás entero) se cuenta 1 y 2 y, en 8 columnas.
- **En los seisillos se cuenta 1 2 3 4 5 6** dentro de cada pulso, como Imanol. Arriba va el número del pulso, grande, y un 6 chico sobre la barra, entre la 3ª y la 4ª columna. Los seis golpes van unidos con dos barras, como las semicorcheas. En el mismo compás, los pulsos de la base siguen en corcheas (1 y), en 2 columnas, y los del fill van en 6.
- **Lo binario y lo ternario no se mezclan:** ni en una etapa ni en una secuencia. Las etapas 8 y 14 a 16 tampoco se mezclan con otras.
- **La línea vertical** une siempre el golpe de bombo o tambor con su lugar en la cuenta, aunque ahí el platillo no suene.
- **En las etapas 9 y 10 el tambor del pulso 2 está siempre.** Es el ancla.
- **En las etapas 9 y 10, bombo y tambor nunca caen juntos.** En las etapas 5 y 11 a 15 sí pueden coincidir. En la 8 y en la 16 tampoco caen juntos: así están en las hojas.
- **En la Etapa 10 todos los ritmos arrancan con bombo.** Por eso el máximo es 3 tambores en el pulso 1 y 4 en el pulso 2.
- **Sin ritmos repetidos:** ni entre las etapas 2 a 6, ni adentro de cada etapa, de la 8 a la 16, ni en cada estilo. Los mismos golpes pueden estar en dos etapas solo si se tocan distinto: en la 16 están varios de la 12, pero con las manos alternadas, y en la 14 hay seis de la 12 o la 13, pero con el hi-hat en negras.
- **Hi-hat abierto, solo en la Etapa 11, en el reggae, en un ritmo de cumbia y en los tangos flamencos:** en la 11 y en los tangos abre en una corchea y cierra siempre en la siguiente; en los otros estilos cierra donde empieza el pulso que sigue. Se escribe con O (open) y C (close), como en la hoja de Imanol.

## 5. Contenido: las 16 etapas, los fills y los estilos

| Etapa | Nombre | Ritmos | Qué trabaja |
|---|---|---|---|
| 1 | Inicial | 6 clases | Los primeros movimientos, paso a paso |
| 2 | Bombo en 1 y 3 | 18 | Corcheas, con bombo en el 1 y en el 3 |
| 3 | Sin bombo en el 3 | 8 | Corcheas, con el 3 vacío |
| 4 | Bombo en la y del 2 | 8 | Corcheas, con el bombo adelantado |
| 5 | En negras | 14 | 7 con el tambor en negras y 7 con el bombo en negras |
| 6 | Tambor variado | 30 | Corcheas, con el tambor en otros lugares |
| 7 | Ostinatos | 78 × 7 | Los mismos 78 ritmos de las etapas 2 a 6, con 7 ostinatos de platillo |
| 8 | Hi-hat y bombo en semis | 12 | Compases de 4 tiempos, con el hi-hat en las 4 semicorcheas y frases de bombo en semicorcheas |
| 9 | Bombo en semis | 120 | Compases de 2 tiempos, con el bombo en semicorcheas |
| 10 | Tambor en semis | 64 | Compases de 2 tiempos, con el tambor en semicorcheas |
| 11 | Open / close | 24 | Corcheas, con el hi-hat que abre y cierra |
| 12 | Tresillos | 24 | 3 golpes de hi-hat por pulso, con combinaciones de bombo y tambor |
| 13 | Shuffle | 24 | Hi-hat en el 1 y el 3 de cada tresillo, con los bombos y tambores que más se usan |
| 14 | Hi-hat en negras y tresillos | 24 | Hi-hat a tierra, en cada pulso, y abajo frases de tresillos en el bombo y el tambor |
| 15 | Ostinato a dos manos | 31 | Semicorcheas alternadas, derecha e izquierda. Termina en el tumbado y las claves |
| 16 | Tresillos a dos manos | 16 | Tresillos alternados: la mano que baja al tambor deja el hi-hat |

En el menú están agrupadas por tema: Base (1 a 6), Ostinatos y semicorcheas (7 a 10), Hi-hat abierto (11), Ritmos ternarios (12 a 14) y Derecha e izquierda (15 y 16). Después va el grupo **Fills**, con tres entradas sin número: Fills, que va por figura, Más fills y Seisillos. Después, el grupo **Estilos**, con cada estilo por su nombre y sin número: por ahora, Reggae, Jazz, Cumbia, Ritmos latinos, Folklore, Candombe y Flamenco. Al final, el grupo **Técnica**, con ocho entradas: Palillos, Acentos, Bombo, Bombo y tambor, Stickings, Paradiddle, Flam y Fraseos lineales. Aparte de las etapas está el **creador de ritmos**, que se explica al final de esta sección.

> **Los números se corrieron en diciembre de 2026.** Entraron la Etapa 8 y la 14, y las que seguían se corrieron: «Bombo en semis» era la 8 y ahora es la 9; «Ostinato a dos manos» era la 13 y ahora es la 15. Los links y las marcas de aprendido no cambiaron, porque no llevan el número de la etapa. En el código, los `id` quedaron como estaban: la Etapa 9 es `etapa8`, la 10 es `etapa9`, y así hasta la 13, que es `etapa12`; la 15 es `etapa13`. Las nuevas son `hihat-semis` (8), `negras-tresillos` (14) y `tresillos-manos` (16).

### Etapa 1: las clases

| Clase | Tema | Pasos |
|---|---|---|
| 1 | Primer ritmo | Chancha y tambor · Bombo y tambor · Ritmo + final |
| 2 | Negras (1 - 2) | Momento 1 · Momento 2 · Completo |
| 3 | Corcheas | Anterior · Momento 1 · Momento 2 · Completo |
| 4 | Variaciones | Base · +1 tambor · +1 bombo (en 2 o en 4 tiempos) |
| 5 | Combinaciones | Comb. 1 · Comb. 2 · Comb. 3 |
| 6 | Bombo corrido («el tumbadito») | En 2 tiempos · En 4 tiempos |

Cada clase tiene una frase de Imanol abajo del dibujo. Esas frases y los «Tips del profe» (botón Tips) salieron de sus ideas y los aprobó él: **no cambiarlos sin su OK**. Los tips no hablan del metrónomo, de los fills ni de la técnica a propósito: eso lo explica él en persona.

### Etapa 7: los ostinatos

Cada signo es un lugar del pulso: `x` suena, `-` es silencio escrito.

| Nombre en la app | Pulso | Id |
|---|---|---|
| Negras | una por pulso | `negras` |
| En la "y" | `-x` (corcheas) | `y` |
| 4 semicorcheas | `xxxx` | `semis` |
| Silencio en la 4ª | `xxx-` | `sil4` |
| Silencio en la 3ª | `xx-x` | `sil3` |
| Silencio en la 2ª | `x-xx` | `sil2` |
| Solo las dos primeras | `xx--` | `dos` |

### Etapa 8: hi-hat y bombo en semis

Compases de 4 tiempos con semicorcheas en el ostinato y frases en semicorcheas en el bombo (ritmos 1421 a 1432). Es lo que usa Imanol como paso previo a la Etapa 9: con el hi-hat en las cuatro semicorcheas, cada bombo tiene un golpe de hi-hat al lado y es más fácil ubicarlo.

- **Salen de una hoja de Imanol,** los compases 5 a 16, en su orden. No cambiarlos.
- **Los cuatro primeros compases de la hoja no van:** son en negras, sin semicorcheas en el bombo, y tres ya están en la Etapa 7 con el ostinato de 4 semicorcheas (ritmos 35, 42 y 1).
- **Desde el 9 también se corre el tambor.** El 10 arranca sin bombo en el 1: está escrito así.
- **El hi-hat va con una sola mano,** por eso no lleva D ni I. Se puede tocar con hi-hat o con ride.
- **Si se toca «Creá tu ritmo» desde acá,** el ritmo pasa entero.

### Etapa 9: 15 frases × 8 finales

Salió de las hojas escritas por Imanol. Arranca siempre con el hi-hat en corcheas, que es lo fundamental, y se puede elegir cualquiera de los 7 ostinatos de la Etapa 7. El ostinato cambia solo el platillo: los 120 ritmos son los mismos. Cada ritmo es una **frase** de bombo (pulso 1) más un **final** (pulso 2, que empieza con el tambor). `x` es bombo, `T` es tambor y `-` es nada.

- **Frases 1 a 15:** `x---` `-x--` `--x-` `---x` `xx--` `x-x-` `x--x` `-xx-` `-x-x` `--xx` `xxx-` `xx-x` `x-xx` `-xxx` `xxxx`
- **Finales 1 a 8:** `T---` `Tx--` `T-x-` `T--x` `Txx-` `Tx-x` `T-xx` `Txxx`

### Etapa 10: 8 bloques × 8 ritmos

Trabaja la mano izquierda: el bombo queda fijo y el tambor se mueve, de más fácil a más difícil.

| Bloque | Base de bombo | Qué cambia |
|---|---|---|
| 1 | `x---T---` | Se agregan 1 o 2 tambores |
| 2 | `x---T---` | Más tambor: todas las figuras de 2, 3 y 4 golpes en un pulso |
| 3 | `x--xT---` | Se agregan 1 o 2 tambores |
| 4 | `x-x-T---` | Se agregan 1 o 2 tambores |
| 5 | `x---T-x-` | Se agregan 1 o 2 tambores |
| 6 | `x--xT-x-` | Se agregan 1 o 2 tambores |
| 7 | Bases mezcladas | Más tambor, con el bombo en movimiento |
| 8 | Todo junto | Más bombo y más tambor |

### Etapa 11: open / close

Compases de 4 tiempos en corcheas, con el catálogo de siempre (ritmos 201 a 224). `o` son los lugares donde el hi-hat abre.

- **Bloque 1 (ritmos 1 a 12):** la hoja «Secuencia para comenzar a usar hi-hat abierto», escrita por Imanol, en su orden. No cambiarla.
- **Bloque 2 (ritmos 13 a 24):** más variaciones. Todos abren y cierran: no va ninguno con el hi-hat siempre cerrado, porque esos ya están en las otras etapas. El 23 es el ritmo disco: bombo en negras y el hi-hat abre en todas las «y».
- **En una secuencia, lo que abre al final de un compás cierra en el 1 del que sigue.** Si el que sigue arranca abierto, no hay C.
- **Solo hi-hat:** en esta etapa no aparece el botón de Ride.
- **Si se toca «Creá tu ritmo» desde acá,** el ritmo pasa entero, con las aperturas.

### Etapa 12: tresillos

Compases de 4 tiempos con 3 golpes de hi-hat en cada pulso (ritmos 301 a 324). Se puede tocar con hi-hat o con ride.

- **Ritmos 1 a 7:** la hoja de tresillos escrita por Imanol, en el orden que él eligió. El 7 es su último compás. No cambiarlos.
- **Ritmo 8:** el 7 con un bombo más en el tercer golpe del pulso 4, para que la frase se repita. Lo pidió él.
- **Ritmos 9 a 24:** variaciones para blues y baladas. Las aprobó Imanol en un dibujo.
- **Si se toca «Creá tu ritmo» desde acá,** el ritmo pasa entero, en tresillos.

### Etapa 13: shuffle

Compases de 4 tiempos en tresillos, con el hi-hat solo en el 1 y el 3 de cada pulso (ritmos 401 a 424). Se puede tocar con hi-hat o con ride.

Los 12 compases de la hoja «Shuffle Rock» de Imanol están completos: no cambiarlos. Los otros 12 salen de métodos de batería y de temas conocidos, y los aprobó él en una guía dibujada.

| Ritmos | Qué son |
|---|---|
| 1 a 6 | Los primeros 6 compases de la hoja, en su orden. Son los que más usa Imanol |
| 7 a 9 | Bombo en el tercer golpe del pulso 2 («Green Onions»), del pulso 4 y de los dos. El 8 y el 9 son los compases 7 y 8 de la hoja |
| 10 y 11 | Dos bombos del método «The Total Blues Drummer» |
| 12 | Bombo en negras: «Don't Stop», «Pride and Joy» |
| 13 | Bombo en todo el shuffle, menos con el tambor: «Black Night» |
| 14 | Bombo en todo el shuffle: «Higher Ground» |
| 15 | Un tambor justo antes del 4 |
| 16 a 20 | Golpes en el medio, donde el hi-hat calla. Son los compases 9 a 12 de la hoja, más el 17. El 18 es casi «Freeway Jam» |
| 21 a 24 | Half-time, con el tambor solo en el 3. El 23 es la base de «Home at Last» y el 24, la de «Fool in the Rain» |

- **Sin los tambores suaves** que llevan muchos shuffles famosos, como «Rosanna». Esos golpes los enseña Imanol en clase.
- **El platillo va siempre en shuffle**, aunque en algunos de esos temas vaya en negras. Con el platillo en negras está la Etapa 14.

### Etapa 14: hi-hat en negras y tresillos

Compases de 4 tiempos con el hi-hat en negras, siempre a tierra, y abajo frases de tresillos, sobre todo en el bombo (ritmos 1471 a 1494). Se puede tocar con hi-hat o con ride. Imanol no tenía este material: pidió buscarlo, y aprobó los 24 y el orden en una guía dibujada y en la copia de prueba.

| Ritmos | Qué son | De dónde salen |
|---|---|---|
| 1 a 8 | El bombo en la tercera del tresillo, de a poco | 1 y 2: el 16 y el 7 de la Etapa 12, con este hi-hat. 3 y 4: Todd Bishop, sobre la primera línea del ejercicio más conocido de «Syncopation», de Ted Reed. 5 a 8: Carmine Appice, «Realistic Rock», pág. 54 (ejercicios 3, 4, 1 y 5) |
| 9 a 16 | Frases de tresillo en el bombo: dos seguidos, después el tresillo entero | 12 y 13: el 5 y el 4 de la Etapa 12, con este hi-hat. Los demás: «Realistic Rock», pág. 56 (ejercicios 1, 4, 5, 2, 3 y 7) |
| 17 a 20 | Contesta el tambor | «Realistic Rock», pág. 54 (ejercicios 6 y 7), pág. 58 (compás 15 del ejercicio de 16 compases) y pág. 56 (ejercicio 6) |
| 21 a 24 | El bombo y el tambor llenan el tresillo, con tambores suaves | Todd Bishop, «Triplet feel R&B», sobre «Syncopation» |

- **Fuentes en internet:** Todd Bishop, cruiseshipdrummer.com, 14/7/2017 («Todd's funk shuffle drill») y 17/8/2022 («Reed interpretations: triplet feel R&B»).
- **En la pág. 54 el libro escribe corchea con puntillo y semicorchea.** Acá van como la primera y la tercera del tresillo, igual que en el shuffle.
- **Seis tienen el mismo bombo y tambor que uno de la Etapa 12 o la 13** (1, 2, 3, 7, 12 y 13). No son repetidos: cambia el hi-hat.
- **El 16 lleva los 12 bombos del compás con un solo pie.** Va último en su bloque a propósito.
- **El nombre:** no se encontró uno único en los libros. Este lo aprobó Imanol.
- **Si se toca «Creá tu ritmo» desde acá,** el ritmo pasa entero, en tresillos.

### Etapa 15: ostinato a dos manos

Compases de 4 tiempos en semicorcheas alternadas, lo que en la batería se llama «1 y 1» (ritmos 501 a 531). Solo con hi-hat. Sale de dos hojas de Imanol, y los ritmos que se sumaron los aprobó él en una guía dibujada.

| Ritmos | Qué son |
|---|---|
| 1 a 10 | Los primeros 10 compases de la hoja 1, en su orden. El 10 no lleva tambor en el 2: está escrito así |
| 11 y 12 | Sumados: la mezcla del 5 y el 8, y el ritmo disco, con bombo en negras |
| 13 | El último compás de la hoja 1. Ahí aparece la izquierda |
| 15 a 21 y 23 | Los compases 1 a 6, 9 y 11 de la hoja 2 |
| 14, 22 y 24 | Sumados: el 13 en los dos tambores, el 21 en los dos bombos y uno muy usado en rock y funk |
| 25 a 27 | El tumbado, de a un paso: un solo bombo por medio compás, con el 1 y el 3 marcados y completo. El 27 es el de la hoja 2 |
| 28 y 29 | Clave de bossa en el tambor, 2-3 y 3-2, con el bombo en negras |
| 30 y 31 | Clave de son en el tambor, 2-3 y 3-2, con el bombo en negras |

- **Bloque 1 (1 a 12):** todo lo que baja al tambor es con la derecha. **Bloque 2 (13 a 24):** aparece la izquierda. **Bloque 3 (25 a 31):** tumbado y claves.
- **La D y la I siguen la regla de los números:** blancas donde hay bombo o tambor, grises en el resto. Mientras suena, se aclara la que está tocando.
- **Las dos manos no suenan igual:** la izquierda es apenas más suave y más grave, en el hi-hat y en el tambor.
- **El tumbado va acá** y no en los estilos: para Imanol es parte de este trabajo de manos.
- **Si se toca «Creá tu ritmo» desde acá,** pasan todos los golpes, sin hi-hat donde la mano baja al tambor. La D y la I no: el creador no escribe las manos.

### Etapa 16: tresillos a dos manos

Compases de 4 tiempos en tresillos alternados, «1 y 1» (ritmos 1441 a 1456). Solo con hi-hat. Es la misma idea de la Etapa 15, en tresillos.

- **Ritmos 1 a 12:** la hoja de Imanol, en su orden. No cambiarlos.
- **Ritmos 13 a 16:** sumados, y aprobados por él en la copia de prueba. Son el 20, el 8, el 3 y el 9 de la Etapa 12, con estas manos: el bombo justo antes del 1 (13 y 14) y un pulso entero en el tambor (15 y 16).
- **Varios tienen el mismo bombo y tambor que uno de la Etapa 12.** No son repetidos: ahí el hi-hat no para y acá las manos se reparten.
- **La D y la I, y el sonido de cada mano,** como en la Etapa 15.
- **Si se toca «Creá tu ritmo» desde acá,** el ritmo pasa entero, en tresillos.

### Fills

Los rellenos (o breaks) que piden los alumnos, en binario, sobre la base de rock. Desde diciembre de 2026 van **por figura**: 83 fills en 10 figuras de un pulso, de la más fácil a la más difícil. Lo pidió Imanol, porque así los enseña: explica una figura, la hacen en 1, en 2 y en 4 tiempos, la reparten por la batería y recién ahí la combinan con las que ya vieron. En clase les dice «palabras», pero en la app no se usa esa palabra: es una comparación suya, y a quien entra solo lo confunde.

| Figura | Nombre | Manos | Fills |
|---|---|---|---|
| 1 | **Negra** | D | 6 |
| 2 | **Dos corcheas** | D · I · | 8 |
| 3 | **Cuatro semis** | D I D I | 13 |
| 4 | **D I D y silencio** | D I D · | 13 |
| 5 | **D I y silencio** | D I · · | 7 |
| 6 | **Silencio en la segunda** | D · D I | 8 |
| 7 | **Silencio en la tercera** | D I · I | 8 |
| 8 | **Silencio en el medio** | D · · I | 7 |
| 9 | **Arranca con silencio** | · I D I | 7 |
| 10 | **Todo en la «y»** | · · D · | 6 |

- **Cada figura tiene siempre el mismo desarrollo,** en tres partes: «En el tambor» (1, 2 y 4 tiempos), «Por la batería» y «Combinada con otras». Se ve entero en el menú de ritmos.
- **Una figura se combina solo con las que ya se vieron.** Lo revisa el control de la sección 12.
- **No hay fills de 3 tiempos.** Imanol no los trabaja, salvo que aparezcan en una canción.
- **Cada figura se toca siempre con las mismas manos.** Las negras van todas con la derecha. La excepción es la 10, que alterna: el fill de 4 tiempos ya era así.
- **Se elige con el botón de la Etapa 9:** arriba dice «Figura 1 de 10 · Negra», con su dibujo. Las flechas recorren todo y pasan solas a la figura que sigue.
- **El nombre dice cuánto dura y qué es:** «2 tiempos · en el tambor», «4 tiempos · corcheas y D I D, dos veces». «Por toda la batería» es tambor, tom 1, tom 2 y chancha.
- **Las figuras posibles en semicorcheas son 15.** Salieron de una hoja de Imanol con 10 de ellas. Quedaron afuera, porque sueltas no rinden como break, las de un solo golpe en la 2ª o en la 4ª semicorchea y tres de la hoja: · · D I, · I · I y · I D ·. La D · · I la pidió él.
- **De dónde salen.** 37 ya estaban o se aprobaron antes: las de la investigación, las frases de Imanol y el bloque D I D y silencio. En ese bloque, siete vienen de Pete Sweeney (*Drummer's Guide to Fills*, pág. 35), DrumsTheWord y Drum Helper, y cinco se armaron combinando. Los otros 46 (1511 a 1556) se armaron para completar el desarrollo, con las figuras de la hoja: DrumsTheWord enseña cuatro de ellas (4, 6, 7 y 9) con estas mismas manos, primero solas y después mezcladas.
- **La negra en 1 tiempo, en el tambor,** es casi la base, que ya tiene un tambor en el 4. Queda para que el desarrollo esté completo.

**Más fills** (27) son los que no van por figura. Tienen su propio botón:

| Ritmos | Bloque | Qué son |
|---|---|---|
| 1 a 5 | **Con bombo** | D I D y bombo, D I y bombo, y semis con bombo en negras |
| 6 a 8 | **Dobles y paradiddle** | Dobles en el tambor y por los toms, y el paradiddle con los acentos a los toms |
| 9 a 11 | **Grupos de 3, 5 y 7** | Figuras que cruzan los pulsos |
| 12 a 21 | **Fraseos lineales** | El bombo entre las manos: primero en medio compás, después en el compás entero. Los tres últimos juntan grupos distintos: 3 5 3 5, Semis cortadas y 4 6 6 |
| 22 a 27 | **Con flam** | La frase de Imanol (flam · D I) en el tambor, con tom 1 y chancha, y dos veces seguidas; semis con flam en el 4, y dos de compás entero |

- **Ninguno está repetido en Fills,** e Imanol decidió dejarlos todos. Si algún día se saca uno, el link que ya se mandó tiene que seguir abriendo.
- Los dos de dobles (6 y 7) tienen los mismos golpes que dos de Cuatro semis, con otras manos. Cinco (1, 12, 14, 15 y 16) son una figura con el bombo en el lugar del silencio.
- **De dónde salen los de flam** (1577 a 1582): los dos primeros son la frase de la apoyatura de Imanol, y el tercero, la misma dos veces. El flam va en el primer golpe: lo confirmó él. El cuarto se armó para la app, como paso previo a los dos últimos, que son de DrumLessons (Lionel Duperron): semis por los toms con flam en el 4, y con flam en el 2 y en el 4.
- **Los 14 lineales dicen «Fraseo lineal»** al lado del nombre, y también 7 de los seisillos.

En los dos:

- **La base y el fill se ven juntos.** Si el fill empieza en el 3 o en el 4, es un solo compás. Si dura el compás entero, se ven dos compases uno al lado del otro: la base, en 8 columnas, y el fill. También en pantalla completa y en la hoja impresa. Lo pidió Imanol: ver el fill cortado no se entiende.
- **La batería es la de Imanol:** tambor, tom 1 (el más agudo), tom 2, chancha, bombo, hi-hat y crash.
- **Cada fill lleva solo su nombre,** sin referencia. Imanol lo prefiere así: el de corcheas y D I D no dice «Pat Boone, Debby Boone».
- **Las fuentes de la primera investigación:** Drumeo (Dave Atkinson, Brandon Toews, Jared Falk, Alex Rudinger), freedrumlessons.com, drumlessons.com, Drum Channel (Colin Bailey), MasterClass, Mixdown, MusicRadar, MusicGurus (Harry Pope), deviantnoise.net, icanplaydrums.com y Udemy (Ultimate Drumming). Los tres últimos de Más fills: el 3 5 3 5, de Todd Bishop, sobre los grupos de Gary Chaffee; Semis cortadas, de Jared Falk (DrumLessons), y el 4 6 6, de DD Drums. El recorrido por los toms y las manos de Semis cortadas, que la hoja original no marca, son una propuesta que Imanol aprobó.
- **Cada fill trae su platillo y no hay secuencias,** como en los ritmos latinos. Las velocidades son las de siempre.
- **Quedó afuera a propósito:** los fills en tresillos y los que tocan dos tambores juntos. Los seisillos van aparte, con su propio botón.

> **Los números de pantalla cambiaron en diciembre de 2026,** cuando los fills pasaron a ir por figura. Los links y las marcas no: van por el número interno.

### Seisillos

16 fills en seisillos sobre la misma base de rock (ritmos 1136 a 1151), en orden de dificultad. Tienen su propio botón en el menú, al lado de Fills, para ir directo cuando se trabajan en clase: lo pidió Imanol. Adentro van numerados del 1 al 16. Salen de una investigación; Imanol los aprobó en una guía con las pantallas de la app y audio, y después en la copia de prueba.

| Ritmos | Bloque | Qué son |
|---|---|---|
| 1 a 3 | **En el 4** | Seis golpes en el último pulso: en el tambor, tambor y chancha, y D I y bombo |
| 4 a 9 | **Desde el 3** | En el tambor, bajando de a tres, paradiddle-diddle a los toms, D I D bombo D I, six stroke roll y la mano con dos bombos (los tresillos de Bonham) |
| 10 a 16 | **Compás entero** | Un pulso en cada tambor, de a dos por los toms, tambor-tom-chancha-bombo, D I I bombo D I, D I D I y dos bombos, y el six stroke roll a los toms y con bombos |

- **Las fuentes** (en la guía, una por fill): John Xepoleas, OnlineDrummer (Nate Brown), Drum Helper (Gideon Waxman), freedrumlessons.com, Drumeo, Istanbul Mehmet, Dream Cymbals (Powell Randolph), MusicRadar, Reverb (Jordan West) y drumscore.com.
- **Las digitaciones se pueden tocar de verdad.** Imanol las revisó: quizás no a las velocidades más rápidas, pero funcionan.
- **El tambor suave** aparece en los dos six stroke roll y en el de bombos (los dobles van suaves y los golpes de las puntas, fuertes).
- **Quedó afuera a propósito:** los que terminan en flam, los que tocan dos tambores juntos y los de 9 golpes por pulso.

### Reggae

El primer estilo (ritmos 601 a 628). Solo con hi-hat, y con golpe de aro en lugar de tambor. La idea es un glosario: de lo básico a las variaciones que de verdad se tocan, sin los ritmos que terminan sonando a pop. Sale de tres hojas de Imanol (14 ritmos) y de transcripciones y métodos de reggae (14). Los aprobó él en una guía dibujada y con audio.

| Ritmos | Qué son |
|---|---|
| 1 a 10 | **One drop.** Bombo y aro fijos en el 2 y el 4; cambia el hi-hat. El 1 es el básico, el que más usa Imanol. El 10 es de Carlton Barrett en «Three Little Birds» |
| 11 a 15 | **El aro.** Empieza a contestar. El 14 es otro compás de «Three Little Birds» y el 15 está inspirado en el doble golpe de Sly Dunbar en «Right Time» |
| 16 a 19 | **Rockers** (bombo en negras) y **steppers** (bombo en corcheas) |
| 20 y 21 | **Crash en el 1.** Lo pidió Imanol, porque en el one drop nada cae en el 1. El 20 lo practica en todos los compases y el 21, uno sí y uno no |
| 22 a 24 | **Open / close.** En la última «y», en todas (los «flying cymbals» de Santa Davis) y como Carlton Barrett |
| 25 a 28 | **Atresillado.** Se cuenta al doble, con la caída en el 3: va más o menos al doble de velocidad, cerca de 140 |

- **Cada ritmo lleva su nombre** debajo del número (`tag`).
- **El 21 es un ejercicio de 2 compases** que se ven juntos. No entra en las secuencias.
- **La secuencia arranca con el crash cada 4 compases:** el ritmo 20 y tres veces el 1, como en un tema.
- **En las secuencias no se mezcla lo atresillado con lo demás.** El menú muestra solo lo que se puede encadenar.
- **Quedó afuera a propósito:** el bombo en 1 y 3 con el aro en 2 y 4 (es el primer ritmo de la Etapa 2) y el ejercicio de probar el aro en cada corchea (son combinaciones).
- **Si se toca «Creá tu ritmo» desde acá,** el ritmo pasa entero, con el aro.

### Jazz

El segundo estilo (ritmos 701 a 720). Es un camino corto para poder tocar un tema con swing, no un método de jazz. Sale de cuatro hojas de Imanol (7 ritmos) y de cursos y métodos de jazz (13). Lo aprobó él en una guía dibujada y con audio, y después ajustó el sonido escuchándolo en su celular.

| Ritmos | Qué son |
|---|---|
| 1 a 4 | **La base.** Los dos ostinatos de Imanol, el simple y el complejo, con su «tin, chin, ti» escrito abajo. Después se suma el bombo: en el 1 y el 3, y suave en los cuatro |
| 5 a 12 | **Para acompañar.** Se repiten iguales todo el tema. Tambor en los dos «chin», aro en el 4 (Philly Joe Jones en «Milestones»), aro y tom (Ahmad Jamal en «But Not For Me») y el shuffle de jazz |
| 13 a 17 | **La izquierda contesta.** Frases de pocos golpes: el Charleston, la de «So What» y otras. Se usan con un compás de base y uno de frase |
| 18 a 20 | **Cortes.** Un compás de base y uno de corte. Se cae en el 1 con crash y bombo, y se vuelve al ride |

- **Siempre con ride y con hi-hat pisado en el 2 y el 4.** No hay botón de Hi-Hat o Ride.
- **El hi-hat pisado no está en el creador.** Si un ritmo lo lleva, pasa sin él y la app lo avisa. Apareció con el jazz, igual que el tom, y hoy los usan también otros estilos, los fills y Paradiddle.
- **El 9, el 10, el 18, el 19 y el 20 son ejercicios de 2 compases.** Se ven de a uno, con los botones «Compás 1» y «Compás 2», y cambian solos al sonar: los dos juntos son 24 lugares y en el celular no se leen. No entran en las secuencias.
- **La secuencia arranca con un compás de base y uno de frase:** el 2 y el 15.
- **Orden de dificultad:** cuántos golpes de la izquierda caen sueltos, sin el ride. Cuantos más, más difícil.
- **Los volúmenes son parte del estilo:** el bombo en los cuatro es suave, en el shuffle resaltan el 2 y el 4, y los cortes crecen hacia el 1.
- **Quedó afuera a propósito:** once de las variaciones de las hojas, que son ejercicios de independencia, el vals, las escobillas y los solos de cuatro compases. También un botón para pasar todo al crash y un tema entero que suene solo: Imanol prefirió que alcance con cada ritmo.

### Cumbia

El tercer estilo (ritmos 801 a 813). Es lo básico para poder acompañar una cumbia con la batería, sin cencerro ni otros instrumentos. Sale de tres hojas de Imanol (los ritmos 1, 2, 3, 7 y 9) y de una investigación (los demás). Lo aprobó él en una guía dibujada y con audio.

| Ritmos | Qué son |
|---|---|
| 1 a 3 | **La base.** La figura del güiro en el hi-hat, con bombo en negras. Después, con tambor en el 2 y el 4, y con el tom en la «y» |
| 4 a 6 | **Argentina.** La primera estrofa de la villera, y la estrofa y el estribillo de los años 90 |
| 7 a 11 | **Variantes.** Cambia el bombo, o quién toca la «y» |
| 12 y 13 | **Repiques.** Uno en el hi-hat y uno en los tambores |

- **Siete ritmos llevan una referencia,** un renglón corto arriba del dibujo que dice qué es o de dónde sale. **Va solo si el dato está comprobado.** Si no, el ritmo lleva nada más que su nombre, que dice lo que se toca. Lo pidió Imanol: «no podemos inventar datos».
- **De dónde salen:** las de los ritmos 1, 4, 5, 6 y 12, de la tesis de Jonás Gómez Dip, [«Cumbia Argentina»](https://sedici.unlp.edu.ar/handle/10915/73342) (Universidad Nacional de La Plata), que trae las partituras. Las del 2 y el 3, de las hojas de Imanol.
- **Siempre con hi-hat.** No hay botón de Hi-Hat o Ride.
- **El 13 es un ejercicio de 2 compases,** como los del jazz: se ve de a uno y no entra en las secuencias.
- **La secuencia arranca con tres compases de base y un repique:** 3, 3, 3 y 12.
- **Quedó afuera a propósito:** el cuarteto. No apareció ninguna partitura de batería y lo que se armó no era como se toca. También los nombres «colombiana» y «santafesina», que no se pudieron comprobar.

### Ritmos latinos

El cuarto estilo (ritmos 901 a 914). Es para conocerlos: el básico de cada uno y, si vale la pena, una o dos variantes, en orden de dificultad. Sale de cuatro hojas de Imanol (bossa nova, samba, tumbao cubano y songo) y de una investigación (los demás). Lo aprobó él en una guía dibujada y con audio, y después en la copia de prueba.

| Ritmos | Qué son |
|---|---|
| 1 | **Reggaetón.** El dembow |
| 2 a 4 | **Bossa nova.** En el hi-hat y sin el pie, para entrar. Después, la hoja de Imanol: ride y pie. Y la misma clave al revés (2-3) |
| 5 y 6 | **Cha-cha-chá.** Campana del ride en negras, aro y toms. El 6, con un tom más |
| 7 | **Bolero.** El básico de Kevin Zahner (rhythmnotes.net): las maracas en el hi-hat y la conga en los toms |
| 8 y 9 | **Salsa.** La cáscara en el hi-hat con la clave en el aro, y el tumbao cubano de Imanol, con la campana |
| 10 a 12 | **Samba.** Los ejercicios de Imanol: las manos en semicorcheas, el tambor suave y la chancha de surdo |
| 13 y 14 | **Songo.** Como lo mostró Changuito, y el songo lineal de la hoja de Imanol |

- **Cada ritmo trae su platillo:** hi-hat, ride o campana del ride. No hay botón de Hi-Hat o Ride. La samba no tiene platillo: arriba van los tambores, con la D y la I.
- **Las referencias van solo con fuente.** Dembow, cha-cha-chá y songo: Wikipedia. La clave de la bossa en el aro: Victor López. Los toms del cha-cha-chá: Fred Bolder. El bolero: Kevin Zahner. La cáscara en las estrofas: Hudson Music. La campana en el montuno: Modern Drummer y Soundbrenner. Que el montuno es la parte del coro: Wikipedia («Salsa (musical structure)»). El surdo: Alfred. Changuito: timba.com. El songo lineal: Reverb. Lo que no se pudo comprobar no va: el ritmo lleva solo su nombre.
- **Los de 2 compases (2, 3, 4, 8 y 9) se ven enteros,** uno al lado del otro, también en pantalla completa y en la hoja impresa. En un celular angosto quedan chicos: Imanol lo prefirió a verlos partidos.
- **No tiene secuencias.** Cada ritmo se toca solo, entero. Lo pidió Imanol: enganchar ritmos de estilos distintos no tiene criterio. En el jazz y la cumbia las secuencias siguen.
- **La salsa tiene sus propias velocidades:** Muy lento 90, Lento 120 (la inicial), Medio 160 y Rápido 200, y el − / + llega hasta 220. Casi toda la salsa se toca entre 160 y 220 (Wikipedia) y para estudiarla se recomienda de 90 a 110 (Soundbrenner). Al pasar de un ritmo a otro se mantiene el nombre de la velocidad: el Lento del bolero (70) pasa al Lento de la salsa (120).
- **Quedó afuera a propósito:** mozambique, merengue y partido alto (ya no son lo básico), el 6/8 afrocubano (es ternario) y el bolero con tresillo de semicorcheas en el 1 (la app no lo dibuja). Tampoco va el nombre «doble campaneo»: no se encontró escrito.

### Folklore

El quinto estilo (ritmos 1001 a 1017): chacarera y zamba, en 6/8. Lo aprobó Imanol en dos guías dibujadas con audio y después en la copia de prueba.

| Ritmos | Qué son |
|---|---|
| 1 a 4 | **Chacarera, la base.** El patrón básico de Imanol (tambor en el 1 del 2º pulso, bombo en el 3 del 1º y en el 2 del 2º) con cuatro hi-hats: negras con puntillo, corcheas, «1 y 3» y en 3/4 |
| 5 a 7 | **Variaciones del bombo,** con el hi-hat en negras con puntillo |
| 8 y 9 | **Con el hi-hat pisado:** ride en «1 y 3» y el pie en el 1 de cada pulso. El 9, con tambor |
| 10 y 11 | **Dos bases de Imanol:** la del estribillo, con ride y tambor suave, y la base 3, de 2 compases |
| 12 y 13 | **Toms:** el golpe del 2 en el tom y en la chancha |
| 14 a 17 | **Zamba.** El bombo legüero de Mola: básico, sin el 1, llegando al 1 y con el hi-hat en corcheas |

- **En el menú hay dos solapas, Chacarera y Zamba.** Adentro de Chacarera están los trece, separados con títulos: La base, Bombo, Pisado, Bases y Toms. Antes esas cinco partes eran solapas y la palabra «chacarera» no aparecía en ningún lado del menú.
- **Las chacareras salen de las hojas de Imanol.** Lo que él marcó como opcional quedó afuera. La base del estribillo tiene los dos compases iguales: se ve uno solo, más grande.
- **Las zambas son el bombo legüero de Sergio Mola** («Bombo legüero: una propuesta metodológica…», 9ª JIDAP, UNLP, 2019: base 1, base 2 y variación), pasado a la batería igual que la chacarera: el parche al bombo y el aro al tambor y al hi-hat. No se encontró ninguna zamba escrita para batería.
- **La zamba lleva acento** en el bombo del 2º tiempo del 3/4, como lo escribe Mola: ese bombo suena más fuerte que los otros y lleva un «>» abajo, también en la hoja impresa. Lo pidió Imanol: le da sentido al ritmo.
- **Las referencias van solo con fuente.** El 1 y el 8: Madoery y Mola, «Del bombo legüero a la batería», Revista Argentina de Musicología 15-16 (en la batería, el bombo hace el parche del legüero y el hi-hat o el tambor, el aro). El 5: el bombo de los Hermanos Simón (1967), en el mismo artículo. El 15: la «Cajita de Música Argentina» de Juan Falú (Ministerio de Educación, 2011), que dice que el 1 de la zamba puede estar o no. Imanol pidió que la zamba básica vaya sin referencia.
- **Cada ritmo trae su platillo y no hay secuencias,** como en los ritmos latinos. La base 3 se ve entera, con la raya de compás.
- **Velocidades:** la chacarera usa las de siempre. El Bombómetro (app de bombo legüero de Sebastián Henríquez) la pone entre 100 y 180 negras, o sea 67 a 120 pulsos. La zamba tiene las suyas: Muy lento 40, Lento 50 (la inicial), Medio 60 y Rápido 70. El Bombómetro la pone entre 50 y 140 negras, o sea 33 a 93 pulsos.
- **Quedó afuera a propósito:** la base de estrofas y el break, que Imanol sacó en la prueba porque no sumaban; las demás mezclas de hi-hat y bombo de sus hojas de trabajo; el tambor en otros lugares con el pisado (es ejercicio de coordinación); el tom 2 (la app dibuja dos toms), y la hoja en lápiz de tresillos en 4/4. (Cuando se armó el folklore la app dibujaba dos toms; el tom 2 llegó con los fills.)

### Candombe

El sexto estilo (ritmos 1201 a 1209). Imanol no tenía hojas de candombe: pidió investigar cómo se pasa la cuerda de tambores a la batería, en orden de dificultad, con pasos previos y con versiones simples y completas. Lo aprobó en una guía dibujada con audio y después en la copia de prueba.

La batería hace la cuerda: **la madera** (la clave, el golpe en el costado del tambor) va en el aro o en el hi-hat; **el chico** (no toca en el pulso y hace tres golpes después) va en el hi-hat, y **el piano** (el tambor grande) va en el bombo. El repique es el solista: no va como base.

| Ritmos | Qué son |
|---|---|
| 1 y 2 | **Primeros pasos.** La madera en el aro con el bombo, y la madera en el hi-hat con el piano en el bombo |
| 3 y 4 | **Patrones básicos.** El «patrón básico» (hi-hat en semicorcheas y la madera en el aro) y el tambor en el 4, con manos alternadas en el hi-hat |
| 5 y 6 | **El chico.** En el hi-hat con el piano en el bombo, y con el acento en el tambor |
| 7 a 9 | **Avanzados.** Madera, chico y piano juntos; el groove de José Luis Pérez, con ride y pie, y el ride con el pie en la «y» |

- **Fuentes.** Todos salen del capítulo de batería de Willy Muñoz en «El toque de candombe» (Hugo «Foca» Machado, Willy Muñoz y Jorge Sadi, Chas-Chas Producciones Musicales, Montevideo, 1999-2008): sus ejemplos 1, 5, 7, 8, 13 y 15. La madera es la de Machado (su ejemplo 1). El 7 es de Chuck Silverman, «Candombe Rhythms from Uruguay» (artdrum.com), que consultó a Osvaldo Fattoruso. Para el orden: el método bilingüe «Patrones rítmicos candombe» (la clave va en el aro, en el costado del tom de piso o en la campana) y Sergio Mola, UNLP (primero el chico y la madera, después el piano).
- **Los pasos previos (1, 2 y 5) son el ritmo del libro con una parte menos,** para aprenderlo por capas. No se inventó ningún ritmo.
- **La fuente va arriba de cada ritmo,** completa: quién y qué ejemplo. Lo pidió Imanol: ese dato sirve para guiarse y entender. Puede ocupar dos renglones en el celular.
- **Las manos del libro van escritas (D, I) arriba de cada golpe** en el 1, 2, 4 y 5. En el 4 se ve el D I D I del hi-hat, con la derecha que baja al tambor en el 4. En el 3, 6 y 9 tocan las dos manos juntas (derecha en el hi-hat o el ride, izquierda en el aro o el tambor): como la app pone una letra por golpe, eso lo dice la fuente de arriba. En el 7 y el 8 el libro no da manos, y no se pusieron.
- **Versión simple:** el libro acentúa algunos golpes del hi-hat (los de la madera) y lo abre en el 4. Acá van parejos y cerrados, porque cuando se armó la app no dibujaba acentos en el hi-hat. Imanol la aprobó así.
- **Cada ritmo trae su platillo y no hay secuencias,** como en los ritmos latinos. Usa las velocidades de siempre: Muñoz los toca entre 80 y 105.
- **Quedó afuera a propósito:** los ejemplos de Muñoz que abren y cierran el hi-hat todo el tiempo (4, 6 y 12), los que son parte de una canción (2 y 3, «Biafra» de Totem), los grooves de 8 compases (11 y 16) y los del ride con redobles de rebote y golpes de adorno (21 a 24). Los que suman golpes o el pie (9, 10, 14 y 17 a 20) quedan para más adelante, si Imanol los quiere.

### Flamenco

El séptimo estilo (ritmos 1401 a 1409). Imanol pidió investigarlo a fondo, pasado a la batería y con las acentuaciones bien marcadas. Aprobó la propuesta dibujada con audio y después, la copia de prueba.

| Ritmos | Qué son | Cómo se cuentan |
|---|---|---|
| 1 y 2 | **Rumba** catalana y flamenca (la segunda sigue la clave cubana) | 2 compases de 4. Acentos: 1, «y» del 2 y 4 |
| 3 y 4 | **Tangos,** y tangos con más tambor. El bombo no toca en el 1, y el hi-hat se abre en el 1 y en el 3 | 2 compases de 4. Acentos: 2, 3 y 4 |
| 5 a 8 | **Bulería:** rock, rock con más bombo, funk y golpes simples | 12 tiempos, desde el 12. Acentos: 12, 3, 7, 8 y 10 |
| 9 | **Seguiriya** | 12 tiempos, pero se cuentan 5: 1 · 2 · 3 · · 4 · · 5 · |

- **Los acentos, en amarillo y en el sonido.** Los números acentuados van en un recuadro amarillo, y cuando el ritmo pasa por ahí se ponen blancos. Todo lo que cae en un acento suena más fuerte que lo demás. Hacía falta sobre todo en la rumba y los tangos, donde a veces el hi-hat está solo: ahí el acento sale de esa mano, con el signo «>», y los hi-hats de afuera del acento van más chicos y más suaves. Lo pidió Imanol: «hay acentuaciones que no se escuchan».
- **Eso es una adaptación.** Mercader escribe el hi-hat parejo. El acento es el de las palmas, pasado a la mano del hi-hat.
- **Debajo de cada nombre, qué es y cómo se cuenta,** en una frase. Al tocarla se abre la explicación entera, con el dibujo de un reloj en la bulería y la seguiriya. Lo pidió Imanol: son ritmos poco comunes para sus alumnos, y le importa más que se entienda por qué la bulería arranca en el 12 que leer el nombre de un libro. **La fuente va al final de esa explicación,** chica.
- **Por qué el 12:** es el último acento de una vuelta y el primero de la siguiente. La explicación de por qué no se lo llama 1 (la soleá, que se cuenta del 1 al 12) es la más probable, no un dato cerrado, y así está escrita.
- **En el celular y la tablet parados va en dos renglones:** los dos compases, o las dos mitades de los 12 tiempos, con las columnas alineadas. Acostado y en la computadora, en uno solo.
- **El metrónomo** marca, en los de 12 tiempos, cada dos: 12, 2, 4, 6, 8 y 10, con el agudo en el 12. La cuenta de entrada es la de siempre, 4 golpes a esa velocidad.
- **Velocidades:** rumba y tangos, 70, 90, 115 y 140; bulería, 50, 60, 80 y 100; seguiriya, 40, 50, 65 y 85. En los de 12 tiempos, cada BPM son dos tiempos.
- **Fuentes de los ritmos.** Del 1 al 7, Nan Mercader, «La percusión en el flamenco» (Carisch), p. 44 a 46. El 8 y el 9, Pancho Brañas, en Batacas. Dos cosas se decidieron acá: el libro no aclara si el platillo de la bulería es hi-hat o ride (va hi-hat), y tiene un signo en la bulería funk que se leyó como aro.
- **Fuentes de los acentos y de las explicaciones.** Gabriela Ordoñez (tesis, Universidad de Nevada, 2024), Centro Andaluz de Documentación del Flamenco, Santiago Sánchez Cifuentes («Iniciación al cajón flamenco», 2018), Jerónimo Utrilla, Sandra de la Torre (tesis, Universidad Complutense de Madrid, 2019), Paul Bosauder («Flamenco Compás», NZ Musician), Aprendiendo a Ser Guitarrista («El compás de bulerías»), Expoflamenco, el Smithsonian («Rumba from Cuba to Catalonia») y el Ayuntamiento de Barcelona.
- **Cada ritmo trae su platillo y no hay secuencias.**
- **Quedó afuera a propósito:** la soleá y las alegrías. Solo se encontraron escritas para cajón.

### Técnica · Palillos

Doce ejercicios de manos (1301 a 1312), simples a propósito: los alumnos de Imanol no trabajan técnica compleja, y si es muy difícil no la hacen. Van por dificultad, encadenados. Salen de la hoja de Imanol «Técnica de Tambor Stick Control» y de una investigación. Los aprobó en una guía dibujada con audio y después en la copia de prueba.

| Ejercicios | Qué son |
|---|---|
| 1 y 2 | **Con una mano.** Todo derecha y todo izquierda |
| 3 a 9 | **Cambiando de mano.** 4 y 4, 2 y 2, 1 y 1 (estos dos, también empezando con la izquierda), 3 y 1 y 3 y 1 con la izquierda |
| 10 a 12 | **Escaleras de figuras,** un golpe por mano y un compás de cada figura: negras y corcheas; corcheas y semicorcheas; negras, corcheas, tresillos y semicorcheas |

- **Se dibuja una fila por mano,** no el tambor: la derecha arriba, en naranja, y la izquierda abajo, en celeste. Cada golpe es un círculo con su letra (D o I). Lo que más importa acá es la digitación.
- **Las escaleras se ven de a un compás,** grandes, con las figuras arriba para elegir. Al tocar, pasa sola de una a otra.
- **Dice «Ejercicio 3 de 12»,** no «Ritmo». Al entrar desde el menú arranca en 70, salvo que el metrónomo esté andando.
- **No hay secuencias ni platillo.** Cada ejercicio se repite hasta que se pausa.
- **Fuentes:** el 1 y 1 y el 2 y 2, con las dos manos, son de George Lawrence Stone, «Stick Control» (1935), página 5. Las escaleras 10 y 11, de Pat Petrillo (Drumeo), y la 12, del ejercicio de las figuras de Freedrumlessons. Van en la referencia de arriba. Los ejercicios 1 a 3, 8 y 9 son de la hoja de Imanol y no llevan referencia.
- **Los acentos con D I D I** tienen su propia entrada, la que sigue.
- **Quedó afuera a propósito:** los tres paradiddles de la hoja y las «20 veces cada uno». Los sacó Imanol. El paradiddle simple tiene ahora su propia entrada.

### Técnica · Acentos

Quince ejercicios (1341 a 1350 y 1394 a 1398) con una sola digitación, D I D I. Lo que cambia es dónde cae el acento. Los cuatro primeros salen de las hojas de Imanol; los demás, de libros, transcripciones y profesores que se pueden comprobar.

| Ejercicios | Bloque | Qué son |
|---|---|---|
| 1 a 4 | **Dónde cae** | Con la derecha, con la izquierda, el acento que se corre un lugar por compás, y de a dos |
| 5 a 8 | **Acentos que suenan a ritmo** | Wipe Out, 3 3 2, Bo Diddley (la clave de son) y 3 3 3 3 4 |
| 9 a 14 | **Frases de estilos** | El tren (country), murga y samba, clave de rumba, candombeado (murga uruguaya), second line (Nueva Orleans) y telecoteco (samba) |
| 15 | **En tresillos** | El acento en el 1 o en el 3 de cada tresillo |

- **Es una escalerita corta, a propósito.** Imanol: «200 millones de combinaciones sin orden de dificultad a mí no me sirven».
- **Dos perillas:** cuál va fuerte (solo en el 1, el 2, el 4 y el 15, que tienen para elegir) y dónde se toca: Tambor, Toms o Platos. Al pasar de ejercicio quedan como estaban; si ese lugar no existe, vuelve al primero.
- **A los toms y a los platos va solo el acento.** La derecha, siempre a la chancha o al ride; la izquierda, al tom 1 o al crash, como en Paradiddle. En los platos, cada acento lleva el bombo.
- **La escalera** pasa por todos los lugares, dos compases de cada uno.
- **En las frases, el recuadro va de un acento al otro:** así se ve si la frase es de 3, de 2 o de 4.
- **La murga y la samba son una sola,** porque los acentos son los mismos (1, 4, 7, 11 y 14). La murga es la hoja de Imanol.
- **El candombeado y el telecoteco van con D I D I.** En sus libros llevan otra digitación: acá son los mismos acentos.
- **Velocidades propias:** 50, 60, 75 y 90. Arranca en 60, con el metrónomo.
- **Fuentes,** debajo del nombre: Pete Neville y Alex Ribchester (OnlineDrummer), Monobloco (la caja del coco, Río 2007), Dann Sherrill («Learn & Master Drums»), DrumsTheWord, la escuela Mocidade, Tweety Capmany (Batacas), «Sin Disfraz» (Lamolle y Lombardo), Stanton Moore («Second Line Worksheet»), Sergio Gomes («New Ways of Brazilian Drumming») y Virtual Drumming («Accents 2»).
- **La bulería no va acá.** Estuvo en la copia de prueba e Imanol la sacó: su lugar es un estilo, no un ejercicio de acentos.

### Técnica · Bombo

Treinta y cuatro ejercicios de bombo solo, con un pie y un pedal (Imanol no enseña con doble pedal), en **seis módulos**. Del 1 al 4 van en orden; el 5 y el 6 van aparte, para sumar cuando uno quiera. Cada módulo es una escalerita y cuenta sus ejercicios desde el 1.

| Módulo | Ejercicios | Qué son |
|---|---|---|
| 1. Negras y corcheas | 6 | Negras; corcheas en el 4, después en el 3 y el 4, después en el 2, el 3 y el 4; todo corcheas, y la escalera |
| 2. De a dos, tres y cuatro | 7 | Dos, tres y cuatro golpes seguidos: primero con descanso y después en cada pulso. El 6 llega al pulso y el 7 junta uno, dos, tres y cuatro |
| 3. Semicorcheas | 5 | Un pulso nuevo por vez, como con las corcheas, y la escalera negras, corcheas, negras y semicorcheas |
| 4. Tresillos | 6 | Un pulso nuevo por vez, la escalera hasta tresillos y la de las cuatro figuras |
| 5. Fuerte y suave (aparte) | 6 | Un compás suave y uno fuerte, y después el acento en negras, corcheas (en el número y en la «y»), semicorcheas y tresillos |
| 6. En la «y» (aparte) | 4 | En la «y», un compás en el número y otro en la «y», y dos seguidos desde la «y» y llegando al pulso |

- **Los tresillos van siempre después de las semicorcheas.** Es una regla de Imanol para cualquier escalerita: primero negras, corcheas y semicorcheas, con todas las mezclas, y los tresillos al final, porque son lo que más le cuesta al que arranca. En la escalera de las cuatro figuras van en el medio, porque ahí se sube de a un golpe por pulso, como en Palillos.
- **El módulo se elige con el botón de borde amarillo,** «Módulo 1 de 6». En la ventana están los cuatro que van «En este orden» y los dos que van «Aparte».
- **Se dibuja un solo renglón,** con círculos rosas (el color del bombo) y una B. El dibujo del bombo se encimaba en las semicorcheas.
- **El fuerte va lleno y con «>»; el suave, más chico y vacío.** Solo en el módulo 5. En los demás todos suenan igual.
- **Todos los pulsos miden lo mismo** en un compás: la negra ocupa el lugar de dos corcheas, de tres golpes de tresillo o de cuatro semicorcheas, y lo que sobra queda vacío, sin punto. Los silencios se escriben.
- **Arranca en 60** al entrar desde el menú, más lento que los palillos: un pie solo se cansa antes que dos manos.
- **De dónde salen.** La base son tres hojas de Imanol (1321 a 1326 y 1331 a 1335), que suman un pulso nuevo por vez, y «Dos seguidos · en cada pulso», que lo sumó él. 1327 y 1328 son del calentamiento de bombo de Kyle Radomsky (Drumeo), y 1330, de la hoja «Single Pedal Bass Drum Speed - Intermediate» de Jared Falk (DrumLessons): esos tres llevan la referencia arriba. En esas hojas el bombo va con hi-hat y tambor; acá va solo la parte del pie.
- **Los otros 19 (1336 a 1340 y 1557 a 1570) no llevan referencia,** porque no están copiados de ningún libro: se armaron para la app con la misma escalerita de las hojas de Imanol. La idea de crecer de a dos, tres y cuatro golpes es la del método de Colin Bailey («Bass Drum Control»), y la de trabajar el pie por figura y con acentos, la de Ron Spagnardi («Building Bass Drum Technique»). De esos libros se vieron el índice y la descripción, no las páginas: por eso no se los nombra en la app.
- **Quedó afuera a propósito:** los bombos sueltos en la 2 y la 4 de las semicorcheas, los dobles en seisillos, los grupos de cinco golpes o más, las técnicas de velocidad (deslizar el pie, talón y punta) y un ejercicio aparte de talón apoyado o levantado: eso lo marca Imanol en clase.

### Técnica · Bombo y tambor

Ocho ejercicios (1351 a 1358) para juntar las manos con el pie. Salen de una investigación en libros, revistas y profesores reconocidos: Imanol eligió de una lista más larga y los aprobó en la copia de prueba.

| Ejercicios | Qué son |
|---|---|
| 1 a 3 | **Juntos.** El bombo cae con la mano: en negras, y después con las manos en corcheas y en semicorcheas |
| 4 y 5 | **De a dos y de a tres.** B I en corcheas y B D I en tresillos |
| 6 a 8 | **De a cuatro.** D I D B, B B D I y D B B I, en semicorcheas |

- **Tres filas:** derecha, izquierda y bombo. Si la mano y el bombo caen juntos, los une una línea.
- **Del 4 al 8 son lineales** y lo dicen.
- **Fuentes,** en la referencia de arriba: Ted Reed, «Syncopation» (1958); George Lawrence Stone, «Stick Control», con el bombo; DrumsTheWord y la revista Mixdown.
- **Lo que está en Fraseos lineales no se repite acá.** Imanol no quiere dos veces lo mismo en la app: por eso D B, D I B y D I B B van solo allá.

### Técnica · Stickings

Ocho grupos de manos con acentos (1361 a 1368), de 2 a 7 golpes, que se repiten sin parar contra la negra. Salen del material que trajo Imanol, controlado golpe por golpe.

| Ejercicio | Grupo | Acentos | | Ejercicio | Grupo | Acentos |
|---|---|---|---|---|---|---|
| 1 | De 2: D I | 1 | | 5 | De 5: D I D I I | 1 y 3 |
| 2 | De 4: D I D D | 1 | | 6 | De 6: D I D I D D | 1 y 3 |
| 3 | De 3: D I I | 1 | | 7 | De 7: D I I D D I I | 1 |
| 4 | De 5: D I I D D | 1 | | 8 | De 7: D I D I I D D | 1 y 3 |

- **Un ejercicio por grupo, con dos perillas:** la figura (Semis o Tresillos) y la mano que lidera (Derecha, Izquierda o Alternado, que es una vuelta con cada mano). Con la izquierda es el espejo. Al pasar de ejercicio, las perillas quedan como estaban.
- **El de 2 no tiene Alternado:** quedarían dos acentos pegados.
- **El arranque se va corriendo.** Un grupo de 5 en semicorcheas tarda 5 compases en volver a empezar en el 1: se ven de a uno, con sus botones, y pasan solos al tocar. Suena todo el recorrido, sin cortes.
- **Cada vuelta va en su recuadro.** Si queda abierto, sigue en el compás que viene.
- **El acento es un círculo lleno, con «>»;** el golpe suave, un círculo vacío y más chico. También suenan distinto.
- **«No cuentes el grupo: contá las negras»** es la única indicación. Por eso el metrónomo arranca solo con Reproducir (sección 6).
- **El orden** va de lo que cae siempre igual a lo que se corre: por eso el de 4 está antes que el de 3.
- **Fuente:** los grupos de 3 a 7 son del sistema de Gary Chaffee, «Sticking Patterns». Está escrito en el menú de ejercicios, no en cada uno.

### Técnica · Paradiddle

Tres ejercicios (1391 a 1393) con una sola digitación, D I D D I D I I, y el acento en el primer golpe de cada cuatro. Las manos no cambian nunca: cambian la figura y lo que se toca. Sale de una hoja escrita a mano que trajo Imanol, controlada golpe por golpe.

| Ejercicio | Acentos | Golpes simples | Golpes dobles | Pies |
|---|---|---|---|---|
| 1. En el tambor | Tambor | Tambor, suave | Tambor, suave | No se dibujan |
| 2. Acentos a los toms | Chancha (D) y tom 1 (I) | Tambor, suave | Tambor, suave | No se dibujan |
| 3. Platos, bombo y toms | Ride (D) y crash (I), con el bombo | Tambor | Chancha (D) y tom 1 (I) | Bombo con cada acento y hi-hat pisado en los cuatro pulsos |

- **La derecha va siempre a la chancha o al ride, y la izquierda, al tom 1 o al crash.** No se usa el tom 2.
- **Una perilla sola, la figura:** Corcheas, Tresillos, Semis, Seisillos y Escalera. Al pasar de ejercicio queda como estaba. Una figura sola se repite hasta que se pausa.
- **En tresillos son dos compases:** en uno entran tres paradiddles y el segundo arranca con la izquierda. Los otros entran justo en uno.
- **La escalera sube y vuelve,** con dos compases de cada figura: corcheas, tresillos, semis, seisillos, semis, tresillos y corcheas, 14 en total. Se dibuja con escalones: el blanco es el compás que suena y el celeste, el que viene. El botón de la figura que va sonando queda con el borde amarillo.
- **«Pulso en el hi-hat con el pie izquierdo, y contalo en voz alta»** es la única indicación. El pie se dibuja solo en el 3, que es donde hay que coordinarlo con el bombo. El metrónomo arranca solo con Reproducir.
- **Velocidades propias:** 50, 60, 75 y 90 en el 1 y el 2; 40, 50, 60 y 75 en el 3. Arranca en la segunda.
- **Cada paradiddle va en su recuadro,** como en Stickings. En el 2 y el 3, la D y la I van arriba de cada golpe, con el color de su mano: los tambores ya tienen el suyo.
- **La hoja tenía dos errores de copia,** corregidos con el resto del material: la última semicorchea del segundo compás es I y en el segundo compás de tresillos sobraba un acento.
- **Quedaron afuera a propósito las fusas:** 32 golpes en un compás no se leen en un celular.
- **Lo que se toca parecido en otro lado:** en semis y en tresillos, el 1 tiene las mismas manos que el Grupo de 4 alternado de Stickings, y el 2 en semis, las del fill «Paradiddle a los toms». Quedan igual, porque acá son un paso de la escalera.
- **No lleva fuente:** ningún libro tiene los tres ejercicios así. Lo que sí se encontró es la misma digitación pasando por las figuras (Stephen Taylor, «Paradiddle Mastery») y los acentos repartidos entre chancha, tom, ride y crash (revista Mixdown).

### Técnica · Flam

Seis ejercicios (1571 a 1576). Imanol usa el flam y nunca lo había estudiado como ejercicio: pidió algo muy simple, con un par de combinaciones y sin cosas raras. Los aprobó el 31 de diciembre de 2026.

| Ejercicio | Manos | Figura | Fuente |
|---|---|---|---|
| 1. Con la derecha | D, con flam | Negras | Vic Firth, «Flam Primer» |
| 2. Con la izquierda | I, con flam | Negras | Vic Firth, «Flam Primer» |
| 3. Una y una | D I, los dos con flam | Negras | Rudimento 20 |
| 4. Flam y golpe (flam tap) | D D I I, flam en el 1º y el 3º | Corcheas | Rudimento 22 |
| 5. Paradiddle con flam | D I D D I D I I, flam en el 1º y el 5º | Corcheas | Rudimento 24 |
| 6. Flam en tresillos (flam accent) | D I D I D I, flam en el 1º y el 4º | Tresillos | Rudimento 21 |

- **Los rudimentos son los de la hoja oficial de la [Percussive Arts Society](https://pas.org/wp-content/uploads/2024/04/pas-rudiments.pdf).** La fuente sale debajo del nombre.
- **La notita lleva abajo la letra de la mano que la toca,** chiquita y con su color, como en esa hoja. Es siempre la contraria a la del golpe.
- **El 4 y el 5 van en corcheas** y no en semicorcheas, como en la hoja: así la notita se lee en un celular. La velocidad se elige con las BPM.
- **Quedaron afuera a propósito** los otros siete rudimentos con flam (flamacue, pataflafla y demás).

### Técnica · Fraseos lineales

Doce ejercicios: ocho grupos y frases largas del material que trajo Imanol (1371 a 1378) y cuatro frases para fills (1379 a 1382), que salen de la investigación.

| Ejercicios | Bloque | Qué son |
|---|---|---|
| 1 a 5 | **Grupos** | De 2 (D B), de 4 (D I B B), de 3 (D I B), de 5 (D I D B B) y de 6 (D B D I B B) |
| 6 a 8 | **Frases largas** | De 5 (D B, D I B), de 7 (D I B, D I B B) y de 9 (D I D B, D I D B B) |
| 9 a 12 | **Para fills** | 3 3 3 3 4, 5 3 5 3, 4 4 6 2 y 6 6 4: cierran justo en un compás |

- **Los ocho primeros funcionan igual que Stickings:** las mismas perillas, los recuadros, los compases y el metrónomo que arranca solo. No llevan acentos. En el de 6 y en las frases largas, una raya cortada separa las dos partes. En el de 6 y en la frase de 5, cada parte vuelve a arrancar con la mano que lidera: el material daba dos opciones y quedó esta.
- **Las cuatro últimas no llevan perillas:** la mano está escrita. Cada una dice su fuente: Dave Debono (DD Drums), Gary Chaffee («Patterns», vol. 3) y Jared Falk (DrumLessons).
- **El de 5 es D I D B B,** como está en la hoja escrita a mano. En el texto que la pasó en limpio figuraba D I D I B, y estaba mal.
- **De quién es el material no se dice en la app.** Lo decidió Imanol: se nombra un libro o un profesor solo cuando el ejercicio se puede comprobar ahí.
- **De las ocho frases de la investigación que no entraron acá,** tres están en Más fills, repartidas por los toms. Las otras cinco quedaron afuera a propósito: una ya está en Seisillos (D I D I y dos bombos), tres terminan en dos bombos y con el del 1 quedan tres seguidos, y una arranca con dos golpes juntos y no es lineal del todo.

### El creador de ritmos

Botón **«Creá tu ritmo»**, al lado de Tips, y también primero en el Menú. Queda fuera de las etapas a propósito: el método es el camino y esto es una herramienta aparte, para componer cualquier ritmo, guardarlo, imprimirlo y mandarlo por link. Es solo para ritmos: no arma ejercicios de técnica.

- **De 1 a 4 compases de 4 tiempos.** Se ven de a uno; al sonar, pasan solos. El «+» agrega un compás igual al último, para hacerle una variación. La ✕ del que está a la vista lo saca.
- **Cada compás en corcheas, semicorcheas o tresillos.** Al cambiar la figura se conserva todo lo que entra; si algo no entra, avisa cuántos golpes se sacaron.
- **Un ostinato distinto en cada pulso.** Tocando el 1, el 2, el 3 o el 4 se elige: están los ostinatos de la Etapa 7, más corcheas, negras, tresillos, shuffle y sin platillo, para ese pulso o para todo el compás. También se puede armar a mano, tocando los puntos. Así un compás puede mezclar figuras: tres pulsos en corcheas y el último en semicorcheas o tresillos.
- **Tres filas para tocar.** En la del platillo van hi-hat, hi-hat abierto, ride, campana o crash; en la del medio, tambor, flam, tambor suave, aro, tom 1, tom 2 o chancha; en la de abajo, el bombo. Tocar un punto pone lo elegido; tocarlo de nuevo lo saca. En pausa, cada golpe suena al ponerlo.
- **Qué se pone al tocar** se elige arriba del dibujo. En la computadora y en la tablet están las 12 opciones a la vista, con su dibujo; en el celular son dos botones grandes, «Platillo» y «Tambores», que abren las opciones, porque las 12 juntas no entran sin achicar los puntos. «Todo el compás» pasa el compás entero a hi-hat, ride o campana.
- **Flam:** en un punto vacío pone un tambor con flam. En un tom o en la chancha que ya estén, el flam va ahí. Tocarlo de nuevo saca el golpe, como con todo; para dejarlo sin flam se elige el tambor o el tom y se toca.
- **El hi-hat abierto cierra solo** en el golpe de hi-hat que sigue, también de un compás al otro. Si el que sigue está a más de un pulso, cierra donde empieza el pulso que viene.
- **Arranca con el ritmo que estaba en pantalla.** Pasan 706 de los 731 ritmos de la app (todos menos los de Técnica). No entran 25: 16 seisillos, las 4 zambas y 5 ritmos de 12 tiempos del flamenco. Desde esos, desde la Etapa 1 y desde Técnica arranca con un ritmo básico. El hi-hat pisado, los acentos y la D y la I no pasan. Los compases de 2 tiempos de las etapas 9 y 10 se juntan de a dos; uno solo se repite. Las secuencias pasan enteras.
- **Se edita en pausa o sonando.** Solo para si cambia la figura o la cantidad de compases.
- **La flecha deshace** hasta 60 pasos, también después de «Vaciar».
- **El nombre.** «Ponerle nombre», arriba del dibujo: hasta 40 letras. Sale también arriba de la hoja impresa, en el nombre del PDF y en el link.
- **«Mis ritmos»** guarda solo lo que se arma, en ese aparato. Los que tienen nombre quedan hasta que se los borra (hasta 200); de los demás, los últimos 12. Borrar pide un segundo toque.
- **Un ritmo con nombre no se pisa.** Si se lo abre y se lo cambia, el original queda igual hasta tocar «Guardar los cambios». También está «Guardar como otro». Recién nombrado, en cambio, se sigue guardando solo mientras se lo arma.
- **Los lugares vacíos muestran puntos, no silencios**, porque ahí se toca. En la hoja impresa van los silencios.
- **Se edita más cómodo en la computadora o con el celular acostado.** Parado, un compás en semicorcheas se puede, pero queda chico. Es una decisión tomada: no partirlo en dos renglones.

### Musicalizar

Botón violeta **«Musicalizar»**, en el creador, al lado del nombre del ritmo. Despliega una pantallita debajo del dibujo y le pone música al ritmo: para tocar encima, para que Imanol no tenga que tocar en clase y para que los más chicos jueguen a armar algo. **No es para hacer canciones:** es una pista que acompaña a la batería.

**La condición de Imanol: no cambiar nada de lo que ya estaba.** Por eso va en archivos aparte. En `index.html` hay una sola línea que los llama. Cerrada, lo único que se ve de más es el botón. Los sonidos se bajan recién al tocarlo.

- **Al tocarlo, arranca solo,** con bajo y Hammond. «Bajo», «Hammond», «Sinte» y «Percusión» se prenden y se apagan. Al prenderlos entran en el próximo 1; al apagarlos, se callan enseguida.
- **El bajo va golpe por golpe con el bombo:** una nota por bombo, ni una más ni una menos, en corcheas, semicorcheas o tresillos. Donde no hay bombo, no hay bajo. Las notas cambian de un pulso a otro y adentro del pulso se repiten: con el bombo lleno se escucha una línea de bajo. Si se agrega o se saca un bombo mientras suena, el bajo lo sigue.
- **Se ve abajo del dibujo,** cada nota debajo de su bombo y más arriba cuanto más aguda. Tocando una nota se la cambia o se la saca; tocando un punto vacío se pone una. Lo cambiado a mano lleva borde punteado, y «Como estaba» lo deshace.
- **Seis ideas,** con las flechas. Cada una es una banda distinta: otros acordes, otra línea de bajo, otra forma de tocar el órgano y otro sinte. La que se elige entra en el próximo 1.
- **Una vuelta son cuatro acordes,** uno por compás. Un ritmo de 1 compás se repite y los acordes cambian igual. Con 3 compases, la vuelta es de 3.
- **El tono:** las 12 notas, mayor o menor. Se mueve todo junto. Los acordes quedan escritos, para sumarse con la guitarra.
- **«Con batería» o «Sin batería»:** la segunda calla la batería y deja lo demás. El dibujo se sigue moviendo.
- **El sonido del bajo:** «Con púa» (el que suena al abrir), «Contrabajo» o «De sintetizador». Se cambia mientras suena. Si algún día se suma otro, tiene que ser bien distinto.
- **«Volumen de la música»:** uno solo para toda la música; la batería va aparte. En el lugar donde arranca está como se midió. Más arriba, la música sube un poco y la batería baja otro tanto, para que no sature.
- **En pantalla completa** la música sigue, pero la pantallita no se ve.

## 6. Qué hace la app

- **La puerta:** la app se abre con un código de 3 números, igual para todos. Se explica en la sección «La puerta», más abajo.
- **Menú de etapas:** el botón de arriba es el menú de todo el método. Dice dónde se está (arriba, chico, «ETAPA 2»; abajo, grande, «Bombo en 1 y 3») y tiene a la derecha un botón blanco que dice «Menú». Tocándolo en cualquier parte se abre la lista completa, agrupada por tema. Solo aparecen las etapas que existen.
- **El nombre del ritmo, grande:** si el ritmo tiene nombre («Bossa nova · clave 2-3»), va como título justo arriba del dibujo; la segunda parte, después del «·», en un blanco más suave. Debajo, chica y gris, la referencia de dónde sale, si tiene. La barra de arriba queda solo con «Ritmo 4 de 14», para pasar de un ritmo a otro. En pantalla completa el nombre también va arriba, grande, y debajo, chico, «Ritmos latinos · Ritmo 4». Donde los ritmos no tienen nombre (etapas 1 a 4, 6 y 8 a 16), no hay título. En el creador va el que le puso quien lo armó. En Stickings y en los grupos lineales, al lado del nombre van los golpes («Grupo de 5 · D I D I I»), con los acentos más fuertes.
- **Reproducir:** 4 golpes de palillos como cuenta de entrada (en el folklore dice 1 2 1 2) y después el ritmo en loop. El golpe que suena se ilumina.
- **Velocidad:** 40 a 160 BPM, de a 5. Cuatro velocidades de referencia: Muy lento 52, Lento 70 (la inicial), Medio 92 y Rápido 116. La salsa, la zamba, el flamenco, Acentos y Paradiddle tienen las suyas (sección 5).
- **Metrónomo:** el botón de al lado de Reproducir, del mismo tamaño. Marca el pulso con un bip, más agudo en el 1. Hay una sola velocidad para el ritmo y el metrónomo. Se explica en la sección «El metrónomo», más abajo.
- **Hi-Hat o Ride** en todo, salvo en la Clase 1, en las etapas 11, 15 y 16, en los fills, en los seisillos, en los estilos, en Técnica y en el creador, que tiene sus propios botones. Se cambia arriba del dibujo, en la leyenda: el nombre del platillo es un botón amarillo, «Hi-Hat ⇄», que pasa a Ride y vuelve. En pantalla completa no está: el platillo se elige antes de entrar.
- **Tocar una columna** del dibujo hace sonar ese golpe suelto.
- **Secuencia (etapas 2 a 16, reggae, jazz y cumbia):** encadena de 2 a 4 compases. En pausa, tocar un compás abre el menú para cambiarlo; sonando, salta a ese compás. En las etapas 9 y 10 se ven dos compases juntos; con 3 compases, al lado del tercero se anticipa el primero, más claro.
- **Anterior y Siguiente:** dos botones blancos, a los costados de «Ritmo 4 de 78». En la computadora llevan la palabra; en el celular, la tablet y la pantalla completa, solo la flecha. En la Etapa 1 dicen «Clase anterior» y «Clase siguiente». Donde no hay más ritmos queda el contorno, apagado. En las secuencias y en el creador no están.
- **✓ Aprendido:** marca el ritmo y lleva la cuenta en los menús. Sin apretar es gris, sin nada de verde, para que no parezca marcado; en la computadora dice «¿Te sale?». Al apretarlo se pinta entero de verde, dice «Aprendido» y el recuadro de la partitura se pone verde y más grueso. Así, al volver a un ritmo, se ve enseguida si ya está aprendido. En la computadora la palabra está en todas las etapas. En el celular y en la tablet va solo el ✓, del mismo ancho de siempre: con la palabra, el nombre del ritmo se parte en dos renglones.
- **Referencia del ritmo:** en la cumbia, en los ritmos latinos y en el folklore, algunos ritmos llevan un renglón arriba del dibujo que dice qué son. En el candombe y en Acentos, desde el 5, la llevan todos: es la fuente. En el flamenco, en su lugar va qué es el ritmo y cómo se cuenta, y al tocarla se abre la explicación entera. En pantalla completa se ve si hay lugar; en la hoja impresa no va.
- **Compartir:** copia un link que abre exactamente lo que se está viendo.
- **Perillas de los grupos** (en Stickings, en los grupos de Fraseos lineales, en Paradiddle y en Acentos): la figura y la mano que lidera, arriba del dibujo; en pantalla completa, en la barra. Si se cambian mientras suena, arranca de nuevo con la cuenta. En Paradiddle hay una sola: la figura, con la escalera. En Acentos, cuál va fuerte y dónde se toca.
- **La aclaración «Fraseo lineal»:** al lado del nombre, en pantalla completa, en las tarjetas del menú y abajo a la izquierda en la hoja impresa.
- **Cronómetro** (solo en Técnica): grande, arriba del dibujo; en pantalla completa, en la barra. Se explica en la sección «El cronómetro», más abajo.
- **Imprimir** (etapas 2 a 16, fills, seisillos, estilos, Técnica y creador): arma una hoja con el ritmo solo, para imprimir o guardar como PDF. Se explica al final de esta sección.
- **Selector de borde amarillo:** el ostinato en la Etapa 7, el bloque en la 10, la figura en Fills, el módulo en Bombo, y dos en la 9: el ostinato y la frase. En las secuencias de la 9 queda el del ostinato, que vale para todos los compases. En la 9 se cambia sin cortar lo que suena.
- **El menú de ritmos muestra los nombres.** Todo lo que tiene nombre lo lleva al lado del número: la Etapa 5, Más fills, Seisillos, todos los estilos y toda la Técnica. Es el mismo nombre que va de título arriba del dibujo, y en Stickings y Fraseos lineales, con los golpes del grupo. Si la solapa ya dice de qué ritmo son todos, queda lo que los distingue: en «Bossa nova», «Ride y pie». Las demás etapas van con números, porque sus ritmos no tienen nombre. De a dos por renglón en el celular y de a tres con más ancho. Lo pidió Imanol: con números pelados, para encontrar un ritmo había que ir probando.
- **En el menú de ritmos de las etapas 9 y 10 está el mismo selector**, con su dibujo. Así se cambia la frase o el bloque de cada compás de una secuencia. El cambio se aplica en el momento y conserva el número de ritmo. En la Etapa 9, el menú separa «Pulso 1» (la frase) y «Pulso 2» (el final).
- **En la computadora con pantalla grande** (1280 px o más, con mouse o touchpad), la app usa todo el ancho, hasta 1800 px, y el dibujo crece hasta llenar el alto sin pasarse. Si se cambia el tamaño de la ventana, se acomoda sola. En los celulares y las tablets no cambia nada.
- **Pantalla completa**, para ver en grande. Al girar el celular se abre sola y al enderezarlo se cierra. En la Etapa 1, sus flechas avanzan paso por paso.
- **La pantalla no se apaga** mientras suena el ritmo o el metrónomo, o está en pantalla completa.
- **En iPhone suena aunque el teléfono esté en silencio.**
- **Teclado:** barra espaciadora para reproducir o pausar el ritmo, M para el metrónomo, flechas para cambiar de ritmo y Esc para cerrar.
- **No depende de ningún servicio externo:** ni tipografías, ni librerías, ni estadísticas.

### La puerta

La pidió Imanol el 31 de diciembre de 2026: quiere que sus alumnos sientan que la app es algo especial para ellos, y saber quién más la mira.

- **Una pantalla antes que todo,** con el logo, «Acceso exclusivo para mis alumnos», tres casilleros y un teclado propio. En la computadora también se escribe con el teclado común.
- **Cada número suena y prende una parte:** hi-hat, tambor y bombo. Si está bien, crash y «¡Adentro!». Si no, dos golpes de aro y vuelve a empezar. La eligió Imanol entre tres.
- **Se pone una sola vez en cada dispositivo.** Si después cambia el código, lo vuelve a pedir y dice «Cambió el código: poné el nuevo».
- **El link se respeta:** si era de un ejercicio, después del código cae justo ahí. Las marcas de aprendido y «Mis ritmos» no se tocan.
- **«¿No tenés el código?»** lleva a escribirle a Imanol por Instagram: en el celular, derecho al chat; en la computadora, al perfil, porque ahí ese link no anda. Instagram no deja mandar el mensaje ya escrito. No va WhatsApp, para no dejar su número a la vista.
- **Es una cortina, no una caja fuerte.** El que sabe de computación la puede saltear, y el material se puede ver en GitHub. Imanol lo sabe y no le preocupa: no complicarla con usuarios ni con servicios externos.
- **El número no se escribe en ningún lado:** ni en el código, ni en esta nota, ni en los mensajes de los commits, porque el repositorio es público. En la app solo está su sello.

### El metrónomo

Lo pidió Imanol para que el pulso esté siempre a mano, en clase y cuando practican los alumnos: en los ritmos con muchas síncopas es fácil perder el golpe a tierra.

- **Está en toda la app,** al lado de Reproducir: clases de la Etapa 1, etapas, fills, seisillos, estilos, el creador y pantalla completa.
- **Cada botón prende y apaga su sonido:** Reproducir, el ritmo; Metrónomo, el pulso. Los dos van siempre en el mismo pulso.
- **Solo:** arranca enseguida, en el 1, a la velocidad que está puesta.
- **Con el metrónomo andando, Reproducir no lleva palillos:** la cuenta grande muestra los pulsos que faltan y el ritmo entra justo en el próximo 1.
- **Al pausar el ritmo, el metrónomo sigue** a la misma velocidad, sin cortarse. Es lo que más pidió Imanol.
- **Con el ritmo sonando,** el metrónomo se suma en el pulso que viene y se saca sin que el ritmo pare. Con el metrónomo apagado, todo es como antes: 4 palillos y el ritmo.
- **Si se cambia la velocidad,** cambian los dos juntos. **Si se cambia de ritmo o de etapa,** el metrónomo no se corta. Con el metrónomo andando, al pasar a la salsa o a la zamba la velocidad no cambia, para no romper el pulso.
- **Qué marca:** un clic por pulso y el 1 más agudo. En los compases de 4 tiempos (también los de tresillos, el shuffle, los fills y los seisillos) marca 4; en las etapas 9 y 10, 2, porque los compases son de 2 tiempos; en el folklore, 2, como la cuenta 1 2 1 2; en la bulería y la seguiriya, 6, uno cada dos tiempos; en las clases de la Etapa 1, los números del dibujo.
- **En Acentos, en Stickings, en Paradiddle y en Fraseos lineales arranca solo con Reproducir** y se va con la pausa: ahí todo se apoya en la negra. Si el alumno lo apaga, no vuelve a prenderse solo. Si lo prendió él antes, sigue después de pausar, como en el resto de la app.
- **Lo que se ve:** el botón se pone violeta, el péndulo se mueve y los puntitos se prenden con cada pulso (el del 1, más grande). En el dibujo, el número de cada pulso se ilumina con un anillo amarillo, aunque el ritmo no suene: así se ve dónde cae el pulso en el ritmo escrito.
- **El sonido** es un bip corto y afinado, fabricado por código: 2000 Hz en el 1 y 1000 Hz en los demás. Lo eligió Imanol entre tres (bip, madera y campanita): no se confunde con el aro, los palillos, la madera del candombe ni la campana del ride, y se escucha bien en un parlante de celular.
- **No lleva más opciones,** a propósito: ni volumen, ni subdivisiones, ni marcar la velocidad tocando. Imanol no quiere complejidad sin sentido.

### El cronómetro

Está solo en Técnica: sirve para saber cuánto tiempo se lleva practicando un ejercicio.

- **Se aprieta y arranca de cero,** en verde. Se vuelve a apretar y para: queda a la vista el tiempo hecho.
- **No se para solo,** igual que el metrónomo: ni al cambiar de ejercicio, ni al pausar, ni con el metrónomo. Va aparte de los dos.
- **Cuenta hacia arriba** y no tiene más botones: sin cuenta regresiva ni alarmas. Lo pidió Imanol.
- Mientras anda, la pantalla no se apaga.

### La hoja impresa

El botón está arriba a la izquierda del dibujo. En el celular es solo el ícono. No aparece en la Etapa 1 ni en pantalla completa.

- **A4 acostada, en blanco y negro:** el ritmo y el logo de Imanol, chiquito, abajo a la derecha. Nada más. En el creador, si el ritmo tiene nombre, va arriba, chico y centrado: lo pidió Imanol.
- **Los ritmos del creador de 3 o 4 compases** van en una hoja si se leen bien (el tambor de 10 mm o más); si no, en dos, y el nombre lleva «1 de 2» y «2 de 2». Si hay toms, va el nombre de cada tambor, como en los fills.
- **En los fills y los seisillos, además, va el nombre de cada tambor** (tambor, tom 1, tom 2, chancha) abajo del dibujo, la primera vez que suena en el fill. En blanco y negro el tambor y los toms se parecen. Si dos nombres no entran juntos, uno baja un renglón. Lo pidió Imanol.
- **En el flamenco,** los números acentuados van en blanco adentro de un recuadro negro, y el hi-hat acentuado, más grande y con «>».
- **En Técnica va una fila por mano:** la derecha en círculos negros y la izquierda en círculos blancos, con su letra. Las escaleras salen enteras, una figura por renglón, con los pulsos alineados de arriba a abajo: se ve cómo entran 1, 2, 3 o 4 golpes en el mismo lugar.
- **En Técnica · Bombo** va un solo renglón, con círculos negros y una B, y los silencios escritos. El suave va más chico y vacío; el fuerte, con su «>». Las escaleras y los de dos compases salen enteros, un renglón por compás.
- **En Bombo y tambor,** tres filas: derecha, izquierda y bombo.
- **En Stickings y en los grupos lineales sale el recorrido entero:** un renglón por compás, hasta que el grupo vuelve al 1 (9 en la frase de 9), con la figura escrita una sola vez arriba. La derecha es un círculo negro; la izquierda, uno blanco; el bombo, un cuadrado negro. Cada vuelta va en su recuadro, los acentos llevan «>» y los golpes suaves son más chicos. Si el grupo entra en un compás, va grande, con una fila por mano.
- **En Acentos** va lo que está elegido: en el tambor, con círculos; en los toms y en los platos, con los dibujos. Los de varios compases salen enteros, un renglón por compás, y la escalera, cada lugar una sola vez.
- **En Paradiddle,** el 1 sale con círculos, como Stickings, y el 2 y el 3, con los dibujos de los instrumentos, la D y la I arriba de cada golpe y el nombre de cada tambor. La escalera va entera en una hoja: solo la subida, con cada figura una vez.
- **El ritmo ocupa todo lo posible.** Los alumnos se quejaban de que lo impreso salía chico.
- **Un compás va siempre entero en un solo renglón.** Nunca se parte en dos.
- **Dos compases van uno debajo del otro.** Solo van en el mismo renglón si así el dibujo queda un 30 % más grande. Con 3 o 4 compases, van de a dos por renglón si no pierden tamaño. En los ritmos latinos y en el folklore, los de 2 compases van siempre juntos, en un renglón, igual que la base y el fill. En el flamenco, en dos, como en el celular.
- **El bombo nunca es más chico que el hi-hat ni que el tambor.** Dos bombos seguidos se enciman un poco, sin tapar el parche: si no, había que achicarlos a todos.
- **Imprime lo que está en pantalla:** el ritmo solo o la secuencia entera, con hi-hat o ride.
- **Con el ostinato en corcheas** se escriben los silencios de bombo, en la Etapa 9, y los del tambor y el bombo, en el creador. Con los otros, solo los del platillo.
- **Si la app se abrió adentro de Instagram o Facebook,** no se puede imprimir: un cartelito pide abrir el link en Chrome o Safari.

## 7. Links: no se pueden romper

Los alumnos tienen links guardados en WhatsApp. **Todo link que funcionó una vez tiene que seguir abriendo lo mismo.**

| Qué abre | Ejemplo |
|---|---|
| Clase de la Etapa 1 | `#c5` |
| Un paso de una clase | `#c5-comb3` · `#c1-final` · `#c4-kick2-4t` (`-4t` es en 4 tiempos) |
| Ritmo de las etapas 2 a 6 | `#r44` |
| Secuencia de las etapas 2 a 6 | `#seq=1-44-7` |
| Etapa 7 | `#semis-r44` · `#sil4-seq=1-44` |
| Etapa 8 | `#r1425` (ritmo 5) · `#seq=1421-1425` |
| Etapa 9 | `#bombo-f5r3` (frase 5, ritmo 3) · `#bombo-seq=f5r3-f7r1` |
| Etapa 9 con otro ostinato | `#semis-bombo-f5r3` · `#sil4-bombo-seq=f5r3-f7r1` |
| Etapa 10 | `#tambor-b5r3` (bloque 5, ritmo 3) · `#tambor-seq=b5r3-b7r1` |
| Etapa 11 | `#r205` (ritmo 5) · `#seq=201-205` |
| Etapa 12 | `#r308` (ritmo 8) · `#seq=307-308` |
| Etapa 13 | `#r408` (ritmo 8) · `#seq=408-409` |
| Etapa 14 | `#r1480` (ritmo 10) · `#seq=1471-1480` |
| Etapa 15 | `#r527` (ritmo 27) · `#seq=526-527` |
| Etapa 16 | `#r1445` (ritmo 5) · `#seq=1441-1445` |
| Reggae | `#r605` (ritmo 5) · `#seq=620-601-601-601` |
| Jazz | `#r708` (ritmo 8) · `#seq=702-715` |
| Cumbia | `#r803` (ritmo 3) · `#seq=803-803-803-812` |
| Ritmos latinos | `#r909` (ritmo 9) · sin secuencias |
| Fills | `#r1120` (figura 3, Cuatro semis, ritmo 8) · sin secuencias |
| Más fills | `#r1131` (ritmo 14) · sin secuencias |
| Seisillos | `#r1141` (seisillo 6) · sin secuencias |
| Folklore | `#r1004` (ritmo 4) · sin secuencias |
| Candombe | `#r1204` (ritmo 4) · sin secuencias |
| Flamenco | `#r1405` (ritmo 5) · sin secuencias |
| Técnica · Palillos | `#r1306` (ejercicio 6) · sin secuencias |
| Técnica · Acentos | `#r1341` (ejercicio 1) · `#r1341-1y3-toms` · `#r1344-escalera-platos-90bpm` · `#r1350` (murga y samba) · sin secuencias |
| Técnica · Bombo | `#r1329-60bpm` (módulo 2, ejercicio 2) · sin secuencias |
| Técnica · Bombo y tambor | `#r1355-60bpm` (ejercicio 5) · sin secuencias |
| Técnica · Stickings | `#r1365` (ejercicio 5) · `#r1365-tresillos-izquierda-60bpm` · sin secuencias |
| Técnica · Paradiddle | `#r1391` (ejercicio 1, en corcheas) · `#r1393-tresillos` · `#r1392-escalera-75bpm` · sin secuencias |
| Técnica · Flam | `#r1574-60bpm` (ejercicio 4) · sin secuencias |
| Técnica · Fraseos lineales | `#r1374` (ejercicio 4) · `#r1378-alternado-60bpm` · `#r1380` (frase para fills) · sin secuencias |
| Creador | `#crear-v2-2hkh02hsh02hkh02hsh0` · con nombre, `…~Mi_ritmo` · los de antes, `#crear-corcheas-1000200010002000` |

**Los links del creador** se leen así, y tampoco pueden cambiar:

- **`crear-v2-` y un texto por compás,** separados por un guion. Cada compás son 4 pulsos. Cada pulso empieza con cuántos lugares tiene (`2` corcheas, `3` tresillos, `4` semicorcheas) y sigue con dos letras por lugar. La primera es el platillo: `h` hi-hat, `o` abierto, `r` ride, `b` campana, `c` crash. La segunda, lo demás: `k` bombo, `s` tambor, `g` suave, `r` aro, `t` tom 1, `m` tom 2, `f` chancha; con el bombo junto son `x`, `y`, `z`, `u`, `v` y `w`, en ese orden. Con flam: `a` tambor, `e` tom 1, `i` tom 2, `o` chancha; con el bombo junto, `l`, `n`, `p` y `q`. `0` es nada. Son todas minúsculas porque el link se lee en minúsculas. Un compás igual a otro va solo con el número de aquel.
- **El formato de antes** (`crear-corcheas-…`) sigue abriendo, y se sigue escribiendo cuando el ritmo entra en él: hasta 2 compases, un solo ostinato y nada más que tambor y bombo. Adelante va el id del ostinato; después, cada número es un lugar del compás: `0` nada, `1` bombo, `2` tambor, `3` los dos.
- **El nombre va al final,** después de `~`, con guiones bajos en lugar de espacios. Va después del platillo y la velocidad. Lo escribe cualquiera, así que siempre se limpia y se muestra como texto (`cleanName()` y `escapeHTML()`).

Al final pueden llevar el platillo y la velocidad, en ese orden: `#r44-ride-92bpm`. Si no dicen nada, es hi-hat a 70 (la salsa, a 120; la zamba y la seguiriya, a 50; la bulería, a 60, y la rumba y los tangos, a 90). En los fills, en los seisillos, en los ritmos latinos, en el folklore, en el candombe y en el flamenco el platillo es el del ritmo, y en Técnica no hay: `-ride` no cambia nada.

En los grupos de Stickings y Fraseos lineales, después del número van la figura (`-tresillos`) y la mano que lidera (`-izquierda` o `-alternado`), y al final la velocidad. Si no dice nada, son semicorcheas con la derecha.

En Paradiddle, después del número va `-tresillos`, `-semis`, `-seisillos` o `-escalera`, y al final la velocidad. Si no dice nada, son corcheas a la velocidad Lento de ese ejercicio: 60 en el 1 y el 2, y 50 en el 3.

En Acentos, después del número va cuál lleva el acento, si hay para elegir (`-3`, `-1y3` o `-escalera`), y dónde se toca (`-toms` o `-platos`). Si no dice nada, es el primero, en el tambor, a 60.

De ahí salen estas reglas:

- **No cambiar ni reutilizar ids:** ni el número de un ritmo del catálogo, ni el id de un ostinato, ni los `id` de los pasos de la Etapa 1, ni el orden de las frases, finales, bloques o ritmos de las etapas 9 y 10.
- **Se puede reordenar cómo se muestran** los ritmos de las etapas 2 a 6, porque el número del catálogo es distinto del «Ritmo 3 de 18» que ve el alumno.
- **Para agregar, sumar al final** o usar números nuevos: en el catálogo, del 112 al 200 para las etapas 2 a 6, del 225 al 300 para la 11, del 325 al 400 para la 12, del 425 al 500 para la 13, del 532 al 600 para la 15, del 629 al 700 para el reggae, del 721 al 800 para el jazz, del 814 al 900 para la cumbia, del 915 al 950 para los ritmos latinos, del 1018 al 1100 para el folklore, del 1175 al 1200 para más fills o seisillos, del 1210 al 1300 para más candombe, del 1313 al 1320 para más palillos, el 1359 y el 1360 para más bombo y tambor, el 1369 y el 1370 para más stickings, del 1383 al 1390 para más frases, el 1399 y el 1400 para lo que siga de técnica, del 1410 al 1420 para más flamenco, del 1433 al 1440 para más de la Etapa 8, del 1457 al 1470 para más de la 16, del 1495 al 1510 para más de la 14, y desde el 1583 para lo que se sume, también más bombo (del 951 al 999 quedaron sin usar). El link acepta hasta 4 cifras.
- **La dirección de la app tampoco cambia:** no renombrar el repositorio ni `index.html`.

## 8. Marcas de aprendido: no se pueden perder

Se guardan en el navegador de cada alumno, en `localStorage`, con la clave `imanol_garcia_learned_rhythms_v1`. Es una lista que mezcla estos formatos:

| Etapas | Cómo se guarda | Ejemplo |
|---|---|---|
| 2 a 6, 8, 11 a 16, fills, estilos y Técnica | El número del ritmo | `44` |
| 7 | Ostinato y número | `"semis:44"` |
| 9 | Frase y ritmo | `"bombo:f5r3"` |
| 10 | Bloque y ritmo | `"tambor:b5r3"` |

No cambiar la clave ni los formatos. En la Etapa 9 la marca es una por ritmo, sin importar el ostinato. En los grupos de Stickings y Fraseos lineales es una por grupo, sin importar la figura ni la mano, y en Paradiddle y en Acentos, una por ejercicio, sin importar las perillas. El creador guarda aparte el último ritmo armado, con la clave `imanol_garcia_creador_v1`, y la lista de «Mis ritmos», con `imanol_garcia_mis_ritmos_v1`: cada uno con su `id`, su `code` (lo mismo que va en el link), su `name` y, si salió de otro que tiene nombre, `of`. Tampoco se cambian: son los ritmos de cada uno. No hay usuarios ni servidor: las marcas viven en ese aparato y en ese navegador, y se pierden si el alumno borra los datos.

El código de la puerta va aparte, con la clave `imanol_garcia_acceso_v1`: guarda el sello, no el número. Cambiarlo no borra nada de lo demás.

## 9. Cómo está hecho el código

### Archivos

| Archivo | Para qué |
|---|---|
| `index.html` | Toda la app: HTML, estilos y código en un solo archivo |
| `musica.js` | «Musicalizar»: su código, sus estilos y su pantallita. Se engancha en la app sin cambiarla |
| `musica-bajo-pua.js` y `musica-bajo-contrabajo.js` | Las grabaciones de cada bajo, en MP3. Se baja solo el que se usa. El de sintetizador lo fabrica la app |
| `prueba.html` y `ensayo.html` | Fuera de una prueba, solo llevan a la app en el mismo ritmo, para los links de prueba que ya se mandaron (sección 2). Ahí también pide el código |
| `musica-percusion.js` | Shaker, pandereta y palmas, en MP3 |
| `icono-192.png` e `icono-512.png` | Ícono de la pestaña y del acceso directo en la computadora, con las puntas redondeadas |
| `icono-celular-192.png` e `icono-celular-512.png` | Ícono para Android, que recorta la forma: el logo va un poco más chico para que no se corte |
| `icono-iphone.png` | Ícono para iPhone, que redondea las puntas solo |
| `app.webmanifest` | Nombre e íconos del acceso directo. Sin esto, el navegador puede inventar uno con una letra |
| `logo-cuadrado.png` | Logo de 600 × 600 para la vista previa de WhatsApp |
| `README.md` | Esta nota |

JavaScript simple, sin framework, sin instalación y sin paso de compilación. La única herramienta es Tailwind 3.4.17, y solo cuando se agregan clases nuevas (sección 11).

### Orden de `index.html`

1. Encabezado: título, vista previa de WhatsApp, el sello y los estilos de la puerta, y el bloque `<style id="tailwind">`, que es generado y **no se edita a mano**.
2. Un segundo `<style>` con los estilos propios.
3. El HTML: la puerta, con su propio `<script>`; el encabezado con las etapas, navegación, partitura, controles y ventanas.
4. El `<script>`, numerado por secciones: 1 dibujos, 2 Etapa 1, 3 catálogo y etapas, 4 estado, 5 sonido, 6 secuenciador, 7 pantalla, 8 secuencias, 9 ventanas y controles, 10 pantalla completa y links, la hoja para imprimir (sin número) y 11 eventos.

### Dónde está cada cosa

| Qué | Nombre en el código |
|---|---|
| Clases y frases de la Etapa 1 | `ETAPA1_CLASSES` |
| Los 78 ritmos en corcheas y los 24 de la Etapa 11 | `RHYTHM_CATALOG` |
| Los 24 ritmos de la Etapa 12 y los 24 de la 13 | `TRIPLET_BARS` y `SHUFFLE_BARS`, que se suman a `RHYTHM_CATALOG` |
| Columnas, silencios y barras de las etapas 12 y 13 | `getTripletPattern()` |
| Los 31 ritmos de la Etapa 15 | `TWO_HANDS_BARS`, que también se suman a `RHYTHM_CATALOG` |
| Los 12 ritmos de la Etapa 8, los 24 de la 14 y los 16 de la 16 | `SEMI_HAT_BARS`, `QUARTER_HAT_BARS` y `TRIPLET_HANDS_BARS`, que también se suman a `RHYTHM_CATALOG` |
| Columnas y manos de la Etapa 15 | `getTwoHandsPattern()`, que también arma la 8 (`isSemiHat`: una sola mano). La 16 va por `getTripletPattern()`, con `isTwoHands` |
| Columnas de la Etapa 14 | `getQuarterHatPattern()` |
| Los 28 ritmos de reggae | `REGGAE_BARS`, que también se suman a `RHYTHM_CATALOG` |
| Columnas, silencios, aro y crash del reggae | `getReggaePattern()` y `getReggaeSteps()` |
| Los 20 ritmos de jazz | `JAZZ_BARS`, que también se suman a `RHYTHM_CATALOG` |
| Columnas, renglones y volúmenes del jazz | `getJazzPattern()`, `getJazzSteps()` y `getJazzVolume()` |
| Los 13 ritmos de cumbia, con sus referencias | `CUMBIA_BARS`, que también se suman a `RHYTHM_CATALOG` |
| Columnas, renglones y volúmenes de la cumbia | `getCumbiaPattern()` y `getCumbiaSteps()` |
| Qué golpes usa un grupo de compases (jazz y cumbia) | `getVoices()` |
| Los fills y la base de rock | `FILL_BARS` (los 35 de la investigación), `FILL_IMANOL` (las 8 frases de Imanol), `FILL_LINEAR` (los 3 fraseos lineales del final), `FILL_FIGURE_BARS` (los 58 que se sumaron por figura, con su número adelante) y `FILL_BASE`, que también se suman a `RHYTHM_CATALOG` |
| Las 10 figuras y su orden | `FILL_FIGURES`: nombre, dibujo (`shape`: `T` golpe, `-` silencio) y los números internos de cada parte (`tambor`, `bateria` y `juntas`) |
| El orden de Más fills | `FILL_MORE`: bloque por bloque |
| Los 6 fills con flam y los 6 ejercicios de Técnica · Flam | `FILL_FLAM` (1577 a 1582) y `TECH_FLAMS` (1571 a 1576) |
| La notita del flam | `FLAM_NOTE` y `addFlam()`, que se la suma a cualquier tambor; `getDrumSVG()` elige el dibujo de la fila del tambor. Dónde va, `FLAM_PLACES`: en la pantalla lo elige `fitFlams()`, y en la hoja, `getSheetFlamPlace()`. En Técnica, `getTechFlamHTML()` |
| Las letras del flam en el creador | `WITH_FLAM` y `NO_FLAM` |
| El sonido del flam | `playFlamNote()`, `FLAM_GAP` y `FLAM_SOFT` |
| Los módulos de Bombo | El mismo botón y la misma ventana de los fills: `figures` con `isModules`, que hace contar desde el 1 en cada módulo y pone los nombres en el menú |
| La figura en pantalla y su desarrollo en el menú | `figures` en su entrada de `STAGES`, `getFigure()`, `getRhythmPlace()` y `renderFigureCards()` (`.figure-card`). El botón y la ventana para elegir son los de la Etapa 9: `getStageSelector()` y `openGroupModal()` |
| Columnas, compases, manos y duración de cada golpe de los fills | `getFillBar()`, `getFillPattern()` y `getFillSteps()` |
| Dibujo del tom 2 | `SVG_MID_TOM` |
| Los 16 seisillos y la base en 24 lugares | `FILL_SEIS` y `FILL_BASE_SEIS`, que también se suman a `RHYTHM_CATALOG` |
| Columnas de los seisillos: la base en corcheas y el fill de a 6, con sus dos barras | `getFillSeisSteps()` y `getSixBeams()` |
| Los 14 ritmos latinos, con sus referencias | `LATIN_BARS`, que también se suman a `RHYTHM_CATALOG` |
| Columnas, renglones y volúmenes de los ritmos latinos | `getLatinPattern()`, `getLatinSteps()`, `getLatinVolume()` y `getLatinVoices()` |
| Dibujos de la campana del ride y del tambor suave | `SVG_RIDE_BELL`, `SVG_GHOST` y `LATIN_CYMBALS` |
| Los 17 ritmos de folklore: 13 chacareras y 4 zambas, con sus referencias | `FOLK_BARS`, con `CHACARERA` y `ZAMBA`, que también se suman a `RHYTHM_CATALOG` |
| Columnas y volúmenes del folklore, con las semicorcheas y el acento de la zamba | `getFolkPattern()`, `getFolkSteps()` y `getFolkVolume()` |
| Los 9 ritmos de candombe, con su fuente y las manos del libro | `CANDOMBE_BARS`, con `MADERA`, `PIANO` y `CHICO`, que también se suman a `RHYTHM_CATALOG`. Se dibujan y suenan como los ritmos latinos |
| Los 9 ritmos flamencos | `FLAMENCO_BARS`, con `RUMBA`, `TANGOS` y `BULERIA` (acentos, cuenta y velocidades), que también se suman a `RHYTHM_CATALOG` |
| Columnas, acentos y volúmenes del flamenco | `getFlamencoPattern()`. Cuánto pega el hi-hat adentro y afuera del acento: `HAT_ACCENT`, `HAT_SOFT`, `OPEN_ACCENT` y `OPEN_SOFT` |
| El hi-hat con el signo «>» | `addAccent()`, que lo suma a los dibujos de siempre: `SVG_HIHAT_ACCENT`, `SVG_HIHAT_OPEN_ACCENT` y `SVG_HIHAT_ACCENT_PRINT`, para la hoja |
| Qué es cada ritmo flamenco, y la ventana que lo explica | `PALOS`, `openPalo()` y `getClockSVG()` (el reloj), en `#modal-palo` |
| Los 12 ejercicios de Palillos, los nombres de las figuras y la velocidad de entrada | `TECH_STICKS`, `TECH_FIGURES` y `TECH_BPM`. Se suman a `RHYTHM_CATALOG` con `isTech` |
| Los 15 de Acentos | `TECH_ACCENTS`, con `isTech` e `isAccent`; los números, en `ACCENT_IDS`. Las columnas, en `getAccentPattern()`; los compases que suenan, en `getAccentBars()` |
| Las perillas de Acentos | `state.accPos` (0, 1, 2… o `'E'`, la escalera) y `state.accWhere` (1 tambor, 2 toms, 3 platos con bombo). `getAccentPos()` dice cuál vale en ese ejercicio y `getAccentWays()`, los botones |
| Los 34 ejercicios de Bombo | `TECH_KICK_MODULES`: los seis módulos, cada uno con su lista de número interno y ejercicio. También se suman a `RHYTHM_CATALOG`, con `isTech` e `isFoot`. Los que van aparte llevan `isApart`. La velocidad de entrada es `bpm`, en su entrada de `STAGES` |
| Columnas de Técnica | `getTechPattern()` para las manos y `getTechKickPattern()` para el bombo. Las escaleras pasan de compás con `getPairedBars()` y `renderPairRow()`, como los de 2 compases |
| Los 8 de Bombo y tambor y las 4 frases para fills | `TECH_MIX` y `TECH_PHRASES`, con `isTech` e `isMix`. Las columnas, en `getTechMixPattern()` |
| Los grupos de Stickings y Fraseos lineales | `TECH_STICKINGS` y `TECH_LINEARS`, con `isTech` e `isGroup`. Las columnas, en `getTechGroupPattern()` |
| Figura y mano que lidera de los grupos | `state.groupSub` (4 o 3) y `state.groupLead` (D, I o A). `getGroupLead()` dice cuál vale en ese ejercicio y `getGroupLoop()`, las vueltas y cuántos compases tarda en volver al 1 |
| Las perillas de los grupos | `renderGroupWays()`, en `#group-ways` y `#fs-group-ways`. El ejercicio que las lleva lo dice `getCurrentGroup()` |
| Los 3 de Paradiddle | `TECH_PARADIDDLES`, con `isTech` e `isPara`. `PARADIDDLE` es la digitación y `PARA_LADDER`, la escalera. Las columnas, en `getParaPattern()`; los compases que suenan, en `getParaBars()` |
| La figura de Paradiddle | `state.paraFig` (2, 3, 4, 6 o `'E'`, la escalera) y `PARA_WAYS`, la perilla. Los escalones, en `getStairsHTML()` |
| El alto parejo de la escalera (Paradiddle y Bombo) | `holdLadderHeight()`: el recuadro queda del alto de la figura más grande, para que Reproducir no se mueva al cambiar de compás |
| El aviso del compás que viene, en celeste | `highlightNextMeasure()`, con la clase `.is-next`. No cuenta la palabra «Compás» (`.bar-label`) |
| Metrónomo que arranca con Reproducir | `withClick` en su entrada de `STAGES`, `state.autoClick` (lo prendió Reproducir) y `state.clickMuted` (lo apagó el alumno) |
| La aclaración «Fraseo lineal» | `isLinear()` y `LINEAR_LABEL`. No se escribe a mano: un fill o un ejercicio nuevo la lleva solo si corresponde |
| De qué libro sale una etapa entera | `source` en su entrada de `STAGES`, que se ve en `#rhythms-source`, en el menú de ejercicios |
| Cronómetro | `timer`, `toggleTimer()`, `updateTimerUI()` y `formatTimer()`, en `#btn-timer` y `#btn-fs-timer` (`.timer-pill`) |
| Lo que cambia en la pantalla en Técnica | La clase `is-tech` en `body` y en `#score-line`; los círculos son `.tech-dot`. En Bombo, además, `is-foot`, y `is-hold` en los lugares que ocupa una nota más larga |
| Velocidades de referencia de cada ritmo | `DEFAULT_SPEEDS`, `SALSA_TEMPO`, `ZAMBA`, el `speeds` de cada ejercicio de `TECH_PARADIDDLES` y de `TECH_ACCENTS`, `getSpeedSet()`, `getBpmMax()` y `syncSpeedSet()` |
| Ejercicios de 2 compases que se ven de a uno (jazz y cumbia) | `getPairedBars()` y `renderPairRow()` |
| Qué se puede encadenar en una secuencia | `getSequenceKind()` y `canJoinSequence()` |
| Dónde abre y dónde cierra el hi-hat | `getRhythmPattern()` |
| Grabaciones del hi-hat abierto, el aro, el ride de jazz, el hi-hat pisado y la campana del ride | `OPEN_HIHAT_MP3`, `RIM_MP3`, `JAZZ_RIDE_MP3`, `JAZZ_RIDE_2_MP3`, `HIHAT_FOOT_MP3`, `BELL_MP3` y `loadRecording()` |
| Las 16 etapas y los estilos: nombre, grupo, ritmos y bloques | `STAGES` |
| El alto de las filas según la pantalla: crece en la pantalla grande y devuelve el lugar del nombre del ritmo | `#app-shell` (el contenedor, con su `max-width`), `wideScreen`, `fitScore()` y `refitScore()` |
| Menú de etapas | `renderStageButton()`, `openStagesModal()` y `selectStage()`. El botón es `#btn-stages`, con `#stages-num` (la etapa, chica) y `#stages-name` (el nombre, grande, hasta 2 renglones) dentro de `.stages-text`, y `.stages-menu` (el «Menú» blanco) |
| Ostinatos | `OSTINATOS` (los 7 de la Etapa 7) y `ALL_OSTINATOS` (más corcheas: Etapa 9). El creador suma negras, tresillos y shuffle en `PULSE_OSTINATOS` |
| Un pulso del platillo, con silencios y barras | `getCymbalPulse()` |
| Etapa 9 | `KICK_PHRASES` y `KICK_ENDINGS` |
| Etapa 10 | `SNARE_BLOCKS` |
| Tips del profe | En el HTML, `#tips-list` |
| Estado de la app | `state` |
| Ritmo que suena y ritmo que se ve | `getActivePattern()` y `getVisiblePattern()` |
| Redibujar todo | `renderApp()` |
| El nombre del ritmo, como título | `renderRhythmTitle()`, en `#rhythm-title` (con `.rt-var` para lo que va después del «·»). Sale de `tag`; la barra (`#nav-rhythm-sub`) ya no lo muestra |
| Dibujar la partitura | `renderSingleLineScore()` |
| Qué silencios se escriben (etapas 9 y 10) | `getPulseRests()` |
| Plicas y barras | `getBeamParts()` |
| Selector de arriba (etapas 7 a 10, y la figura en los fills) | `getStageSelector()`, y `getOstinatoSelector()` para el segundo de la Etapa 9 |
| Menú de ritmos | `openRhythmModal()` y `renderRhythmModalContent()` |
| Los nombres en el menú de ritmos | `renderNameCards()` y `getMenuName()`, con las tarjetas de los fills (`.figure-card`) y `.has-names`. Los títulos de adentro de una solapa son `sections`, en su bloque de `STAGES`: el lugar donde empieza cada uno y su nombre |
| Cambiar frase o bloque desde ese menú | `changeMenuGroup()` |
| Lista de frases o bloques | `openGroupModal()` |
| Creador: datos y links | `getCreatorPattern()`, `getCreatorCode()`, `parseCreatorCode()` y, para el nombre, `getNameForLink()` y `readNameFromLink()` |
| Creador: traer el ritmo de la pantalla | `getCreationFromScreen()` y `readScreenPulses()` |
| Creador: acciones | `openCreator()`, `toggleCreatorHit()`, `setPulseOstinato()`, `setCreatorFigure()`, `setBarCymbal()` y `undoCreation()`. Todo cambio pasa por `editCreation()` |
| Creador: qué se pone al tocar | `CYMBAL_TOOLS`, `DRUM_TOOLS`, `getCreatorToolsHTML()` y `chooseCreatorHit()`; las ventanitas, `openCreatorMenu()` |
| Creador: nombre y «Mis ritmos» | `loadCreations()`, `storeCreations()`, `saveCreation()`, `nameCreation()`, `openNameModal()`, `openCreationsModal()` y `renderCreatorName()` |
| Creador: la hoja | `getCreatorPrintBars()`, `addPrintRests()` y `CREATOR_SHEET_MIN`. `buildPrintSheet()` decide si va en una hoja o en dos |
| Musicalizar: las seis ideas | `IDEAS`, en `musica.js`: acordes, bajo, órgano, registros, Leslie, sinte, percusión y volúmenes |
| Musicalizar: qué suena | `getBass()` (el bajo, pegado al bombo) y `getParts()` (lo demás). `playPlace()` lo toca, en el mismo instante que la batería |
| Musicalizar: el sonido | `getRack()` (la mesa), `playOrgan()` y `makeLeslie()` (el Hammond), `playSynth()`, `playBass()`, `LEVELS`, `getMix()` y `setVolume()` |
| Musicalizar: la pantallita | `putButton()`, `open()`, `close()`, `drawPanel()` y `render()`, en `#mz` |
| Hoja impresa: qué compases lleva | `getPrintBars()` |
| Hoja impresa: tamaños y lugares | `getSheetLayout()` |
| Hoja impresa: dibujo | `buildPrintSheet()` y `buildSheet()`, que arma cada hoja |
| Hoja impresa de Técnica | `buildTechSheet()` y, para los grupos de más de un compás, `buildGroupSheet()`. El logo lo ponen las dos con `wrapSheet()` |
| Armar y leer links | `currentLinkHash()` y `parseHashRoute()` |
| La puerta | `PUERTA` y `#puerta-estilos`, en el encabezado, y `#puerta` con su `<script>`, al principio del `<body>`. Va antes que la app y no depende de ella: si algo fallara más abajo, abre igual. Mientras está cerrada, `<html>` tiene la clase `is-locked` |
| Clave de cada marca | `learnedKey()` |
| Flechas de anterior y siguiente | `.step-btn`, con `.step-word` para la palabra; qué ritmo sigue lo dice `getMove()`. En la computadora, `.nav-steps` centra el número con las flechas y `.nav-extras` deja ✓ y Compartir a la derecha. Qué lleva palabra depende del ancho que queda en la barra, no de la pantalla (`@container`): al lado puede haber uno o dos selectores |
| Botón de aprendido y recuadro verde | `updateLearnedButtonUI()`, y en los estilos `#btn-toggle-learned` y `#score-card.is-learned` |
| Sonidos | `preRenderDrumBuffers()`, `makeLeftHand()` para la mano izquierda, `addKnock()` para el bombo del jazz y los toms de los estilos y de los fills (también el tom 2, `drumBuffers.midTom`), `makeShort()` para el crash corto de la cumbia y `makeAccentCrash()` para el de Acentos y Paradiddle |
| Qué suena en cada columna | `triggerStepSound()`, y `triggerStyleSound()` en el jazz, la cumbia, los ritmos latinos, el folklore y los fills |
| Secuenciador | `scheduler()`, que reparte entre `scheduleRhythm()` (el ritmo y la cuenta de palillos) y `schedulePulse()` (el metrónomo solo, o la espera hasta el 1), y `visualLoop()` |
| El reloj que programa los golpes, mientras suene el ritmo o el metrónomo | `startClock()` y `stopClock()` |
| Metrónomo: prender, apagar y el botón | `toggleMetronome()`, `stopMetronome()`, `updateMetroUI()` y `renderMetroDots()` |
| Metrónomo: el pulso compartido | `markBeat()` (anota cada pulso y deja listo el siguiente), `getStepBeats()`, `getBeatsPerBar()` y `getBeatColumns()` |
| Metrónomo: el clic | `playClick()` y `cancelClicks()`, aparte de los golpes del ritmo; el sonido es `drumBuffers.metroHi` y `metroLo`, en `preRenderDrumBuffers()` |
| Metrónomo: los puntitos y el pulso iluminado en el dibujo | `showMetroBeat()` y `clearMetroVisual()`, con las clases `.is-on`, `.lit` y `.is-beat-col` |
| El Hi-Hat ⇄ de la leyenda | `canSwitchCymbal()` y `.cym-chip`, en `renderLegend()`. El selector viejo (`#cymbal-toggle-wrap`) quedó escondido |

### Cómo se escribe un ritmo

- **Catálogo (etapas 2 a 6 y 11):** compás de 4 tiempos en corcheas, con 8 lugares del 0 al 7: `1 y 2 y 3 y 4 y`. `k` es bombo, `s` es tambor y `o`, solo en la 11, es donde el hi-hat abre. El platillo va en todos los lugares.

  ```js
  44: { k: [0,4], s: [2,3,6,7] }   // bombo en 1 y 3 · tambor en 2, 2-y, 4 y 4-y
  ```

- **Etapas 9 y 10:** compás de 2 tiempos en semicorcheas, escrito con 8 signos: los 4 primeros son el pulso 1 y los otros 4, el pulso 2. El platillo lo agrega el código: en corcheas o, en la 9, con el ostinato elegido.

  ```js
  'x-TxT-x-'   // bombo en 1, 4 y 7 · tambor en 3 y 5
  ```

- **Etapas 12 y 13:** compás de 4 tiempos en tresillos, con 12 lugares del 0 al 11: 3 por pulso. En la 12 el platillo va en todos; en la 13 (`isShuffle`), en el 1 y el 3 de cada pulso. La 14 se escribe igual, con `isQuarterHat`: el platillo va solo en el 1 de cada pulso, y `g` es el tambor suave. La 16, con `isTwoHands`: el código pone las manos y saca el hi-hat donde hay tambor. Los silencios y las barras los pone el código.

  ```js
  { k: [0,5,6,11], s: [3,9] }   // bombo en 1, en el tercer golpe del 2, en 3 y en el tercer golpe del 4 · tambor en 2 y 4
  ```

- **Etapa 15:** compás de 4 tiempos en semicorcheas, con 16 lugares del 0 al 15: 4 por pulso. Los pares son de la derecha y los impares, de la izquierda. El hi-hat lo pone el código en todos los lugares donde no hay tambor. La Etapa 8 se escribe igual, con `isSemiHat`: el hi-hat va en los 16 lugares.

  ```js
  { k: [0,8], s: [4,7,12] }   // bombo en 1 y 3 · tambor en 2 (D), en la cuarta semicorchea del 2 (I) y en 4 (D)
  ```

- **Reggae:** compás de 4 tiempos en semicorcheas, con 16 lugares del 0 al 15, o en tresillos (`perBeat: 3`), con 12. `h` es hi-hat, `r` es aro, `k` es bombo, `o` es donde abre y `x` es crash. `two` junta dos compases en un ejercicio. Si no hay semicorcheas, se dibuja en 8 lugares, más grande. Los silencios los pone el código.

  ```js
  { h: [0,2,4,6,7,10,12,14], r: [4,12], k: [4,12], tag: 'One drop · Carlton Barrett' }
  ```

- **Jazz:** compás de 4 tiempos en tresillos, con 12 lugares. `s` es tambor, `r` es aro, `t` es tom, `c` es chancha, `k` es bombo y `x` es crash. El ride (`h`) y el pisado (`f`) se escriben solo si no son los de siempre. `two` es un ejercicio de 2 compases, `roll` es desde dónde tocan las dos manos y `words`, lo que se dice abajo.

  ```js
  { r: [3], t: [9,11], tag: 'Aro y tom' }   // aro en el 2 · tom en el 4 y en su tercer golpe
  ```

- **Cumbia:** compás de 4 tiempos en semicorcheas, con 16 lugares del 0 al 15. Usa las letras del jazz, con `h` para el hi-hat y `o` para donde abre. El hi-hat se escribe solo si no es la figura del güiro. `hands` es para los que se tocan a dos manos, `two` es un ejercicio de 2 compases, `roll` es desde dónde crece el repique y `note`, la referencia. Si no hay semicorcheas, se dibuja en 8 lugares.

  ```js
  { t: OFF_BEATS, k: ON_BEATS, tag: 'La base con tom', note: 'El tom hace de conga, en la «y»' }
  ```

- **Ritmos latinos:** compás de 4 tiempos en semicorcheas, con 16 lugares del 0 al 15. Arriba, `h` es hi-hat, `rd` es ride y `bl`, campana del ride: cada ritmo usa uno solo. En el renglón de los tambores, `s` es tambor, `g` tambor suave, `r` aro, `t` tom y `c` chancha. Abajo, `k` es bombo y `f` hi-hat pisado. `two` es un ejercicio de 2 compases, que se ve entero. `hands` es a dos manos (derecha en los pares) y `handMap`, la mano de cada lugar cuando no alternan. `speeds` y `maxBpm` son velocidades propias. Si no hay semicorcheas, se dibuja en 8 lugares por compás.

  ```js
  { bl: ON_BEATS, r: [4], t: [12, 14], k: [6], tag: 'Cha-cha-chá', note: 'Lo creó Enrique Jorrín, en Cuba, en los años 50' }
  ```

- **Candombe:** igual que los ritmos latinos. `note` es la fuente y `handMap`, las manos que da el libro, solo donde cada golpe lo toca una mano.

  ```js
  { h: CHICO, k: PIANO, handMap: '.DDD.DDD.DDD.DDD', tag: 'Chico en el hi-hat', note: 'Willy Muñoz, ejemplo 15 sin el tambor: el chico, con la derecha en el hi-hat' }
  ```

- **Flamenco:** hay dos formas, con las letras de los ritmos latinos. Rumba y tangos llevan `two`: dos compases de 16 lugares, y `o` donde se abre el hi-hat. Bulería y seguiriya llevan `doce`: 24 lugares, dos por tiempo (el tiempo y su «y»). `acentos` son los lugares que van en amarillo y más fuerte; `cuenta`, los 12 números o puntos; `manos`, si va D I D I. `palo` es su explicación en `PALOS` y `fuente`, de dónde sale.

  ```js
  { doce: { h: [0, 4, 8, 12, 16, 20], s: [3, 12, 20], k: [0, 6, 14, 16] }, ...BULERIA, tag: 'Bulería · rock', card: 'Rock', fuente: MERCADER + '44' }
  ```

- **Folklore:** compás de 6/8, con los lugares en corcheas del 0 al 5: dos pulsos de 3. La semicorchea del medio va con ,5 (`1.5` es la que anticipa el 2º tiempo del 3/4). Usa las letras de los ritmos latinos. `two` es un ejercicio de 2 compases, que se ve entero, `accent` es el bombo acentuado y `speeds`, velocidades propias. Sin semicorcheas se dibuja en 6 columnas por compás; con semicorcheas, en 12.

  ```js
  { h: [0, 3], s: [3], k: [0, 1.5, 2, 4], accent: [2], speeds: [40, 50, 60, 70], tag: 'Zamba · básico' }
  ```

- **Fills:** compás de 4 tiempos en semicorcheas, con 16 lugares del 0 al 15. `desde` es dónde empieza el fill (12 en el 4, 8 en el 3, 0 si es el compás entero). Antes de `desde` va la base de rock (`FILL_BASE`), que pone el código. `s` es tambor, `g` tambor suave, `t` tom 1, `m` tom 2, `c` chancha y `k` bombo. `manos` tiene una letra por cada uno de los 16 lugares: D, I, o un punto donde no tocan las manos (la base, el bombo). Si `desde` es 0, el código arma dos compases: la base, en 8 columnas, y el fill.

  ```js
  { desde: 8, s: [8, 9, 10, 11], t: [12, 13], c: [14, 15], manos: '........DIDIDIDI', tag: 'Semis por los toms' }
  ```

  Con flam se suma `fl`: qué lugares lo llevan. El golpe se escribe igual en su tambor.

  ```js
  { desde: 12, s: [12, 14, 15], fl: [12], manos: '............D.DI', tag: '1 tiempo · flam y D I' }
  ```

- **Seisillos:** como los fills, con `seis: true` y 24 lugares del 0 al 23: 6 por pulso. `desde` es 18 en el 4, 12 en el 3 y 0 en el compás entero, y `manos` tiene 24 letras. La base es `FILL_BASE_SEIS` (hi-hat en 0, 3, 6…; tambor en 6 y 18; bombo en 0 y 12). Los pulsos de la base se dibujan en corcheas, en 2 columnas, y los del fill en 6.

  ```js
  { seis: true, desde: 12, t: [12, 14, 15], s: [13, 16, 17, 19, 22, 23], c: [18, 20, 21], manos: '............DIDDIIDIDDII', tag: 'Paradiddle-diddle a los toms' }
  ```

- **Técnica · Palillos:** `stick` es la digitación, que se repite hasta llenar 16 semicorcheas. Las escaleras, en cambio, llevan `ladder`: cuántos golpes por pulso tiene cada compás (1 negras, 2 corcheas, 3 tresillos, 4 semicorcheas), siempre alternando D e I.

  ```js
  { tag: '2 y 2 · D D I I', stick: 'DDII', note: STICK_CONTROL }
  { tag: 'Escalera · corcheas y semicorcheas', ladder: [2, 4] }
  ```

- **Técnica · Bombo:** `kicks` son los 4 pulsos. `x` es golpe, `F` golpe fuerte, `s` golpe suave, `-` es silencio y un espacio es la nota anterior que sigue. Los 4 pulsos tienen el mismo largo: 1, 2, 3 o 4 lugares, según la figura más rápida (3 son tresillos). Las escaleras llevan `ladder`, como en Palillos. Si son dos compases distintos, van en `compases`, y sus botones, en `nombres`.

  ```js
  [1331, { tag: 'Semicorcheas en el 4', kicks: ['x x ', 'x x ', 'x x ', 'xxxx'] }]
  [1557, { tag: 'Tresillo en el 4', kicks: ['x  ', 'x  ', 'x  ', 'xxx'] }]
  [1565, { tag: 'Corcheas · fuerte en el número', kicks: ['Fs', 'Fs', 'Fs', 'Fs'] }]
  [1563, { tag: 'Negras · un compás suave y uno fuerte', compases: [['s', 's', 's', 's'], ['F', 'F', 'F', 'F']], nombres: ['Suave', 'Fuerte'] }]
  ```

- **Técnica · Flam:** `stick` son las manos, `perBeat`, los golpes por pulso, y `flams`, cuáles llevan flam, contando desde 0. Se repite hasta llenar el compás.

  ```js
  { tag: 'Flam y golpe · flam tap', perBeat: 2, stick: 'DDII', flams: [0, 2], note: '…' }
  ```

- **Técnica · Bombo y tambor, y las frases para fills:** `perBeat` son los golpes por pulso y `golpes`, qué toca cada uno: `D`, `I`, `B`, `d` (derecha con bombo) o `i` (izquierda con bombo). Se repiten hasta llenar el compás. Las frases llevan `grupos`: cuántos golpes tiene cada recuadro.

  ```js
  { tag: 'D I D B · semicorcheas', perBeat: 4, golpes: 'DIDB', note: '…' }
  { tag: '5 3 5 3', perBeat: 4, golpes: 'DIDIBDIB', grupos: [5, 3, 5, 3], note: '…' }
  ```

- **Stickings y Fraseos lineales:** `golpes` es el grupo liderando con derecha; el resto lo arma el código. `acentos` son los golpes fuertes, contando desde 0, y `partes`, los dos grupos que arman una frase larga. `oneSide` saca el Alternado.

  ```js
  { tag: 'Grupo de 5', golpes: 'DIDII', acentos: [0, 2] }
  { tag: 'Frase de 7', golpes: 'DIBDIBB', partes: [3, 4] }
  ```

- **Paradiddle:** la digitación es una sola y no se escribe en cada ejercicio. `nivel` dice qué se toca (1, tambor; 2, acentos a los toms; 3, platos, bombo y toms) y `speeds` son sus cuatro velocidades.

  ```js
  { tag: 'Platos, bombo y toms', card: 'Platos', nivel: 3, speeds: [40, 50, 60, 75] }
  ```

- **Acentos:** siempre D I D I, así que se escribe solo dónde va el acento. `lugares`: qué golpes de cada pulso, una opción por botón. `compases`: los acentos de cada compás, del 0 al 15 (0 al 11 con `perBeat: 3`). `frase`: el recuadro va de un acento al otro. `fuente` es lo que se lee debajo del nombre.

  ```js
  { tag: 'Con la derecha', card: 'Derecha', lugares: [[1], [3], [1, 3]] }
  { tag: '3 3 2', compases: [[0, 3, 6, 8, 11, 14]], frase: true, fuente: 'La caja del coco: Monobloco, Río 2007' }
  ```

Las dieciocho formas se convierten en una lista de **columnas** (`steps`), que es lo que se dibuja y lo que suena. Cada columna dice qué golpea (`cymbal`, con `cymbalKind` en los ritmos latinos, `snare`, `ghost` si es tambor suave, `rim` si ese tambor es de aro, `kick`, `accent` si ese golpe va acentuado (el bombo en la zamba, la mano en Stickings y en Paradiddle), `compas` si ese lugar es un acento del compás y `hatAccent` si ahí toca el hi-hat (flamenco), `soft` si va suave en esos dos, `tom`, `drum` para saber cuál tom en los fills, `crash`, `foot` si es el hi-hat pisado), qué número lleva (`label`, `pulse`, y en los fills `pulseMark`, que dice si arriba va el número del pulso o la «y»), qué mano lo toca (`hand`, en la 15 y la 16, en los cortes de jazz, en la cumbia, en los fills y en Paradiddle), qué silencios y barras dibuja (`rest`, `kickRest`, `beams`) y, en los fills, cuánto dura (`dur`, en semicorcheas: 2 en un compás de 8 columnas, 2/3 en un seisillo), si es parte del fill (`fill`), a qué recuadro pertenece en Técnica (`group`, `startsGroup`, `endsGroup` y `startsPart`) y, en los seisillos, dónde va el 6 (`sixMark`).

### Cómo se acomoda la partitura

Según el ritmo, `renderSingleLineScore()` le pone estas clases a `#score-line`:

| Clase | Cuándo |
|---|---|
| `is-notated` | Etapas 7 a 10 y 12 a 16, y estilos: con pulso, barras y silencios escritos |
| `is-dense` | 12 o 16 columnas: Etapa 7 en semicorcheas, Etapa 8, secuencias de la 9 y la 10, etapas 12 a 16, el creador, el jazz, los ritmos de reggae, de cumbia y latinos en semicorcheas, atresillados o de 2 compases, y las zambas y los de folklore de 2 compases |
| `is-triplet` | Etapas 12, 13, 14 y 16, reggae atresillado, jazz y chacarera: 3 columnas por pulso, con los dibujos un poco más angostos para que 3 golpes seguidos no se tapen |
| `is-two-beats` | Un compás de 2 pulsos: un ritmo de la 9 o la 10 (8 columnas) o una chacarera (6) |
| `is-tight` | Puede haber bombos seguidos en 16 columnas: toda la Etapa 8, para que el bombo no cambie de tamaño, secuencias de la 9 y la 10, los ritmos de la 15 que los tienen, la samba, la bossa nova y el creador |
| `has-snare-runs` | Puede haber tambores seguidos: Etapa 10, los ritmos de la 15 que los tienen, el repique de cumbia, la samba, el songo, el tumbao, el cha-cha-chá con tres toms y el creador |
| `is-semi-hat` | Etapa 8: filas más bajas en los celulares de 600 px de alto o menos, porque el nombre ocupa dos renglones |
| `has-hands` | Etapas 15 y 16, cortes de jazz, cumbia a dos manos y samba: con la D y la I debajo de la cuenta |
| `has-rim` | Reggae y cumbia con aro: el palillo del aro sobresale y necesita un poco de aire a la derecha |
| `is-jazz` | Jazz: con el renglón del hi-hat pisado |
| `has-four-lanes` | Jazz y ritmos latinos con cuatro renglones: las filas se achican para que entren |
| `is-cumbia` | Cumbia: las filas son más bajas, para dejarle lugar a la referencia |
| `is-pair` | Jazz y cumbia, ejercicios de 2 compases: deja lugar para los botones de compás |
| `is-latin` | Ritmos latinos, folklore y fills: filas como en la cumbia, toms y pie más anchos y la raya de compás más gruesa y más blanca |
| `is-folk` | Folklore. Por ahora no tiene estilos propios: se dibuja como los latinos |
| `is-flamenco` | Flamenco: los números acentuados en amarillo y, en pantallas paradas de menos de 1024 px, dos renglones con las columnas alineadas (`grid`) |
| `is-doce` | Bulería y seguiriya: 24 columnas, sin barras, con los dibujos más anchos |
| `has-accent` | Zamba: deja lugar debajo del bombo para el «>» |
| `is-tech` | Técnica: con círculos, una fila por mano o un renglón de bombo |
| `is-foot` | Técnica · Bombo: un solo renglón, más alto |
| `is-mix` | Bombo y tambor, Stickings y Fraseos lineales: una fila por mano, y la del bombo si lo hay. Los recuadros son `.tech-group` |
| `has-accents` | Stickings, el Paradiddle 1, Acentos en el tambor y «Fuerte y suave», en Bombo: deja lugar arriba para el «>» |
| `is-acento` | Acentos, además de las de Paradiddle: la cuenta más junta en los celulares bajos y aire a los costados para el bombo |
| `is-para` | Paradiddle 2 y 3: la mano va más grande, arriba de cada golpe y con su color |
| `is-para-toms` | Paradiddle 2: un solo renglón, más alto |
| `is-para-six` | Paradiddle en seisillos: 24 columnas, con los círculos y los pulsos más juntos |
| `has-flams` | Técnica · Flam: deja lugar entre las dos filas para la letra de la notita |
| `has-wide-cymbal` | Ritmos latinos con el platillo en negras (el songo): la campana se dibuja más grande |

En los fills, cada columna del fill lleva `is-fill` (el fondo más claro), y la leyenda lleva `is-fill`: en celulares de menos de 360 px aprieta un poco los nombres para que entren cinco entre los dos botones. Si la leyenda de un fill tiene más de 5 nombres, primero se saca Hi-Hat y después Crash. El 6 del seisillo es un `<b class="is-six">` en la barra de la 3ª columna, corrido al borde derecho y arriba de la barra.

El alto de cada fila sale de la variable `--lane`. Si un dibujo no entra en alguna pantalla, se ajusta ahí y no en cada ritmo.

**El alto justo de las filas.** `fitScore()` corre al final de `renderSingleLineScore()`, al cambiar el ancho de la ventana y al salir de la pantalla completa. Lee el `--lane` de hoy en píxeles, prueba otro alto para ver cuánto baja la página por cada píxel de fila y le pone a `#score-line` el `--lane` justo. Hace esto, nada más:

- **En la computadora con pantalla grande** (`(min-width: 1280px) and (hover: hover) and (pointer: fine)`), las filas crecen hasta que el pie de la página llega justo abajo. Tres topes: nunca más chico que hoy, nunca más de 170 px y nunca más de 1,2 veces el ancho de una columna (más alto el dibujo ya no crece: solo deja aire). Si las columnas son muy anchas (las primeras clases, con 2 columnas), el aire a los costados de cada dibujo se limita a 48 px para que no se salga de la pantalla.
- **Con el nombre del ritmo arriba del dibujo**, si la página no entra, las filas se achican lo justo para devolver el lugar que ocupa el nombre: el dibujo no queda más tapado por Reproducir que sin él. Nunca se achican más que eso, ni a menos de 24 px.
- **En Acentos, en Paradiddle y en los grupos de Stickings y Fraseos lineales** (`body.has-group`), que llevan además las perillas y los compases, las filas se achican hasta que el dibujo entra arriba de Reproducir, sin bajar de 19 px. En los celulares de 600 px de alto o menos, el compás se lee arriba, en lugar de los botones.
- **En el flamenco, cuando va en dos renglones** (`isTwoRows()`), lo mismo: las filas se achican hasta que el dibujo entra arriba de Reproducir, sin bajar de 21 px (17 en los celulares de menos de 600 px de alto).

- **En el celular, si Reproducir tapa el bombo** (`uncoverKick()`, después de lo anterior), las filas se achican lo justo para que se vea entero, sin bajar de 22 px. Si el bombo ya se ve, no toca nada. Sonando, al cambiar de compás usa lo que ya midió: medir de nuevo carga un celular lento y puede atrasar el sonido.

En lo demás no hace nada: el dibujo queda como lo dicen las reglas de `--lane`. En el celular solo vuelve a medir si cambia el ancho, porque la barra del navegador cambia el alto al deslizar.

En el creador, cada lugar de las tres filas es un botón (`tap-cell`) y los vacíos muestran un punto (`tap-dot`). Un compás puede mezclar figuras: cada columna lleva su duración (`dur`) y todos los compases se dibujan con el tamaño del pulso más lleno (`getCreatorSize()`), para que el dibujo no salte al pasar de uno a otro.

**La notita del flam se acomoda midiendo.** `fitFlams()` corre después de dibujar y cada vez que cambia el tamaño de la partitura. Mira cuánto lugar quedó hasta el tambor de antes: si hay, va a la izquierda con su ligadura; si es justo, va más chica; si no hay, va arriba de su tambor. Si el flam cae en el 1, le da aire a la izquierda para que no toque la raya. Si no hay flams no hace nada. **Cuando mueve una notita, vuelve a poner el dibujo entero:** si no, Safari la muestra cortada.

### Cómo se arma la hoja impresa

No es la pantalla achicada: es un dibujo aparte, un solo SVG medido en milímetros (281 × 192, una A4 con 8 mm de margen). `getSheetLayout()` calcula cuánto puede crecer cada dibujo antes de tocar a su vecino, y `buildPrintSheet()` dibuja con los mismos íconos de la app, pasados a líneas negras.

En los fills, `getSheetLayout()` reserva dos renglones (`name`) debajo de los tambores para los nombres, y `buildPrintSheet()` los escribe con borde blanco, sin pasarse de la última raya. El 6 de los seisillos va arriba de la barra, entre la 3ª y la 4ª columna.

Técnica tiene su propio dibujo, `buildTechSheet()`: no usa instrumentos y todos los pulsos miden lo mismo en todos los renglones. El círculo crece hasta el vecino de su fila, sin pisar las líneas de la otra mano ni la raya del costado. En el bombo (`isFoot`) las barras salen de cada pulso, porque en un mismo compás hay figuras distintas. Los grupos que tardan más de un compás van por `buildGroupSheet()`: un renglón por compás, sin filas, con el recuadro abierto en la punta cuando la vuelta sigue en el renglón de abajo.

En Paradiddle, el 1 va por `buildTechSheet()` (y sus dos compases de tresillos, por `buildGroupSheet()`), y el 2 y el 3, por `buildPrintSheet()`, con el recuadro de cada vuelta atrás de los dibujos. `getPrintBars()` arma la escalera con la subida sola. En el 3, los dos compases de tresillos van en un mismo renglón: con cinco renglones de cuatro filas no se leía.

Cada fila tiene su proporción (`ratio`) y cuánto puede acercarse al vecino (`close`). El `close` del bombo es 1.3, más de 1, porque dos bombos seguidos se enciman. **Si se agranda un dibujo, los otros se achican:** la hoja ya está llena. Antes de tocar un número, mirar varias hojas, sobre todo las de bombos seguidos y las de 16 semicorcheas.

### Sonido y tiempo

- Los sonidos se fabrican por código al primer toque, con Web Audio. No hay archivos de audio aparte.
- **«Musicalizar» va aparte** (`musica.js`). Reemplaza seis funciones de la app (`triggerStepSound`, `stopPlayback`, `flashColumn`, `renderApp`, `renderSingleLineScore` y `fitLanes`) por otras que primero llaman a la original y después suman lo suyo. **Si se les cambia el nombre en `index.html`, hay que cambiarlo ahí.** Si `musica.js` no carga, la app anda igual y el botón no aparece.
- **Mientras hay música, la batería pasa por la misma mesa** (`throughRack()`), para que todo junto no sature y quede en el mismo instante. Sin música, sale como siempre.
- **El bajo con púa** es un Fender Jazz Bass con un preamplificador REDDI y un Ampeg V4, grabado nota por nota: «Meta Electric Bass», de [Meta Open Sound](https://github.com/facebookincubator/Meta-open-sound), de uso libre (CC0). Solo se recortó y se emparejó el volumen; la afinación de cada nota se corrige al tocarla (`MUSICA_AFINACION`). Cuando una nota se repite, se alterna con la de al lado llevada a su altura: así no suena a máquina. El shaker, la pandereta y las palmas son de [Versilian Community Sample Library](https://github.com/sgossner/VCSL), también CC0.
- **El contrabajo** es un Otto Rubner de 1958, tocado y grabado por D. Smolken ([dsmolken.double-bass](https://github.com/sfzinstruments/dsmolken.double-bass), CC0). Está grabado cada tres semitonos: las notas del medio salen de la más cercana. Como en uno de verdad, cada nota arranca apenas alta y baja: se afinó por el cuerpo de la nota, no por el ataque.
- **El bajo de sintetizador** (`playSynthBass()`) son tres osciladores con un filtro que se abre en cada golpe. Arranca un instante antes, para que el golpe de la onda caiga con el bombo.
- **El Hammond y el sinte los fabrica la app.** El órgano suma nueve sonidos por tecla, como los registros de verdad, y pasa por un parlante Leslie que gira lento, rápido o acelerando.
- **Hay pocas grabaciones en la app:** el hi-hat abierto, el golpe de aro y, en el jazz, dos golpes de ride y el hi-hat pisado. Son MP3 de menos de un segundo, adentro de `index.html`. Son de [Virtuosity Drums](https://github.com/sfzinstruments/virtuosity_drums), de uso libre (CC0). El hi-hat fabricado por código sonaba a campana. Los eligió Imanol: el hi-hat entre cuatro, el aro entre tres y el ride entre tres. El hi-hat abierto se corta justo donde cierra, a cualquier velocidad.
- **La mano izquierda de las etapas 15 y 16** es el mismo hi-hat y el mismo tambor, pasados por `makeLeftHand()`: un poco más graves, con menos brillo y unos 3 o 4 dB más suaves. La derecha es el sonido de siempre. Imanol eligió esta versión entre dos.
- **El jazz tiene que sonar bien en un celular malo.** El primer ride era más abierto: en parlantes buenos sonaba hermoso, pero en el celular tapaba todo y el bombo no se escuchaba. Por eso el ride es seco (un flat ride) y al bombo y a los toms `addKnock()` les suma un golpe de medios, porque un parlante chico no da graves. **No volver a un ride con mucha cola.**
- **Ese golpe de medios en el bombo es solo para el jazz.** En la cumbia, por parlantes buenos, el bombo parecía un tom: ahí va el de siempre, el de las etapas y el reggae.
- **El crash de la cumbia es corto** cuando va en todas las «y» (`makeShort()`): con la cola entera taparía lo demás.
- **El crash de Acentos y de Paradiddle, en los platos, es otro** (`makeAccentCrash()`). Usaban el corto de la cumbia, y como ahí siempre cae con el bombo, en la 2ª y la 4ª semicorchea parecía un tambor. Es el crash entero con el golpe del palo al principio y, abajo, el ride grabado, más grave. Lo eligió Imanol de oído, entre dos. **No volver al corto con bombo.**
- **La campana del ride de los ritmos latinos** es otra grabación de Virtuosity Drums (CC0), recortada a 0,7 s y con 6 dB menos de agudos, para que no aturda. Suena al volumen del ride del jazz. Los volúmenes de los ritmos latinos son los del audio que aprobó Imanol, con el bombo de siempre, sin el golpe de medios.
- **El tom 2 de los fills** se fabrica por código, como los otros toms: un poco más grave que el tom 1 y con el golpe de medios de `addKnock()`. Suena al volumen de los toms de los estilos.
- **En los fills cada columna dice cuánto dura** (`dur`): así el secuenciador mezcla un compás de base en corcheas con uno de fill en semicorcheas sin correrse. En los seisillos, una columna del fill dura 2/3 de semicorchea. En lo demás `dur` no está y todas las columnas duran lo mismo, como siempre.
- **El flam** son dos golpes: la otra mano toca más suave 30 milésimas antes, y el golpe queda en su lugar. La distancia la eligió Imanol de oído, entre tres (18, 30 y 46): ni más junto ni más abierto. El primero se apaga cuando cae el segundo, para que no se sumen. **No cambiarla.**
- **En el módulo «Fuerte y suave» de Bombo,** el suave suena a un tercio del fuerte (`KICK_SOFT`, unos 10 dB menos). El fuerte es el volumen de siempre.
- **En Stickings y en Acentos, el golpe suave suena a un 27 % del acentuado** (unos 11 dB menos): la diferencia se tiene que escuchar en un celular. En Paradiddle los volúmenes están en `getParaPattern()`: en el 3, el ride y el crash van más fuertes que los toms, porque un celular casi no da el bombo que los acompaña.
- **En el flamenco, cada acento suena más que cualquier golpe de afuera del acento.** Antes el hi-hat solo sonaba unos 8 dB más bajo que el tambor, y el ritmo no se entendía. Los volúmenes están al final de `getFlamencoPattern()`. En la bulería rock, el 3 y el 7 los marca el bombo solo: en el parlante de un celular se escuchan poco.
- **Cada golpe arranca justo en una muestra de audio** (`playBuffer()` redondea el tiempo). Si cae entre dos, Chrome lo suaviza y algunos golpes de hi-hat y de ride salen apagados.
- El tempo lo marca el reloj del audio, no el de la pantalla: cada 25 ms se programan los golpes de los próximos 160 ms (con menos, un celular lento atrasa los ritmos más cargados). Por eso es exacto aunque el celular esté lento. **No reemplazarlo por `setTimeout` por golpe.**
- La pantalla sigue al audio con una cola (`visualQueue`) y `requestAnimationFrame`.
- **Para volver al principio del compás sin parar, usar `restartBar()`** y no `state.stepPointer = 0` solo: el pulso tiene que arrancar de nuevo con el compás. Si no, al tocar otro compás de una secuencia, el clic del metrónomo queda a contratiempo.
- **El metrónomo usa el mismo reloj que el ritmo.** Mientras suena el ritmo, el clic sale de las columnas donde empieza un pulso (`markBeat()`), así nunca se separan, ni con fills, seisillos, tresillos o 6/8. Cada pulso deja anotado cuándo cae el siguiente (`metroNextBeat`): si se pausa el ritmo, el metrónomo sigue desde ahí sin cortes. Si el ritmo arranca con el metrónomo andando, queda esperando (`rhythmWaiting`) hasta el próximo 1. Los clics van en su propia lista (`scheduledClicks`): al pausar el ritmo se cancelan sus golpes, no los clics.
- El audio se activa dentro de un toque del usuario, porque iPhone lo exige. Si el sistema lo corta (una llamada, el bloqueo), el botón vuelve a «Reproducir».

## 10. Diseño

| Elemento | Color |
|---|---|
| Fondo | `#0b0e14`, con tarjetas `#131924` |
| Hi-Hat y Ride | `#fbbf24` |
| Crash | `#fde047` |
| Tambor y aro | `#38bdf8` |
| Bombo | `#fb7185` |
| Chancha | `#34d399` |
| Tom (tom 1 en los fills) | `#a3e635` |
| Tom 2 | `#4ade80` |
| Hi-hat pisado | `#a78bfa` |
| Metrónomo prendido | `#4f46e5`, con los puntitos y el pulso del dibujo en `#facc15` |
| Mano derecha (Técnica) | `#fb923c` |
| Mano izquierda (Técnica) | `#38bdf8` |
| Bombo (Técnica) | `#fb7185`, el de siempre |
| «Fraseo lineal» | `#c7d2fe`, con el fondo violeta muy suave |
| Cronómetro andando | `#047857` |
| Borde del botón de las etapas | De `#facc15` a `#38bdf8` y `#fb7185`: los colores del hi-hat, el tambor y el bombo |

- **El único botón amarillo es Reproducir**, y siempre tiene que quedar a la vista sin deslizar. **El Metrónomo va al lado, del mismo alto:** oscuro cuando está apagado y violeta cuando suena (no blanco: Reproducir se pone blanco cuando dice «Pausar»).
- **Lo blanco es para moverse:** «Menú» y las flechas de anterior y siguiente. Las flechas van pegadas al número del ritmo, lejos de ✓ y Compartir, para que se entienda qué cambian.
- Cada instrumento tiene su color y su dibujo, iguales en toda la app.
- **Las etapas van en un menú,** no en una fila de botones: un solo botón, igual en el celular y en la computadora. **Es lo más grande de arriba,** porque es el índice de todo: 74 px de alto (60 con el celular acostado), con el borde de colores y un brillo suave. Arriba, chica, la etapa; abajo, grande, su nombre, que si es largo pasa a un segundo renglón en vez de cortarse; a la derecha, «Menú» en blanco. Debajo, la barra de los ritmos va sin fondo, más liviana, para que el menú se note primero; ahí lo único que resalta son las dos flechas. La lista va en dos columnas, y en tres con el celular acostado, para que entre casi sin deslizar.
- **En la computadora con pantalla grande, la app ocupa todo el ancho** (hasta 1800 px, para que en un monitor enorme no quede estirada) y el dibujo llena el alto. Lo pidió Imanol, que usa la notebook con un monitor al lado: antes quedaba como un recuadro en el medio.
- **Lo que se está tocando es lo más grande después del menú:** el nombre del ritmo, como título arriba del dibujo (20 px en el celular, 27 en la computadora; 17 o 18 cuando hay poco alto). «Ritmo 4 de 14» y la referencia van chicos: son datos de apoyo. Lo pidió Imanol: antes el nombre era lo más chico de la pantalla.
- **El ícono es el logo en colores:** el palillo en amarillo, la eme en celeste y la ge en rosa, sobre el fondo oscuro. Son los colores del hi-hat, el tambor y el bombo, en el mismo orden que en la partitura. El logo de adentro de la app, el de la hoja impresa y el de WhatsApp siguen de un solo color.
- **Si algún día se cambia el ícono, usar nombres de archivo nuevos** y ponerlos en `index.html` y en `app.webmanifest`: con el mismo nombre, el navegador puede no enterarse.
- Los avisos salen en el cartelito de abajo (`showToast`), nunca con `alert()`.
- **El verde de aprendido (`#10b981`) se usa solo para lo que ya está aprendido.** Un botón sin apretar no lleva verde. El cronómetro andando usa otro verde, más oscuro.
- **La campana del ride** es el ride con la campana pintada entera, del color del platillo. **El tambor suave** es el tambor más chico y entre paréntesis. En celulares muy angostos, si la leyenda tiene muchos nombres, los ritmos latinos y el folklore la muestran sin el puntito de color: los nombres ya van en su color. **El acento de la zamba** es un «>» blanco debajo del bombo, con su propio lugar para que no toque el marco. **En los fills,** la parte del fill va con el fondo de la columna más claro, y el tom 2 es un tom colgado, un poco más grande que el tom 1. **El 6 del seisillo** va chico, arriba de la barra.

## 11. Recetas para los cambios más comunes

**Cambiar una frase de una clase.** En `ETAPA1_CLASSES`, el campo `phrase`. Lleva comillas tipográficas “ ”.

**Cambiar un tip.** En el HTML, dentro de `#tips-list`.

**Agregar un ritmo a las etapas 2 a 6.** Sumarlo a `RHYTHM_CATALOG` con un número nuevo, desde el 112, y poner ese número en la lista `rhythms` de su etapa. Ese ritmo aparece también en la Etapa 7. Ajustar los `blocks` de las etapas 5, 6 y 7, que tienen las cantidades escritas.

**Agregar un ostinato.** Una línea en `OSTINATOS` con un `id` nuevo en minúsculas, sin espacios ni guiones. Con eso ya aparece en la Etapa 7, en la 9 y en el creador. El pulso se escribe con 2 lugares (corcheas) o con 4 (semicorcheas).

**Agregar un bloque a la Etapa 10.** Un objeto más al final de `SNARE_BLOCKS`, con **8 ritmos exactos** (la app cuenta de a 8) y cumpliendo las reglas de la sección 4. `base` es el dibujo del menú y `note` es el nombre, si no es una base de bombo.

**Agregar una etapa.** El `id` va en minúsculas y no lleva el número: si entra en el medio, se corren `num` y `label` de las que siguen, y nada más. Hay que tocar `STAGES`, los valores iniciales en `state` (`stageRhythmIdx` y `stageSequences`), los links en `currentLinkHash` y `parseHashRoute`, la marca en `learnedKey`, la letra del id en `parseGroupId` si usa compases de 2 tiempos. En el menú aparece sola, porque la lista sale de `STAGES`. Si arranca un grupo nuevo, lleva `section` con el título. Si es ternaria, lleva `isTernary: true` y sus ritmos, `perBeat: 3`. Los ritmos con `perBeat` propio no se mezclan en secuencias con los de otra etapa. **No cargar una etapa en `STAGES` hasta que esté completa:** nadie tiene que poder entrar a algo vacío.

**Agregar un estilo.** Igual que una etapa, con `isStyle: true`, `label` con el nombre y sin `num` ni `sub`: con eso aparece en el menú sin número y sus ritmos ya pasan al creador, si son de 4 tiempos en corcheas, semicorcheas o tresillos. `section: 'Estilos'` lo lleva solo el primero, que es Reggae. Si es solo de hi-hat lleva `onlyHiHat: true`, y si es solo de ride, `onlyRide: true`. Si sus ritmos son de aro o tienen crash, mirar `getReggaeSteps()` antes de escribir otra función; si llevan toms o hi-hat pisado, `getJazzSteps()` o `getCumbiaSteps()`. Cada ritmo lleva un `tag` con su nombre y puede llevar una `note`, la referencia: unas 50 letras como máximo, para que entre en un renglón, y solo con datos comprobados. En el candombe la `note` es la fuente completa y llega a unas 90 letras: dos renglones en el celular, a pedido de Imanol. En el flamenco no hay `note`: va la explicación de `PALOS`. En el menú, el nombre sale solo del `tag`: si todos los ritmos lo tienen, van en tarjetas. Si cada ritmo trae su platillo, `ownCymbal: true`; si no lleva secuencias, `noSequence: true`. Para ritmos con campana del ride, tambor suave o velocidades propias, mirar `getLatinSteps()`; para ritmos en 6/8, con o sin semicorcheas, `getFolkSteps()`.

**Agregar un fill.** Sumarlo a `FILL_FIGURE_BARS` con un número libre (sección 7) y poner ese número en su figura de `FILL_FIGURES`, en la parte que le toca. Si no va por figura, en su bloque de `FILL_MORE`. Los bloques y los números de pantalla se arman solos. El `tag` se escribe «2 tiempos · qué es»: el menú separa la duración del resto. Los números que se ven en pantalla cambian, pero los links y los «aprendidos» no, porque van por el número interno. Si arranca en el 1, el código ya lo muestra al lado de un compás de base. Si usa un tambor nuevo, mirar la leyenda: más de 5 nombres no entran en el celular. Un seisillo nuevo va al final de `FILL_SEIS`, con `seis: true`, y en los `blocks` de la etapa `seisillos`.

**Agregar técnica.** Un ejercicio de palillos va al final de `TECH_STICKS` (los números internos salen de ese orden: no intercalar ni reordenar una vez publicado) y hay que correr los `blocks` de la etapa `palillos`. Uno de bombo va en su módulo de `TECH_KICK_MODULES`, en el lugar que le toca por dificultad, con un número interno libre: ahí el orden y el número son dos cosas distintas, y los `blocks` salen solos. Uno de bombo y tambor va al final de `TECH_MIX` (hasta el 1360), un sticking, al final de `TECH_STICKINGS` (hasta el 1370) y una frase, al final de `TECH_PHRASES` (hasta el 1390). A `TECH_LINEARS` no se le puede sumar: el número que sigue ya es de una frase; un grupo lineal nuevo necesita su propia lista desde un número libre. A `TECH_PARADIDDLES` tampoco: el 1394 ya es de Acentos. Un ejercicio de acentos va donde corresponda por dificultad en `TECH_ACCENTS`, con su número en el mismo lugar de `ACCENT_IDS` (quedan el 1399 y el 1400): ahí el orden y el número son dos cosas distintas. Una parte nueva es otra entrada en `STAGES`, con `isTech: true` y sin `section`, para que quede en el mismo grupo del menú. Con `isTech` ya vienen el cronómetro y la palabra «Ejercicio», y con `withClick`, el metrónomo que arranca solo.

**Usar una clase de Tailwind que no estaba.** Si no se regenera el bloque de estilos, la clase no hace nada:

```bash
npx tailwindcss@3.4.17 --content index.html --minify
```

Reemplazar todo el contenido de `<style id="tailwind">` por lo que devuelve. Si se trabaja en la copia de prueba, usar `--content ensayo.html`.

**Cambiar la imagen de WhatsApp.** Tiene que ser cuadrada, porque las apaisadas se ven pixeladas. Conviene subirla con un nombre nuevo y actualizar `og:image`, porque WhatsApp guarda la vieja un buen tiempo.

**Cambiar el código de la puerta.** Imanol dice el número nuevo. Abrir la app, escribir `PUERTA.sello('NNN')` en la consola del navegador, con el número en lugar de NNN, y poner lo que devuelve en `PUERTA.codigo`, en `index.html`. Nada más: a todos se lo vuelve a pedir la próxima vez que entran. **El número no va en el commit ni acá.** Subirlo recién cuando Imanol tenga el mensaje listo para mandar, así nadie queda afuera sin saberlo.

**Cambiar algo de «Musicalizar».** Para probar sin que lo vean los alumnos: copiar `musica.js` como `ensayo-musica.js`, cambiar ahí, y en `ensayo.html` llamar a ese archivo. Al pasarlo a la app, subirle el número a `musica.js?4` en `index.html`, y a `VERSION` si cambió algún sonido: si no, el navegador puede seguir usando el de antes. Una idea nueva es una línea más en `IDEAS`; `trim` es el volumen de su órgano y de su sinte, y hay que medirlo para que no salte al cambiar de idea.

## 12. Qué revisar antes de publicar

- Los ritmos nuevos, uno por uno contra el original aprobado: dibujo **y** sonido.
- Links viejos y nuevos, de ida y vuelta.
- Marcas de aprendido que ya existían.
- Pantallas de 320, 360, 390, 768, 1024, 1366 y 1920 px de ancho, más el celular acostado y la pantalla completa. Nada desborda y Reproducir queda a la vista.
- En la computadora con pantalla grande (1440, 1920 y un monitor con el navegador al 110 %), que el dibujo llene el alto sin que la página se pase. En las tablets de 1280 px o más (con pantalla táctil) tiene que verse igual que antes.
- La barra de los ritmos en las etapas 7, 9 y 10, que tienen selectores al lado: que entren las flechas, el número, «¿Te sale?» y Compartir, también cuando dice «Aprendido».
- Secuencias de 2, 3 y 4 compases, **armadas desde los menús** y no solo abriendo un link.
- Que nada importante quede escondido a un costado: en computadora no se ve que una fila se desliza.
- Velocidades extremas: 40 y 160 (220 en la salsa).
- En el folklore, que la cuenta de entrada diga 1 2 1 2 y que en el resto de la app siga diciendo 1 2 3 4.
- En los fills y los seisillos, que suene lo que se dibuja, con la mano izquierda donde va la I, y que al volver al 1 suene el crash.
- El metrónomo, en cada tipo de ritmo que se toque: que el clic caiga en el pulso, que el ritmo entre en el 1 y que al pausarlo el clic siga parejo.
- En el candombe, que suene lo que se dibuja y que las manos (D, I) sean las del libro.
- En el flamenco, que los acentos se vean y se escuchen, también donde el hi-hat está solo; que en el celular parado queden dos renglones alineados, y que la explicación abra y cierre.
- En la Etapa 8, que el hi-hat suene en las 16 semicorcheas; en la 14, que el hi-hat suene solo en los pulsos y que los tambores entre paréntesis suenen suaves; en la 16, que suene la mano que se ve y que el hi-hat falte donde hay tambor.
- En Técnica, que suene la mano que se ve, que las escaleras pasen de figura en el 1 y que el cronómetro no se pare al cambiar de ejercicio, al pausar ni con el metrónomo.
- En Técnica, la pantalla completa con el celular parado y acostado, sobre todo en las escaleras: arriba entran las flechas, el nombre, los números de los compases, el cronómetro y Salir, sin encimarse.
- En Stickings y Fraseos lineales, las dos figuras con las tres manos: que cada vuelta siga de un compás al otro sin cortes hasta volver al 1, que el acento se vea y se escuche, y que el metrónomo arranque con Reproducir, se vaya con la pausa y no vuelva si el alumno lo apagó.
- En Acentos, cada lugar del acento en el tambor, los toms y los platos: que suene lo que se dibuja, que las manos sean siempre D I D I y que la escalera pase por todos.
- En Paradiddle, los tres ejercicios en cada figura y en la escalera: que suene lo que se dibuja, que las manos sigan D I D D I D I I de un compás al otro, que la escalera suba y vuelva, y que Reproducir no se mueva al cambiar de figura.
- Que «Fraseo lineal» esté en todo lo lineal y solo ahí.
- La hoja impresa, si cambió algo del dibujo: un ritmo, secuencias de 2, 3 y 4 compases y el creador, guardadas como PDF. Siempre una sola página (el creador, hasta dos) y nada encimado.
- En el creador, armar un ritmo de 4 compases tocando, en el celular y en la computadora: poner, sacar, cambiar de ostinato, ponerle nombre, abrirlo de nuevo, cambiarlo y borrarlo.
- En «Musicalizar», con un ritmo en corcheas, uno en semicorcheas y uno en tresillos: que el bajo caiga con cada bombo, que cada parte entre en el 1, que «Sin batería» calle solo la batería, que nada sature con el volumen arriba de todo y que al cerrarla quede todo como estaba.
- En el celular (390 × 664 y 360 × 640), que Reproducir no tape el bombo en ninguna etapa.
- Con el ritmo y el metrónomo sonando, tocar otro compás de una secuencia: el clic tiene que seguir en el pulso.
- La puerta, en un navegador privado: un código equivocado, el bueno, cerrar y volver a abrir, y entrar con el link de un ejercicio.
- Que las etapas que no se tocaron se vean igual que antes.
- Si se puede, un iPhone de verdad: es donde más cambian el sonido y la pantalla completa.

El control automático de abajo cubre los datos, los 2.200 links, los tiempos, el metrónomo, el botón de las etapas, la pantalla grande de computadora, el nombre del ritmo, la técnica con su cronómetro, los grupos con sus acentos y su metrónomo, la aclaración «Fraseo lineal», los acentos y las explicaciones del flamenco, las pantallas principales, que cada hoja impresa salga en una sola página, que ninguna etapa del menú abra vacía, que el botón de aprendido marque y guarde, que la barra de los ritmos entre entera que cada nombre del menú sea el de su ritmo y que el creador traiga los ritmos, suene en su lugar, guarde y salga en una o dos hojas, que «Musicalizar» lleve el bajo con cada bombo y no deje rastros al cerrarla, que el metrónomo siga en su lugar al saltar de compás, que un link cierre el menú que estaba abierto que Reproducir no tape el bombo en el celular y que la puerta cierre, se acuerde del dispositivo y respete el link. Si se agregan ritmos, actualizar las cantidades que revisa.

<details>
<summary><b>Control automático</b> (guardarlo como <code>revisar.mjs</code> fuera del repositorio)</summary>

```js
// Uso:  npm i playwright && npx playwright install chromium && node revisar.mjs ensayo.html
import { chromium } from 'playwright';
import { pathToFileURL } from 'url';
import { readFileSync } from 'fs';
const URL_APP = pathToFileURL(process.argv[2] || 'index.html').href;
const navegador = await chromium.launch();
const fallas = [];
const [, SELLO] = readFileSync(process.argv[2] || 'index.html', 'utf8').match(/codigo: '(\w+)'/), [, GUARDADO] = readFileSync(process.argv[2] || 'index.html', 'utf8').match(/guardado: '(\w+)'/);
const entrar = contexto => contexto.addInitScript(([clave, sello]) => { try { localStorage.setItem(clave, sello); } catch (_) {} }, [GUARDADO, SELLO]);   // con la puerta ya abierta
const revisar = (nombre, ok, detalle = '') => { if (!ok) fallas.push(nombre + ' ' + detalle); };

async function abrir(ancho, alto, link) {
  const contexto = await navegador.newContext({ viewport: { width: ancho, height: alto } });
  await entrar(contexto);
  await contexto.addInitScript(() => {          // anota cada golpe que se programa
    window.golpes = [];
    const original = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (t) {
      if (this.buffer.length > 1) window.golpes.push({ t, dura: this.buffer === drumBuffers.rim ? 'aro' : Number(this.buffer.duration.toFixed(3)) });
      return original.apply(this, arguments);
    };
  });
  const pagina = await contexto.newPage();
  pagina.on('pageerror', e => fallas.push('error de JS en ' + link + ': ' + e.message));
  await pagina.goto(URL_APP + link);
  await pagina.waitForTimeout(100);
  return pagina;
}

// 1. Datos: cantidades, sin repetidos, reglas de las etapas 9 y 10, y todos los links de ida y vuelta
let p = await abrir(390, 664, '#c1');
const datos = await p.evaluate(() => {
  const mal = [];
  const cantidad = STAGES.map(s => (s.rhythms || []).length).join();
  if (cantidad !== '0,18,8,8,14,30,78,12,120,64,24,24,24,24,31,16,83,27,16,28,20,13,14,17,9,9,12,15,34,8,8,3,6,12') mal.push('cantidades ' + cantidad);
  const catalogo = Object.values(RHYTHM_CATALOG).map(r => JSON.stringify([r.isShuffle, r.isTwoHands, r.isSemiHat, r.isQuarterHat, r.perBeat, r.o, r.k, r.s, r.h, r.r, r.x, r.t, r.two, r.rd, r.bl, r.g, r.c, r.f, r.stick, r.ladder, r.kicks, r.isFoot, r.golpes, r.acentos, r.partes, r.nivel, r.lugares, r.compases, r.doce, r.fl, r.flams]));
  if (new Set(catalogo).size !== 565) mal.push('repetidos en el catálogo');   // dos pares de fills cambian solo la mano
  const cortos = ['etapa8', 'etapa9'].flatMap(id => getStageConfig(id).rhythms);
  if (new Set(cortos.map(getShortBar)).size !== 184) mal.push('repetidos en las etapas 9 y 10');
  cortos.forEach(id => {
    const compas = getShortBar(id);
    if (!/^[xT-]{8}$/.test(compas) || compas[4] !== 'T') mal.push(id + ' sin tambor en el 2');
    if (id[0] === 'b' && compas[0] !== 'x') mal.push(id + ' no arranca con bombo');
  });
  const links = ['c1', 'c1-bombo', 'c1-final', 'c2-m1', 'c3-anterior', 'c4-kick2-4t', 'c5-comb3', 'c6-malabar',
    'r44-ride-92bpm', 'seq=1-44-7', 'seq=213-206-210-224-92bpm', 'seq=307-308-312-319-ride', 'seq=408-409', 'seq=513-520-527-531', 'seq=1421-1432-1425-92bpm', 'seq=1441-1456', 'r1430-ride', 'r1453-60bpm', 'seq=1471-1494-1480-92bpm', 'r1480-ride', 'seq=620-601-601-601', 'seq=625-628-140bpm', 'seq=702-715', 'seq=702-713-716-717-116bpm', 'seq=803-803-803-812', 'seq=803-805-811-806-92bpm', 'r909-200bpm', 'r908-90bpm', 'r901-52bpm', 'r1014-60bpm', 'r1004-116bpm', 'r1120-92bpm', 'r1135-116bpm', 'r1145-116bpm', 'r1156-92bpm', 'r1174', 'r1511', 'r1556-92bpm', 'r1204-92bpm', 'r1208-116bpm', 'r1403-140bpm', 'r1409-85bpm', 'r1306-92bpm', 'r1312-52bpm', 'r1329-60bpm', 'r1335-60bpm', 'r1341', 'r1341-1y3-toms', 'r1342-escalera', 'r1343-platos-75bpm', 'r1344-1y4', 'r1344-escalera-platos-90bpm', 'r1347-toms', 'r1350', 'r1395-platos-90bpm', 'r1398-3-toms', 'r1398-escalera', 'r1355-60bpm', 'r1361-tresillos-izquierda', 'r1366-alternado-60bpm', 'r1374-tresillos', 'r1378-tresillos-alternado-92bpm', 'r1380-60bpm', 'r1391', 'r1391-tresillos', 'r1392-semis-75bpm', 'r1393-seisillos', 'r1393-escalera-60bpm', 'sil4-seq=1-44', 'bombo-seq=f5r3-f7r1', 'tambor-seq=b5r3-b7r1-160bpm',
    'crear-sil3-1200300010022021-ride-92bpm', 'crear-corcheas-1000200010002000-0000000000000000'];
  STAGES.filter(s => s.rhythms && !s.group && s.id !== 'etapa7').forEach(s => s.rhythms.forEach(r => links.push('r' + r)));
  OSTINATOS.forEach(o => getStageConfig('etapa7').rhythms.forEach(r => links.push(o.id + '-r' + r)));
  cortos.forEach(id => links.push((id[0] === 'f' ? 'bombo-' : 'tambor-') + id));
  OSTINATOS.forEach(o => getStageConfig('etapa8').rhythms.forEach(id => links.push(o.id + '-bombo-' + id)));
  links.push('sil4-bombo-seq=f5r3-f7r1-ride-92bpm', 'bombo-f5r3');   // sin ostinato adelante, vuelve a corcheas
  links.forEach(link => {
    history.replaceState(null, '', '#' + link);
    parseHashRoute();
    if (currentLinkHash() !== link) mal.push('link ' + link + ' abre ' + currentLinkHash());
  });
  ['seq=301-44', 'seq=44-301', 'seq=1421-1441', 'seq=1421-501', 'seq=1441-301', 'seq=1421-44', 'seq=1471-301', 'seq=1471-1441', 'semis-r1421', 'r1433', 'r1457', 'r1495', 'r1510', 'r1175', 'r1583', 'semis-r301', 'seq=301-401', 'seq=501-44', 'seq=401-501',
    'seq=601-1', 'seq=601-625', 'seq=601-621', 'seq=702-718', 'seq=702-625', 'seq=803-813', 'seq=803-601', 'seq=901-905', 'seq=910-911', 'seq=1001-1002', 'seq=1014-1015', 'seq=1101-1102', 'seq=1117-1101', 'seq=1511-1512', 'seq=1136-1137', 'seq=1201-1202', 'seq=1014-1201', 'seq=1401-1402', 'seq=1405-1406', 'seq=1301-1302', 'seq=1321-1322', 'seq=1341-1342', 'seq=1349-1350', 'seq=1397-1398', 'seq=1351-1352', 'seq=1361-1362', 'seq=1371-1372', 'seq=1379-1380', 'seq=1391-1392'].forEach(link => {   // lo que no se mezcla no abre, y los fills, los latinos, el folklore, el candombe, el flamenco y la técnica no tienen secuencias
    history.replaceState(null, '', '#' + link);
    parseHashRoute();
    if (state.stage !== 'etapa1') mal.push('mezcla ' + link);
  });
  return { mal, links: links.length };
});
revisar('datos', !datos.mal.length, datos.mal.slice(0, 5).join(' / '));

// 2. Tiempos: 4 golpes de cuenta y después cada golpe en su lugar exacto
const BOMBO = 0.36, TAMBOR = 0.22, TAMBOR_IZQUIERDA = 0.237, PALILLOS = 0.06;
for (const [link, bpm, lugares, bombo, tambor, izquierda = [], aro = []] of [
  ['#r44-160bpm', 160, 8, [0, 4], [2, 3, 6, 7]], ['#semis-r1', 70, 16, [0, 8], [4, 12]],
  ['#r209-92bpm', 92, 8, [0, 3, 4, 5], [2, 6, 7]],
  ['#r308-92bpm', 92, 12, [0, 5, 6, 11], [3, 9]], ['#r420-116bpm', 116, 12, [0, 6, 10], [1, 3, 9]],
  ['#r524-92bpm', 92, 16, [0, 3, 8, 10], [4, 12], [7, 9]], ['#r614-92bpm', 92, 16, [4, 12], [], [], [4, 9, 12]], ['#r628-140bpm', 140, 12, [0, 3, 6, 9], [], [], [6]],
  ['#r707-116bpm', 116, 12, [0, 3, 6, 9], [], [], [9]], ['#r712-116bpm', 116, 12, [], [0, 2, 3, 5, 6, 8, 9, 11]],
  ['#r802-92bpm', 92, 16, [0, 8], [4, 12]], ['#r808-92bpm', 92, 16, [4, 6, 12, 14], [], [], [0, 4, 8, 12]],
  ['#r910-92bpm', 92, 16, [0, 3, 4, 7, 8, 11, 12, 15], [0, 2, 4, 6, 8, 10, 12, 14], [1, 3, 5, 7, 9, 11, 13, 15]], ['#r914-92bpm', 92, 16, [3, 6, 11, 14], [2, 5, 7, 9, 10, 13, 15]],
  ['#r1001-92bpm', 92, 6, [2, 4], [3]], ['#r1011-92bpm', 92, 12, [2, 4, 8, 10], [7, 11]], ['#r1014-60bpm', 60, 12, [0, 3, 4, 8], [6]],
  ['#r1101-92bpm', 92, 16, [0, 8], [4, 12], [14]], ['#r1115-92bpm', 92, 32, [0, 8, 16, 20, 24, 28], [4, 12, 16, 18, 20, 22, 24, 26, 28, 30], [17, 19, 21, 23, 25, 27, 29, 31]],   // un fill corto y uno de base + fill (sin tom 1: dura lo mismo que el bombo)
  ['#r1540-92bpm', 92, 16, [0], [4, 8, 12], [11, 15]], ['#r1526-92bpm', 92, 32, [0, 8, 24, 25, 26, 27], [4, 12, 16, 20], [17, 21]],   // fills por figura: 2 tiempos en el tambor, y uno combinado
  ['#r1160-92bpm', 92, 32, [0, 8, 16, 19, 20, 21, 22, 23, 24, 27], [4, 12, 17, 25], [18, 26]],   // un fraseo lineal por los toms (el tom 1 dura lo mismo que el bombo)
  ['#r1139-92bpm', 92, 24, [0], [6, 12, 14, 16, 18, 20, 22], [13, 15, 17, 19, 21, 23]],   // un seisillo: se cuenta de a 6 por pulso
  ['#r1201-92bpm', 92, 16, [0, 3, 11, 12], [], [], [0, 3, 6, 10, 12]], ['#r1206-92bpm', 92, 16, [0, 3, 8, 11, 12], [1, 5, 9, 13]],   // candombe: la madera en el aro, y el chico con el tambor
  ['#r1402-92bpm', 92, 32, [0, 16, 22], [6, 24]], ['#r1407-92bpm', 92, 24, [0, 6, 14, 16, 19], [20], [], [3, 9, 12, 13]], ['#r1409-92bpm', 92, 24, [0, 4, 8, 14, 20], [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22], [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23]],   // flamenco: dos compases de 4, y 12 tiempos en 24 lugares
  ['#r1430-92bpm', 92, 16, [1, 3, 8, 10, 11], [2, 4, 7, 9, 12]],   // hi-hat y bombo en semis
  ['#r1480-92bpm', 92, 12, [1, 2, 4, 5, 6], [3, 9]], ['#r1494-92bpm', 92, 12, [0, 5, 8], [1, 2, 3, 4, 7, 9, 10, 11]],   // hi-hat en negras y tresillos
  ['#r1451-92bpm', 92, 12, [0, 6], [10], [3, 5, 9]], ['#r1456-92bpm', 92, 12, [0, 5, 6], [10], [3, 9, 11]],   // tresillos a dos manos: el 2 y el 4, con la izquierda
  ['#r1304-92bpm', 92, 16, [], [0, 1, 4, 5, 8, 9, 12, 13], [2, 3, 6, 7, 10, 11, 14, 15]],   // técnica: 2 y 2, cada mano con su sonido
  ['#r1329-92bpm', 92, 16, [0, 1, 4, 5, 8, 9, 12, 13], []], ['#r1331-92bpm', 92, 16, [0, 2, 4, 6, 8, 10, 12, 13, 14, 15], []],   // técnica de bombo: dobles, y corcheas con semis en el 4
  ['#r1340-92bpm', 92, 16, [0, 4, 5, 8, 9, 10, 12, 13, 14, 15], []], ['#r1557-92bpm', 92, 12, [0, 3, 6, 9, 10, 11], []], ['#r1568-92bpm', 92, 12, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], []],   // uno, dos, tres y cuatro; tresillo en el 4, y con acento
  ['#r1353-92bpm', 92, 16, [0, 4, 8, 12], [0, 2, 4, 6, 8, 10, 12, 14], [1, 3, 5, 7, 9, 11, 13, 15]], ['#r1380-92bpm', 92, 16, [4, 7, 12, 15], [0, 2, 5, 8, 10, 13], [1, 3, 6, 9, 11, 14]],   // bombo y tambor: la mano con el pie, y un fraseo lineal
  ['#crear-y-1200300010022021-116bpm', 116, 16, [0, 4, 8, 15], [1, 4, 11, 12, 14]],
  ['#bombo-f5r3-116bpm', 116, 8, [0, 1, 6], [4]], ['#semis-bombo-f5r3', 70, 8, [0, 1, 6], [4]], ['#tambor-b8r7-160bpm', 160, 8, [0, 2, 5, 7], [1, 3, 4, 6]]
]) {
  p = await abrir(390, 664, link);
  const porPulso = link.startsWith('#r1014') || link.startsWith('#r1139') ? 6 : lugares === 6 || lugares === 12 ? 3 : lugares === 8 && link.startsWith('#r') ? 2 : 4;   // el folklore va de a 3 por pulso, y la zamba y los seisillos, de a 6; los fills cuentan en semicorcheas (32 lugares: base + fill)
  await p.click('#btn-play');
  await p.waitForTimeout(60000 / bpm * (4 + lugares / porPulso * 2) + 300);
  const golpes = await p.evaluate(() => window.golpes);
  const cuenta = golpes.filter(g => g.dura === PALILLOS);
  const inicio = cuenta[0].t + 240 / bpm;
  const enLugar = (dura, esperado) => golpes.filter(g => g.dura === dura).length >= esperado.length * 2
    && golpes.filter(g => g.dura === dura).slice(0, esperado.length * 2).every((g, i) => Math.abs((g.t - inicio) * bpm * porPulso / 60
      - (Math.floor(i / esperado.length) * lugares + esperado[i % esperado.length])) < 0.001);
  revisar('tiempos ' + link, cuenta.length === 4 && enLugar(BOMBO, bombo) && enLugar(TAMBOR, tambor) && enLugar(TAMBOR_IZQUIERDA, izquierda) && enLugar('aro', aro));
  await p.context().close();   // si quedan sonando, cargan la máquina y los últimos se atrasan
}

// 3. Pantallas: sin scroll horizontal y con Reproducir siempre a la vista
for (const [ancho, alto] of [[320, 568], [360, 640], [390, 664], [768, 950], [1024, 700], [1366, 625], [1920, 945]]) {
  for (const link of ['#c1', '#c4-4t', '#r107', '#r209', '#r313', '#r414', '#r518', '#r1429', '#r1432', '#r1449', '#r1456', '#r1486', '#r1494', '#r621', '#r624', '#r707', '#r719', '#r805', '#r813', '#r903', '#r907', '#r909', '#r912', '#r913', '#r1004', '#r1009', '#r1011', '#r1014', '#r1101', '#r1114', '#r1120', '#r1155', '#r1511', '#r1538', '#r1550', '#r1132', '#r1141', '#r1150', '#r1160', '#r1161', '#r1162', '#r1201', '#r1204', '#r1208', '#r1403', '#r1405', '#r1408', '#r1409', '#r1303', '#r1312', '#r1328', '#r1335', '#r1340', '#r1562', '#r1563', '#r1568', '#r1341', '#r1343-platos', '#r1344-escalera-toms', '#r1349-toms', '#r1397-platos', '#r1398-escalera', '#r1355', '#r1358', '#r1361', '#r1365-alternado', '#r1374', '#r1378-alternado', '#r1382', '#r1391-seisillos', '#r1392-tresillos', '#r1393-tresillos', '#r1393-escalera', '#semis-r44', '#bombo-f15r8', '#dos-bombo-f15r8',
    '#tambor-b8r8', '#tambor-seq=b8r8-b7r8',
    '#crear-semis-1200300010022021-3333333333333333', '#crear-v2-4hkhshkhs4oso0osos4ryrzrkr040t0m0f0u-3cxhkhs3hkhshk3hshkhs3hkhshk-1-1~Con_nombre']) {
    p = await abrir(ancho, alto, link);
    const r = await p.evaluate(() => ({
      ancho: document.documentElement.scrollWidth <= innerWidth,
      boton: document.getElementById('btn-play').getBoundingClientRect().bottom <= innerHeight,
      etapa: state.stage
    }));
    revisar('pantalla ' + ancho + 'x' + alto + ' ' + link, r.ancho && r.boton && link.startsWith('#crear') === (r.etapa === 'crear'));
    await p.context().close();
  }
}

// 4. Hoja impresa: una sola página A4, con todos los golpes y sin nada afuera
for (const [link, golpes] of [['#r44', 14], ['#r209', 15], ['#r313', 21], ['#r414', 25], ['#r518', 17], ['#r1432', 27], ['#r1456', 14], ['#seq=1421-1432', 40], ['#r1486', 18], ['#r1494', 15], ['#seq=1471-1494', 24], ['#r621', 23], ['#r714', 12], ['#r719', 25], ['#r805', 16], ['#r813', 32], ['#r909', 22], ['#r912', 22], ['#r1009', 10], ['#r1011', 13], ['#r1014', 7], ['#r1101', 11], ['#r1120', 28], ['#r1156', 12], ['#r1511', 9], ['#r1526', 24], ['#r1550', 27], ['#r1160', 26], ['#r1161', 23], ['#r1162', 26], ['#r1141', 18], ['#r1148', 36], ['#r1204', 19], ['#r1208', 21], ['#r1404', 22], ['#r1408', 26], ['#r1409', 28], ['#r1303', 16], ['#r1311', 24], ['#r1312', 40], ['#r1328', 4], ['#r1331', 10], ['#r1335', 32], ['#r1340', 10], ['#r1558', 8], ['#r1562', 40], ['#r1563', 8], ['#r1567', 16], ['#r1569', 8], ['#r1341-escalera', 47], ['#r1343-platos', 79], ['#r1344-escalera-toms', 63], ['#r1345-platos', 40], ['#r1348-toms', 15], ['#r1349', 31], ['#r1397-platos', 24], ['#r1398-escalera-toms', 23], ['#r1358', 15], ['#r1361', 15], ['#r1365-alternado', 79], ['#r1378-alternado', 79], ['#r1382', 15], ['#r1391-escalera', 71], ['#r1392-tresillos', 23], ['#r1393-semis', 20], ['#r1393-escalera', 90], ['#seq=1-44-7', 0], ['#semis-r44', 22], ['#bombo-seq=f15r8-f7r6', 0], ['#tambor-b8r8', 0],
  ['#crear-corcheas-1002200110102002-1000201000102110', 0]]) {
  p = await abrir(1280, 720, link);
  const r = await p.evaluate(() => {
    preparePrintSheet();
    document.getElementById('print-sheet').style.cssText = 'display:block;position:fixed;inset:0;width:1124px;z-index:99';
    const hoja = document.querySelector('#print-sheet > svg');
    const borde = hoja.getBoundingClientRect();
    const afuera = [...hoja.children].filter(e => {
      const c = e.getBoundingClientRect();
      const aire = e.tagName === 'text' ? c.height * 0.17 : 0;   // la caja de un texto es más alta que la letra
      return c.left < borde.left - 2 || c.right > borde.right + 2 || c.top + aire < borde.top - 2 || c.bottom - aire > borde.bottom + 2;
    }).length;
    document.getElementById('print-sheet').style.cssText = '';
    return { afuera, dibujos: hoja.querySelectorAll(getStageConfig(state.stage).isTech ? ':scope > svg, :scope > circle' : ':scope > svg').length };   // en técnica, cada golpe es un círculo
  });
  const paginas = (await p.pdf({ preferCSSPageSize: true })).toString('latin1').match(/\/Type\s*\/Page\b/g).length;
  revisar('hoja ' + link, !r.afuera && paginas === 1 && r.dibujos > golpes, JSON.stringify({ ...r, paginas }));
  await p.context().close();
}

// 5. Menú de etapas: están todas y ninguna abre vacía
p = await abrir(390, 664, '');
const etapas = await p.evaluate(() => STAGES.map(st => {
  openStagesModal();
  const boton = [...document.querySelectorAll('#stages-list button')].find(b => b.getAttribute('aria-label') === (st.sub ? `${st.label}: ${st.sub}` : st.label));
  boton?.click();
  closeModal('modal-ostinatos');
  return !!boton && state.stage === st.id && document.querySelectorAll('#score-line .step-col').length > 0;
}));
revisar('menú de etapas', etapas.length === 34 && etapas.every(Boolean), etapas.join());
await p.context().close();

// 6. Aprendido: al apretarlo se pintan el botón y el recuadro, y la marca queda guardada
p = await abrir(390, 664, '#r805');
const antes = await p.evaluate(() => document.getElementById('score-card').classList.contains('is-learned'));
await p.click('#btn-toggle-learned');
const marca = await p.evaluate(() => ({
  boton: document.getElementById('btn-toggle-learned').classList.contains('is-on'),
  recuadro: document.getElementById('score-card').classList.contains('is-learned'),
  guardado: localStorage.getItem('imanol_garcia_learned_rhythms_v1')
}));
revisar('aprendido', !antes && marca.boton && marca.recuadro && marca.guardado === '[805]', JSON.stringify(marca));
await p.context().close();

// 7. Metrónomo: suena solo, el ritmo entra en el 1 sin palillos y, al pausar el ritmo, el clic sigue parejo
const CLIC = 0.09, PULSO = 60 / 92;
for (const link of ['#r1206-92bpm', '#r1139-92bpm', '#r1004-92bpm', '#r1409-92bpm', '#r1445-92bpm', '#r1494-92bpm']) {
  p = await abrir(390, 664, link);
  await p.click('#btn-metro');
  await p.waitForTimeout(1500);
  await p.click('#btn-play');
  await p.waitForTimeout(PULSO * 12000);
  await p.click('#btn-play');
  await p.waitForTimeout(PULSO * 5000);
  const golpes = await p.evaluate(() => window.golpes);
  const clics = golpes.filter(g => g.dura === CLIC).map(g => g.t);
  const ritmo = golpes.filter(g => g.dura !== CLIC);
  const parejo = clics.slice(1).every((t, i) => Math.abs(t - clics[i] - PULSO) < 0.001);
  const enUno = ritmo.length > 0 && Math.abs(Math.round((ritmo[0].t - clics[0]) / PULSO) - (ritmo[0].t - clics[0]) / PULSO) < 0.001;
  const sigue = clics.filter(t => t > Math.max(...ritmo.map(g => g.t)) + 0.1).length >= 4;
  revisar('metrónomo ' + link, parejo && enUno && sigue && !ritmo.some(g => g.dura === PALILLOS), JSON.stringify({ parejo, enUno, sigue }));
  await p.context().close();
}

// 8. Botón de las etapas: dice dónde se está, ningún nombre se corta en el celular más chico y «Menú» abre la lista
p = await abrir(320, 568, '#r44');
const nombres = await p.evaluate(() => STAGES.map(st => {
  openStagesModal();
  [...document.querySelectorAll('#stages-list button')].find(b => b.getAttribute('aria-label') === (st.sub ? `${st.label}: ${st.sub}` : st.label))?.click();
  closeModal('modal-ostinatos');
  const n = document.getElementById('stages-name');
  return state.stage === st.id && n.scrollHeight <= n.clientHeight + 1 && n.scrollWidth <= n.clientWidth + 1 && document.getElementById('stages-num').offsetHeight > 0;
}));
const menu = await p.evaluate(() => document.querySelector('.stages-menu').innerText.trim());
await p.click('.stages-menu');
const abre = await p.evaluate(() => document.getElementById('stages-list').offsetParent !== null);
revisar('botón de las etapas', nombres.every(Boolean) && menu === 'Menú' && abre, JSON.stringify({ nombres, menu, abre }));
await p.context().close();

// 9. Pantalla grande de computadora: todo el ancho, el dibujo llena el alto sin pasarse; en una pantalla más chica, como antes
for (const [ancho, alto] of [[1736, 909], [1920, 969], [1100, 800]]) {
  p = await abrir(ancho, alto, '#r44');
  const g = await p.evaluate(() => ({
    app: document.getElementById('app-shell').getBoundingClientRect().width,
    fila: document.getElementById('score-line').style.getPropertyValue('--lane'),
    pie: document.querySelector('#app-shell > footer').getBoundingClientRect().bottom,
    alto: innerHeight,
    deslizaAlCostado: document.documentElement.scrollWidth > innerWidth
  }));
  const ok = ancho >= 1280
    ? g.app === Math.min(ancho - 64, 1800) && parseFloat(g.fila) > 120 && g.pie <= g.alto && !g.deslizaAlCostado
    : g.app === ancho - 64 && g.fila === '' && !g.deslizaAlCostado;
  revisar('pantalla grande ' + ancho + 'x' + alto, ok, JSON.stringify(g));
  await p.context().close();
}

// 10. El nombre del ritmo: grande arriba del dibujo, no en la barra; sin nombre, sin título; Reproducir a la vista
for (const [link, nombre] of [['#r904', 'Bossa nova · clave 2-3'], ['#r1201', 'Madera y bombo'], ['#r1406', 'Bulería · rock con más bombo'], ['#r44', '']]) {
  p = await abrir(390, 664, link);
  const g = await p.evaluate(() => {
    const t = document.getElementById('rhythm-title');
    return { titulo: t.classList.contains('hidden') ? '' : t.textContent, barra: document.getElementById('nav-rhythm-sub').textContent,
      grande: parseFloat(getComputedStyle(t).fontSize), play: document.getElementById('btn-play').getBoundingClientRect().bottom, alto: innerHeight };
  });
  revisar('nombre del ritmo ' + link, g.titulo === nombre && g.barra === '' && (!nombre || g.grande >= 17) && g.play <= g.alto, JSON.stringify(g));
  await p.context().close();
}

// 11. Técnica: la escalera pasa de figura en su lugar, y el cronómetro no se para con nada y arranca de cero
p = await abrir(390, 664, '#r1312-116bpm');
await p.click('#btn-timer');
await p.click('#btn-play');
await p.waitForTimeout(60000 / 116 * 20 + 300);
const escalera = await p.evaluate(() => window.golpes);
const uno = escalera.filter(g => g.dura === PALILLOS)[0].t + 240 / 116;
const manos = escalera.filter(g => g.dura === TAMBOR || g.dura === TAMBOR_IZQUIERDA).slice(0, 40);
const lugaresEscalera = [1, 2, 3, 4].flatMap((n, compas) => Array.from({ length: 4 * n }, (_, i) => compas * 4 + i / n));
revisar('escalera de figuras', manos.length === 40 && manos.every((g, i) => Math.abs((g.t - uno) * 116 / 60 - lugaresEscalera[i]) < 0.001));
await p.click('#btn-play');
await p.click('#btn-prev-rhythm');
await p.click('#btn-metro');
const reloj = () => p.evaluate(() => ({ anda: document.getElementById('btn-timer').classList.contains('is-on'), dice: document.querySelector('#btn-timer .tm-digits').textContent, seVe: document.getElementById('btn-timer').offsetHeight > 0 }));
const andando = await reloj();
await p.click('#btn-timer');
const parado = await reloj();
await p.click('#btn-timer');
const deNuevo = await reloj();
revisar('cronómetro', andando.anda && andando.dice >= '0:10' && !parado.anda && parado.dice >= '0:10' && deNuevo.anda && deNuevo.dice === '0:00', JSON.stringify({ andando, parado, deNuevo }));
await p.context().close();
p = await abrir(390, 664, '#r44');
revisar('cronómetro solo en técnica', !(await reloj()).seVe);
await p.context().close();
for (const [ancho, alto] of [[320, 568], [390, 844], [667, 375], [844, 390], [768, 1024]]) {   // en pantalla completa, arriba no se encima nada
  for (const link of ['#r1305', '#r1312', '#r1328', '#r1335', '#r1340', '#r1562', '#r1563', '#r1569', '#r1341-escalera', '#r1344-escalera-platos', '#r1345-toms', '#r1397-toms', '#r1398-escalera', '#r1352', '#r1361', '#r1365-alternado', '#r1378-alternado', '#r1382', '#r1391-escalera', '#r1392-seisillos', '#r1393-tresillos']) {
    p = await abrir(ancho, alto, link);
    const g = await p.evaluate(() => {
      Element.prototype.requestFullscreen = undefined;
      if (!state.isFullscreen) document.getElementById('btn-fullscreen').click();
      const cajas = [...document.querySelectorAll('#fs-arrows, #fs-title, #fs-sub, #btn-fs-selector, #fs-seq-pills, #fs-group-ways, #btn-fs-timer, #btn-exit-fullscreen')].filter(e => e.offsetWidth).map(e => {
        const r = document.createRange();
        r.selectNodeContents(e);
        return e.tagName === 'P' ? r.getBoundingClientRect() : e.getBoundingClientRect();
      });
      const seTocan = cajas.some((a, i) => cajas.slice(i + 1).some(b => a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 2 && a.bottom > b.top + 2));
      return { completa: state.isFullscreen, cajas: cajas.length, seTocan, seSale: cajas.some(a => a.right > innerWidth + 1) };
    });
    revisar('barra de pantalla completa ' + ancho + 'x' + alto + ' ' + link, g.completa && g.cajas >= 5 && !g.seTocan && !g.seSale, JSON.stringify(g));
    await p.context().close();
  }
}

// 12. Grupos: la vuelta sigue de un compás al otro, el acento se ve, y el metrónomo arranca con Reproducir y se va con la pausa
for (const [link, vuelta, largo, porPulso, compases, acentos] of [['#r1365-alternado-116bpm', 'DIDIIIDIDD', 5, 4, 5, [0, 2]], ['#r1374-tresillos-izquierda-116bpm', 'IDIBB', 5, 3, 5, []]]) {
  p = await abrir(390, 844, link);
  const total = compases * 4 * porPulso;
  const visto = await p.evaluate(n => Array.from({ length: n }, (_, k) => {
    renderSequenceMeasureUI(k);
    return [...document.querySelectorAll('#score-line .tech-dot')].map(d => d.querySelector('span').textContent + (d.classList.contains('is-accent') ? '>' : ''));
  }).flat(), compases);
  const esperado = Array.from({ length: total }, (_, i) => vuelta[i % vuelta.length] + (acentos.includes(i % largo) ? '>' : ''));
  await p.click('#btn-play');
  await p.waitForTimeout(60000 / 116 * (8 + compases * 4) + 300);
  const golpes = await p.evaluate(() => window.golpes);
  const inicio = golpes.filter(g => g.dura === PALILLOS)[0].t + 240 / 116;
  const suena = golpes.filter(g => [BOMBO, TAMBOR, TAMBOR_IZQUIERDA].includes(g.dura)).slice(0, total + 4 * porPulso);
  const sinCortes = suena.length === total + 4 * porPulso && suena.every((g, i) => Math.abs((g.t - inicio) * 116 / 60 - i / porPulso) < 0.001
    && g.dura === { D: TAMBOR, I: TAMBOR_IZQUIERDA, B: BOMBO }[vuelta[i % total % vuelta.length]]);
  const clics = golpes.filter(g => g.dura === 0.09 && g.t > inicio - 0.001).slice(0, compases * 4);
  const parejo = clics.length === compases * 4 && clics.every((g, i) => Math.abs((g.t - inicio) * 116 / 60 - i) < 0.001);
  await p.click('#btn-play');
  const seFue = await p.evaluate(() => !state.metroOn && !state.isPlaying);
  await p.click('#btn-play');
  await p.click('#btn-metro');
  await p.click('#btn-play');
  await p.click('#btn-play');
  const noVuelve = await p.evaluate(() => state.isPlaying && !state.metroOn);
  revisar('grupo ' + link, visto.join() === esperado.join() && sinCortes && parejo && seFue && noVuelve, JSON.stringify({ visto: visto.join() === esperado.join(), sinCortes, parejo, seFue, noVuelve }));
  await p.context().close();
}

// 13. «Fraseo lineal»: en todo lo lineal de los fills y de Técnica, y solo ahí
p = await abrir(390, 844, '#c1');
const lineales = await p.evaluate(() => {
  const mal = [];
  let cuantos = 0;
  STAGES.filter(s => s.isTech || ['fills', 'mas-fills', 'seisillos'].includes(s.id)).forEach(s => s.rhythms.forEach((id, i) => {
    const pasos = [0, 1].flatMap(k => getRhythmPattern(id, k)?.steps || []);
    const parte = pasos.some(x => x.fill) ? pasos.filter(x => x.fill) : pasos;
    const manos = x => !!(x.snare || x.tom || x.drum || x.cymbal || x.crash);
    const esLineal = parte.some(manos) && parte.some(x => x.kick) && !parte.some(x => manos(x) && x.kick);
    state.stage = s.id;
    state.rhythmMode = 'single';
    state.stageRhythmIdx[s.id] = i;
    renderApp();
    if (!!document.querySelector('#rhythm-title .linear-tag') !== esLineal) mal.push(id);
    if (esLineal) cuantos += 1;
  }));
  return { mal, cuantos };
});
revisar('fraseo lineal', !lineales.mal.length && lineales.cuantos === 38, JSON.stringify(lineales));
await p.context().close();

// 14. La barra de los ritmos: entra entera, y en la computadora con «Anterior», «Siguiente» y «¿Te sale?» en todas las etapas
for (const [ancho, alto] of [[320, 568], [390, 844], [820, 1180], [1280, 720], [1440, 900], [1920, 1080]]) {
  for (const link of ['#c4', '#r18', '#sil4-r107', '#sil4-bombo-f15r8', '#tambor-b8r8', '#r1536', '#r1312']) {
    p = await abrir(ancho, alto, link);
    const barra = await p.evaluate(() => {
      const seVe = e => !!e && e.offsetParent !== null && getComputedStyle(e).display !== 'none';
      const caja = [document.getElementById('nav-etapa1'), document.getElementById('bar-r-single')].find(seVe);
      const borde = caja.getBoundingClientRect();
      return {
        entra: [...caja.querySelectorAll('button')].filter(seVe).every(b => { const r = b.getBoundingClientRect(); return r.left > borde.left && r.right < borde.right && b.scrollWidth <= b.clientWidth + 1; }),
        palabras: seVe(caja.querySelector('.step-word')),
        teSale: caja.id === 'nav-etapa1' || seVe(caja.querySelector('.learned-text'))
      };
    });
    const esCompu = ancho >= 1280;
    revisar('barra de ritmos', barra.entra && (!esCompu || barra.teSale) && (ancho < 1440 || barra.palabras), link + ' en ' + ancho + ' ' + JSON.stringify(barra));
    await p.context().close();
  }
}

// 15. Flamenco: lo que cae en un acento suena más fuerte que lo demás (el hi-hat, con su signo), y la explicación abre, con su fuente, y cierra
p = await abrir(390, 844, '#r1401');
const flamenco = await p.evaluate(() => {
  const mal = [];
  getStageConfig('flamenco').rhythms.forEach((id, i) => {
    state.stageRhythmIdx.flamenco = i;
    renderApp();
    const pasos = getRhythmPattern(id).steps;
    const columnas = [...document.querySelectorAll('#score-line .step-col')];
    const fuerza = (campo, compas, toca) => pasos.filter(s => toca(s) && s.compas === compas).map(s => s.volume[campo]);
    for (const [campo, toca] of [['hat', s => s.cymbal && !s.open], ['open', s => s.open], ['left', s => s.snare], ['kick', s => s.kick]]) {
      if (Math.min(...fuerza(campo, true, toca)) <= Math.max(...fuerza(campo, false, toca)) * 1.2) mal.push(id + ' ' + campo);
    }
    if (columnas.some((c, k) => !!c.querySelector('.is-compas') !== pasos[k].compas || !!c.querySelector('.hat-accent') !== !!(pasos[k].cymbal && pasos[k].compas))) mal.push(id + ' dibujo');
    const mitad = columnas.length / 2;
    if (columnas.slice(0, mitad).some((c, k) => Math.abs(c.getBoundingClientRect().left - columnas[k + mitad].getBoundingClientRect().left) > 1)) mal.push(id + ' renglones');
    document.querySelector('#rhythm-note .palo-note').click();
    const ventana = document.getElementById('modal-palo');
    if (ventana.classList.contains('hidden') || !ventana.textContent.includes(RHYTHM_CATALOG[id].fuente) || !!ventana.querySelector('.palo-clock') !== !!RHYTHM_CATALOG[id].doce) mal.push(id + ' explicación');
    ventana.querySelector('[data-close-modal]').click();
    if (!ventana.classList.contains('hidden')) mal.push(id + ' no cierra');
  });
  return mal;
});
revisar('flamenco', !flamenco.length, flamenco.join());
await p.context().close();

// 16. El número de cada etapa, y que un link de antes abra su etapa con el número de ahora
p = await abrir(390, 844, '#c1');
const numeros = await p.evaluate(() => {
  const conNumero = STAGES.filter(s => s.num);
  const abre = (link, numero, nombre) => {
    history.replaceState(null, '', '#' + link);
    parseHashRoute();
    renderApp();
    const st = getStageConfig(state.stage);
    return st.num === numero && st.sub === nombre && st.label === 'Etapa ' + numero && currentLinkHash() === link;
  };
  return conNumero.length === 16 && conNumero.every((s, i) => s.num === i + 1 && s.label === 'Etapa ' + (i + 1))
    && abre('bombo-f5r3', 9, 'Bombo en semis') && abre('tambor-b5r3', 10, 'Tambor en semis') && abre('r205', 11, 'Open / close') && abre('r308', 12, 'Tresillos')
    && abre('r408', 13, 'Shuffle') && abre('r527', 15, 'Ostinato a dos manos') && abre('r1421', 8, 'Hi-hat y bombo en semis') && abre('r1441', 16, 'Tresillos a dos manos') && abre('r1471', 14, 'Hi-hat en negras y tresillos');
});
revisar('números de las etapas', numeros);
// La 14: el hi-hat, solo en los pulsos; el «3» y los silencios, solo donde abajo pasa algo; y cada tambor suave es un tambor
revisar('hi-hat en negras', await p.evaluate(() => getStageConfig('negras-tresillos').rhythms.every(id => {
  const steps = getRhythmPattern(id).steps;
  return steps.length === 12 && steps.every((s, i) => {
    const lleno = [1, 2].some(j => steps[i - i % 3 + j].isStrong);
    return s.cymbal === (i % 3 === 0) && (!s.ghost || s.snare) && s.isTripletMid === (i % 3 === 1 && lleno)
      && !!(s.kickRest || s.snareRest) === (i % 3 > 0 && lleno && !s.isStrong);
  });
})));
await p.context().close();

// 17. Fills por figura: cada una sola, en 1, 2 y 4 tiempos; después por la batería, y combinada solo con figuras ya vistas
p = await abrir(390, 844, '#r1511');
const figuras = await p.evaluate(() => {
  const mal = [];
  const st = getStageConfig('fills');
  const pulsos = id => {
    const r = RHYTHM_CATALOG[id];
    const compas = Array.from({ length: 16 }, (_, i) => (['s', 't', 'm', 'c'].some(k => (r[k] || []).includes(i)) ? 'T' : '-')).join('');
    if ([...compas].some((c, i) => i >= r.desde && (c === 'T') !== (r.manos[i] !== '.'))) mal.push(id + ' manos');
    return compas.slice(r.desde).match(/.{4}/g);
  };
  st.blocks.forEach((figura, n) => {
    const [tambor, bateria, juntas] = figura.parts.map(([, ids]) => ids);
    tambor.forEach((id, i) => {
      if (pulsos(id).join() !== Array(2 ** i).fill(figura.shape).join() || ['t', 'm', 'c'].some(k => RHYTHM_CATALOG[id][k])) mal.push(id + ' en el tambor');
    });
    bateria.forEach(id => { if (pulsos(id).some(x => x !== figura.shape) || !['t', 'm', 'c'].some(k => RHYTHM_CATALOG[id][k])) mal.push(id + ' por la batería'); });
    const vistas = st.blocks.slice(0, n + 1).map(f => f.shape);
    juntas.forEach(id => { if (!pulsos(id).includes(figura.shape) || pulsos(id).some(x => !vistas.includes(x)) || new Set(pulsos(id)).size < 2) mal.push(id + ' combinada'); });
    [...tambor, ...bateria, ...juntas].forEach(id => { if (parseInt(RHYTHM_CATALOG[id].tag, 10) !== pulsos(id).length || pulsos(id).length === 3) mal.push(id + ' tiempos'); });
    state.stage = 'fills';
    state.stageRhythmIdx.fills = figura.startIdx;
    renderApp();
    openRhythmModal();
    if (document.querySelectorAll('.figure-card').length !== figura.endIdx - figura.startIdx + 1) mal.push(figura.label + ' en el menú');
    if (document.querySelector('#btn-selector .selector-label').textContent !== figura.label) mal.push(figura.label + ' en el botón');
    closeModal('modal-rhythms');
  });
  return { mal, cuantas: st.blocks.length };
});
revisar('fills por figura', !figuras.mal.length && figuras.cuantas === 10, JSON.stringify(figuras));

// 18. El menú de ritmos: lo que tiene nombre lo muestra, y cada tarjeta dice lo mismo que el título de ese ritmo
const enMenu = await p.evaluate(() => {
  const mal = [];
  let cuantas = 0;
  STAGES.filter(st => st.rhythms && !st.group && (!st.figures || st.figures.isModules)).forEach(st => {
    const conNombre = st.rhythms.every(id => RHYTHM_CATALOG[id].tag);
    (st.blocks || [{ label: '', startIdx: 0, endIdx: st.rhythms.length - 1 }]).forEach(solapa => {
      state.stage = st.id;
      state.rhythmMode = 'single';
      state.stageRhythmIdx[st.id] = solapa.startIdx;
      renderApp();
      openRhythmModal();
      const boton = [...document.querySelectorAll('#rhythm-block-tabs button')].find(b => b.textContent === solapa.label);
      if (boton) boton.click();
      const botones = [...document.querySelectorAll('#rhythm-grid-numbers button')];
      if (botones.length !== solapa.endIdx - solapa.startIdx + 1) mal.push(st.label + ' ' + solapa.label + ' cantidad');
      botones.forEach((b, i) => {
        const partes = RHYTHM_CATALOG[st.rhythms[solapa.startIdx + i]].tag?.toLowerCase().split(' · ');
        const dice = b.textContent.toLowerCase();
        if (!dice.startsWith(String((st.figures ? 0 : solapa.startIdx) + i + 1)))   // en Bombo, cada módulo cuenta desde el 1
          mal.push(st.label + ' número ' + (i + 1));
        if (!conNombre) return;
        cuantas++;
        // la familia puede faltar en la tarjeta solo si la dice la solapa
        if (partes.some((parte, n) => !dice.includes(parte) && (n || !solapa.label.toLowerCase().startsWith(parte)))) mal.push(st.label + ' ' + partes.join(' · '));
      });
      closeModal('modal-rhythms');
    });
  });
  return { mal, cuantas, folklore: getStageConfig('folklore').blocks.map(b => b.label).join() };
});
revisar('nombres en el menú', !enMenu.mal.length && enMenu.cuantas === 279 && enMenu.folklore === 'Chacarera,Zamba', JSON.stringify(enMenu));

// 19. Bombo: seis módulos, sin tresillos hasta después de las semicorcheas, y el suave bien más bajo que el fuerte
const modulos = await p.evaluate(() => {
  const mal = [];
  const st = getStageConfig('tecnica-bombo');
  const compases = id => {
    const r = RHYTHM_CATALOG[id];
    return Array.from({ length: (r.ladder || r.compases || [0]).length }, (_, i) => getTechKickPattern(id, i));
  };
  st.blocks.forEach((modulo, n) => {
    const ids = st.rhythms.slice(modulo.startIdx, modulo.endIdx + 1);
    const conTresillos = ids.map(id => compases(id).some(c => c.perBeat === 3));
    if (n < 3 && conTresillos.some(Boolean)) mal.push(modulo.label + ' con tresillos');
    if (conTresillos.lastIndexOf(false) > conTresillos.indexOf(true) && conTresillos.includes(true)) mal.push(modulo.label + ': tresillos antes de terminar');
    ids.forEach(id => compases(id).forEach(c => c.steps.filter(s => s.kick).forEach(s => {
      if (s.volume.kick !== (s.soft ? KICK_SOFT : 0.77) || (s.soft || s.accent) && modulo.label !== 'Fuerte y suave') mal.push(id + ' volumen');
    })));
    state.stage = st.id;
    state.stageRhythmIdx[st.id] = modulo.endIdx;
    renderApp();
    if (document.querySelector('#btn-selector .selector-label').textContent !== modulo.label) mal.push(modulo.label + ' en el botón');
    if (learnedKey(ids[0]) !== ids[0]) mal.push(modulo.label + ' marca');   // las marcas van por el número interno, no por el lugar
  });
  return { mal, orden: st.blocks.map(b => b.label).join() };
});
revisar('módulos de bombo', !modulos.mal.length && modulos.orden === 'Negras y corcheas,De a dos, tres y cuatro,Semicorcheas,Tresillos,Fuerte y suave,En la «y»', JSON.stringify(modulos));
await p.context().close();

// 20. Creador: traer cualquier ritmo, mezclar figuras, sonar en su lugar, nombrarlo, guardarlo e imprimirlo en una o dos hojas
p = await abrir(1366, 768, '#c1');
const creador = await p.evaluate(() => {
  const mal = [];
  let pasan = 0, no = 0;
  STAGES.filter(s => s.rhythms && !s.isTech).forEach(s => s.rhythms.forEach((id, i) => {
    state.stage = s.id;
    state.mode = 'single';
    state.stageRhythmIdx[s.id] = i;
    const { bars, notice } = getCreationFromScreen();
    if (/no pasa/.test(notice || '')) { no++; return; }
    pasan++;
    const codigo = getCreatorCode(bars);
    if (getCreatorCode(parseCreatorCode(codigo).bars) !== codigo) mal.push('código de ' + id);
  }));
  ['crear-v2-2ckh02hsh03hkh0hs4hko0h0hx', 'crear-v2-4rkr0brr04rgr0rzr02000k3cu0m0f-1-2hkh02hsh02hkh02hsh0-3-ride~Mi_ritmo', 'crear-y-1200300010022021', 'crear-corcheas-1002200110102002-1000201000102110-92bpm~Clase_del_martes'].forEach(link => {
    history.replaceState(null, '', '#' + link);
    parseHashRoute();
    if (state.stage !== 'crear') { mal.push(link + ' no abre'); return; }
    const ida = currentLinkHash();
    history.replaceState(null, '', '#' + ida);
    parseHashRoute();
    if (currentLinkHash() !== ida || ida.split('~')[1] !== link.split('~')[1]) mal.push(link + ' vuelve ' + currentLinkHash());
  });
  return { mal, pasan, no };
});
revisar('creador: datos', !creador.mal.length && creador.pasan === 706 && creador.no === 25, JSON.stringify(creador));
await p.context().close();

p = await abrir(1366, 768, '#crear-v2-2hkh02hsh02hkh04hs0s0k0s-3hkh0hk2hsh02hkh02hsh0-150bpm');   // corcheas, semicorcheas en el 4 y tresillos en el 1
await p.click('#btn-play');
await p.waitForTimeout(60000 / 150 * 12 + 300);
const suena = (await p.evaluate(() => window.golpes)).sort((a, b) => a.t - b.t);
const primero = suena.find(g => g.dura === BOMBO)?.t;
const donde = dura => suena.filter(g => g.dura === dura).map(g => Number(((g.t - primero) / 0.4).toFixed(2))).filter(t => t < 7.9).join();
revisar('creador: tiempos', donde(BOMBO) === '0,2,3.5,4,4.67,6' && donde(TAMBOR) === '1,3,3.25,3.75,5,7', donde(BOMBO) + ' / ' + donde(TAMBOR));
await p.context().close();

p = await abrir(1366, 768, '#r205');
await p.click('#btn-create');
const pasos = await p.evaluate(() => {
  const lista = () => loadCreations().map(e => e.name + '=' + e.code);
  const tocar = (fila, n) => document.querySelectorAll('.tap-cell[data-voice="' + fila + '"]')[n].click();
  const mal = [];
  if (document.querySelectorAll('#color-legend .tool-btn').length !== 12) mal.push('faltan opciones a la vista');
  tocar('kick', 1);
  nameCreation('Uno');
  const antes = getCreatorCode();
  loadCreatorCode(antes, { entry: loadCreations().find(e => e.name === 'Uno') });
  renderApp();
  tocar('snare', 1);
  if (!lista().includes('Uno=' + antes) || !isUnsaved()) mal.push('se pisó el que tenía nombre');
  document.getElementById('btn-save-creation').click();
  if (!lista().includes('Uno=' + getCreatorCode()) || isUnsaved()) mal.push('no guardó los cambios');
  undoCreation();
  if (getCreatorCode() !== antes) mal.push('no deshace');
  nameCreation('<img src=x>');
  if (document.querySelector('#creator-name img')) mal.push('el nombre se lee como código');
  return mal;
});
revisar('creador: guardar', !pasos.length, pasos.join(' / '));
await p.context().close();

for (const [link, hojas] of [['#crear-v2-2hkh02hsh02hkh02hsh0~Corto', 1], ['#crear-v2-4hkh0h0h04hsh0h0h04hkh0h0h04hsh0h0h0-1-1-4hkh0h0h04hsh0h0h040t0t0m0m40f0f0f0f~Largo', 2]]) {
  p = await abrir(1280, 720, link);
  const titulos = await p.evaluate(() => { preparePrintSheet(); return [...document.querySelectorAll('#print-sheet > svg')].map(hoja => hoja.querySelector('text').textContent); });
  const paginas = (await p.pdf({ preferCSSPageSize: true })).toString('latin1').match(/\/Type\s*\/Page\b/g).length;
  revisar('creador: hoja ' + link, paginas === hojas && titulos.length === hojas && titulos.every((t, i) => t === link.split('~')[1] + (hojas > 1 ? ' · ' + (i + 1) + ' de 2' : '')), paginas + ' ' + titulos);
  await p.context().close();
}

// 21. «Musicalizar»: el bajo con cada bombo y en el mismo instante, «Sin batería», y al cerrarla todo queda como estaba. Y sin su archivo, la app anda igual
p = await abrir(1366, 768, '#r44');
revisar('musicalizar: solo en el creador', await p.evaluate(() => typeof MUSICA === 'object' && !document.getElementById('btn-musica')));
await p.context().close();

p = await abrir(1366, 768, '#crear-v2-2hkhk2hsh02hkhk2hsh0-150bpm');
const comoEsta = () => p.evaluate(() => elScoreLine.style.getPropertyValue('--lane') + ' ' + document.documentElement.scrollHeight);
const cerrada = await comoEsta();
await p.click('#btn-musica');
await p.waitForFunction(() => MUSICA.music.live.bajo, null, { timeout: 20000 });
await p.evaluate(() => { window.golpes.length = 0; });
await p.waitForTimeout(3300);
const junto = await p.evaluate(() => {
  const bombos = window.golpes.filter(g => g.dura === 0.36).map(g => g.t), bajos = window.golpes.filter(g => g.dura > 3).map(g => g.t);
  return { bombos: bombos.length, bajos: bajos.length, lejos: bombos.filter(t => !bajos.some(b => Math.abs(b - t) < 0.001)).length };
});
revisar('musicalizar: el bajo con el bombo', junto.bombos > 7 && Math.abs(junto.bombos - junto.bajos) < 2 && junto.lejos === 0, JSON.stringify(junto));
const bajos = [];
for (const [id, grabado] of [['contrabajo', true], ['sintetizador', false], ['pua', true]]) {
  await p.click('#mz-bass [data-val="' + id + '"]');
  await p.waitForFunction(cual => MUSICA.music.bass === cual, id, { timeout: 20000 });
  await p.waitForTimeout(300);
  await p.evaluate(() => { window.golpes.length = 0; });
  await p.waitForTimeout(1700);
  const [bombos, notas] = await p.evaluate(() => [window.golpes.filter(g => g.dura === 0.36).length, window.golpes.filter(g => g.dura > 2).length]);
  if (bombos < 3 || (grabado ? Math.abs(notas - bombos) > 1 : notas > 0)) bajos.push(id + ' ' + bombos + '/' + notas);
}
revisar('musicalizar: los tres bajos', !bajos.length, bajos.join());
await p.click('#mz-drums [data-val="yo"]');
await p.waitForTimeout(300);
await p.evaluate(() => { window.golpes.length = 0; });
await p.waitForTimeout(1600);
const sin = await p.evaluate(() => [window.golpes.filter(g => g.dura === 0.36 || g.dura === 0.22).length, window.golpes.filter(g => g.dura > 3).length]);
revisar('musicalizar: sin batería', sin[0] === 0 && sin[1] > 2, sin.join());
await p.click('#btn-play');
await p.click('#btn-musica');
await p.waitForTimeout(200);
revisar('musicalizar: al cerrarla', await comoEsta() === cerrada && await p.evaluate(() => !document.getElementById('mz')), cerrada + ' / ' + await comoEsta());
const reglas = await p.evaluate(() => {
  const mal = [], ritmos = new Set(), { music, IDEAS } = MUSICA;
  STAGES.filter(s => s.rhythms && !s.isTech).forEach(s => s.rhythms.forEach((id, i) => {
    state.stage = s.id;
    state.rhythmMode = 'single';
    state.stageRhythmIdx[s.id] = i;
    ritmos.add(getCreatorCode(getCreationFromScreen().bars));
  }));
  state.stage = 'crear';
  [...ritmos].forEach((codigo, n) => {
    state.creator.bars = parseCreatorCode(codigo).bars;
    IDEAS.forEach((_, idea) => ['minor', 'major'].forEach(modo => {
      Object.assign(music, { idea, mode: modo, pc: (n + idea) % 12 });
      MUSICA.getTurn().forEach((acorde, vuelta) => {
        const bombos = MUSICA.readPlaces(vuelta % state.creator.bars.length).filter(x => x.kick).map(x => x.i).join();
        const bajo = MUSICA.getBass(vuelta);
        if (bajo.map(x => x.i).join() !== bombos || bajo.some(x => x.midi < 28 || x.midi > 52)) mal.push(codigo + ' idea ' + (idea + 1));
      });
    }));
  });
  return { mal: mal.slice(0, 3), ritmos: ritmos.size };
});
revisar('musicalizar: una nota por bombo', !reglas.mal.length && reglas.ritmos > 600, JSON.stringify(reglas));
await p.context().close();

const sinMusica = await navegador.newContext({ viewport: { width: 1366, height: 768 } });
await entrar(sinMusica);
await sinMusica.route('**/*musica.js*', pedido => pedido.abort());
p = await sinMusica.newPage();
p.on('pageerror', e => fallas.push('error de JS sin musica.js: ' + e.message));
await p.goto(URL_APP + '#crear-v2-2hkh02hsh02hkh02hsh0');
await p.waitForTimeout(200);
revisar('musicalizar: sin su archivo', await p.evaluate(() => { renderApp(); return !document.getElementById('btn-musica') && document.querySelectorAll('.tap-cell').length === 24; }));
await sinMusica.close();

// 22. El flam: la notita, su mano y su sonido, solo donde va; en el creador se pone, se cambia y se saca, y el link lo lleva
p = await abrir(390, 844, '#r1577');
const flam = await p.evaluate(async () => {
  const mal = [];
  STAGES.filter(s => s.rhythms && !s.group && s.id !== 'etapa7').forEach(s => s.rhythms.forEach(id => {
    history.replaceState(null, '', '#r' + id);
    parseHashRoute();
    const hay = document.querySelectorAll('#score-line .flam-note, #score-line .tech-flam').length;
    const va = getActivePattern().steps.filter(x => x.flam).length;
    if (hay !== va || (va > 0) !== (id >= 1571 && id <= 1582)) mal.push('r' + id + ' ' + hay + '/' + va);
    if (va && !/M19 45V6/.test(buildPrintSheet())) mal.push('hoja r' + id);
  }));
  TECH_FLAMS.forEach((ex, i) => getTechPattern(1571 + i).steps.forEach((x, j) => {
    if (x.hand !== ex.stick[j % ex.stick.length] || x.flam !== ex.flams.includes(j % ex.stick.length)) mal.push('mano ' + (1571 + i));
  }));
  history.replaceState(null, '', '#crear-v2-2hkh02hsh02hkh02h0h0');
  parseHashRoute();
  const tocar = n => document.querySelectorAll('.tap-cell[data-voice="snare"]')[n].click();
  const poner = (letra, n) => { chooseCreatorHit('drum', letra); tocar(n); return getCreatorCode(); };
  const pasos = [poner('a', 0), poner('t', 6), poner('a', 6), poner('a', 6), poner('s', 0)].join(' ');
  if (pasos !== 'v2-2hlh02hsh02hkh02h0h0 v2-2hlh02hsh02hkh02hth0 v2-2hlh02hsh02hkh02heh0 v2-2hlh02hsh02hkh02h0h0 v2-2hxh02hsh02hkh02h0h0') mal.push('creador ' + pasos);
  return mal;
});
revisar('flam', !flam.length, flam.slice(0, 5).join(' / '));
await p.context().close();

p = await abrir(1366, 768, '#crear-v2-2hkh02hah02hkh02hoh0-150bpm');
await p.click('#btn-play');
await p.waitForTimeout(3600);
const pegado = await p.evaluate(() => {
  const g = window.golpes, bombo = g.find(x => x.dura === 0.36).t;
  return [0.4, 1.2].map(t => g.filter(x => x.t > bombo + t - 0.06 && x.t < bombo + t + 0.06).map(x => Math.round((x.t - bombo - t) * 1000)).sort((a, b) => a - b).join());
});
revisar('flam: la notita, 30 milésimas antes', pegado.every(x => x === '-30,0,0'), pegado.join(' | '));
await p.context().close();

// 23. Saltar de compás sonando deja el clic en su lugar; un link que llega con un menú abierto lo cierra; Musicalizar no se traba si cambia la figura; y Reproducir no tapa el bombo
for (const [link, boton] of [['#seq=1-44-7', '#seq-slots-row button:nth-child(2)'], ['#crear-v2-2hkh02hsh02hkh02hsh0-2hkhk2hsh02hkh02hsh0', '#seq-slots-row .bar-tile:nth-child(2) .bar-tile-name'], ['#r709', '#pair-row button:nth-of-type(2)'], ['#c4', '#e1-mode-controls button:nth-child(2)']]) {
  p = await abrir(1366, 768, link);
  await p.evaluate(() => {
    window.toques = [];
    window.clics = [];
    const toque = triggerStepSound, clic = playClick;
    triggerStepSound = (paso, t) => { if (state.stepPointer === 0) toques.push(t); return toque(paso, t); };
    playClick = (agudo, t) => { clics.push(t); return clic(agudo, t); };
  });
  await p.click('#btn-metro');
  await p.click('#btn-play');
  await p.waitForTimeout(5000);
  await p.waitForFunction(() => state.rhythmBeatPos % 1 > 0.2);   // en el medio de un pulso
  const antes = await p.evaluate(() => audioCtx.currentTime);
  await p.click(boton);
  await p.waitForTimeout(3000);
  const lejos = await p.evaluate(antes => toques.filter(t => t > antes).map(t => Math.round(1000 * Math.min(...clics.map(c => Math.abs(c - t))))), antes);
  revisar('saltar de compás ' + link, lejos.length > 0 && lejos.every(ms => ms < 4), 'el clic queda a ' + lejos.join() + ' milésimas');
  await p.context().close();
}

p = await abrir(844, 390, '#r5');
const cerrados = await p.evaluate(async () => {
  document.getElementById('btn-open-rhythm-menu').click();
  const abierto = MODAL_IDS.some(id => !document.getElementById(id).classList.contains('hidden'));
  location.hash = '#crear-v2-2hkh02hsh02hkh02hsh0';
  await new Promise(ok => setTimeout(ok, 200));
  return abierto && state.stage === 'crear' && MODAL_IDS.every(id => document.getElementById(id).classList.contains('hidden'));
});
revisar('un link cierra el menú abierto', cerrados);
await p.context().close();

p = await abrir(1366, 768, '#crear-v2-4hkh0h0h04hsh0h0h04hkh0h0h04hsh0h0h0');
await p.click('#btn-musica');
await p.waitForFunction(() => document.querySelectorAll('#mz-strip .mz-cell').length === 16, null, { timeout: 20000 });
await p.click('#mz-strip .mz-cell:nth-child(15)');
const nota = await p.evaluate(() => {
  const eligiendo = !!MUSICA.music.picking;
  state.creator.bars = parseCreatorCode('v2-2hkh02hsh02hkh02hsh0').bars;
  renderApp();
  return eligiendo && !MUSICA.music.picking && document.querySelectorAll('#mz-strip .mz-cell').length === 8;
});
revisar('musicalizar: cambia la figura mientras se elige una nota', nota);
await p.context().close();

for (const [ancho, alto] of [[390, 664], [360, 640]]) {
  p = await abrir(ancho, alto, '#c4');
  const tapados = await p.evaluate(() => {
    const mal = [];
    const mirar = link => {
      history.replaceState(null, '', '#' + link);
      parseHashRoute();
      const abajo = Math.max(...[...document.querySelectorAll('#score-line .step-col:first-child .lane-row')].map(f => f.getBoundingClientRect().bottom));
      if (abajo > document.getElementById('controls-card').getBoundingClientRect().top + 1) mal.push(link);
    };
    ['c1', 'c2', 'c3', 'c4', 'c4-kick2-4t', 'c5', 'sil4-r1', 'bombo-seq=f1r1-f1r2-f1r3'].forEach(mirar);
    STAGES.filter(s => s.rhythms && !s.group && s.id !== 'etapa7').forEach(s => s.rhythms.forEach(id => mirar((id[0] === 'f' ? 'bombo-' : id[0] === 'b' ? 'tambor-' : 'r') + id)));
    return mal;
  });
  revisar('Reproducir tapa el bombo a ' + ancho + ' x ' + alto, !tapados.length, tapados.length + ': ' + tapados.slice(0, 6).join());
  await p.context().close();
}

// 24. La puerta: cierra, no deja tocar la app, avisa si el código no es o si cambió, se acuerda del dispositivo y respeta el link
const conPuerta = await navegador.newContext({ viewport: { width: 390, height: 664 } });
p = await conPuerta.newPage();
p.on('pageerror', e => fallas.push('error de JS en la puerta: ' + e.message));
await p.goto(URL_APP + '#r44-ride-92bpm');
await p.waitForTimeout(300);
const bueno = await p.evaluate(() => Array.from({ length: 1000 }, (_, i) => String(i).padStart(3, '0')).filter(n => PUERTA.sello(n) === PUERTA.codigo));
revisar('puerta: un solo código', bueno.length === 1, bueno.length);
const marcarCodigo = async numero => { for (const n of numero) await p.click('#puerta [data-k="' + n + '"]'); };
const cerrada24 = () => p.evaluate(() => document.documentElement.classList.contains('is-locked') && !!document.getElementById('puerta') && getComputedStyle(document.getElementById('btn-play')).visibility === 'hidden');
revisar('puerta: arranca cerrada', await cerrada24());
await p.keyboard.press('Space');
await marcarCodigo(bueno[0] === '000' ? '111' : '000');
await p.waitForTimeout(700);
revisar('puerta: código equivocado', await cerrada24() && /no es/.test(await p.textContent('#puerta .p-aviso')) && await p.evaluate(() => !state.isPlaying));
await marcarCodigo(bueno[0] || '000');
await p.waitForTimeout(2600);
revisar('puerta: entra, y al ejercicio del link', await p.evaluate(() => !document.getElementById('puerta') && !document.documentElement.classList.contains('is-locked') && getCurrentStageRhythmId() === 44 && state.bpm === 92));
await p.reload();
await p.waitForTimeout(300);
revisar('puerta: no lo pide dos veces', await p.evaluate(() => !document.getElementById('puerta')));
await p.evaluate(() => localStorage.setItem(PUERTA.guardado, 'otro'));
await p.reload();
await p.waitForTimeout(300);
revisar('puerta: si cambia, lo pide', await cerrada24() && /Cambió/.test(await p.textContent('#puerta .p-aviso')));
await conPuerta.close();

for (const [ancho, alto] of [[360, 560], [390, 664], [844, 330], [768, 954], [1366, 633], [1920, 945]]) {
  const contexto = await navegador.newContext({ viewport: { width: ancho, height: alto } });
  p = await contexto.newPage();
  await p.goto(URL_APP);
  await p.waitForTimeout(200);
  revisar('puerta: entra entera a ' + ancho + ' x ' + alto, await p.evaluate(() => { const c = document.getElementById('puerta'); return c.scrollHeight <= c.clientHeight + 1 && c.scrollWidth <= c.clientWidth + 1; }));
  await contexto.close();
}

console.log(fallas.length ? 'FALLAS:\n' + fallas.join('\n') : 'TODO BIEN (' + datos.links + ' links revisados)');
await navegador.close();
```

</details>

## 13. Publicar

- GitHub Pages publica solo lo que hay en `main`. Tarda uno o dos minutos.
- El navegador de cada alumno puede guardar la versión anterior unos 10 minutos más. Para ver la nueva al instante, agregar algo a la dirección: `…/metodo-bateria/?v=2`.
- Si alguien ve la versión vieja, que cierre la página y la vuelva a abrir.
- **Para volver atrás:** `git revert` del último cambio y subir. El historial tiene cada paso por separado.
- El repositorio es público: no subir datos de alumnos, claves ni nada personal.
- En esta nota no escribir dos llaves seguidas ni llave con signo de porcentaje: GitHub Pages las interpreta y puede fallar la publicación.

## 14. Decisiones tomadas y por qué

Ya se conversaron. No volver atrás sin hablarlo con Imanol.

| Decisión | Por qué |
|---|---|
| Un solo archivo, sin framework | Simple de mantener y rápido de abrir |
| Estilos incluidos en el archivo | Antes dependía de un servidor externo: si fallaba, la app se veía rota |
| Cuenta de entrada de 4 palillos | Da tiempo a agarrar los palillos y fija el pulso |
| Velocidades 52, 70, 92 y 116, más − y + | Cuatro referencias claras y ajuste fino para el que lo necesita |
| Logo cuadrado en WhatsApp | La captura de la app no gustó y el logo apaisado salía pixelado |
| Silencios de semicorchea en vez de puntillos | Se lee exactamente dónde no se toca |
| Etapa 7 separada por ostinato | El alumno elige uno y recorre los ritmos que ya conoce |
| Ostinatos también en la Etapa 9, pero no en la 10 | El bombo en semicorcheas con distintos ostinatos se usa mucho. El tambor en semicorcheas, no tanto |
| En la Etapa 9, silencios de bombo solo con el ostinato en corcheas | Escribir los del platillo y los del bombo juntos llena de signos |
| Etapas 9 y 10 en compases de 2 tiempos | Frases cortas, más fáciles de leer y de combinar |
| Tambor en una etapa propia, la 10 | No mezclar dos dificultades nuevas a la vez |
| Dos compases a la vista en las secuencias de la 9 y la 10 | Son tan cortos que, si no, no da tiempo a leer el que viene |
| La frase se elige con su dibujo, nunca por número suelto | Antes las secuencias tenían una fila de «Frase 1, Frase 2…» sin dibujo y con la mitad escondida: ni Imanol la encontró |
| Menú de etapas en vez de una fila de botones | Con 10 la fila estaba llena. Entran las que hagan falta y saca mucho ruido visual |
| Open / close en una etapa propia, la 11 | Es una técnica aparte. Imanol no lo quiere en las demás etapas. En los estilos va solo si es parte del ritmo |
| La Etapa 11 tiene 24 ritmos y no más | Alcanza: lo demás sale combinándolos en secuencias |
| Tresillos en una etapa y un grupo aparte | Lo ternario y lo binario no se mezclan. Ahí mismo entra después el shuffle |
| Los tresillos se cuentan 1, 2, 3 | Lo eligió Imanol: es lo más simple de decir mientras se toca |
| El creador tiene todo lo que hace falta para componer un ritmo | Lo pidió Imanol: antes tenía 2 compases, un solo ostinato, tambor y bombo, y no le alcanzaba para lo que arma en clase. Quedan afuera el hi-hat pisado, los acentos y la mano |
| En el creador, un ostinato por pulso | Lo pidió Imanol: mezclar los que ya están o armarlos |
| Hasta 4 compases, aunque se impriman en dos hojas | Es el largo de una frase. Imanol prefiere dos hojas a que se lea chico |
| El botón dice «Creá tu ritmo» y no «Crear» | Solo «Crear» no decía qué se crea |
| En el creador, grande lo que elige qué suena | Lo pidió Imanol: es lo que más se toca y al principio no lo encontraba |
| El nombre lo pone cada uno, y sale chico en la hoja | Lo pidió Imanol: para encontrar un ritmo y saber cuál es al imprimirlo |
| Un ritmo con nombre no se pisa solo | Abrirlo para probar una variación no puede romper el original |
| «Musicalizar» en archivos aparte, con una sola línea en `index.html` | Condición de Imanol: lo que ya está no se toca. Y el que no la usa no baja nada de más |
| El bajo, pegado al bombo golpe por golpe | Lo pidió Imanol, aunque a veces quede raro: el alumno practica el bombo con una línea de bajo |
| El bajo, lo de mejor calidad | Lo pidió Imanol: se usa sobre todo en la sala, con parlantes grandes. El primero, un bajo económico grabado directo, sonaba «latoso» |
| Tres bajos bien distintos: con púa, contrabajo y de sintetizador | Los eligió Imanol. Antes eran tres formas de tocar el mismo bajo (dedos, vintage y púa) y casi no se notaba la diferencia |
| Un Hammond para los acordes y un sinte que se despegue | Lo pidió Imanol. Eran un piano eléctrico y un sinte muy parecidos entre sí |
| «Con batería» y «Sin batería» | Lo pidió Imanol: «La toco yo» no era claro |
| Un solo volumen para toda la música | Idea de Imanol. El balance entre las partes ya viene medido |
| Sin melodías propias, perillas de sinte ni más de 4 compases | Para hacer canciones hay otras aplicaciones, mucho más completas. Acá es una pista para tocar encima |
| La etapa se llama «Shuffle» y no «Shuffle rock» | Es más corto y abarca también el blues y el half-time |
| El shuffle mezcla la hoja de Imanol con ritmos investigados | Su hoja era corta. Pidió sumar solo cosas que se tocan de verdad, no combinaciones porque sí |
| «Hi-hat y bombo en semis» antes de «Bombo en semis», y los números que se corren | Es como lo usa Imanol: con el hi-hat en semis, el bombo en semis es más fácil de ubicar. Lo aprobó sabiendo que las etapas que siguen cambian de número |
| La 8 arranca con frases en semis | Lo pidió Imanol: el bloque es semicorcheas en el ostinato y frases en semicorcheas en el bombo |
| Los tresillos a dos manos, después del ostinato a dos manos | Es la misma idea en tresillos. Van en su propia etapa porque se cuentan distinto |
| «Hi-hat en negras y tresillos» después de Shuffle | En la 12 y la 13 el hi-hat marca el tresillo; acá va en negras y el tresillo hay que sentirlo. Cierra el grupo ternario. Imanol aprobó el nombre, el lugar y que las dos que siguen cambien de número |
| La Etapa 15 se llama «Ostinato a dos manos» | «Mano a mano» se descartó: en Argentina quiere decir «quedamos hechos» |
| La mano va escrita (D, I) debajo del número | Hay que saber qué mano toca sin perder la cuenta. Van las dos cosas, chicas y con el mismo color |
| Sin silencio donde la mano baja al tambor | Así está en las hojas de Imanol: las manos no descansan, solo cambian de lugar |
| La izquierda suena distinta de la derecha | Lo pidió Imanol: en un 1 y 1 de verdad los dos golpes nunca son iguales |
| Los estilos van aparte, por su nombre y sin número | No son un paso del método: se usan cuando hacen falta |
| El reggae es un glosario corto, no combinaciones | Imanol quería lo tradicional y característico, en orden de dificultad, para después usarlo en canciones |
| El reggae se cuenta con la caída en 2 y 4 | Es como lo enseña él, y también lo siente así Gil Sharone |
| El crash del reggae tiene su ejercicio | En el one drop la mano y el pie nunca caen en el 1: hay que practicar cómo entrar y cómo volver |
| El jazz es un camino corto | Casi nadie toca jazz en su repertorio: alcanza con poder acompañar un tema. Lo demás «no lo hace nadie» |
| El hi-hat pisado va en su propio renglón, abajo de todo | Imanol lo eligió viendo un dibujo: se entiende y marca el 2 y el 4 |
| El ride del jazz es seco | Uno más abierto tapa todo en el celular, que es donde practican los alumnos |
| El «tin, chin, ti» va escrito | Es como lo enseña Imanol y explica dónde cae cada golpe mejor que cualquier número |
| La cumbia lleva referencias cortas, y solo algunas | Imanol quería que el alumno sepa qué está tocando y por qué, sin frases largas. Y sin inventar: si el dato no está comprobado, va solo el ritmo |
| La cumbia va sin cencerro | Son ritmos para tocar con la batería que cada uno tiene. El aro y el tom hacen esos lugares |
| Ritmos latinos en una sola entrada, con un bloque por estilo | Es para conocerlos: el básico de cada uno y alguna variante, sin relleno |
| En los ritmos latinos, los de 2 compases se ven enteros | Lo pidió Imanol: ver una mitad y después la otra es «medio amorfo». Aunque quede chico, el ritmo se lee completo |
| Los ritmos latinos no tienen secuencias | Lo pidió Imanol: enganchar un reggaetón con otro ritmo no tiene criterio. En el jazz y la cumbia sí, porque es un ejercicio adentro del estilo |
| La salsa tiene velocidades propias | Con las de siempre, Rápido (116) era casi el Lento de una salsa y no se entendía el ritmo |
| La bossa nova arranca en el hi-hat y sin el pie | Lo pidió Imanol: es la forma de entrar al ritmo. Después viene su hoja, con ride y pie |
| El bolero es el de Kevin Zahner, tal cual | Imanol lo quería con las maracas y la conga en los toms, pero sin inventar: se usó un patrón escrito para batería |
| El botón de aprendido no es verde hasta que se aprieta | Lo pidió Imanol: si ya está verde, parece que el ritmo ya está marcado |
| Un ritmo aprendido se ve con el recuadro verde | El alumno lo nota al volver a ese ritmo, sin tener que mirar el botón |
| Creador de ritmos en vez de más opciones de tambor | En un compás de 2 tiempos hay 6.561 combinaciones sin golpes juntos: una lista nunca alcanza |
| El creador usa compases de 4 tiempos | Para inventar un ritmo, lo natural es pensar en 4 |
| Un compás impreso, siempre en un renglón | Partirlo en dos no se parece a lo que trabajan en clase |
| El bombo impreso, en este tamaño | Se agrandó un tercio a pedido de Imanol. Más grande achicaría todo lo demás |
| Chacarera y zamba en un estilo «Folklore», sin secuencias | Como en los latinos: cada ritmo se toca solo. Las chacareras salen de las hojas de Imanol y las zambas, del bombo legüero de Mola |
| En 6/8 se cuenta 1 2 3 · 1 2 3, y la cuenta de entrada dice 1 2 1 2 | Así están escritas las hojas de Imanol |
| La zamba lleva acento en el bombo del 2º tiempo del 3/4 | Lo pidió Imanol: le da sentido al ritmo. Es el acento que escribe Mola |
| La zamba tiene velocidades propias, más lentas | Es una danza lenta: con las de siempre, Rápido (116) se pasaba de lo que se toca |
| Sin la base de estrofas ni el break de chacarera | Imanol los sacó en la prueba: no sumaban |
| La zamba básica va sin referencia | Lo pidió Imanol: alcanza con el nombre |
| Fills en un grupo propio del menú, antes de los estilos | Es lo que más piden los alumnos. Imanol eligió empezar por acá antes que por la técnica o el candombe |
| Fills solo en binario, sobre una base de rock | Lo pidió Imanol: una base simple, para tocarlos más lento o más rápido. Los seisillos van después, en un bloque aparte |
| La base y el fill se ven juntos | Lo pidió Imanol: un compás y después el otro, o el fill por separado, «queda cortado». En un celular parado los de compás entero quedan chicos; acostado se leen bien |
| Tom 1, tom 2 y chancha | Es la batería con la que trabaja Imanol |
| En los fills suena un tambor por vez | La app no toca dos tambores juntos. Imanol lo aceptó |
| Los nombres en el menú de ritmos, y Folklore en Chacarera y Zamba | Lo pidió Imanol: que recorrer la app sea más llevadero, desde el celular y desde la computadora. Con los nombres que ya estaban, sin inventar ninguno |
| Los fills, por figura | Lo pidió Imanol: por duración y por tema estaban «muy mezclados». Necesita decir «estamos con esta figura» y tener ahí todo su desarrollo |
| «Figura», y no «palabra» ni «frase» | «Palabra» es la comparación que usa él en clase; en la app confunde. «Frase» da idea de varios golpes, y ya se usa en la Etapa 9 |
| El botón de la Etapa 9 para elegir la figura | Imanol pidió que fuera simple y visual, sin funciones raras. Los alumnos ya lo conocen |
| Más fills aparte | Con bombo, dobles, grupos y lineales no son una figura de un pulso. Todo junto eran 104 |
| El de corcheas y D I D, sin «Pat Boone, Debby Boone» | Imanol prefiere el nombre del ritmo solo |
| Las frases de Imanol, con las parecidas y no al final | Son de las que más usa y son simples |
| La frase de la apoyatura está dos veces: con flam en Más fills y sin flam en Fills | Se hizo antes de que la app tuviera flam. Sin él, Imanol la digita D · D I. La de antes no se tocó |
| El flam con la notita tachada, y no con un tamborcito | Lo eligió Imanol viendo las dos: el tamborcito parecía un golpe más |
| El flam, sin letras de mano en el creador y en los fills | Lo pidió Imanol: ahí es pesado y no hace falta. En Técnica sí |
| Pocos ejercicios de flam, y simples | Lo pidió Imanol: nada muy complejo ni raro |
| En el fill de corcheas y «y» (figura 10, ritmo 6) las corcheas se enciman un poco | Imanol lo miró: se entiende igual y no quiere achicar el dibujo |
| El nombre de cada tambor en la hoja impresa de los fills | Lo pidió Imanol: en blanco y negro no se sabe qué tambor es cada uno |
| Los seisillos con su propio botón, al lado de Fills | Lo pidió Imanol: en clase quiere decir «ahora seisillos» e ir directo, sin buscarlos entre los fills |
| Los seisillos se cuentan 1 2 3 4 5 6 | Es como los cuenta Imanol |
| En un compás de seisillos, la base en corcheas y el fill de a 6 | Se lee como se toca. Con todo en 6 columnas, la base quedaba llena de lugares vacíos y el compás no entraba en el celular |
| El candombe sale de un libro, con pasos previos | Imanol no tenía hojas: pidió investigarlo. El mejor material es el capítulo de batería de Willy Muñoz en «El toque de candombe». Los pasos previos son el mismo ritmo con una parte menos, para aprenderlo por capas |
| En el candombe, la fuente completa arriba de cada ritmo | Lo pidió Imanol: quién y qué ejemplo es un dato real que sirve para guiarse y entender. Vale aunque ocupe dos renglones |
| En el candombe, las manos del libro escritas (D, I) | Lo pidió Imanol, sobre todo en el hi-hat. Donde tocan las dos manos juntas, van en la fuente: la app pone una letra por golpe |
| Candombe en versión simple | El libro acentúa algunos hi-hats y lo abre en el 4. Cuando se hizo, la app no dibujaba acentos en el hi-hat; Imanol aprobó la versión simple |
| El flamenco es un estilo, y no una frase más de Acentos | Lo pidió Imanol: la bulería dura 12 tiempos y necesita su lugar |
| En el flamenco, lo que cae en un acento suena más fuerte, y el hi-hat lleva «>» | Lo pidió Imanol: el número en amarillo no alcanzaba, porque donde el hi-hat estaba solo el acento no se escuchaba |
| En el flamenco, la explicación debajo del nombre, y la fuente adentro | Lo pidió Imanol: qué es una bulería y por qué arranca en el 12 le sirve al alumno; el nombre del libro, no. La fuente sigue estando, para poder comprobarla |
| El reloj en la bulería y la seguiriya | Con el dibujo se entiende de una que es una ronda, dónde arranca y dónde caen los acentos |
| El flamenco, en dos renglones en el celular | Con 16 o 24 columnas en uno solo no se leía |
| Metrónomo al lado de Reproducir, del mismo tamaño | Lo pidió Imanol: tiene que estar a mano todo el tiempo, sin botones chicos ni raros. En los celulares chicos no sobra alto: por eso va en la misma fila |
| Cada botón, su sonido, y una sola velocidad | El ritmo y el metrónomo se prenden y apagan por separado, pero siempre en el mismo pulso. Al pausar el ritmo, el metrónomo sigue a la misma velocidad: es lo que más pidió Imanol |
| Con el metrónomo andando, el ritmo entra en el 1 sin palillos | El clic ya es la cuenta. En clase se mete y se saca el ritmo de referencia sin cortar el pulso |
| El sonido es un bip, más agudo en el 1 | Lo eligió Imanol entre bip, madera y campanita. La madera se confunde con el aro y los palillos; la campanita, con la campana del ride |
| El metrónomo sin volumen, subdivisiones ni marcar la velocidad tocando | Imanol no quiere complejidad sin sentido: solo el metrónomo |
| El Hi-Hat / Ride pasó a la leyenda, como «Hi-Hat ⇄» | Para que el metrónomo entre en la fila de Reproducir en todos los celulares. En pantalla completa no está: el platillo se elige antes |
| El pulso se ilumina en el dibujo | Así se ve dónde cae el pulso en el ritmo escrito, y se puede tocar leyendo con el metrónomo solo |
| El botón de las etapas es lo más grande de arriba, con el borde de colores | Imanol no se daba cuenta enseguida de dónde se abría todo: se veía igual que la barra de los ritmos. Eligió entre tres versiones (con relieve, con color y más grande) la más grande, con el borde de colores |
| Dice «Menú» y no «Índice», y sigue mostrando la etapa | El botón tiene que decir dónde se está. El «Menú» en blanco alcanza para saber qué abre |
| En la computadora con pantalla grande, todo el ancho y el dibujo que llena el alto | Lo pidió Imanol: en el monitor sobraba lugar a los costados y abajo. Solo con mouse o touchpad y 1280 px o más, para no tocar los celulares ni las tablets, que ya andaban bien |
| Tope de 1800 px de ancho y de 170 px por fila | Para que en un monitor enorme el dibujo no quede estirado ni con aire de más |
| El nombre del ritmo, grande, como título arriba del dibujo | Lo pidió Imanol: lo más importante es saber qué se está tocando, y era lo más chico. Eligió entre dos versiones (el nombre grande en la barra o como título) el título, que entra mejor en el celular |
| Las flechas de anterior y siguiente, blancas y con la palabra | Lo pidió Imanol: eran chiquitas y oscuras, y costaba darse cuenta de que pasaban de ritmo. La de siguiente, además, se perdía entre ✓ y Compartir |
| «¿Te sale?» también en las etapas 7 a 10 | Lo pidió Imanol: en la computadora tiene que ser igual en toda la app |
| «Ritmo 4 de 14» y la referencia, chicos | Son datos de apoyo: la posición sirve para moverse y la referencia dice de dónde sale |
| Técnica en un grupo propio, de a una parte: palillos, bombo y las dos cosas | Lo pidió Imanol. Cada parte se suma al mismo grupo cuando está lista |
| Ejercicios de técnica simples y pocos | «Si es muy compleja, la mayoría de los alumnos no la va a hacer.» En Palillos, sin paradiddles ni cantidad de repeticiones |
| Acentos: una escalerita de quince, y no todas las combinaciones | Lo pidió Imanol: sin orden de dificultad no le sirve |
| Los acentos, siempre con D I D I | Así se escucha solo dónde cae el acento. Las digitaciones están en Stickings y en Paradiddle |
| Las frases de estilos, adentro de Acentos y con su fuente a la vista | Le dan sentido a dónde cae cada acento. Imanol no quiere nada inventado |
| 4 y 4 antes de 2 y 2 | Es más fácil: Imanol lo enseña siempre así |
| 1 y 1 y 2 y 2, también empezando con la izquierda | El que no lo quiere hacer, se lo saltea |
| En Técnica, una fila por mano con su letra y su color | La digitación tiene que verse de lejos. El dibujo del tambor, repetido 16 veces, se encimaba |
| Las escaleras, de a un compás | Todas las figuras juntas quedaban muy chicas en el celular. En la hoja impresa sí van enteras |
| El bombo solo suma un pulso nuevo por vez | Es como lo tiene Imanol en sus hojas: el alumno avanza sin darse cuenta de que se complica |
| El bombo, en seis módulos | Lo pidió Imanol: es de lo que más le piden los alumnos, y tienen que poder entrenarlo todos los días y ver cómo avanzan |
| Los tresillos, siempre después de las semicorcheas | Regla de Imanol para cualquier escalerita: al que arranca le cuestan más. Primero se domina la mezcla de negras, corcheas y semicorcheas |
| «Fuerte y suave» y «En la «y»», aparte | No son el paso que sigue: se suman a cualquier altura, para el control del pie |
| Dobles antes de las cuatro semicorcheas | El pie pasa de uno a cuatro golpes: conviene pasar antes por dos |
| Bombo en 60 y Palillos en 70 | Todo semicorcheas con un pie solo a 70 es mucho para el que arranca |
| Solo un pedal y un pie | Imanol no enseña con doble pedal |
| Cronómetro grande arriba del dibujo, solo en Técnica | Lo eligió Imanol entre dos lugares. Cuenta hacia arriba y no se para hasta que lo apagan; la cuenta regresiva se descartó |
| Stickings y Fraseos lineales, aparte de Bombo y tambor | Son otra cosa: grupos que se corren contra la negra. Y así nada queda dos veces |
| Un ejercicio por grupo, con las perillas de figura y de mano | Eran 94 combinaciones: una lista así no se recorre |
| Ahí el metrónomo arranca solo | Sin la negra, el grupo se vuelve el pulso y el ejercicio pierde el sentido |
| Los recuadros de cada vuelta | Es la forma de ver la frase cuando cruza el compás. A Imanol le importa que se sepa qué frase se está tocando |
| Paradiddle en su propia entrada, con tres ejercicios | Es una digitación que se lleva de a poco a toda la batería: tambor, toms y al final platos y bombo. Los aprobó Imanol |
| Las figuras del paradiddle, en una perilla | Serían 15 ejercicios casi iguales. Así se elige la figura y las manos no cambian |
| Se llama «Escalera» y no «modulación» | Es la palabra que ya usan Palillos y Bombo, y se entiende sola |
| La escalera del paradiddle va y vuelve, de a dos compases | Con uno solo de tresillos, la figura que sigue arrancaría con la izquierda |
| El pie del hi-hat se dibuja solo en el 3 | En los otros alcanza con decirlo. En el 3 hay que ver cómo se cruza con el bombo |
| Sin fusas | Son 32 golpes en un compás: no se leen en un celular |
| «Fraseo lineal» escrito en todo lo lineal | Lo pidió Imanol, para todo el método: el alumno tiene que saber qué está tocando |
| La fuente, solo si se puede comprobar | Imanol no quiere leyendas sin fundamento. Si no hay libro o profesor donde verlo, va solo el nombre del ejercicio |
| El ícono con el logo en colores | Lo eligió Imanol entre cinco. El acceso directo que tenía era un cuadrado gris con una «I», inventado por el navegador |
| `"display": "browser"` en `app.webmanifest` | Para que la app se abra igual que siempre y no le aparezca a nadie un cartel para instalarla. En iPhone, además, una app instalada aparte puede no compartir las marcas de aprendido con Safari |
| Una puerta con código, y el mismo para todos | La pidió Imanol, para que sus alumnos lo sientan como algo de ellos. Un usuario para cada uno sería otra app, con un servicio atrás. Al que no lo tiene, no le muestra nada: que se lo pida a él |
| Copia de prueba antes de publicar | Los alumnos nunca ven algo a medio hacer |

## 15. Límites conocidos

- En los celulares de unos 560 px útiles de alto o menos (375 × 553, 360 × 560), en algunos ritmos de reggae, jazz y cumbia, y apenas en otros, Reproducir todavía tapa parte del bombo: las filas ya no se pueden achicar más. Hay que deslizar, o usar la pantalla completa, donde entran enteros.
- El botón «atrás» del celular, con un menú abierto, sale de la app en lugar de cerrar el menú.
- Safari puede borrar lo guardado (las marcas y «Mis ritmos») de quien pasa una semana sin entrar.
- Hace falta un navegador de 2022 en adelante (Safari 15.4). En uno más viejo, algo puede verse mal.
- Safari no deja actualizar el link más de 100 veces cada 10 segundos. La app lo contempla en `updateHashSilently()`; en una prueba que recorra todos los ritmos, ir más despacio.
- El metrónomo lo probó Imanol en un Android. En iPhone se revisó con el motor de Safari, pero no en un iPhone de verdad.
- Si se cambia la velocidad en el medio de un pulso con el ritmo sonando, el clic siguiente cae en el medio de las dos velocidades: el ritmo termina ese pulso a la velocidad nueva. Desde ahí sigue parejo.
- El sonido con el iPhone en silencio se comprobó en un iPhone real antes de la Etapa 7. Lo posterior se revisó con el motor de Safari, pero sin un iPhone en la mano.
- La hoja impresa se revisó en PDF, en A4 y en carta, y con el motor de Safari. Falta verla salir de una impresora y desde un iPhone de verdad.
- En la pantalla grande, los ritmos con muchas columnas (semicorcheas, seisillos, candombe) ganan ancho pero crecen poco de alto: el ancho de cada columna no da para dibujarlos más grandes, y abajo queda algo de lugar.
- En los celulares de 4 pulgadas (320 × 568), seis ritmos con nombre (jazz 7 y 14, cumbia 2 a 5) quedan unos píxeles más tapados abajo que antes del título: las filas ya no se pueden achicar más. En pantalla completa entran enteros.
- Las marcas de aprendido y «Mis ritmos» no pasan de un aparato a otro. Un ritmo del creador se pasa con su link.
- En «Musicalizar», la música no se guarda con el ritmo ni viaja en el link: al recargar vuelve a la primera idea. En el parlante de un celular el bajo se escucha poco, porque casi no reproduce los graves. Se revisó con el motor de Safari, pero no en un iPhone de verdad.
- En el creador, un compás de semicorcheas en un celular parado queda chico para tocar: acostado se arma mejor. Se revisó con el motor de Safari, pero no en un iPhone de verdad.
- En los celulares más angostos, los círculos de Bombo y tambor, Acentos, Stickings y Fraseos lineales quedan de 14 a 18 px: son 16 en un renglón. Acostado o en pantalla completa se ven más grandes.
- En los celulares parados, los seisillos de Paradiddle quedan chicos, sobre todo en el 3: son 24 golpes en un renglón. Acostado o en pantalla completa se ven mejor.
- Acentos, Stickings, Paradiddle y Fraseos lineales se revisaron con el motor de Safari y en PDF, pero no en un iPhone de verdad ni en una impresora.
- En la Etapa 9, que tiene dos selectores, en notebooks chicas (menos de unos 1366 px) las flechas van sin la palabra, y en ventanas de menos de unos 1090 px queda el ✓ solo.
- En Técnica, para los lectores de pantalla las flechas siguen diciendo «Ritmo anterior» y «Ritmo siguiente».
- En celulares angostos, los ritmos latinos de 2 compases, las zambas y los fills de compás entero se ven chicos. En la computadora y en pantalla completa se ven bien.
- En los fills no pueden sonar dos tambores juntos.
- El flam se revisó con el motor de Safari y en PDF, pero no en un iPhone de verdad ni en una impresora. En los fills de compás entero, en un celular parado, la notita queda chica: acostado o en pantalla completa se lee bien.
- Los seisillos de compás entero tienen 32 columnas: en celulares parados de 320 o 360 px los dibujos quedan de unos 12 a 14 px. Imanol los vio y se entienden; acostado o en pantalla completa se leen bien.
- En el candombe faltan los acentos del hi-hat y el hi-hat abierto del libro (versión simple). Donde tocan las dos manos juntas, la mano de cada una va en la fuente y no arriba del golpe.
- El flamenco se revisó con el motor de Safari y en PDF, pero no en un iPhone de verdad ni en una impresora. En celulares de 4 pulgadas (320 × 568) los dibujos quedan chicos: acostado o en pantalla completa se ven bien.
- Las etapas 8, 14 y 16 se revisaron con el motor de Safari y en PDF, pero no en un iPhone de verdad ni en una impresora.
- No se encontró ninguna zamba escrita para batería: las 4 son el bombo legüero de Mola pasado a la batería, con el criterio que se usa para la chacarera.
- El ícono se revisó instalando la app en Chrome de computadora: queda bien en todos los tamaños, y sacarla y volver a ponerla no borra las marcas de aprendido, salvo que se elija borrar también los datos. Falta verlo en un iPhone y en un Android de verdad.
- Si la app está instalada en la computadora, los links (también el de la copia de prueba) se pueden abrir adentro de esa ventana, sin pestaña.
- La puerta se puede volver a cerrar sola: en otro navegador, en una ventana privada, si se borran los datos o si Safari los borra después de una semana sin entrar. Con poner el código de nuevo alcanza.
- Hace falta internet para abrir la app.

## 16. Lo que sigue

La app es de ritmos. El repertorio de canciones va aparte, no acá. La técnica va en un grupo propio.

**El material está completo** (diciembre de 2026). Imanol siente que su método ya está plasmado acá y no quiere sumar más, salvo que aparezca algo suyo que se haya olvidado. No proponer contenido nuevo porque sí. Lo que queda es revisar palabras y detalles, a medida que los encuentre.

Todo lo que se había charlado ya está: el candombe, el metrónomo, el flamenco, las etapas 8, 14 y 16 y la técnica de palillos, de acentos, de bombo, de bombo y tambor, los stickings, el paradiddle y los fraseos lineales, también en los fills.

**Descartados por Imanol:** chamamé, cuarteto y funk (se parece mucho a lo que ya está), y las ideas de subir la velocidad sola, de dejar compases en silencio, de elegir un ritmo y meterle un fill en el cuarto compás (eso se une en las canciones) y de armar una lista de tareas (alcanza con mandar el link de lo que hay que tocar).

En la partitura, **cuatro renglones como máximo** para que se lea en el celular: platillo o campana, lo que toque la izquierda, bombo y hi-hat pisado.

Al probar sonidos nuevos, escucharlos **también en un celular con mal parlante**: ahí se pierden los graves y lo que tiene mucha cola tapa el resto.

Con cada estilo, el mismo camino que con los que ya están: las hojas de Imanol, una investigación de cómo lo trabajan otros métodos, una guía dibujada con audio para que elija y recién después la copia de prueba.

El creador de ritmos está completo (30 de diciembre de 2026): Imanol dijo que le permite crear todo lo que necesita. «Musicalizar» se publicó ese mismo día.

El flam se publicó el 31 de diciembre de 2026: en el creador, en Más fills y en Técnica.

Ese mismo día se hizo una auditoría de toda la app, que pidió Imanol: 50.000 toques al azar, 9.000 links rotos, datos guardados dañados, el sonido contra el dibujo y las hojas. De ahí salieron cuatro arreglos: el clic al saltar de compás, el bombo tapado en el celular, los menús que se cierran si cambia el link y la nota del bajo en «Musicalizar».

La puerta con código también es de ese día. Desde ahí, la app ya no es de libre acceso.
