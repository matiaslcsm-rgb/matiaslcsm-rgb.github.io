# Notas



## Alpha 1.1 · música nueva y el DJ
Pedido de Matías el 2/1/2027. Por dentro es la 7.1.
- **33 temas nuevos** (55 en total): displaced777 (wave y phonk, permiso escrito en su página), elevchyt, Of Far Different Nature y Fan Zoo (CC BY 4.0), MintoDog y Umplix (CC0). Todos a −14 LUFS, recortados a 3:55 como mucho. La licencia de cada uno va en `l` y de ahí salen los créditos.
- **`dj.js`** decide qué suena. Momentos: `me` menú, `ta` taller, garaje y concesionaria, `li` calle libre, `ca` carrera, `de` derrape, `pi` picada, `du` jefe, `fi` ganaste. Cada tema dice en cuáles va (`en`) y en qué segundo explota (`d`, lo calcula `drop.py`).
- En la largada el tema entra tapado y se acomoda para explotar con el ¡Ya!. El nitro sube los graves, la última vuelta sube la música, los temas se funden y menú, taller y calle siguen donde habían quedado.
- Con una emisora elegida suenan sólo sus temas; "Al azar" no mira el momento; la música propia respeta su marca de siempre.
- Para sumar más: agregar la línea en `sumar.py` y correrlo. Prueba: `djt.py`.
- 1000 Handz (rap, CC BY) quedó afuera: Free Music Archive pide cuenta para bajar.

## Alpha 1.0 · la versión para probar entre todos
Pedido de Matías el 2/1/2027. Por dentro es la 7.0 (el zip y los respaldos); lo que se ve es `VERSION` en `menu.js`.
- **Garaje y Concesionaria** (`garaje.js`) son dos secciones: los comprados quedan en cocheras, cada uno con sus piezas, colores y ajustes (`save.put[auto]`, `save.own[auto]`, `save.col[auto]`). Sólo los vinilos ganados sirven para todos. `separar()` pasa las partidas viejas una vez (`save.sep`). Los autos de los jefes vienen con piezas de su zona.
- **Taller**: Rendimiento, Estética y Avanzado. Cada pieza de rendimiento es una escalera del 1 al 5, con un color por nivel (`NCOL`); cada zona abre un nivel. Saltearse niveles sale 40 % menos en los que ya quedaron atrás.
- **Primer auto**: cinco (`INICIALES`, `INIC` en `libre.js`), cada uno con lo suyo y una pieza ya puesta.
- **Serena** no se va después de la quinta carrera: `serConsejo` (qué conviene hacer), `SERT` (primera visita a cada sección) y `SERV` (avisos en carrera). Se apaga en Ajustes.
- **Historia** (`historia.js`): primera parte, tres capítulos y catorce escenas. `HIS['zona.carrera']` va antes de correr; con `f`, después de ganar. Para seguirla alcanza con agregar entradas.
- **Tapas** (`revista.js`): cinco diseños distintos. **Portada**: `portada.jpg`; `tarjeta.jpg` es la que se ve al compartir el link.
- **Con un amigo** (`enlinea.js`): dos compus conectadas directo con PeerJS (MIT, `peerjs.min.js`, se baja recién al entrar). El servidor público gratuito de PeerJS sólo las presenta. Link `?sala=CODIGO`. Cada uno simula su auto y manda 20 posiciones por segundo; lo que llega se revisa en `linLimpia`, `linOps` y `linEstado`. Algunas redes no dejan conectarse directo.
- **Opiná** (`buzon.js`): comentarios, lugares y pistas, con foto achicada y sin datos ocultos. `BUZON` es la casilla de FormSubmit; vacío, abre un aviso en GitHub.
- La pantalla de resultado se cortaba en ventanas de menos de 1000 px de ancho: corregido.
- Pruebas: `linea.py` (dos jugadores, carrera entera; necesita `node /home/claude/red/srv.js`), `invit.py` (alguien nuevo entra por el link), `histt.py` (todas las escenas), `vistas.py` (una foto de cada pantalla), `gar.py`, `rev.py`.

## Qué es real y qué no

- **Real:** relieve (acentuado 1,5 veces, `EXA` en `ciudad.js`), trazado y nombre de las calles, contorno y altura de los edificios, plazas, vías, rubro de los comercios que figuran en el mapa
- **Según fotos:** los edificios de las esquinas en la tabla `VISTOS` y el tipo de piso, árboles, luces y estacionamiento de cada calle
- **Aproximado:** los demás frentes, colores y ventanas; la mano de las calles que OpenStreetMap no informa (se toman como doble mano)
- **Simplificado:** la profundidad y las rampas del bajonivel de España son estimadas

## Dónde tocar

- Eventos, recorridos, premios y metas: `CAP` en `carrera.js`. Cada recorrido se escribe como esquinas, por ejemplo `Bal×Sar`
- Pistas de lugares: `LUG` en `carrera.js`; una esquina también se puede escribir `@x,z`. Variantes: `variantes`
- Hasta dónde llega el mapa: `BX` en `herramientas/hornear.js`, y la grilla del relieve en `hornear_relieve.js`
- Frentes de Perón: `PERON` en `ciudad.js`, mismo formato que `BALBIN`, en el sentido de la calle. De España a Pringles no hay fotos en Mapillary (diciembre de 2026). El largo de cada frente es estimado. `GARITA`: garitas de las esquinas. `colectivoEn`: dónde hay un colectivo parado; los rivales y el tránsito lo esquivan con `trk.bon`
- Feria, hospital, shopping y Lemos: `sitios.js`. Formas y colores mirando fotos; medidas sobre la planta del mapa. El orden exacto de torres y colores del castillo, los interiores, el lugar del tótem y de la escultura del shopping y el largo de los andenes son aproximados. Lemos está como antes de la obra de renovación. `ABIERTO` y `RESERVA` en `ciudad.js`: muretes bajos y ambulancias fijas
- Mano de las calles: `MANOS` en `ciudad.js`, un valor por tramo de `MAPA.ways` en el mismo orden. Si se vuelve a hornear el mapa hay que rehacerla. `w.gem`: avenida de dos calzadas. `trazar` en `carrera.js` busca el recorrido con menos contramano
- Progresión inspirada en los dos Underground: `SPO` (contratos), `TAPA` (tapas) y `RIT` (cámara lenta y golpes de campo visual) en `sensaciones.js`; `jefeEst` (estilo que pide cada jefe) en `carrera.js`. Sponsors y revista son inventados
- Manejo de cada auto: `di` dirección, `bal` equilibrio, `pd`/`pt` tracción, `fre` frenos, `pe` peso, en `CARS` de `autos.js`. Dificultad: `DIF` en `carrera.js`
- Los senderos de la plaza y las uniones del corredor con las calles están dibujados a mano, no salen del mapa
- Frentes de Balbín: `BALBIN` en `ciudad.js` (de una esquina a la siguiente, vereda izquierda y derecha). Gente: final de `pista.js`
- Autos y piezas: `CARS`, `PARTS` y `PRECIO` en `autos.js`
- Manejo: `rodar` en `carrera.js` (`AGA` es el agarre general)
- Esquinas copiadas de la realidad: `VISTOS` en `ciudad.js`
- Dificultad: `a.sk` y `rb` en `carrera.js`; cada cuánto se equivocan los rivales: `a.err` en `rival`
- Defensas de las curvas: `armarMuros` en `pista.js`. Objetos sueltos: `COSA`
- Calidad gráfica: `calidad` en `carrera.js` (`VER` es la distancia de dibujo y `LODA`, hasta dónde van los estacionados con detalle)

- Gente (3.6): `modelado/autos/gente.py` arma el cuerpo y escribe `gente.js`; `cuerpos.js` lo mueve en la placa de video (quieto, camina, brazos arriba, puño, aplaude, filma). Veredas en `pista.js`, público en `publico.js`
- Desafíos del modo libre: `DES` en `libre.js`. `salto` usa una rampa (`rampaDib`) puesta en el medio de una cuadra larga: las rampas son inventadas, las calles no. `duelo` y `caza` arman su pista con `preparar` y el rival corre con `rival`; la dificultad está en `dueArma` y se mide contra el auto del jugador
- **Italia, de D'Elía a Muñoz** (`ITALIA` e `italia` en `ciudad.js`), según fotos de día de Mapillary del 2 de diciembre de 2021. Los largos de cada frente son estimados; los dibujos del paredón (`GRAFI`) y los nombres son inventados. `DECK` y `MURG`: dónde van el deck y el paredón, en metros desde D'Elía. El resto de Italia y Charlone sigue con la fachada genérica

