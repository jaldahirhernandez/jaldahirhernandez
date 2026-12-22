/**
 * Personaje en alta resolución (para 16 bits): cuerpo de 32 x 48 y retrato de 32 x 32.
 *
 * Cómo se arma:
 *  - La cabeza, el torso, los tenis y el retrato están dibujados a mano, letra por letra.
 *  - Brazos y piernas se "pintan" como trazos gruesos entre articulaciones (cadera, rodilla,
 *    tobillo...), con luz del lado de enfrente y sombra del lado de atrás. Así cada cuadro de
 *    la carrera solo cambia la posición de las articulaciones.
 *  - Al final se agrega el contorno oscuro alrededor de todo.
 *
 * Formato de los dibujos a mano: cada renglón es "columna:pixeles", por ejemplo "7:ddHH"
 * pone d en la columna 7, d en la 8 y H en la 9 y 10. Un "." deja el pixel vacío.
 */

export const PALETA_PERSONAJE = {
  K: "#1a1220", // contorno
  // cabello
  H: "#2b1b14", h: "#4d3326", d: "#160d09",
  // piel
  S: "#c98a5a", s: "#a8693f", L: "#e2ab7b", r: "#86502e",
  // cara
  e: "#f4f1ff", i: "#4a2a18", m: "#8a3f35", n: "#5a2420",
  // sudadera café
  W: "#8d7463", X: "#6c5648", Y: "#4b3b31", V: "#a99282", c: "#efe6d6",
  // jeans
  P: "#3e5085", p: "#2d3a66", q: "#1f2849", J: "#6a80ba",
  // tenis
  B: "#f0eef8", b: "#b9b5cd", G: "#4a4660", l: "#8f8aa8",
};

/* ---------------------------- lienzo ---------------------------- */
const ANCHO = 32;
const ALTO = 48;

function lienzoVacio(w, h) {
  return Array.from({ length: h }, () => Array(w).fill(null));
}

/** Pega un dibujo en formato "columna:pixeles" a partir del renglón y0. */
function pegar(lienzo, renglones, y0 = 0, dx = 0, dy = 0) {
  renglones.forEach((r, k) => {
    if (!r) return;
    const [col, px] = r.split(":");
    [...px].forEach((c, j) => {
      const x = Number(col) + j + dx;
      const y = y0 + k + dy;
      if (c !== "." && lienzo[y] && x >= 0 && x < lienzo[0].length) lienzo[y][x] = c;
    });
  });
}

/** Pega un sprite rectangular (sin formato de columnas) con su ancla en (x, y). */
function pegarSprite(lienzo, mapa, x, y, ancla) {
  mapa.forEach((fila, j) =>
    [...fila].forEach((c, i) => {
      const X = Math.round(x) - ancla[0] + i;
      const Y = Math.round(y) - ancla[1] + j;
      if (c !== "." && lienzo[Y] && X >= 0 && X < lienzo[0].length) lienzo[Y][X] = c;
    }),
  );
}

/**
 * Trazo grueso entre articulaciones (brazo o pierna).
 * colores: { base, luz, sombra, borde? (últimos pixeles, p. ej. dobladillo o puño) }
 */
