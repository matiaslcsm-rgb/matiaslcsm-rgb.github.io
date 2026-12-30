# SMU · San Miguel Underground

Juego de carreras callejeras nocturnas en 3D por San Miguel, Buenos Aires. Corre en el navegador, en celular y en computadora.

**Jugar:** https://matiaslcsm-rgb.github.io/medianoche-san-miguel/

## Controles

| Acción | Teclado | Celular |
| --- | --- | --- |
| Doblar | Flechas o A / D | Control izquierdo |
| Acelerar | Flecha arriba o W | Automático |
| Frenar | Flecha abajo o S | Freno |
| Derrapar | Espacio | Derrape |
| Pasar cambio (picadas) | Flecha arriba o Espacio | Cambio |
| Nitro | Shift | Nitro |
| Cámara | C | Cámara |
| Pasar de tema | M | Pausa → Pasar de tema |
| Pausa | P o Escape | Pausa |
| Volver a la calle | R | Pausa → Volver a la calle |

## Qué tiene

- **La ciudad:** 4,7 × 3,5 km con las calles, unos 36.000 edificios y sus alturas medidas, la catedral, la plaza, la estación, la municipalidad, las vías, las manos de las calles principales, las subidas y bajadas del terreno y el bajonivel de España
- **Las calles como son:** Belgrano adoquinada y con palmeras, carril de colectivos en Perón, barrios de hormigón con arbolado, autos estacionados, marquesinas y carteles, según fotos de calle
- **Manejo:** agarre por eje, peso que se mueve al frenar y doblar, derrape que se sostiene con el volante, suspensión, pendientes y roces que deslizan. El adoquín, el hormigón y la vereda agarran distinto, y los rieles pegan un salto
- **Pistas con límites claros:** defensas curvas con flechas del lado de afuera de cada esquina que se dobla, y calles cortadas por obra donde termina el mapa
- **Rivales con física propia:** frenan tarde, se abren, rozan la defensa, se tocan entre ellos y se los puede cruzar de un toque en la cola
- **Cosas que vuelan:** conos, tachos, caballetes, sillas y cajones; la chapa del auto se abolla con los golpes
- **Modo carrera:** 25 eventos en 5 zonas, con un jefe en cada una
- **Seis modos:** circuito, sprint, picada con cambios, derrape, eliminación y duelo
- **Balbín cuadra por cuadra:** frentes, alturas y colores según las fotos de la calle entre José María Paz y Muñoz, con gente, ciruelos, colectivos amarillos y barreras en las vías
- **Perón cuadra por cuadra:** de Rodríguez Peña a España, según fotos de noche, con el arbolado, las garitas de las esquinas, el carril de colectivos y los coches parados en las paradas
- **Cuatro lugares modelados aparte:** el castillo de colores de la Feria Persa, el frente y la guardia del Hospital Larcade, el shopping Terrazas de Mayo con su estacionamiento y la estación General Lemos con andenes y trenes
- **Mano real de las calles:** el sentido de circulación sale de OpenStreetMap (754 tramos de una sola mano). Las pistas lo respetan y el tránsito también; al revés puede quedar algún tramo a contramano
- **38 autos, cada uno con su manejo:** tracción delantera, trasera o en las cuatro, motor turbo, aspirado o gasolero, peso, frenos y dirección propios
- **Dificultad por carrera:** antes de cada una elegís rivales tranquilos, normales o picantes. Cambia cuánto corren, cuánto se equivocan, si te cierran el paso y cuánto pagan
- **Sponsors:** un contrato por zona, con adelanto y premio al cumplir
- **Tapas de revista:** cuando el auto llega a cierto estilo, te piden la foto; se cobra y se puede guardar
- **Piezas que pasan de auto en auto:** lo comprado sirve para todos
- **Joystick con vibración** (acelerar RT, frenar LT, nitro A, derrape B o RB, cámara Y, pausa Start)
- **Lugares de San Miguel:** once pistas abiertas desde el principio, por el medio de la plaza, las vías, Perón y Balbín, el corredor aeróbico, la feria persa, el hospital Larcade, la estación Lemos, Terrazas de Mayo, Gaspar Campos y el cementerio
- **Variantes y atajos:** caminos marcados en naranja para esquivar el tránsito, y plazas que se cruzan por adentro
- **Belgrano cuadra por cuadra:** la plaza con los autos a 45 grados, las palmeras y los bares hasta Paunero, y el túnel de plátanos
- **Rivales con personalidad** y jefes que se presentan antes del duelo
- **Fantasma** de tu mejor tiempo, **repetición** con cámaras y fotos, **desafío del día** y 20 tuercas escondidas
- **Dos jugadores** en la misma compu, a pantalla partida
- **Carrera rápida:** ida o vuelta, clima, tránsito y un generador de circuitos
- **Manejo libre** con tránsito, colectivos y semáforos
- **Taller:** 17 categorías de piezas, con cinco niveles y tres variantes por nivel. El nitro se instala aparte
- **Perfiles:** cada auto guarda uno para circuito, sprint, picada, derrape y lluvia, con sus piezas y su ajuste fino. En la carrera se usa solo el que corresponde
- **Probar en la calle:** conducción libre desde el taller, con mediciones, para probar piezas antes de comprarlas
- **Gráficos:** Auto, Liviano, Alto y Ultra (más distancia, más nitidez y más detalle, para PC con placa de video)
- **Progreso:** 25 niveles de reputación que habilitan piezas, 75 estrellas y un bono de plata por estilo
- **Radio:** once temas de dubstep, electrónica y rock para correr, con emisora a elección, y uno para el taller