## Ideas

- Frentes reales a partir de fotos propias
- Más barrios: los datos de Lluvia cubren todo el partido

## Piezas, progreso y música

- Piezas, precios y nivel que piden: `PARTS` en `autos.js`
- Reputación por nivel: `pide` en `carrera.js`; cuánto da cada carrera: `resultado`
- Para sumar un tema: el MP3 en `radio/` y una línea en `PISTAS` de `musica.js`
- Al publicar cambios, subir el número de `?v=` en `index.html` para que nadie mezcle archivos viejos con nuevos
- El juego se llamó "Medianoche San Miguel" hasta diciembre de 2026. La carpeta, el link y las claves de guardado (`msm2`) quedaron con el nombre viejo a propósito, para no romper enlaces ni perder progreso
- Carrocerías: `makeCar` y `FORMA` (redondez, curva y panza de cada auto) en `carro.js`; pintura `laca` en `autos.js`. El reflejo en vivo es `reflejar()`: una cara del cubo por cuadro. Mientras se dibuja, ningún material puede usarlo
- Vidrieras: `DENTRO` (qué se ve adentro de cada rubro) y `atlasLocales` en `ciudad.js`
- Frentes de Paunero: `PAUNERO` en `ciudad.js`, mismo formato que `PERON`, según fotos de noche de Mapillary. El fondo de la cuadra Charlone–Belgrano y el comienzo de Rodríguez Peña–Italia no están relevados. `gu` guirnalda, `bo` botella de neón, `to` toldo con mesas
- Colectivos: `LINEAS` y `colectivo` en `autos.js`. Los colores de la 182 salen de fotos; los otros son aproximados
- Los 30 modelos: `modelos.js`. Diseños propios, inspirados en autos comunes acá, sin logos ni piezas copiadas. Desde la 2.2 llevan el nombre del modelo, sin la marca. Cada `M_(nombre, fuerte, precio, manejo, forma, descripción, receta)` se suma al final de `CARS`: no cambiar el orden, porque las partidas guardan el número de auto
- Receta de tuneo: `R` de cada modelo (`t` piezas, `p` pintura, `ne` neón). El menú la muestra, calcula lo que falta y la arma
- Rivales de relleno: cambian de modelo según la carrera, pero rinden igual que antes (`d.base` en `largar`)
- Tránsito: `CALLE` en `autos.js` dice qué modelos pasan. De cerca se ve el modelo completo y a más de 62 m el simple. Los estacionados siguen siendo simples
- Paredes: `PARED` dibuja el frente y `MASC` dónde hay vidrio. `VIDRIO` (sombreador, en `ciudad.js`) pone el hueco, la habitación, las cortinas y el reflejo. Los espejados y las torres usan el mismo por `pared()`
- Esquinas: `ochava` corta a 45° las paredes que dan a un cruce, también para los choques. Medianeras: `MEDIA`, con avisos pintados en algunas
- Autos estacionados: a menos de 46 m el simple se esconde (`tapar`) y va el modelo del barrio (`parados`, hasta 16). Los modelos se preparan en el menú (`prepararParados`)
- Versión: `VERSION` en `menu.js`. Al publicar hay que subir juntos `?v=` en `index.html` y `C='smu-N'` en `sw.js`; si no, quien lo instaló sigue con archivos viejos
- Portada: `TOMAS` (calle, desde, hasta, autos, carril). Guía: `GUIA`. Práctica: `PASOS`
- Menú: secciones 0 Carrera, 1 Rápida, 2 Autos, 3 Tuneo, 4 Ajustes, 5 Guía. `mover` busca el botón más cercano en la dirección apretada
- Abierto como archivo (`file://`), la música suena sin los filtros del taller porque el navegador los bloquea
- Peatones: `VECI` en `pista.js`, once mallas repetidas. Frentes de Sarmiento: `SARMIENTO` en `ciudad.js`, sólo lo que se ve en las fotos

## Versión 1.1
- Referencia visual: sólo fotos reales de la calle (Mapillary, recorrido nocturno del 8 de abril de 2026 y diurno de diciembre de 2021), comparando desde el mismo punto y la misma mirada. No se usa otro proyecto como modelo
- Corregido según esas fotos: calzada seca y clara (moja sólo si llueve), hormigón beige en los barrios, faroles LED blancos, plátanos grandes que cierran la calle, hilera de árboles en Perón del lado de los estacionados, carril de colectivos de hormigón, alero con postes frente a la plaza, postes de madera y cables, muros y cercos con textura, Belgrano con árboles de Muñoz para afuera
- Los muros de los barrios (`MUROS`), los aleros (dónde empieza y termina cada uno) y el lugar exacto de cada árbol y poste son aproximados
- Sonido: `MOTORES` y `tipoMotor` en `sonido.js`. Se revisó midiendo volumen y frecuencias, no de oído
- Choques: `contraPared` y `chocarAuto` en `choques.js`. `INER` es cuánto cuesta hacer girar el auto

## Versión 1.2
- Según fotos: Sarmiento de hormigón, con más árboles del lado sudoeste y pocos pasando Italia; D'Elía de asfalto, con túnel de árboles y autos de los dos lados; Charlone adoquinada en el cruce con Sarmiento; más autos estacionados y postes de cemento claro en los barrios. El largo del adoquinado de Charlone es estimado
- `charco`: la luz de los faroles aclara sin quemar aunque se junten varias en una esquina
- Trabado contra algo con el pie a fondo: a los 3,4 segundos vuelve solo a la calle (`destrabar`)
- 1.3: los cables de la calle tienen cuerpo (antes eran líneas de un píxel que no se veían) y los ligustros quedan sólo lejos del centro

## Versión 1.4
- Menú: en compu hay menú principal con carrusel (`CASA`) y secciones a dos columnas (`#izq`, `#der`). Los estilos están al final de `index.html`. (Desde la 3.8 la interfaz tiene gama fija.) El color de la interfaz (`--neo`) era el neón del auto. Tipografías Michroma y Saira Condensed (OFL)
- Estrellas: `objetivos` dice qué pide cada una y `cumple` si se está cumpliendo; las usan el menú, la largada, el tablero, el final y la cuenta. En los duelos la segunda pide 5 choques o menos y la tercera 2
- Relieve: `EXA` pasó de 1,5 a 4,2. Las subidas están donde están de verdad, pero casi tres veces más empinadas de lo que marcaba antes. Es exageración a propósito
- Tren de Balbín: `cortarTren` abre el hueco y `RMP` guarda la chata con rampas (`alzada` le da la altura). Es inventado, no está así en la ciudad
- Vallas: `recortarVallas` saca lo que pisa una calle abierta; las defensas (`chocarMuro`) chocan siempre, de los dos lados
- Aceleración: `EMPUJE` (jugador), `RIVAC` (rivales) y `FMAR` (fuerza de cada marcha). De 0 a 100 con un auto de serie: unos 6 segundos, antes unos 2

## Versión 1.5
- **Menú en la ciudad** (`menu.js`, `LUGM`, `MC`, `ciudadMenu`): atrás del menú anda el auto que está en uso, por los lugares de las zonas abiertas. Cada lugar usa el recorrido de una carrera que pasa por ahí (`rutaDe`). El taller sólo aparece en Autos y Tuneo (`enCiudad`, `alGarage`)
- **Íconos** (`carrera.js`, `ICO`): SVG con clases `c` (metal), `o` (hueco), `n`/`nf` (neón del auto), `r` (raya fina)
- **Música:** en el menú suena la radio elegida; `men1` ya no se usa
- **Golpes** (`sonido.js`, `n0` a `n4`): cinco escalones según la velocidad del choque. Todo es ruido por resonadores y un grave que cae; nada de notas agudas, que sonaban a magia
- **Frenada** (`frenada`, `frf`): de ese valor salen humo, marcas, chillido, trompa que baja, temblor de cámara y zoom. En la llegada el auto sigue el recorrido y frena según la calle que queda; el resultado aparece cuando casi paró
- **Cambios:** el corte entre marchas va de 0,46 s (caja de serie) a 0,16 s (la mejor)
- **Autos:** llantas, discos y pinzas modelados en Blender (`modelado/modelar.py` genera `piezas.js`, `piezas.glb` y `piezas.blend`)
- **Ramas** (`claro` en `ciudad.js`): lo que queda pegado a la cámara se deshace
- `copasPlaza`: al borrar árboles se anula el triángulo entero. Antes quedaban rayas hasta el centro del mapa

