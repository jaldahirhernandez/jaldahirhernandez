/**
 * Sprites originales en pixel art. Cada letra es un color de la paleta; "." es transparente.
 * Nubes e íconos. El personaje está en personaje.mjs.
 */

// El personaje (cuerpo y retrato) está en personaje.mjs.
export { BOCA, CARRERA, DE_PIE, PALETA_PERSONAJE, PARPADO, RETRATO } from "./personaje.mjs";

export const NUBE = [
  "....WWWW......",
  "..WWWWWWWW.WW.",
  ".WWWWWWWWWWWWW",
  "WWWWWWWWWWWWWW",
  ".LLLLLLLLLLLL.",
];
export const PALETA_NUBE = { W: "#f3efff", L: "#b9b3e6" };

/** Íconos de 7 x 7. */
export const ICONOS = {
  espada: [
    "......#",
    ".....#w",
    "..#.#w.",
    "...#w..",
    "..#o#..",
    ".#..#..",
    "#......",
  ],
  cofre: [
    ".#####.",
    "#ooooo#",
    "#######",
    "#oo#oo#",
    "#oo#oo#",
    "#ooooo#",
    "#######",
  ],
  trofeo: [
    "#######",
    "#ooooo#",
    ".#ooo#.",
    "..#o#..",
    "...#...",
    "..###..",
    ".#####.",
  ],
  corazon: [
    ".##.##.",
    "#rr#rr#",
    "#rrrrr#",
    "#rrrrr#",
    ".#rrr#.",
    "..#r#..",
    "...#...",
  ],
  moneda: [
    "..###..",
    ".#ooo#.",
    "#oowoo#",
    "#oowoo#",
    "#oowoo#",
    ".#ooo#.",
    "..###..",
  ],
  mision: [
    "...#...",
    "..#o#..",
    ".#o#o#.",
    "#oo#oo#",
    ".#ooo#.",
    "..#o#..",
    "...#...",
  ],
  completada: [
    "#######",
    "#.....#",
    "#....v#",
    "#v..v.#",
    "#.vv..#",
    "#.....#",
    "#######",
  ],
  candado: [
    "..###..",
    ".#...#.",
    ".#...#.",
    "#######",
    "#ggKgg#",
    "#ggKgg#",
    "#######",
  ],
  gema: [
    "..#..",
    ".###.",
    "#####",
    ".###.",
    "..#..",
  ],
  sobre: [
    ".......",
    "#######",
    "##www##",
    "#w#w#w#",
    "#ww#ww#",
    "#wwwww#",
    "#######",
  ],
  maletin: [
    "..###..",
    ".#...#.",
    "#######",
    "#ooooo#",
    "###w###",
    "#ooooo#",
    "#######",
  ],
  disco: [
    "######.",
    "#cwwc##",
    "#cwwcc#",
    "#ccccc#",
    "#cwwwc#",
    "#cwwwc#",
    "#######",
  ],
  mapa: [
    "#######",
    "#vvvcc#",
    "#vrvcc#",
    "#vvrvc#",
    "#vrvrv#",
    "#vvvvv#",
    "#######",
  ],
  birrete: [
    "...#...",
    "..###..",
    ".#####.",
    "#######",
    "..###.#",
    "..###.#",
    "......#",
  ],
  edificio: [
    ".#####.",
    ".#.#.#.",
    ".#####.",
    ".#.#.#.",
    ".#####.",
    ".##.##.",
    "#######",
  ],
  persona: [
    "..###..",
    "..###..",
    "...#...",
    ".#####.",
    "...#...",
    "..#.#..",
    ".#...#.",
  ],
  palomita: [
    ".......",
    "......v",
    ".....vv",
    "v...vv.",
    "vv.vv..",
    ".vvv...",
    "..v....",
  ],
};

/** Colores de los íconos. */
export const PALETA_ICONOS = {
  "#": "#120d1f",
  K: "#120d1f",
  o: "#ffd23f",
  w: "#f4f1ff",
  r: "#ff4d6d",
  v: "#7be05a",
  g: "#a3a8d6",
  c: "#5fe0ff",
};