El progreso se guarda en el navegador (`localStorage`).

## Archivos

| Archivo | Qué hace |
| --- | --- |
| `index.html` | Pantallas y estilos |
| `ciudad.js` | Calles, edificios, luces y reflejos |
| `sensaciones.js` | Sponsors, tapas de revista, golpes de cámara, sonidos de contacto y joystick |
| `noche.js` | Personalidad de los rivales, jefes, fantasma, repetición, desafío del día y tuercas |
| `libre.js` | La carrera de introducción y los 18 desafíos del modo libre |
| `dos.js` | Dos jugadores a pantalla partida |
| `sitios.js` | Feria Persa, Hospital Larcade, Terrazas de Mayo y estación Lemos |
| `efectos.js` | Resplandor, barrido de velocidad y color |
| `autos.js` | Autos, piezas, tránsito y colectivos |
| `menu.js` | Portada, menú con teclado y joystick, guía y práctica |
| `three.min.js`, `bc-*.woff2` | Motor 3D y letra, incluidos para jugar sin internet |
| `sw.js`, `manifest.webmanifest`, `icono-*.png` | Instalación como aplicación |
| `modelos.js` | Los 30 autos del barrio, con su receta de tuneo |
| `carro.js` | Carrocería, ruedas, interior y reflejo en vivo de los autos |
| `taller.js` | El taller y su cámara |
| `musica.js`, `musica/` | La radio y sus pistas |
| `pista.js` | Guías de las curvas, objetos sueltos, agarre del piso y abolladuras |
| `sonido.js` | Motores calculados explosión por explosión, gomas, golpes, eco de la calle y rivales que suenan |
| `choques.js` | Impulsos y giros en los choques, autos que salen despedidos, restos que vuelan y estelas de luz |
| `carrera.js` | Eventos, manejo, rivales, progreso y menús |
| `mapa.js`, `relieve.js`, `lugares.js` | Datos generados: no editar a mano |

Los datos salen del proyecto [Lluvia](https://github.com/matiaslcsm-rgb/lluvia). Para regenerarlos:

```
node herramientas/hornear.js <carpeta de lluvia> mapa.js
node herramientas/hornear_relieve.js <carpeta de lluvia> relieve.js
python3 herramientas/lugares.py <carpeta de lluvia> lugares.js
```

Usa three.js r128 y la tipografía Barlow Condensed desde CDN, así que necesita internet.

## Créditos

- Calles: © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL)
- Edificios y lugares: [Overture Maps Foundation](https://overturemaps.org) (ODbL), con contornos de Google Open Buildings (CC BY 4.0) y Microsoft ML Building Footprints (ODbL)
- Alturas de edificios: Google Open Buildings 2.5D Temporal, 2023 (CC BY 4.0)
- Relieve: SRTM (NASA, dominio público), a través de [OpenTopoData](https://www.opentopodata.org)
- Referencia de cómo es cada calle: fotos de [Mapillary](https://www.mapillary.com) (CC BY-SA 4.0), entre ellas las de andresduhour. No se incluye ninguna foto en el juego
- Música (2.7): "Volatile Reaction", "Pyro Flow", "Cut and Run", "Latin Industries", "Exhilarate", "Obliteration", "Hustle", "Raw", "No Frills Cumbia" y "Dirt Rhodes", de Kevin MacLeod ([incompetech.com](https://incompetech.com)), licencia [Creative Commons Atribución 4.0](https://creativecommons.org/licenses/by/4.0/); se ajustó el volumen y algunas están recortadas. "Highway Fever" (HoliznaCC0), "Mega Metal" (Loyalty Freak Music) y "Dizzy Racing" (Zane Little Music), CC0
- Música: pistas CC0 (dominio público) de [OpenGameArt](https://opengameart.org), bajadas de la copia [zuujis-cc0](https://github.com/zuujis-cc0), niveladas y convertidas a MP3:
  - [Eastern Arctic Dubstep](https://opengameart.org/content/eastern-arctic-dubstep), de VishwaJai (`dub1.mp3`)
  - [Ai Contact](https://opengameart.org/content/ai-contact), de Of Far Different Nature (`dub2.mp3`)
  - [Final Hour](https://opengameart.org/content/final-hour), de isaiah658 (`dub3.mp3`)
  - [Bouncer](https://opengameart.org/content/bouncer-0), de Of Far Different Nature (`ele1.mp3`)
  - [Funky House](https://opengameart.org/content/funky-house), de Of Far Different Nature (`ele2.mp3`)
  - [Trace Agent](https://opengameart.org/content/trace-agent), de vitalezzz (`ele3.mp3`)
  - [Darkness Road (Climax)](https://opengameart.org/content/darkness-roadremake), de MintoDog (`ele4.mp3`)
  - [Super Wreck Roadway](https://opengameart.org/content/super-wreck-roadway), de Umplix (`roc1.mp3`)
  - [Detour](https://opengameart.org/content/detour), de Zane Little Music (`roc2.mp3`)
  - [Barriers](https://opengameart.org/content/barriers), de Zane Little Music (`roc3.mp3`)
  - [Megasong](https://opengameart.org/content/megasong), de Emma_MA (`roc4.mp3`)
  - [Midnight Cruiser](https://opengameart.org/content/midnight-cruiser), de Zane Little Music (`men1.mp3`)

Los frentes y carteles son genéricos: cada rubro está donde figura en el mapa, sin usar nombres comerciales.