- `calentar` (`menu.js`): prepara los materiales con la pantalla de carga puesta, para que la primera vez no trabe

## Versión 1.6
- **Cinco niveles de autos** (`NIVELES` en `modelos.js`): potencia de fábrica y precio de cada auto. Cada zona abre su nivel y el jefe entrega un auto del nivel siguiente. Las mejoras suman unos 160 (`afinado` en `autos.js`)
- **Las mejoras siguen al jugador** (`usar` en `carrera.js`): las de rendimiento pasan siempre; la estética también, salvo que el auto nuevo ya tenga la suya
- **Rivales por zona** (`PZONA`, `AYUDA`): valen lo que vale la zona. Con un auto corto te esperan menos. Corren con autos del nivel de la zona
- **Concesionaria** (`sitios.js`, `CONC`; `enConces` en `menu.js`): esquina de Gaspar Campos y Balbín, según fotos de Mapillary de 2021, con nombre inventado
- **Pasajes** (`PASAJES` en `ciudad.js`): calles que van por adentro de un edificio o por las vías. Parten la calle que tocan y agregan la esquina. Una pista los usa si lleva `ade` o `tren`
- **Feria persa por adentro** y **Por las vías** (`trenes.js`: tren de frente, bocina, campana del paso a nivel)
- Las pistas de los lugares se abren con las zonas (`lugOk`)

## Versión 1.7
- **Shopping por adentro** (`techado` y el bloque del shopping en `sitios.js`): entrada por Av. Lemos, galería con locales inventados, salida a la playa, rampa al primer piso y salto hacia Illia
- **Rampas altas** (`RAMPAS`, `rampa` en `ciudad.js`): suben, siguen planas y se cortan. `caida` maneja el golpe de la suspensión y no cuenta como choque
- **Derrape en la playa:** óvalo en el estacionamiento de Terrazas de Mayo
- **Hospital por adentro:** entrada por la guardia sobre Perón y salida a Irigoin
- **Público** (`publico.js`): gente, vallas, banderas, reflectores y autos con neón en duelos, picadas y derrapes (`fiesta`). El resto sigue con la ciudad de un día normal
- `solo:1` en una pista la deja en un solo sentido; con `ade:1` no lleva tránsito

## Versión 1.8
- **Cartelería** (`NMB`, `SG`, `atlasLocales` en `ciudad.js`): según fotos nocturnas de Perón (Mapillary, abril de 2026). Letras blancas sobre gris o negro, cajas de luz blancas y frentes impresos, con nombres inventados. Los verticales de neón pasaron a cajas de luz y se sumaron banderines impresos (`NEO`)
- **Barrios:** según fotos de Coronel Charlone. Pasto más ancho, vereda de hormigón clara y rejas con ligustro delante de las casas retiradas de la línea. Los comercios no llevan reja (`localEn`)
- **Árboles** (`cano`): troncos y ramas redondeados, y hojas más amarillas
- **Ajustes, Pistas:** `save.abr` abre todas las pistas de los lugares en Rápida sin tocar la carrera

## Versión 1.9
- **Plaza Sarmiento** (`plaza.js`): plantas en los canteros (los lugares salen de `PLZ`, que llena `copasPlaza`), pasto con textura (`PASTO`) y matitas, árboles con rejita y vereda ancha sobre Balbín, refugio de techo a cuatro aguas, casetas y juegos. La forma y los lugares son de OpenStreetMap; el lado de Balbín, de fotos de Mapillary de diciembre de 2021. El interior de la plaza no tiene fotos: bancos, juegos y casetas son inventados
- El pasto con textura (`cesp`) vale para todos los parques
- **Rejas:** ya no tapan comercios (`localEn`, `esq`)
- **Autos** (`carro.js`): espejos con carcasa, brazo y vidrio, lentes abombadas en faros y luces, butacas de cantos redondos (`ALMO`), luz de giro, canaletas, rejilla del parabrisas, silenciador y gancho. Los de la calle llevan una versión más liviana

## Versión 2.0
- **Motos** (`moto` en `ciudad.js`): dos tipos, la 110 de reparto (algunas con caja) y la 150. Donde hay lugar para estacionar van en la dársena y se chocan; si no, sobre la vereda. `tubo` y `forro` son las dos herramientas para modelar piezas chicas
- **Vereda:** bolsas de consorcio (`bolsa`), tacho redondo y carteles con aviso
- **Autos estacionados:** el modelo detallado aparece desde 58 m y hasta 24 a la vez (`PMAX`, `parados` en `autos.js`)
- **Siluetas** (`carro.js`): el techo y los parantes se curvan según el auto (`cv`, sale de `FO.n`: cuanto más redonda la trompa, más curvo). Seis tazas de serie (`TAZA`), hilo cromado y techo corredizo en algunos
- **Dos autos nuevos** (`modelos.js`): Partner (36, antes Changuito; furgoneta de techo alto, nivel 1) y Escort (37, antes Escolta; tres puertas de los noventa, nivel 2). Diseños propios, sin marca. La furgoneta también circula y estaciona en la calle. `herramientas/lista.py` arma la lámina con todos los autos

## Versión 2.1
- **Cinco niveles de piezas** (`PARTS`, `ti`, `NREP` en `autos.js`; `traba` y `nivAb` en `carrera.js`): los mismos cinco que los autos. Un nivel se abre con su zona o con reputación 6, 11, 16 y 21. Las de rendimiento van de 0 a 5 (`REN5`) y todas a fondo siguen sumando unos 160
- **Partidas viejas** (`migrar`, `tv`): lo comprado pasa al nivel que le toca, para arriba
- **Kits nuevos** (`cascara` en `carro.js`): paragolpes que copian la forma de cada auto, con bocas hundidas, labio, aletas, tensores e intercooler. Difusores con quillas, polleras con perfil, aletines remachados, alerones con soporte y cuello de cisne, capó de aire a presión, escapes al medio, faros led y demonio, tres luces traseras más, dos llantas más y pintura satinada y camaleón
- `tl` interno 3 y 4 son luces de serie de algunos autos; las del taller 3, 4 y 5 se dibujan como 5, 6 y 7
- `herramientas/kits.py` arma láminas de piezas para revisar

## Versión 2.2
- **Nombres de los autos:** los eligió Matías, por modelo y sin marca. Los nombres de modelo suelen estar registrados: si el juego se vende o se difunde fuerte, conviene volver a apodos. Los anteriores están en el historial de `modelos.js`

## Versión 2.3
- **Tres variantes por nivel** en las 17 piezas (`tres`, `TRI`, `niv5`, `var5` en `autos.js`). El número guardado es 1 a 5, 6 a 10 y 11 a 15: una partida anterior queda en la primera variante sin tocar nada
- **Rendimiento** (`SUMA`): las tres variantes suman casi lo mismo y cambia dónde: motor y caja parejos, de arranque o de final; nitro de empuje (`nf`) o de duración; gomas para agarre, lluvia (`llu`) o derrape; frenos livianos o fuertes; suspensión que dobla más, o alta y firme
- **Estética:** tablas por variante en `carro.js` (trompa, cola, `PF`, `AL`, `CA`, `ESC`), color de faros por variante, lentes claras y de panal atrás, `PIN` para acabados y ocho vinilos nuevos; `Calles` dibuja el centro de San Miguel con el mapa del juego
- **Taller:** fila de niveles (`#niv`) y abajo las tres variantes del nivel elegido
- `herramientas/variantes.py` arma cada opción sobre distintos autos y las compra todas desde el menú