function extremidad(lienzo, puntos, radio, colores, { largoBorde = 0, lineaInterior = true } = {}) {
  const segs = [];
  let acumulado = 0;
  for (let k = 0; k < puntos.length - 1; k++) {
    const [ax, ay] = puntos[k];
    const [bx, by] = puntos[k + 1];
    const largo = Math.hypot(bx - ax, by - ay);
    segs.push({ ax, ay, bx, by, largo, inicio: acumulado });
    acumulado += largo;
  }
  const total = acumulado;
  const propios = new Map();
  for (let y = 0; y < lienzo.length; y++) {
    for (let x = 0; x < lienzo[0].length; x++) {
      const cx = x + 0.5;
      const cy = y + 0.5;
      let mejor = null;
      for (const s of segs) {
        const dx = s.bx - s.ax;
        const dy = s.by - s.ay;
        const t = Math.max(0, Math.min(1, ((cx - s.ax) * dx + (cy - s.ay) * dy) / (s.largo * s.largo)));
        const px = s.ax + dx * t;
        const py = s.ay + dy * t;
        const dist = Math.hypot(cx - px, cy - py);
        if (dist <= radio && (!mejor || dist < mejor.dist)) {
          // lado > 0: frente (derecha o arriba según la dirección del trazo)
          const lado = -(dx * (cy - s.ay) - dy * (cx - s.ax)) / s.largo;
          mejor = { dist, lado, recorrido: s.inicio + s.largo * t };
        }
      }
      if (mejor) propios.set(`${x},${y}`, mejor);
    }
  }
  for (const [clave, m] of propios) {
    const [x, y] = clave.split(",").map(Number);
    let c = colores.base;
    if (m.lado > radio * 0.35) c = colores.luz;
    else if (m.lado < -radio * 0.3) c = colores.sombra;
    if (colores.borde && total - m.recorrido < largoBorde) c = colores.borde;
    lienzo[y][x] = c;
  }
  // Línea oscura donde la extremidad pasa encima de otra parte del cuerpo.
  if (lineaInterior) {
    for (const clave of propios.keys()) {
      const [x, y] = clave.split(",").map(Number);
      const vecinos = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      if (vecinos.some(([a, b]) => !propios.has(`${x + a},${y + b}`) && lienzo[y + b]?.[x + a] && lienzo[y + b][x + a] !== "K")) {
        lienzo[y][x] = "K";
      }
    }
  }
  return propios;
}

/** Mano: bolita de piel con sombra abajo. */
function mano(lienzo, x, y) {
  pegarSprite(lienzo, [".LS.", "LSSs", "SSss", ".ss."], x, y, [2, 2]);
}

/** Contorno de 1 pixel alrededor de todo lo dibujado. */
function contornear(lienzo) {
  const h = lienzo.length;
  const w = lienzo[0].length;
  const salida = lienzo.map((f) => [...f]);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (lienzo[y][x]) continue;
      const vecino = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => lienzo[y + b]?.[x + a]);
      if (vecino) salida[y][x] = "K";
    }
  }
  return salida;
}

const aTexto = (lienzo) => lienzo.map((f) => f.map((c) => c ?? ".").join(""));

/* ---------------------------- cuerpo ---------------------------- */
// Cabeza de perfil, mirando a la derecha (renglones 0 a 16).
const CABEZA = [
  "12:hh.hhh.h",
  "10:hhhhhhhhhhh",
  "9:hhHHhhhHHHhhH",
  "8:dHHHHhHHHHHHHHHH",
  "7:ddHHhHHHHhHHHHhHH",
  "7:ddHHHHHHHHHHHhHHHh",
  "7:ddHHHHhHHHHHHHhHHh",
  "7:ddHHHHHHHHHdLLSSSS",
  "7:ddHhHHHHHdSSSSSSSS",
  "7:ddHHHHHHdSSSSSddSS",
  "7:ddHHHHHsrsSSSSeKSS",
  "7:ddHHHHHsrrSSSSSSSSS",
  "7:dddHHHHssSSSSSSSssS",
  "8:ddHHHsSSSSSSSSmS",
  "9:ddHsSSSSSSSSSS",
  "11:ssSSSSSSs",
  "14:sSSs",
];

// Sudadera café con capucha, cordones y bolsillo canguro; cintura del pantalón (renglones 13 a 31).
const TORSO = [
  "",
  "7:XX",
  "6:XWWX",
  "6:XWWWYWWWWWWWWWWWV",
  "7:XWWYWWWWWWWWWcWcV",
  "8:XXWWWWWWWWWWcWcV",
  "8:XXWWWWWWWWWWcWcV",
  "8:XXWWWWWWWWWWcWcV",
  "8:XXWWWWWWWWWWYWYV",
  "8:XXWWWWWWWWWWWWWV",
  "8:XXWWWWWWWWWWWWWV",
  "8:XXWWWWWWYYYYYYYV",
  "8:XXWWWWWWYWWWWWWV",
  "8:XXWWWWWWYWWWWWWV",
  "8:XXWWWWWWYYYYYYYV",
  "8:XXXWWWWWWWWWWWWV",
  "8:YXYXYXYXYXYXYXYX",
  "9:pPPPPPPPPPPPPP",
  "9:pPPPPPPJPPPPPP",
];

