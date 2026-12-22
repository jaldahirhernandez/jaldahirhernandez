/**
 * Herramientas de pixel art para SVG: fuente de 5x7, sprites, ventanas estilo RPG
 * y el armado del archivo SVG. Todo se dibuja con rectángulos alineados a una rejilla,
 * así que se ve nítido a cualquier tamaño.
 */

/* =================== Paleta =================== */
export const TINTA = "#120d1f";
export const BLANCO = "#f4f1ff";
export const AMARILLO = "#ffd23f";
export const NARANJA = "#ff9a2e";
export const CIAN = "#5fe0ff";
export const VERDE = "#7be05a";
export const GRIS = "#a3a8d6";
export const ROSA = "#ff6b9a";
export const SOMBRA = "#080a2e";

/* =================== Fuente 5x7 =================== */
const GLIFOS = {
  A: [".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  B: ["####.", "#...#", "#...#", "####.", "#...#", "#...#", "####."],
  C: [".###.", "#...#", "#....", "#....", "#....", "#...#", ".###."],
  D: ["####.", "#...#", "#...#", "#...#", "#...#", "#...#", "####."],
  E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
  F: ["#####", "#....", "#....", "####.", "#....", "#....", "#...."],
  G: [".###.", "#...#", "#....", "#.###", "#...#", "#...#", ".####"],
  H: ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  I: [".###.", "..#..", "..#..", "..#..", "..#..", "..#..", ".###."],
  J: ["..###", "...#.", "...#.", "...#.", "#..#.", "#..#.", ".##.."],
  K: ["#...#", "#..#.", "#.#..", "##...", "#.#..", "#..#.", "#...#"],
  L: ["#....", "#....", "#....", "#....", "#....", "#....", "#####"],
  M: ["#...#", "##.##", "#.#.#", "#.#.#", "#...#", "#...#", "#...#"],
  N: ["#...#", "#...#", "##..#", "#.#.#", "#..##", "#...#", "#...#"],
  O: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  P: ["####.", "#...#", "#...#", "####.", "#....", "#....", "#...."],
  Q: [".###.", "#...#", "#...#", "#...#", "#.#.#", "#..#.", ".##.#"],
  R: ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"],
  S: [".####", "#....", "#....", ".###.", "....#", "....#", "####."],
  T: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."],
  U: ["#...#", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  V: ["#...#", "#...#", "#...#", "#...#", "#...#", ".#.#.", "..#.."],
  W: ["#...#", "#...#", "#...#", "#.#.#", "#.#.#", "#.#.#", ".#.#."],
  X: ["#...#", "#...#", ".#.#.", "..#..", ".#.#.", "#...#", "#...#"],
  Y: ["#...#", "#...#", ".#.#.", "..#..", "..#..", "..#..", "..#.."],
  Z: ["#####", "....#", "...#.", "..#..", ".#...", "#....", "#####"],
  0: [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
  1: ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
  2: [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
  3: ["####.", "....#", "....#", ".###.", "....#", "....#", "####."],
  4: ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
  5: ["#####", "#....", "####.", "....#", "....#", "#...#", ".###."],
  6: [".###.", "#....", "#....", "####.", "#...#", "#...#", ".###."],
  7: ["#####", "....#", "...#.", "..#..", ".#...", ".#...", ".#..."],
  8: [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
  9: [".###.", "#...#", "#...#", ".####", "....#", "....#", ".###."],
  " ": ["...", "...", "...", "...", "...", "...", "..."],
  ".": [".", ".", ".", ".", ".", ".", "#"],
  ",": ["..", "..", "..", "..", "..", ".#", "#."],
  ":": [".", ".", "#", ".", ".", "#", "."],
  "!": ["#", "#", "#", "#", "#", ".", "#"],
  "¡": ["#", ".", "#", "#", "#", "#", "#"],
  "?": [".###.", "#...#", "....#", "...#.", "..#..", ".....", "..#.."],
  "¿": ["..#..", ".....", "..#..", ".#...", "#....", "#...#", ".###."],
  "-": ["...", "...", "...", "###", "...", "...", "..."],
  "/": ["....#", "...#.", "...#.", "..#..", ".#...", ".#...", "#...."],
  "+": [".....", "..#..", "..#..", "#####", "..#..", "..#..", "....."],
  "·": [".", ".", ".", "#", ".", ".", "."],
  "(": ["..#", ".#.", "#..", "#..", "#..", ".#.", "..#"],
  ")": ["#..", ".#.", "..#", "..#", "..#", ".#.", "#.."],
  "@": [".###.", "#...#", "#.###", "#.#.#", "#.###", "#....", ".###."],
  "&": [".##..", "#..#.", "#.#..", ".#...", "#.#.#", "#..#.", ".##.#"],
  "'": ["#", "#", ".", ".", ".", ".", "."],
  "▶": ["#...", "##..", "###.", "####", "###.", "##..", "#..."],
  "▼": [".......", "#######", ".#####.", "..###..", "...#...", ".......", "......."],
  "▲": [".......", "...#...", "..###..", ".#####.", "#######", ".......", "......."],
  "★": ["..#..", "..#..", "#####", ".###.", ".###.", ".#.#.", "#...#"],
  "♥": [".#.#.", "#####", "#####", "#####", ".###.", "..#..", "....."],
  "✔": [".....", "....#", "...##", "#.##.", "###..", ".#...", "....."],
  "©": ["..###..", ".#...#.", "#.###.#", "#.#...#", "#.###.#", ".#...#.", "..###.."],
};

/** Letras con acento: letra base + marca dibujada encima (filas negativas). */
const ACENTUADAS = {
  Á: ["A", "agudo"], É: ["E", "agudo"], Í: ["I", "agudo"], Ó: ["O", "agudo"], Ú: ["U", "agudo"],
  Ñ: ["N", "tilde"], Ü: ["U", "dieresis"],
};
const MARCAS = {
  agudo: ["...#.", "..#..", "....."],
  tilde: [".##.#", "#.##.", "....."],
  dieresis: [".....", ".#.#.", "....."],
};

function glifo(c) {
  if (GLIFOS[c]) return { filas: GLIFOS[c], marca: null };
  const a = ACENTUADAS[c];
  if (a) return { filas: GLIFOS[a[0]], marca: MARCAS[a[1]] };
  return { filas: GLIFOS["?"], marca: null };
}

const letras = (cadena) => [...cadena.toUpperCase()];

/** Ancho de un texto en píxeles de fuente. */
export function anchoTexto(cadena, espacio = 1) {
  const cs = letras(cadena);
  return cs.reduce((w, c, i) => w + glifo(c).filas[0].length + (i < cs.length - 1 ? espacio : 0), 0);
}

/** Píxeles encendidos de un texto, como pares [x, y] en píxeles de fuente. */
export function pixelesTexto(cadena, espacio = 1) {
  const pts = [];
  let cx = 0;
  for (const c of letras(cadena)) {
    const { filas, marca } = glifo(c);
    filas.forEach((fila, y) => [...fila].forEach((p, x) => p === "#" && pts.push([cx + x, y])));
    if (marca) marca.forEach((fila, i) => [...fila].forEach((p, x) => p === "#" && pts.push([cx + x, i - marca.length])));
    cx += filas[0].length + espacio;
  }
  return pts;
}

/* =================== Rectángulos =================== */
export const r2 = (v) => Math.round(v * 100) / 100;

/** Convierte píxeles en rectángulos, juntando los que están seguidos en la misma fila. */
export function rects(pts, { x = 0, y = 0, px = 1, fill } = {}) {
  const filas = new Map();
  for (const [a, b] of pts) {
    if (!filas.has(b)) filas.set(b, []);
    filas.get(b).push(a);
  }
  const color = fill ? ` fill="${fill}"` : "";
  let s = "";
  for (const [b, xs] of filas) {
    xs.sort((m, k) => m - k);
    let ini = xs[0];
    let fin = xs[0];
    const cerrar = () => {
      s += `<rect x="${r2(x + ini * px)}" y="${r2(y + b * px)}" width="${r2((fin - ini + 1) * px)}" height="${r2(px)}"${color}/>`;
    };
    for (let i = 1; i < xs.length; i++) {
      if (xs[i] === fin) continue;
      if (xs[i] === fin + 1) fin = xs[i];
      else {
        cerrar();
        ini = fin = xs[i];
      }
    }
    cerrar();
  }
  return s;
}

/** Igual que rects(), pero todo en un solo trazo (sirve para recortes y es más ligero). */
export function trazo(pts, { x = 0, y = 0, px = 1 } = {}) {
  const filas = new Map();
  for (const [a, b] of pts) {
    if (!filas.has(b)) filas.set(b, []);
    filas.get(b).push(a);
  }
  let d = "";
  for (const [b, xs] of filas) {
    xs.sort((m, k) => m - k);
    let ini = xs[0];
    let fin = xs[0];
    const cerrar = () => {
      d += `M${r2(x + ini * px)} ${r2(y + b * px)}h${r2((fin - ini + 1) * px)}v${r2(px)}h${r2(-(fin - ini + 1) * px)}z`;
    };
    for (let i = 1; i < xs.length; i++) {
      if (xs[i] === fin) continue;
      if (xs[i] === fin + 1) fin = xs[i];
      else {
        cerrar();
        ini = fin = xs[i];
      }
    }
    cerrar();
  }
  return d;
}

export const rect = (x, y, w, h, fill, extra = "") =>
  `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="${fill}"${extra}/>`;

/* =================== Texto con efectos =================== */
let contador = 0;
export const nuevoId = (prefijo) => `${prefijo}${++contador}`;

/**
 * Texto pixelado. x, y y px en unidades del SVG; y es la parte de arriba de las letras
 * (los acentos quedan por encima). Devuelve el SVG y el ancho.
 */
export function texto(cadena, opciones) {
  const {
    x, y, px, fill = BLANCO, sombra = SOMBRA, sombraDist = 1, contorno = null,
    alinear = "izq", espacio = 1, clase = "", estilo = "",
  } = opciones;
  const ancho = anchoTexto(cadena, espacio) * px;
  let x0 = alinear === "centro" ? x - ancho / 2 : alinear === "der" ? x - ancho : x;
  x0 = Math.round(x0 / px) * px;
  const id = nuevoId("t");
  let s = `<defs><path id="${id}" d="${trazo(pixelesTexto(cadena, espacio), { px })}"/></defs>`;
  s += `<g${clase ? ` class="${clase}"` : ""}${estilo ? ` style="${estilo}"` : ""}>`;
  if (sombra) s += `<use href="#${id}" x="${r2(x0 + px * sombraDist)}" y="${r2(y + px * sombraDist)}" fill="${sombra}"/>`;
  if (contorno) {
    for (const [dx, dy] of [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]]) {
      s += `<use href="#${id}" x="${r2(x0 + dx * px)}" y="${r2(y + dy * px)}" fill="${contorno}"/>`;
    }
  }
  s += `<use href="#${id}" x="${r2(x0)}" y="${r2(y)}" fill="${fill}"/></g>`;
  return { svg: s, ancho, x0, id };
}

/** Parte un texto en renglones que caben en `max` caracteres. */
export function partir(cadena, max) {
  const renglones = [];
  let actual = "";
  for (const palabra of cadena.split(" ")) {
    if (!actual) actual = palabra;
    else if ((actual + " " + palabra).length <= max) actual += " " + palabra;
    else {
      renglones.push(actual);
      actual = palabra;
    }
  }
  if (actual) renglones.push(actual);
  return renglones;
}

/* =================== Sprites =================== */
/** Dibuja un sprite a partir de un mapa de texto y una paleta (una letra por color). */
export function sprite(mapa, paleta, { x = 0, y = 0, px = 1 } = {}) {
  const porColor = {};
  mapa.forEach((fila, j) =>
    [...fila].forEach((c, i) => {
      if (c !== "." && paleta[c]) (porColor[c] ??= []).push([i, j]);
    }),
  );
  return Object.entries(porColor)
    .map(([c, pts]) => `<path fill="${paleta[c]}" d="${trazo(pts, { x, y, px })}"/>`)
    .join("");
}

/** Revisa que todas las filas de un sprite midan lo mismo (ayuda a encontrar errores al dibujar). */
export function revisarSprite(nombre, mapa) {
  const ancho = mapa[0].length;
  mapa.forEach((fila, i) => {
    if (fila.length !== ancho) throw new Error(`Sprite ${nombre}: la fila ${i} mide ${fila.length}, se esperaba ${ancho}`);
  });
}

/* =================== Ventana estilo RPG =================== */
/** Caja azul con borde blanco y esquinas recortadas. Medidas en celdas de la rejilla P. */
export function ventana({ x, y, w, h, P, capas = [TINTA, BLANCO, BLANCO, "#7b84c9"], relleno = "url(#azul)" }) {
  const cruz = (i, color) =>
    rect((x + i + 1) * P, (y + i) * P, (w - 2 * i - 2) * P, (h - 2 * i) * P, color) +
    rect((x + i) * P, (y + i + 1) * P, (w - 2 * i) * P, (h - 2 * i - 2) * P, color);
  const n = capas.length;
  return capas.map((c, i) => cruz(i, c)).join("") + rect((x + n) * P, (y + n) * P, (w - 2 * n) * P, (h - 2 * n) * P, relleno);
}

/** Rectángulo con las esquinas recortadas un pixel (en unidades del SVG). */
export function caja(x, y, w, h, color, p = 2) {
  return rect(x + p, y, w - 2 * p, h, color) + rect(x, y + p, w, h - 2 * p, color);
}

const GRADIENTE_AZUL = `<linearGradient id="azul" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#3349c6"/><stop offset=".16" stop-color="#3349c6"/>
<stop offset=".16" stop-color="#2a3db3"/><stop offset=".34" stop-color="#2a3db3"/>
<stop offset=".34" stop-color="#2333a0"/><stop offset=".55" stop-color="#2333a0"/>
<stop offset=".55" stop-color="#1c2a8c"/><stop offset=".78" stop-color="#1c2a8c"/>
<stop offset=".78" stop-color="#162277"/><stop offset="1" stop-color="#162277"/>
</linearGradient>`;

/* =================== Archivo SVG =================== */
const escapar = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export function documento(w, h, cuerpo, { titulo, css = "", defs = "" }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" role="img" aria-label="${escapar(titulo)}">
<title>${escapar(titulo)}</title>
<defs>${GRADIENTE_AZUL}${defs}</defs>
<style>
${css}
@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
</style>
${cuerpo}
</svg>
`;
}

/* =================== Animaciones comunes =================== */
export const CSS_COMUN = `
@keyframes parpadeo { 0%, 59% { opacity: 1 } 60%, 100% { opacity: 0 } }
.parpadeo { animation: parpadeo 1.2s steps(1, end) infinite; }
@keyframes empujon { 0%, 49% { transform: translateX(0) } 50%, 100% { transform: translateX(3px) } }
.empujon { animation: empujon .8s steps(1, end) infinite; }
@keyframes brillo { 0%, 70% { opacity: 1 } 71%, 84% { opacity: .2 } 85%, 100% { opacity: 1 } }
.brillo { animation: brillo 2.4s steps(1, end) infinite; }
@keyframes destello { 0%, 85% { opacity: 0 } 86%, 93% { opacity: 1 } 94%, 100% { opacity: 0 } }
.destello { animation: destello 3s steps(1, end) infinite; opacity: 0; }
@keyframes salto { 0%, 49% { transform: translateY(0) } 50%, 100% { transform: translateY(-3px) } }
.salto { animation: salto .9s steps(1, end) infinite; }
`;

/** Generador pseudoaleatorio con semilla, para que cada corrida dibuje lo mismo. */
export function azar(semilla) {
  let s = semilla >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