## Versión 2.4
- **Perfiles por tipo de carrera** (`CONF`, `cfDe`, `perfil`, `cambiaPerfil` en `carrera.js`): cinco por auto (Circuito, Sprint, Picada, Derrape, Lluvia). Se arman en el taller y `largar` pone solo el que corresponde (`cfPara`). Guardan rendimiento y ajuste fino; la estética es una sola por auto. El que el jugador no tocó (`m`) se arma con `mejorPara`; al comprar una pieza mejor, `alComprar` la suma a los armados a mano si conviene para ese uso
- **Ajuste fino** (`AFI`, claves `xc xs xf xd xn` de -2 a 2, se aplican en `afinado`): caja, dureza, reparto de frenos, dirección y descarga de nitro. Siempre se gana de un lado lo que se pierde del otro
- **Probar en la calle** (`PRUEBA`, `probar`, `medir`, `panelPrueba`): conducción libre sin tránsito ni rivales, con la pieza que se está mirando aunque no se haya comprado. Mide 0 a 100, 400 metros, 100 a 0 y máxima. Teclas 1 a 5, L y T
- **Nitro aparte:** ningún auto lo trae (`ni` en `afinado`). En la práctica va prestado
- **Carácter** (`tr`, `mt`, `alt`, `empujeMotor`): tracción, tipo de motor y altura de cada auto, y las diferencias dentro de cada nivel agrandadas sin cambiar el total. Son decisiones de juego, no fichas técnicas reales
- **Más arranque** (`lar`): las piezas de esa variante no ganaban nada en una picada; ahora empujan de verdad en las primeras marchas
- `herramientas/perfiles.py` y `caracter.py` prueban todo esto

## Versión 2.5
- **Belgrano, de Alem a D'Elía** (`BELGRANO` y `belgrano` en `ciudad.js`), según fotos de noche de Mapillary del 8 de abril de 2026. `w.bel` es la cuadra: 0 Alem a Sarmiento, 1 la plaza, 2 Perón a Paunero, 3 Paunero a D'Elía. Vereda ancha (`w.sw`), autos a 45 grados (`w.obl`, `prof`), adoquín, hormigón entre Perón y Paunero con palmeras (`pindo`), bolardos y bares con mesas, túnel de plátanos después de Paunero. Pasando D'Elía no se relevó. El largo de cada frente es estimado y los nombres son inventados
- **Piezas de vereda:** semáforo de columna con brazo curvo y cajas amarillas (`semaforo`), refugio de colectivo de techo curvo, refugio de techo a cuatro aguas cerca de Sarmiento, farol cuello de cisne y puesto de diarios (`diarios`; el lugar de los dos puestos es inventado)
- `NEOL`: letras de neón de tubo (`nl`, `nc` en la tabla de frentes); `led`: línea violeta en la cornisa; `sl`: frente sin local
- **`noche.js`** (se carga antes que `carrera.js`): personalidad de los corredores (`PERS`), presentación de jefes (`JEF`), fantasma del récord (`FAN`, se guarda aparte en `smuf.*`), repetición (`REP`), desafío del día (`desafio`, sale de la fecha) y tuercas escondidas (`TUE`)
- **`dos.js`** (también antes): dos jugadores a pantalla partida. El segundo ocupa `ai[0]` con `hum`; `comoDos` le presta `pl` y los comandos. Va sin tránsito, sin reflejos ni efectos y sin premios
- **Zona 5:** rivales apenas más lentos, sobre todo en eliminación
- Pintura dorada: la novena de `PAINT`, aparece con las 20 tuercas (`save.oro`)

## Versión 2.6
- **La primera noche** (`libre.js`, `INTRO`/`INT`): con `!save.tut` y sin progreso, después de la portada arranca una carrera de dos vueltas a la plaza con el auto de La Sombra (`prest` con `k`, `c` pintura, `n` neón y `t` tuneo). Las lecciones de `intPasos` salen cuando hacen falta (`intCurva` mide los metros a la próxima esquina). No da plata ni récord. Termina con La Sombra y `elegirPrimero()`: Gol, Uno o Cuadrado '88 (`INICIALES`). Se repite desde la Guía.
- **Desafíos** (`DES`): 18 en Manejo libre. `radar` se cobra solo al pasar; `cola`, `ruta` y `fino` arrancan con el botón. `m` son las metas de bronce, plata y oro; `og` es el oro de las contrarreloj en segundos. Se guardan en `save.des`. Repetir sin mejorar paga $80.
- **Límites a la vista**: las vallas de las esquinas son sólidas (`o.vmu`) y `cierres()` pone guardarraíl donde la pista corta una calle abierta (sobre todo en avenidas de doble mano separada). `pf.py` busca paredes que no se ven.
- **Postes y árboles**: no se ponen sobre otra calzada (`enCalzada`) y todos chocan (`chocarPalos`, registro `Z.pal`).

## Versión 2.7
- **Medidas** (`MED` en `modelos.js`): largo, ancho, alto, entre ejes, voladizo de adelante, del eje al pie del parabrisas y radio de rueda del auto real en el que se inspira cada uno. De ahí salen `len`, `rf`, `S`, `cab`, `ej` (dónde van los ejes), `tb` (parante del medio) y `esc`. La rueda del modelo es siempre de .33 y todo se dibuja relativo a ella.
- **Cara** (`CARA`): forma propia de faros, parrilla y boca de abajo de cada auto, que `forma()` recorta sobre la trompa. Las luces de atrás también son con forma. Sin logos.
- **Capó**: tapa entera con su junta (`tp`, `tapaC`), tomas con el labio adelantado y la boca hundida, y branquias (`CA`: `h` material, `t` tomas, `b` branquias, `l` nervios).
- **Intro**: una vuelta de 5,2 km por la plaza, la catedral, Belgrano, Balbín, Lemos, Terrazas, Perón, los pasos a nivel y la estación. `ini` elige la recta de largada e `INTL` los carteles de cada lugar.
- **Música**: 13 temas más. Los de Kevin MacLeod son CC BY 4.0 y hay que nombrarlo (sale en Más créditos y en el cartel de la radio); el resto, CC0. Emisora nueva: Calle.
- `cv.py` saca láminas de autos: `cv.py salida.jpg columnas ancho alto "auto,{piezas},ángulo,altura,distancia"`.

## Versión 2.8
- **Silueta propia por auto** (`LIN` en `modelos.js`): alturas del capó, cintura y cola, dónde nacen y mueren la luneta y el techo, forma de las ventanas, trompa, caída del techo, nervio del costado y guardabarros, en metros, sacadas a ojo de fotos de Wikimedia Commons (sólo como referencia, no hay fotos en el juego). Con eso se arman `S`, `cab`, `wr`, `vw`, `co_` y `dfr`. `MED` sigue dando las medidas generales.
- `hueco()` hace ventanas de cualquier forma: bordes distintos abajo y arriba (`[abajo, arriba]`) y esquinas a gusto. Las SUV llevan tercera ventana y los de cuatro puertas, parante negro.
- Ópticas nuevas: `claro` (parábola grande de los noventa largos), `lupa` (fondo oscuro, sin naranja) y `aro` (un faro redondo).

## 2.9 · radio nueva
- Se sacaron los 24 temas viejos y la carpeta `musica/`. Los 22 nuevos están en `radio/`; emisoras: Electro, Nocturna, Pesada y Calle
- La radio arranca siempre con un tema fuerte (`h:1` en `PISTAS`)
- Antes de sumar un tema, mirar la licencia de ESE tema: de Creo, por ejemplo, Dimension y Sphere son CC BY pero Red Haze, Crazy y Aura no. NCS y TheFatRat no sirven (libres para videos, no para juegos)

## Autos por piezas (`modelado/autos/`)
- `filoso.py` tiene la grilla de puntos del 208 (18 estaciones x 10 alturas, en metros); `piezas208.py` la corta en piezas; `motor.py` agrega el motor y exporta; `blend.py salida.blend` arma el archivo de Blender
- Necesita `pip install bpy scipy shapely`. `DET=4` deja la chapa más densa, para deformarla
- Vista previa en el taller del juego: `ch.py` (`ROTO=1` choca el auto, `CAPO=1` abre el capó)
- Los cortes se hacen por distancia a un contorno: para cambiar una puerta o un faro se tocan los puntos de `pta_d`, `faro`, etc.

## 3.0 · carrocerías por piezas y daño
- `autos/208.js` (lo genera `modelado/autos/armar.py`): piezas en dos versiones, completa para el jugador y liviana para rivales, más las guías de la superficie. Para sumar un auto: su archivo ahí y su nombre en la lista de `index.html`
- `chapa.js`: si el auto tiene archivo, `makeCar` saltea la carrocería de fórmulas (`BAS`) y apoya el tuning en la chapa nueva (`DES` dice en qué pieza va cada agregado)
- Daño: `save.dan[auto] = {z:[frente,izq,der,atrás], g:[golpes]}`. Se guardan los golpes, no la malla: al armar el auto se vuelven a aplicar iguales. Máximo 26 por auto
- `PZD`: cuánto aguanta cada pieza antes de aflojarse (`af`) y caerse (`ca`), y por dónde cuelga (`g`)
- El daño es sólo a la vista: no toca velocidad, dirección ni frenos. No agregar efectos en el manejo
- Los autos viejos también se abollan y guardan el daño, pero no pierden piezas