// Tenis blancos con suela gris. El ancla es el tobillo.
const TENIS_PLANO = { mapa: ["..BBBl....", ".bBBBBlBB.", "bBBBBBBBBB", "GGGGGGGGGG"], ancla: [3, 0] };
const TENIS_PUNTA = { mapa: ["BBB.....", "bBBBl...", ".bBBBBl.", "..GBBBBB", "...GGGGG"], ancla: [2, 0] };

const PIERNA_CERCA = { base: "P", luz: "J", sombra: "p", borde: "q" };
const PIERNA_LEJOS = { base: "p", luz: "P", sombra: "q", borde: "q" };
const BRAZO_CERCA = { base: "W", luz: "V", sombra: "X", borde: "Y" };
const BRAZO_LEJOS = { base: "X", luz: "W", sombra: "Y", borde: "Y" };

/**
 * Arma un cuadro a partir de una pose: articulaciones de piernas y brazos, y qué tenis usar.
 */
function armar(pose) {
  const l = lienzoVacio(ANCHO, ALTO);
  // atrás: brazo lejano y pierna lejana
  extremidad(l, pose.brazoLejos, 2.1, BRAZO_LEJOS, { largoBorde: 1.5, lineaInterior: false });
  mano(l, ...pose.brazoLejos.at(-1));
  extremidad(l, pose.piernaLejos, 2.7, PIERNA_LEJOS, { largoBorde: 1.8, lineaInterior: false });
  const tl = pose.tenisLejos === "punta" ? TENIS_PUNTA : TENIS_PLANO;
  pegarSprite(l, tl.mapa.map((f) => f.replace(/B/g, "b")), ...pose.piernaLejos.at(-1), tl.ancla);
  // pierna cercana
  extremidad(l, pose.piernaCerca, 2.7, PIERNA_CERCA, { largoBorde: 1.8 });
  const tc = pose.tenisCerca === "punta" ? TENIS_PUNTA : TENIS_PLANO;
  pegarSprite(l, tc.mapa, ...pose.piernaCerca.at(-1), tc.ancla);
  // cuerpo y cabeza
  pegar(l, TORSO, 13);
  pegar(l, CABEZA, 0);
  // brazo cercano encima de todo
  extremidad(l, pose.brazoCerca, 2.1, BRAZO_CERCA, { largoBorde: 1.5 });
  mano(l, ...pose.brazoCerca.at(-1));
  // dejar 1 pixel libre en cada orilla para el contorno
  const conMargen = lienzoVacio(ANCHO + 2, ALTO + 1);
  l.forEach((fila, y) => fila.forEach((c, x) => { if (c) conMargen[y + 1][x + 1] = c; }));
  return aTexto(contornear(conMargen));
}

const CADERA_C = [17.5, 31];
const CADERA_L = [13.5, 31];
const HOMBRO_C = [15.5, 19];
const HOMBRO_L = [17, 19];

const POSES = [
  { // zancada: pierna cercana adelante, brazo cercano atrás
    piernaCerca: [CADERA_C, [21, 37], [23.5, 42.5]], tenisCerca: "plano",
    piernaLejos: [CADERA_L, [11, 37], [6.5, 40.5]], tenisLejos: "punta",
    brazoCerca: [HOMBRO_C, [12.5, 24.5], [9, 27.5]],
    brazoLejos: [HOMBRO_L, [20, 24], [24, 24]],
  },
  { // paso: pierna cercana abajo, la lejana doblada atrás
    piernaCerca: [CADERA_C, [17.5, 37], [16.5, 42.5]], tenisCerca: "plano",
    piernaLejos: [CADERA_L, [15.5, 36.5], [10, 39]], tenisLejos: "punta",
    brazoCerca: [HOMBRO_C, [14.5, 24.5], [16.5, 28.5]],
    brazoLejos: [HOMBRO_L, [16, 24.5], [14.5, 28]],
  },
  { // zancada: pierna lejana adelante, brazo cercano adelante
    piernaCerca: [CADERA_C, [13, 37], [7.5, 40.5]], tenisCerca: "punta",
    piernaLejos: [CADERA_L, [19, 37], [22, 42.5]], tenisLejos: "plano",
    brazoCerca: [HOMBRO_C, [18.5, 24.5], [23.5, 23.5]],
    brazoLejos: [HOMBRO_L, [13.5, 24], [10, 27]],
  },
  { // paso: pierna cercana doblada atrás
    piernaCerca: [CADERA_C, [15.5, 36.5], [10.5, 39]], tenisCerca: "punta",
    piernaLejos: [CADERA_L, [16, 37], [15.5, 42.5]], tenisLejos: "plano",
    brazoCerca: [HOMBRO_C, [14.5, 24.5], [16.5, 28.5]],
    brazoLejos: [HOMBRO_L, [16, 24.5], [14.5, 28]],
  },
];

