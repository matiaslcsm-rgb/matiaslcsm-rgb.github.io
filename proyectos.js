// Cada proyecto es una entrada de esta lista. Para sumar uno, copiá un bloque { ... }, pegalo y cambiá los textos.
// seccion: "juegos", "apps", "conceptos", "videos" o "arte".
// estado: un texto corto, por ejemplo "Jugable", "En desarrollo", "Prototipo", "Pausado".
// links: botones de la tarjeta (texto + dirección). Si no tiene, dejalo como [].
// imagen (opcional): ruta a una foto, por ejemplo "img/lluvia.jpg". Si no hay, se dibuja una tapa con el emoji y el color.
// destacado: true para que aparezca primero.

// Tus redes: cuando abras cada cuenta, pegá el link entre las comillas y aparece el botón arriba.
const REDES = {
  tiktok: "",
  youtube: "",
  instagram: "",
  github: "https://github.com/matiaslcsm-rgb",
};

const PROYECTOS = [
  {
    titulo: "Lluvia",
    seccion: "juegos",
    emoji: "🌧️",
    color: "#3b82f6",
    estado: "En desarrollo · 5.ª temporada",
    destacado: true,
    resumen:
      "Ocho jugadores, cada uno en su arena bajo la lluvia de Aguaverde. Armás tu kit con habilidades de cualquier " +
      "personaje, sobrevivís hordas, apilás ítems y peleás duelos con reglas locas mientras los demás apuestan.",
    hechoCon: "JavaScript · hecho con Claude",
    links: [],
  },
  {
    titulo: "MATCH",
    seccion: "juegos",
    emoji: "🤖",
    color: "#a855f7",
    estado: "Jugable",
    destacado: true,
    resumen:
      "Un show de competencia futurista en vivo, en 3D: elegís competidor, drafteás habilidades de todos, comprás " +
      "ítems y sobrevivís oleadas de robots, duelos y jefes. Gana el último en pie. También tuvo un pase a Godot.",
    hechoCon: "JavaScript 3D · Godot",
    links: [
      { texto: "Jugar", url: "https://matiaslcsm-rgb.github.io/match/" },
      { texto: "Código", url: "https://github.com/matiaslcsm-rgb/match" },
    ],
  },
  {
    titulo: "Chaos",
    seccion: "juegos",
    emoji: "⚔️",
    color: "#ef4444",
    estado: "En desarrollo",
    resumen:
      "Una versión 2D y para navegador del modo Custom Hero Chaos: vos y 7 rivales de la IA contra oleadas, cada uno " +
      "armando su kit con habilidades de cualquier héroe.",
    hechoCon: "JavaScript 2D",
    links: [{ texto: "Código", url: "https://github.com/matiaslcsm-rgb/chaos" }],
  },
  {
    titulo: "Arena de robots",
    seccion: "juegos",
    emoji: "🦾",
    color: "#f59e0b",
    estado: "Prototipo jugable",
    resumen: "Batalla de robots armados por piezas, en 3D con estética de PlayStation 1.",
    hechoCon: "JavaScript 3D",
    links: [
      { texto: "Jugar", url: "https://matiaslcsm-rgb.github.io/arena-robots/" },
      { texto: "Código", url: "https://github.com/matiaslcsm-rgb/arena-robots" },
    ],
  },
  {
    titulo: "RTS espacial",
    seccion: "juegos",
    emoji: "🪐",
    color: "#06b6d4",
    estado: "Prototipo jugable",
    resumen:
      "Estrategia en tiempo real en el espacio: una galaxia de 30 sistemas, colonias que se manejan por dentro y " +
      "combate a distintas escalas.",
    hechoCon: "JavaScript",
    links: [
      { texto: "Jugar", url: "https://matiaslcsm-rgb.github.io/rts-espacial/" },
      { texto: "Código", url: "https://github.com/matiaslcsm-rgb/rts-espacial" },
    ],
  },
  {
    titulo: "Custom Hero Chaos, primera versión",
    seccion: "juegos",
    emoji: "🧪",
    color: "#64748b",
    estado: "Primer intento",
    resumen: "El primer experimento: de acá salieron MATCH, Chaos y Lluvia.",
    hechoCon: "JavaScript",
    links: [{ texto: "Jugar", url: "https://matiaslcsm-rgb.github.io/custon-hero-chaos/" }],
  },
  {
    titulo: "Doro Drop",
    seccion: "apps",
    emoji: "📥",
    color: "#22c55e",
    estado: "En uso",
    resumen:
      "Herramienta para un equipo de comunicación: bajar videos y fotos de las redes y convertir o editar archivos " +
      "desde el navegador, sin subir nada a internet. Corre en tu propia PC.",
    hechoCon: "Python",
    links: [{ texto: "Código", url: "https://github.com/matiaslcsm-rgb/Dorodrop" }],
  },
  {
    titulo: "App de pedidos para una hamburguesería",
    seccion: "apps",
    emoji: "🍔",
    color: "#f97316",
    estado: "Demo",
    resumen: "Prototipo de una página para que los clientes de un local armen y manden su pedido desde el celular.",
    hechoCon: "HTML",
    links: [],
  },
  {
    titulo: "Aguaverde y los Paraguas",
    seccion: "conceptos",
    emoji: "☂️",
    color: "#14b8a6",
    estado: "Mundo en construcción",
    resumen:
      "El lore detrás de Lluvia: una ciudad donde nunca para de llover y los Paraguas que la cuidan. Personajes, " +
      "barrios y temporadas que crecen con el juego.",
    hechoCon: "Escrito con Claude",
    links: [],
  },
];