## 3.1 · reputación, revista y sponsors
- Terminar una carrera chocado resta reputación (`danoResta`, `restaRep`), nunca por debajo del piso del nivel. Arreglar no cuesta plata
- Revista: `puntaje()` = estilo x 0,7 + nivel de reputación x 0,14 - daño. Cada tapa trae regalo (`TAPR`)
- Sponsors en `SPO`: `r` reputación que pide, `sa` exige auto sano (1 podio, 2 ganar), `c` descuento, `ex` vinilo exclusivo. Al cumplir uno se puede firmar con otro en la misma zona
- Descuentos en `save.cup`; el precio siempre se pide con `precioP(pieza, variante)`
- Vinilos exclusivos: 17 Auspiciado, 18 Grafiti Trasnoche, 19 Dorado de tapa (`PARTS.vi.ex`)

## 3.2 · los diez autos del nivel Barrio, por piezas
- `modelado/autos/fichas.py`: medidas y dibujo de cada auto. `forma.py` arma la chapa desde la ficha, `piezas.py` la corta. `python3 armar.py "Uno"` escribe los dos archivos del auto
- Cada auto son dos archivos en `autos/`: `uno.js` (liviano, con las guías; carga siempre) y `uno-c.js` (completo; lo pide `pedirChapa` cuando lo manejás)
- Medidas y goznes propios en `m` (`q`, `dz`, `r`, `pv`, `pi`…); el 208 usa `M208`
- Para sumar otro: ficha nueva, `armar.py`, y su nombre en `L` y `T` de index.html
- Faros y luces de tuneo con dibujo propio (`dibujo` en carro.js): tira, ojos de ángel o ceja
- Detalle: las piezas nuevas abren y caen igual que las del 208; los rivales usan la versión liviana

## 3.3 · nivel Calle, Argo y Fiesta por piezas
- `fichas.py`: `mk` arma una ficha desde la silueta de modelos.js; `c` le pone contornos con punta (`fP` faro, `cP` cola, `pP` parrilla, `tP` boca) y `luz='led'` da lupas con tira
- Cada auto guarda su escala (`m.e`): los de más de 4,6 m se pasaban del límite
- Los livianos se bajan todos a la vez (`AU` en index.html). Para sumar un auto: su nombre en `AU`

## 3.4 · once autos más por piezas
- `fichas.py`: `baul` pone labio de baúl, `ala` lo vuelve alerón con patas, `tachos` son luces redondas, `vmin` limita hasta dónde llega la puerta de atrás
- Faltan sólo las pick-ups: siguen con la carrocería de carro.js

## 3.5 · pick-ups, y los estacionados que salían negros
- `caja=1` en la ficha arma la caja de carga (piso, paredes, bordes, portón que cae para atrás); `simple` es cabina simple y `jaula` las barras. `se=2` avisa al juego que es pick-up
- `fundir` (autos.js) pasa las normales de enteros a decimales: sin eso los autos por piezas que se funden salen negros
- Tránsito y estacionados cercanos ya usan los autos por piezas en versión liviana

## 3.8 · neón, gama fija y controles

- **Neón** (`ne` en `PARTS`, `ponerNeon` en `carro.js`): variantes fijo, late y dos colores. Sin `ne` definido (rivales, préstamos) lleva contorno; los autos del jugador arrancan en 0. `migrar` le deja el contorno a quien ya venía jugando (`nv`). Color en `save.n`, segundo color en `save.n2`. El estilo sigue dividiendo por 11 con tope 10: nadie bajó de puntaje
- **Gama** (`GAMA` en `controles.js` y `:root` en `index.html`): celeste para elegir y navegar, dorado para plata y premios, verde para mejoras, rojo para lo malo. `--neo` ya no depende del auto
- **Controles** (`controles.js`): `ACC` acciones, `TEC0` y `JOY0` valores de fábrica, `save.tec` y `save.jk` sólo lo cambiado. Una tecla nunca queda en dos acciones. Los ejes se guardan como `a:eje:reposo:tope`, así entran pedales. Las flechas, Enter y Esc siempre mueven el menú; el segundo jugador sigue con teclas fijas (`KEY2`)
- **Sonido:** `au.dir` choques y gomas, `au.vM` motores, `au.vC` ciudad, `au.vN` menú; `au.eM`, `au.eE` y `au.eN` son sus envíos al eco. `save.vo` guarda los volúmenes

## 3.9 · colisiones reales y música propia

- **Colisiones** (`chocarFrente`, `tocaAlgo` en `carrera.js`): hasta 1,7 m del cordón no se prueba nada (el corredor de siempre); de ahí en más se choca contra los polígonos de los edificios (`EG`), los paredones y rejas dibujados (`Z.sol`, los anota `solido`), los cierres de chapa (`trk.cim`) y las vallas del público (`PUB.sol`). Primero se corre el auto hacia la calle, para que los frentes desparejos no lo claven. Si no hay nada, el límite es `AFUERA` (13 m). `bordeFijo`: dónde sigue el límite viejo (bajo nivel, pasajes, bolardos y vías). Las defensas de las curvas (`MURO`) fueron contra la línea de edificación
- Medido con 440 tiros contra veredas y esquinas: los choques sin nada visible cerca bajaron de 89 % a 2 % en cuadras y de 67 % a 1 % en esquinas
- **Tu música** (`PROPIA` en `musica.js`): emisora con archivos del jugador, guardados en IndexedDB (`smu-musica`). No subir temas comerciales al repositorio

## 4.0 · cada tema en su momento

- `radioMomento` en `musica.js`: 1 tranquilo (menú y manejo libre), 2 carrera, 3 pesado (duelos, picadas y persecuciones). La libre se reparte por emisora (`momDe`); la propia, por la marca `m` de cada tema. Hay una cola por momento, así no se repite hasta que pasaron todos. `save.mom` 0 = al azar

## 4.1 · nombre, dificultad y rivales a tu altura

- **Quién corre** (`QUI` en `controles.js`): nombre (`save.nom`, 14 letras) y dificultad antes de la intro. Quien ya jugaba lo ve una vez. `save.nom2` es el segundo jugador. Se cambia en Ajustes, Juego
- **Rivales** (`nivelRivales`, `tuneoRival` en `carrera.js`): `gastado` suma la plata en piezas del auto y `nivGasto` la pasa a nivel de tuneo (0 a 5). Los rivales siguen el 80 % de lo que pasa el nivel de la zona. El auto que traen sube si el tuyo es de un nivel más alto. El ritmo se calcula con `zonaDe`: 70 % de la potencia que te sobra. Si no te sobra, es la cuenta de antes. La plata en estética mejora cómo se ven, no cuánto corren
- Medido con piloto automático: de serie en la zona 1 los tres rivales tienen casi la misma potencia que el jugador; con el auto a full las carreras quedan a pocos segundos
- **Pasar de tema:** botones `.ptm`, y la tecla M también en el menú

## 4.2 · cada auto con su motor

- **`motores.js`** (se carga después de `autos.js`): `MTR` tiene la ficha de cada auto (cilindros, litros, válvulas, CV, corte, aspiración, marchas, tambores) y los dos motores que se le ponen, `s1` (línea pareja, nivel 4) y `s2` (más final, nivel 4). `motorDe(C,mo)` devuelve el motor como quedó. `nomP(pieza,valor,auto)` da el nombre de la pieza para ese auto: no usar `PARTS[..].o[..]` para mostrar
- **Fichas:** datos públicos redondeados. Mirados en la web: Uno SCR 1.6 (89 CV), Fiat 2.0 20v turbo de cinco cilindros, bloque 1.6 con tapa de Palio (1.9 de pista argentino), 2.0 16v en Corsa, 2.0 16v Renault en Clio, Logan, Sandero y Duster, VR6 turbo en Bora, 1.6 turbo de 165 CV en 208 y 308, Ranger con V8 5.0, Hilux con V8. El resto sale de conocimiento general. Los CV del taller son estimados; el manejo sigue saliendo de `SUMA`
- **Manejo:** `rinde` cambia cuánto suma cada pieza de motor según el auto (hasta 28 % en los primeros niveles, igual para todos en el 5). `mt` sale del motor puesto: si le ponés turbo a un aspirado, ahora tarda en cargar
- **Sonido:** `sonidoDe` arma los datos para `vuelta`. Tres, cinco y ocho cilindros, V6, golpeteo gasolero (`di`), ralentí desparejo por levas (`le`), admisión (`ad`). Se fabrican de a una vuelta por cuadro (`pedirMotor`, `colaMotor`) y se guardan catorce. Todo es sintetizado, no hay grabaciones
- Medido: la diferencia típica de espectro entre dos autos es de 5,7 dB; los más parecidos, 206 y Yaris, 1 dB
- **Cuentavueltas:** `caraReloj` dibuja la escala y la zona roja de cada motor