/** Ciclo de carrera de 4 cuadros (34 x 49). `arriba`: ese cuadro va un pixel más alto. */
export const CARRERA = POSES.map((pose, k) => ({ mapa: armar(pose), arriba: k % 2 === 1 }));

/** De pie, mirando a la derecha. */
export const DE_PIE = armar({
  piernaCerca: [CADERA_C, [18, 37], [18.5, 42.5]], tenisCerca: "plano",
  piernaLejos: [CADERA_L, [13.5, 37], [13, 42.5]], tenisLejos: "plano",
  brazoCerca: [HOMBRO_C, [15, 24.5], [16, 29]],
  brazoLejos: [HOMBRO_L, [17, 24.5], [17.5, 29]],
});

/* ---------------------------- retrato ---------------------------- */
// Mitad izquierda del retrato de frente (16 columnas). La derecha es su reflejo.
const MITAD = [
  "................",
  "...........h.hh.",
  ".........hhhhhhh",
  "........hhHhhHhh",
  ".......hHHHHHHhH",
  ".......dHHhHHHHH",
  ".......dHHHHHHHH",
  ".......dHHHHHHhH",
  ".......dHHHHHHHH",
  ".......dHHHSHHHS",
  ".......dHSSSHHSS",
  ".......dSSSSSSSS",
  ".......dSddddSSS",
  "......rSSSSSSSSS",
  "......rsSKKKKSSS",
  "......rsSeiKeSSS",
  "......SsSSsssSSS",
  ".......sSSSSSSsS",
  ".......sSSSSSSsS",
  ".......sLSSSSSsS",
  ".......sSSSSSsss",
  ".......sSSSSSSSS",
  "........sSSmSSSS",
  "........sSSSmmmm",
  ".........sSSSsss",
  ".........sSSSSSS",
  "..........ssSSSS",
  "............sSSS",
  ".....XXWWWWWYsss",
  "...XWWWWWWWWWYss",
  ".XWWWWWWWWWcWWYY",
  "XWWWWWWWWWWcWWWW",
];

function retratoBase() {
  const filas = MITAD.map((m) => m + [...m].reverse().join(""));
  const l = filas.map((f) => [...f].map((c) => (c === "." ? null : c)));
  // Detalles que no son simétricos: textura del cabello, luz en la nariz y la frente.
  for (const [y, x, c] of [[3, 18, "h"], [4, 21, "h"], [5, 12, "h"], [6, 19, "h"], [7, 10, "h"], [8, 22, "d"],
    [2, 13, "H"], [9, 20, "H"], [17, 16, "L"], [18, 16, "L"], [11, 12, "L"], [11, 13, "L"]]) l[y][x] = c;
  return l;
}

function conMargenRetrato(l) {
  const c = lienzoVacio(34, 33);
  l.forEach((fila, y) => fila.forEach((v, x) => { if (v) c[y + 1][x + 1] = v; }));
  return c;
}

/** Retrato de frente de 34 x 33 (con contorno). */
export const RETRATO = aTexto(contornear(conMargenRetrato(retratoBase())));

/** Ojos cerrados (se pone encima del retrato al parpadear). */
export const PARPADO = (() => {
  const l = lienzoVacio(34, 33);
  for (const x0 of [9, 19]) {
    for (let x = x0; x < x0 + 4; x++) {
      l[14 + 1][x + 1] = "S";
      l[15 + 1][x + 1] = "K";
    }
  }
  return aTexto(l);
})();

/** Boca abierta (cuando habla). */
export const BOCA = (() => {
  const l = lienzoVacio(34, 33);
  for (let x = 12; x <= 19; x++) l[23 + 1][x + 1] = "n";
  for (let x = 13; x <= 18; x++) l[24 + 1][x + 1] = "n";
  for (let x = 14; x <= 17; x++) l[24 + 1][x + 1] = "m";
  return aTexto(l);
})();
