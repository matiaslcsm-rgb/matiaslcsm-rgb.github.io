# Medianoche San Miguel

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
| Pausa | P o Escape | Pausa |
| Volver a la calle | R | Pausa → Volver a la calle |

## Qué tiene

- **La ciudad:** 3,2 × 2,8 km con las calles, los 21.246 edificios y sus alturas medidas, la catedral, la plaza, la estación, la municipalidad, las vías, las manos de las calles principales, las subidas y bajadas del terreno y el bajonivel de España
- **Las calles como son:** Belgrano adoquinada y con palmeras, carril de colectivos en Perón, barrios de hormigón con arbolado, autos estacionados, marquesinas y carteles, según fotos de calle
- **Manejo:** agarre por eje, peso que se mueve al frenar y doblar, derrape que se sostiene con el volante, suspensión, pendientes y roces que deslizan
- **Modo carrera:** 25 eventos en 5 zonas, con un jefe en cada una
- **Seis modos:** circuito, sprint, picada con cambios, derrape, eliminación y duelo
- **Carrera rápida:** ida o vuelta, clima, tránsito y un generador de circuitos
- **Manejo libre** con tránsito, colectivos y semáforos
- **Seis autos** estilo años 90, de diseño propio, con nueve piezas para tunear

El progreso se guarda en el navegador (`localStorage`).

## Archivos

| Archivo | Qué hace |
| --- | --- |
| `index.html` | Pantallas y estilos |
| `ciudad.js` | Calles, edificios, luces y reflejos |
| `autos.js` | Autos, tuneo y tránsito |
| `carrera.js` | Eventos, manejo, rivales, sonido y menús |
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

Los frentes y carteles son genéricos: cada rubro está donde figura en el mapa, sin usar nombres comerciales.