## 4.3 · editor de pistas

- **`editor.js`** (después de `carrera.js`). `mode='edit'` y `ED.on`: `cuadro` llama sólo a `edCuadro`. Las pistas están en `save.pis`; `pisRap` las suma al final de `RAP` como eventos con `mia`
- **Trazado:** usa `trazar` tal cual, así que valen las mismas reglas que en las pistas del juego. `edRevisa` dice qué falta; con algo grave se guarda como borrador (`bo`) y no se puede correr
- **Objetos:** `edDibujo` los dibuja igual en el editor y en la carrera. Al preparar la pista, `edEnPista` deja los choques en `trk.oby` (tramos) y `trk.obp` (postes), y en `trk.bon` los huecos por donde doblan los rivales (`edHuecos`, `edEsquiva`) y el tránsito (`edTransito`)
- **Para agregar un objeto:** sumarlo a `EDK`, `EDH`, `EDAY`, `edDibujo`, `edRad` y, si es macizo, `edSeg`
- **Récords:** el id lleva `rv`, que sube al cambiar el trazado o los objetos. Con rampas la pista es sólo de ida
- **Código para compartir:** `SMU1.` y el JSON en base64. Lo que entra pasa siempre por `edSana`
- Medido: 16 pistas al azar con 14 objetos cada una, todas se terminan; un rival atraviesa algo en 7 de cada 10.000 cuadros

## 4.4 · el editor se gana corriendo

- **Zonas:** `edZonas` le pone a cada esquina la primera zona cuyas pistas pasan a menos de 150 m; hasta 380 m, la más cercana; el resto es de la última. `edDeZona(o)` da la zona más alta que pisa un recorrido. El ajuste "Pistas: todas abiertas" también abre las zonas en el editor, pero no los objetos
- **Objetos:** `EDZ` tiene [zona, precio]; la rampa grande va aparte en `EDZG`. Lo comprado queda en `save.obj`. Una pista de un amigo con objetos que no tenés se puede correr igual
- **Pista por zona cerrada:** se guarda con `z` y aparece como "Se abre en la zona N"; no es borrador (`edMal` contra `edGrave`)

## 4.5 · lo que se le pone a cada auto

- **`kits.js`** (después de `modelos.js`): `KAUT` da a cada auto un estilo y tres llantas; `KEST` tiene los ocho estilos (calle, rally, pista, alemana, japonesa, clasica, chata, campo) con sus números y nombres; `KLLA`, las llantas
- Las piezas nuevas son la cuarta variante: 16 a 20 en `pd`, `pt`, `ki`, `al`, y 16 a 18 en `ll`. Lo comprado se guarda igual que siempre: al cambiar de auto, la pieza pasa y toma la forma del auto nuevo
- **Dibujo:** `carro.js` lee los números con `kitK` y `kitKi`; lo que no es paragolpes ni pollera (faros de rally, toma de techo, defensas, barra antivuelco, parrilla de techo) lo pone `kitExtras`
- El armado típico (`C.R.t`) usa las piezas del modelo, y los rivales las llevan en algo más de la mitad de los casos
- **Plata:** una pista propia paga 11 centavos por metro recorrido (una de 1,7 km a dos vueltas, unos $370 contra $1.320 de antes), y da menos reputación

## 4.6 · rivales con personalidad
- Quince corredores nuevos o rearmados, tres por zona, siempre en el mismo auto y color (`CORR` en carrera.js, del 5 en adelante; `ZCOR(zona)`), más los cinco jefes (0 a 4). `zonaCorre` decide la zona: la del evento, la del lugar o, en Libre, el nivel de tu auto.
- Estilos en noche.js (`ESTI`, `PBA`, `PERS`): ci cierra (sigue tu posición con demora de .55 s, .36 el jefe; no lo hace si está esquivando algo), ar arriesga, es especula (tanque de 6,5 s desde el 73 % de la carrera), pr prolijo (la mitad de la ayuda por distancia, para los dos lados), fo fondo.
- Un especulador sin nada de nitro antes del final no puede seguir a un auto de Leyenda: conserva el de alcance si lo dejás a más de 32 m.
- `save.riv` guarda el mano a mano. Se ve en el cartel de largada y en Guía, Corredores.
- Pruebas: rv.py (estilos), rvz.py (distancias en la zona 5), /tmp/balj.py (dificultad contra la versión anterior).

## 4.7 · estacionados de una mano y editor, segunda vuelta
- **Estacionados:** `w.est` en ciudad.js. Mano única, a la derecha; doble mano, un solo lado, el mismo en toda la calle (sale del nombre). Dos lados en cerca del 10 % de las cuadras y ninguno en otras. Belgrano e Italia quedan como en las fotos. Lo pidió Matías, que conoce la ciudad; no se encontró una norma publicada del municipio. Si dice qué calles van distinto, se agregan por nombre.
- **Objetos nuevos:** pasacalle (zona 2, $500), obra (zona 3, $800), puesto de feria (zona 4, $1.000), colectivo (zona 5, $2.000). Los macizos de cuatro lados salen de `edCaja`; los que llevan texto, de `EDTX`. El dibujo está en `edDibujoMas`.
- **Huecos:** cada objeto guarda también su medio largo (`m`), porque el colectivo y la fila de puestos ocupan más de un auto.
- **Clima y rivales por pista:** `p.w` (sin definir: se elige antes de correr) y `p.ri` (zona de los corredores). Viajan en el código; los códigos viejos siguen andando. `climaDe(e)` reemplaza a `save.rw` en récords y fantasma.
- El aviso de "te cierra" ya no sale en la largada.

## 4.8 · cada zona con su carácter
- `w.amb` (ciudad.js): c centro, r ruta 8 (a menos de 150 m de Illia), v al costado de las vías, b barrio.
- zonas.js: `PESO` (mezcla de tránsito), `GENTE` (cuántos caminan), `camion(ci)` (tres cajas) y los sonidos. `CERRADO` (persianas bajas) está en ciudad.js, porque algunas manzanas se arman al cargar.
- Manejo libre: dieciséis vehículos fijos (`TODOS`) y cada uno sale donde le corresponde (`vaPor`). Los camiones prefieren avenidas.
- Sonido: murmullo en el centro, grillos y perros en los barrios, camiones lejos en la ruta, bocina de tren cerca de las vías. Va por el volumen de ciudad y baja con la velocidad y la lluvia.
- No se encontraron datos del alumbrado por zona: las luces quedaron como estaban.

## 4.9 · entregas y seguir al colectivo
- Siete desafíos nuevos en libre.js (`DES`, siempre al final: el índice es la clave de `save.des`). Cuatro entregas (`envio`) y tres de seguir al colectivo (`bondi`).
- Entregas: paradas como parte del recorrido (`p`), frenar a menos de 25 km/h a 9 m de la luz, +3 s por golpe. `og` es el tiempo de oro, medido con el piloto automático; plata 1,3 y bronce 1,75 veces.
- Colectivo: va en `tran` con la marca `bo` (no usar `f`: es de los autos que vuelan). Recorre hasta 680 m, frena en paradas y por el tránsito. Cuenta el porcentaje del viaje entre 6 y 32 m.
- Los puntos de desafío que caían encima de una carrera quedaban tapados: ahora se corren hasta un lugar libre.
- Prueba: en.py.

## 5.0 · R12, Spin y Falcon

- Índices 38, 39 y 40, siempre al final de `CARS`: el guardado usa la posición
- Niveles: R12 en Barrio ($2.300), Spin en Calle ($5.600), Falcon en Picante ($10.500)
- **Real:** largo, ancho, alto y distancia entre ejes del R12 y la Spin; motores de serie. **Aproximado:** ancho, largo y distancia entre ejes del Falcon (las fuentes no coinciden), voladizos y curvas de la chapa, sacados a ojo de fotos de Wikimedia Commons. **Inventado:** los motores de cambio, los kits y los precios
- Son versiones de época mezcladas: R12 con paragolpes cromado y faro rectangular, Falcon con faro redondo y cola rectangular, Spin anterior al rediseño de 2018. Sin logos
- `terc` en `fichas.py`: largo de la tercera ventanilla (por defecto .40; la Spin usa .56)
- También aparecen estacionados en la calle (`PARADO` en `autos.js`)

## 5.1 · celular

- `celu.js`, cargado antes de `menu.js`. La pantalla acostada usa la clase `cel` y el sensor andando, `acel`; los estilos están al final de `index.html`
- Doblar sale de la orientación (`deviceorientation`), no de la aceleración; `devicemotion` queda de respaldo. `celVuelco` recibe cuánto está volcada la pantalla y `celVolante` lo suaviza por cuadro
- El centro se toma de cómo está el celular en los 2,6 segundos después de largar, hasta 14 grados
- iPhone pide permiso para el sensor con un toque y no deja poner pantalla completa desde la página: para eso hay que agregarlo al inicio
- Sin sensor o sin permiso quedan las flechas. Falta probarlo en celulares de verdad: se probó con sensor y toques simulados
- `save.ac`, `save.acs` y `save.pc`: inclinar, cuánto y pantalla completa

## 5.2 · la voz de cada auto

- `VOZ` en `motores.js`: once números por modelo, puestos a mano (grave, caño, brillo, aspereza, admisión, nota propia, botadores, pulso y caja). Antes salían de una cuenta con el índice. No son grabaciones ni mediciones de los autos reales
- Si se le cambia el motor, pesa más el motor nuevo que el auto
- Nuevo en la síntesis: botadores (tac-tac de los viejos), segunda voz arriba de 5.300 en los de alto giro, silbido de turbo más fuerte en los gasoleros, tono de la caja por auto y burro de arranque (viejo, moderno, gasolero) al escuchar el motor en el taller
- `voces.py` no está en el repo: mide la distancia entre los 41. El par más parecido pasó de 1,5 a 3,3
- 5.2.1: la versión de los archivos se cambia en un solo lugar (`VV` en `index.html`) y en `sw.js`. En la 5.2 había quedado una parte con el número viejo. Si un archivo no baja, reintenta tres veces

## 5.3 · Copa de Clásicos

- `COPA` en `carrera.js`, segunda en Libre; se abre en la zona 2. Corre con R12, Falcon o Cuadrado '88 (`CLA`); si el auto en uso no es clásico, `prest` da un R12 armado (`COPAT`)
- El primer triunfo entrega el Falcon (`save.hecho.copa`); si ya lo tiene, paga $5.000. Siempre en el mismo sentido
- Rivales 20, 21 y 22 de `CORR`: Tito (Falcon), Mirta (R12) y Cacho (Cuadrado '88). Tito además entra en la zona 3 (`ZCOR`), que ahora tiene cuatro
- El diseño acostado (`cel`) ahora también toma las tablets, hasta 900 px de alto

## 5.4 · Autos de la calle, texturas y terminaciones
- Estacionados y tránsito, en compu y celu, son los mismos modelos del juego: `calle.js` trae 27 mallas livianas (920 caras de cerca, 210 de lejos) y una lámina con costado, techo, frente y cola de cada uno. `autoReal` en `ciudad.js` los arma; `FLOTA` dice qué modelos salen por tipo; material `brilla`
- Para rehacerla (si cambia un auto): `modelado/autos/calle_saca.py` saca las vistas del juego y `calle_arma.py` hace el volumen, lo simplifica (pymeshlab) y escribe `calle.js`
- Piso y paredes: `texturas.js`, escaneos de Poly Haven (CC0): asphalt_02, concrete_floor_worn_001, brick_wall_001, bark_brown_02. La vereda de vainillas es propia. Rojo y verde son relieve, azul es tono. `grano` (piso), `muro`/`REVO` (paredes y medianeras), `conCorteza` (troncos)
- Las hojas de los árboles ahora también van en el celu, con menos ramitos (`HOJL`)
- Chapa: `tira`, `crp`, `barrac`, `vcr` al final de `fichas.py`; hueco de patente, reflectores y tercera luz en `piezas.py`. Patente negra o Mercosur según el modelo: `PNUE` en `carro.js`
- Peso medido (celu, triángulos por cuadro): 5.3 entre 1,20 y 2,01 millones; 5.4 entre 1,23 y 2,13. Falta probarlo en un teléfono de verdad

## 5.5 · Siluetas de los sedanes y luces
- Cronos, Corolla, Vento, Cruze, Prisma, Bora y Logan: `sil` en `fichas.py`. Cronos, Corolla y Vento medidos sobre fotos de costado (Wikimedia Commons y carsized.com); Cruze mirando una foto de tres cuartos; Prisma, Bora y Logan ajustados a ojo
- Todos tenían poco vidrio: `mar` (marco de ventanilla) y `crown` (techo) corregidos al final de `fichas.py`. `div`: parante fino de la ventanilla trasera
- Luces de atrás: vidrio propio (`lentet`, `cristalt` en `chapa.js`), el resplandor sale de donde está cada luz (`col`) y el rojo sube al frenar (`roj`)
- Reflejo en gráficos Ultra: `quitar` sacaba de la lista materiales compartidos y desde la tercera carrera quedaban mal; corregido
- Detalle fino en postes, cordones, cornisas, portones y persianas: `LISO_`, `conGrano`, `muro`. `SIMPLE` los apaga en el celu y en Liviano; pasados los 55 m no se calculan. Peso en la compu igual a la 5.4

## 6.2 · Los autos en el piso y pintura con barniz

- Autos espejados (`espejarAutos` en efectos.js): antes de cada cuadro se dibujan sólo los autos (capa 1) dados vuelta por el plano donde apoyan, en una imagen de media pantalla (`ESA.t`). El asfalto (`grano`) la lee desenfocada y rota por las piedritas; en los charcos se ve nítida. `capaAuto` deja afuera sombras y haces del piso. También en la portada y el menú (`pisoMenu`). No va en celular, Liviano ni pantalla partida.
- Faroles en la chapa (`faroles()`, uniforme `FARO`): los seis más cercanos dan un brillo que corre por la carrocería. Cada zona guarda los suyos en `Z.lum`.
- `laca` (autos.js): de noche toda pintura tiene un mínimo de reflejo. El cubo del reflejo vivo pasó de 128 a 256, y en Ultra se actualizan dos caras por cuadro.
- De noche se apaga el brillo de la luz direccional en la pintura: dejaba una mancha blanca fija en el baúl. `quema.py` lo revisa.
- La luz de los faroles en la calle (`MAT.luz`) se dibujaba 16 cm arriba y tapaba la parte de abajo de las gomas. Ahora hay dos dibujos de la misma malla: `luc` al ras del asfalto y `luz` en la vereda (`LUCM`, en `Geo.mesh`).
- Prueba nueva en la carpeta de trabajo: `noc3.py` (autos de cerca, menú y concesionaria).

## 6.1 · Noche con asfalto húmedo

- Pedido de Matías: llevar la imagen hacia el estilo de la segunda época del género. Todo es propio, sin archivos de otros juegos.
- `HUM` (carrera.js): el asfalto de noche siempre está húmedo. `AGUA` vale 1 con lluvia, .6 húmedo y 0 seco; `hu` en `grano` distingue los dos. Húmedo: más oscuro, espejo suave cortado por las piedritas y pocos charcos. El agarre no cambia si no llueve. En el celular no se dibuja la ciudad espejada, sólo las estelas.
- Estelas (`estela` en ciudad.js): cada farol y semáforo se estira en el piso. El punto va en el lugar espejado y cada píxel calcula en qué parte del piso cae, así los autos lo tapan. `ESR.alt` es la altura de la cámara y se actualiza en `sc.onBeforeRender`. En pantalla partida van apagadas.
- `lucesPiso()` (efectos.js): estelas rojas de los autos, más fuertes al frenar, y faros de los que vienen.
- Pantalla (`efectos.js`): segundo halo, más ancho; sombras azules y luces cálidas; más contraste.
- Cielo con resplandor de ciudad en el horizonte. Copas y frentes un poco más oscuros.
- El humo tapa en vez de sumar luz (se quemaba en blanco al acelerar parado).
- Si la compu no da, en automático primero se apaga la ciudad espejada y después los efectos.
- En la carpeta de trabajo: `noc.py` y `noc2.py` sacan fotos de comparación; `negro.py` revisa que ningún cuadro salga negro ni quemado.

## 6.0 · Sonidos nuevos, tránsito y arreglos

- `muestras.js` (2,1 MB, lo arma `herramientas/muestras.py`): bucles de motor de 4, 6 y 8 cilindros a varias vueltas, con y sin el pie, y grabaciones de arranque, gomas y golpes. `vueltaM()` en `sonido.js` toma el bucle más parecido, lo lleva a las vueltas justas y le pone el caño, el brillo y los ruidos de cada auto (`VOZ`). Si falta el archivo, suena lo fabricado de antes. `oido.py` mide los 41 motores.
  - Base de motores: renders de engine-sim (Ange Yaghi, MIT) publicados en tesla-pi (BSD-3, Copyright 2022 Marc Dubois y 2026 Tesla-Pi contributors). No son grabaciones: es un motor simulado.
  - Grabaciones CC0, tomadas de theworker02/car-engine-sound-library: Freesound 737642 (Kraftaggregat), 32416 (KRAFTWERK2K1) y 815853 (Mihacappy); derrapes de BigSoundBank. Golpes: Kenney, Impact Sounds (CC0).
  - Falta: palanca de cambios y freno de mano grabados (paquete "Some sounds" de OpenGameArt, CC0).
- Pintura: cada triángulo usa una sola hoja de la textura. Antes, los que cruzaban el medio mezclaban dos y el vinilo se veía roto en baúl y trompa (`uvEn` en `chapa.js`). `baul.py` lo muestra.
- Tránsito: se interpola entre puntos de la pista (avanzaba de a dos metros), mantiene distancia (`filaTransito`), choca entre sí y con los rivales (`entreTransito`) y hay menos: 1 más uno cada 800 m, con un solo colectivo o camión por carrera.
- Rivales: chocan contra postes, carteles, semáforos y árboles (`rivalPalos`) y ya no se suben a la vereda.
- Nitro: en carrera no se junta solo, y si se vacía hay que soltar el botón y juntar un poco (`nitT`).
- Fuego del nitro: sale de cada caño real (`BOC` en `carro.js`).
- Daño: se ve durante la carrera y el auto vuelve sano al terminar. Se sacó el botón de arreglar.
- Atajos: señal vial chica en la esquina en vez del cartel grande.
- Colectivos parados y en marcha se inclinan con la cuesta (`enCuesta`).
- Derrape: ahora corren tres rivales que se cruzan en las curvas, chocan con vos y suman puntos (`a.pd` es su puntaje final, apenas abajo de cada medalla; `a.sum` lo que llevan). La tabla va por puntos. Se gana igual que antes, llegando a la meta de puntos. En la playa del shopping y de a dos no hay rivales. `drif.py` y `drif2.py` sacan fotos.
- Serena dejó de ser un personaje dibujado: es un asistente de a bordo, una flecha verde de navegador (`SERI`).

## 5.9 · La ciudad desde el cielo y seguir donde estabas

- `aerea.js`: foto aérea de noche de toda la ciudad del juego (4096 x 3218, 1,1 MB). Se saca con `herramientas/aerea.py todo` (154 cuadros de 360 m mirando la ciudad desde arriba) y se une con `herramientas/aereajunta.py`. Si cambian las calles o los edificios, hay que volver a sacarla y subir el `?v=` en `aereaPide()`.
- `cielo.js`, mapas del menú: `vista()` dibuja la foto con la pista encendida, y `vistaAnima()` hace correr una luz por el recorrido.
- `cielo.js`, la bajada: al salir en modo libre, tres saltos hacia arriba, paneo hasta la pista y tres saltos hacia abajo (`CIE.S`). Los de cerca son la ciudad de verdad; los de lejos, la foto. La carrera se arma durante el paneo. Espacio la saltea.
- `cielo.js`, recargas: el juego no se recarga solo, pero la página puede hacerlo (versión nueva del artifact, poca memoria, F5). Cada 2 s se anota qué estabas haciendo y, si vuelve a abrir antes de 25 s, sigue ahí sin pasar por la portada. Si se cae la placa de video, recarga y sigue.
- Pruebas: `baja.py` (fotos de cada paso) y `sigue.py` (recargas con el juego andando).

## 5.8 · Atajos, Serena nueva y corredores con nombre de animé

- Atajos (final de `pista.js`): cada variante que acorta más de 25 m lleva cartel dorado en la entrada, flechas en el piso y línea dorada en el mapa chico. `e.ata` (lista de puntos) elige uno a mano; así va el de Vuelta a la plaza, por Perón (216 m menos). `variantes` ya no acepta caminos que acorten más de 210 m, porque regalaban la carrera. No todas las carreras tienen.
- Primera carrera: Serena muestra el atajo, avisa cuándo frenar al salir y lo repite en la segunda vuelta. Ahí los rivales van un 5,5 % más lentos, y 3 % más por cada derrota. Con piloto de prueba flojo: con atajo gana, sin atajo llega cuarto (`ata.py`).
- Serena tiene retrato nuevo, estilo animé, dibujo propio.
- Corredores con nombres que son guiños a animé de los 80, 90 y 2000. `nombresNuevos()` pasa el mano a mano guardado de los nombres de antes (`NOMV`).

## 5.7 · Serena y el menú nuevo

- `serena.js` va último y es el que llama a `arrancarJuego()`: recién ahí se dibuja el menú, con todo cargado.
- Serena acompaña las cinco carreras de la zona 1. `save.ser` es el paso (0 a 4; 5 = recorrido terminado; sin definir = partida vieja, pregunta). `SERL` son los avisos de cada carrera (`si` cuándo aparece, `ok` cuándo se da por aprendido) y `SERM` lo que dice en el menú. Cada paso abre un sistema: plata y gomas, motor y caja, nitro y estética, sponsors, y al final concesionaria, calle libre y zona 2.
- Perder dos veces deja seguir, pero Rulo pide las otras cuatro ganadas: `serDebe()` dice cuál falta y Correr va a esa.
- En Ajustes, Juego: saltear o repetir el recorrido, y nivel de los rivales.
- Menú de inicio: lista corta (`inicioLista`), una cosa grande (Correr) y las secciones sin cajas. El sponsor ya no corta el paso: es una fila que se abre si querés (`SPV`).
- Pruebas: `guiada.py` juega el recorrido entero con piloto automático; `guiab.py` prueba el final, la partida vieja, el teclado y el celular; `menus.py` saca fotos de cada sección.

## 5.6 · Manejo con peso, charcos y autos
Pedido de Matías el 1/1/2027, después de probar la 5.5: portada que titila, rivales que parpadean, auto liviano, cambio sin ruido, saltos que rebotan.
- **Portada:** `toma` deja `TIT.esp` y `titulo` no muestra nada hasta que `faltaCiudad` dice que la cuadra está armada
- **Rivales:** `tapaCamara` los esconde sólo si la cámara quedó adentro de la carrocería. Al tocarse se separan en varios cuadros (`qs` en `choques.js`, `sv` en `entreRivales`) y ya no giran por un roce
- **Peso:** `EMPUJE` .43 y `RIVAC` 6.9 (antes .54 y 8.4; el Uno pasa de 6,6 a 8 s de 0 a 100), resortes más lentos en `posar`, dirección que tarda más a alta velocidad, `bache` es el ruido del piso
- **Saltos:** `GRAV` 17 (antes 13), `asentar` hunde la suspensión y la vuelta está muy frenada
- **Picada:** el cambio suena, corta y tira; el premio por cambiar perfecto es empuje durante .55 s (`emp`), no velocidad de golpe. Sonidos `cambio` y `chilla2` en `sonido.js`
- **Lluvia:** `AGUA` prende el modo mojado en `grano`. Los charcos salen de `agh` (manchas), la foto del asfalto y la cuneta. La ciudad espejada se dibuja sólo cuando llueve; en la compu también refleja árboles y postes
- **Cronos, Corolla y Vento:** trompas y colas mirando fotos de Wikimedia Commons. En `piezas.py`: `pozo` (nichos), `niebla`, `filoF`/`filoT` (cromados), `refl`, `pr` (perfil de la cola)
- **Autos estacionados:** `calle_arma.py` con tres niveles (1700, 920 y 210 triángulos; el celu usa los dos últimos). Cada cara toma sólo la vista desde la que se la ve
- Pruebas nuevas en la carpeta de trabajo: `acel.py`, `salto.py`, `porta.py`, `moja.py`, `cerca.py`
