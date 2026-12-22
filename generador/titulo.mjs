/**
 * Pantalla de título: atardecer con paralaje, el personaje corriendo y "PRESIONA START".
 * Medidas: 840 x 336. Un "pixel" del escenario mide 4 unidades.
 */
import {
  AMARILLO, BLANCO, CIAN, CSS_COMUN, TINTA, azar, documento, r2, rect, sprite, texto,
} from "./pixel.mjs";
import { CARRERA, NUBE, PALETA_NUBE, PALETA_PERSONAJE } from "./sprites.mjs";

const W = 840;
const H = 336;
const P = 4;
const HORIZONTE = 264;
const SUELO = 280;

/** Franjas del cielo, de arriba hacia abajo: [color, y donde empieza]. */
const CIELO = [
  ["#130b30", 0],
  ["#1d1146", 44],
  ["#2c185f", 80],
  ["#44207b", 112],
  ["#6a2a8e", 140],
  ["#9a3590", 168],
  ["#c9477f", 192],
  ["#ec6a6c", 216],
  ["#ff9a63", 236],
  ["#ffc06a", 252],
];

function cielo() {
  let s = "";
  let defs = "";
  CIELO.forEach(([color, y], i) => {
    const fin = i + 1 < CIELO.length ? CIELO[i + 1][1] : HORIZONTE;
    s += rect(0, y, W, fin - y, color);
    // Tramado de transición: un renglón a cuadros con el color siguiente.
    if (i + 1 < CIELO.length) {
      const sig = CIELO[i + 1][0];
      defs += `<pattern id="tram${i}" width="${P * 2}" height="${P}" patternUnits="userSpaceOnUse">${rect(P, 0, P, P, sig)}</pattern>`;
      s += rect(0, fin - P, W, P, `url(#tram${i})`);
    }
  });
  return { s, defs };
}

function estrellas() {
  const rnd = azar(7);
  let s = "";
  for (let i = 0; i < 46; i++) {
    const x = Math.floor(rnd() * (W / P)) * P;
    const y = Math.floor(rnd() * 34) * P;
    const grande = rnd() < 0.18;
    const retraso = (rnd() * 3).toFixed(2);
    const clase = rnd() < 0.5 ? "brillo" : "";
    const color = rnd() < 0.3 ? "#ffe9a8" : "#d9d4ff";
    if (grande) {
      s += `<g class="brillo" style="animation-delay:-${retraso}s">${rect(x, y - P, P, P * 3, color)}${rect(x - P, y, P * 3, P, color)}</g>`;
    } else {
      s += `<g${clase ? ` class="${clase}" style="animation-delay:-${retraso}s"` : ""}>${rect(x, y, P, P, color)}</g>`;
    }
  }
  return s;
}

/** Sol pixelado con franjas recortadas en la mitad de abajo. */
function sol(cx, cy, radio) {
  let s = "";
  const colores = ["#fff1a6", "#ffe07a", "#ffc857", "#ffad47", "#ff8f3f", "#ff7340"];
  for (let y = -radio; y < radio; y += P) {
    const fila = (y + radio) / P;
    const media = Math.sqrt(Math.max(0, radio * radio - (y + P / 2) ** 2));
    const ancho = Math.round(media / P) * P;
    if (ancho <= 0) continue;
    // Franjas: se quitan renglones cada vez más gruesos hacia abajo.
    if (y > 0) {
      const banda = Math.floor(y / (P * 3));
      if ((y / P) % 3 === 2 && banda >= 0) continue;
      if (y > radio * 0.6 && (y / P) % 3 === 1) continue;
    }
    const color = colores[Math.min(colores.length - 1, Math.floor((fila / ((radio * 2) / P)) * colores.length))];
    s += rect(cx - ancho, cy + y, ancho * 2, P, color);
  }
  return s;
}

/** Perfil periódico de montañas: suma de senos con periodos que caben exacto en el ancho. */
function perfil(anchoTile, base, alto, ondas, semilla) {
  const rnd = azar(semilla);
  const fases = ondas.map(() => rnd() * Math.PI * 2);
  const alturas = [];
  for (let x = 0; x < anchoTile; x += P) {
    let h = alto;
    ondas.forEach(([periodos, amp], i) => {
      h += amp * Math.sin((2 * Math.PI * periodos * x) / anchoTile + fases[i]);
    });
    alturas.push(Math.round(h / P) * P);
  }
  return alturas;
}

/** Silueta escalonada (un solo trazo) más un borde iluminado arriba. */
function silueta(alturas, base, copias, anchoTile, color, borde) {
  let d = "";
  let dBorde = "";
  for (let c = 0; c < copias; c++) {
    const x0 = c * anchoTile;
    d += `M${x0} ${base}`;
    alturas.forEach((h, i) => {
      d += `V${base - h}H${x0 + (i + 1) * P}`;
    });
    d += `V${base}Z`;
    alturas.forEach((h, i) => {
      dBorde += `M${x0 + i * P} ${base - h}h${P}v${P}h-${P}z`;
    });
  }
  return `<path fill="${color}" d="${d}"/><path fill="${borde}" d="${dBorde}"/>`;
}

/** Pinos en silueta para la capa de colinas. */
function pino(x, base, grande, color, luz) {
  // Anchos de cada renglón (en pixeles), de la punta hacia abajo: copa en zigzag.
  const anchos = grande ? [1, 1, 3, 3, 5, 3, 5, 7, 5, 7, 9, 1] : [1, 1, 3, 3, 5, 3, 5, 7, 1];
  let s = "";
  anchos.forEach((a, i) => {
    const y = base - (anchos.length - i) * P;
    s += rect(x - Math.floor(a / 2) * P, y, a * P, P, color);
    if (a > 1 && i < anchos.length - 1) s += rect(x + Math.floor(a / 2) * P, y, P, P, luz);
  });
  return s;
}

function capaMontanas() {
  const tile = 420;
  const alturas = perfil(tile, HORIZONTE, 64, [[1, 18], [2, 10], [5, 6]], 3);
  return `<g class="montanas">${silueta(alturas, HORIZONTE, 3, tile, "#3b2470", "#5b3c9c")}</g>`;
}

function capaColinas() {
  const tile = 210;
  const alturas = perfil(tile, SUELO, 30, [[1, 10], [3, 5]], 11);
  let pinos = "";
  const posiciones = [[24, true], [52, false], [124, true], [148, false], [184, true]];
  for (let c = 0; c < 6; c++) {
    for (const [p, grande] of posiciones) {
      const i = Math.floor(p / P);
      pinos += pino(c * tile + p, SUELO - alturas[i] + P * 2, grande, "#143746", "#1f5160");
    }
  }
  return `<g class="colinas">${silueta(alturas, SUELO, 6, tile, "#1f5160", "#2f8079")}${pinos}</g>`;
}

function capaNubes() {
  const pos = [[30, 70], [230, 112], [400, 52], [560, 128], [700, 84]];
  let s = "";
  for (const copia of [0, W]) {
    for (const [x, y] of pos) s += sprite(NUBE, PALETA_NUBE, { x: x + copia, y, px: P });
  }
  return `<g class="nubes" opacity=".92">${s}</g>`;
}

function suelo() {
  const t = 32;
  const alto = H - SUELO;
  let tile = "";
  tile += rect(0, 0, t, P * 2, "#6fdc5c"); // pasto claro
  tile += rect(0, P * 2, t, P, "#36a347"); // pasto oscuro
  tile += rect(0, P * 3, t, P, "#6b3a22"); // sombra de la tierra
  tile += rect(0, P * 4, t, alto - P * 4, "#a35a2f"); // tierra
  // Matas de pasto que sobresalen por arriba del tile se dibujan aparte.
  // Piedras y tramado de la tierra.
  tile += rect(P, P * 6, P * 2, P, "#c97b45") + rect(P, P * 7, P * 2, P, "#7a3f1f");
  tile += rect(P * 5, P * 9, P * 2, P, "#c97b45") + rect(P * 5, P * 10, P * 2, P, "#7a3f1f");
  tile += rect(P * 3, P * 12, P, P, "#c97b45");
  tile += rect(P * 7, P * 5, P, P, "#7a3f1f");
  tile += rect(P * 2, P * 4, P, P, "#7a3f1f") + rect(P * 6, P * 4, P, P, "#7a3f1f");
  const defs = `<pattern id="suelo" width="${t}" height="${alto}" patternUnits="userSpaceOnUse" y="${SUELO}">${tile}</pattern>
<pattern id="matas" width="${t}" height="${P * 2}" patternUnits="userSpaceOnUse" y="${SUELO - P * 2}">${rect(P * 2, P, P, P, "#6fdc5c")}${rect(P * 5, 0, P, P * 2, "#6fdc5c")}${rect(P * 6, P, P, P, "#6fdc5c")}</pattern>`;
  const s = `<g class="suelo">${rect(0, SUELO, W + t, alto, "url(#suelo)")}${rect(0, SUELO - P * 2, W + t, P * 2, "url(#matas)")}</g>`;
  return { s, defs };
}

function personaje() {
  const x = 16;
  const px = 3; // el personaje tiene más detalle que el escenario
  const alto = CARRERA[0].mapa.length * px;
  let s = `<g>`;
  // sombra en el suelo
  s += `<g class="sombra">${rect(x + 16, SUELO, 72, P, "#2b6f2f")}</g>`;
  CARRERA.forEach((cuadro, i) => {
    const y = SUELO - alto - (cuadro.arriba ? px * 2 : 0);
    s += `<g class="cuadro c${i}">${sprite(cuadro.mapa, PALETA_PERSONAJE, { x, y, px })}</g>`;
  });
  // polvo detrás de los pies
  for (let i = 0; i < 3; i++) {
    s += `<g class="polvo" style="animation-delay:-${(i * 0.2).toFixed(1)}s">${rect(x + P, SUELO - P * 2, P * 2, P * 2, "#f0d9b5")}${rect(x + P * 2, SUELO - P * 3, P, P, "#f0d9b5")}</g>`;
  }
  return s + `</g>`;
}

/** Gemas flotando sobre el camino, rebotando. */
function gemas() {
  const forma = ["..#..", ".###.", "##w##", ".###.", "..#.."];
  let s = "";
  [[300, 228], [348, 214], [396, 228]].forEach(([x, y], i) => {
    const mapa = forma.map((f) => f.replace(/#/g, "C"));
    s += `<g class="salto" style="animation-delay:-${i * 0.3}s">${sprite(mapa, { C: CIAN, w: BLANCO }, { x, y, px: P })}</g>`;
  });
  return `<g class="gemas">${s}</g>`;
}

export function pantallaTitulo() {
  const c = cielo();
  const sue = suelo();
  const nombre = texto("JESÚS ALDAHIR", {
    x: W / 2, y: 44, px: 8, alinear: "centro", fill: "url(#oro)", contorno: TINTA, sombra: "#2a0f45", sombraDist: 2,
  });
  const brillo = `<clipPath id="recorteNombre"><use href="#${nombre.id}" x="${nombre.x0}" y="44"/></clipPath>
<g clip-path="url(#recorteNombre)"><g class="destelloNombre"><path d="M-80 0h24l-56 120h-24z" fill="#ffffff" opacity=".85"/><path d="M-40 0h10l-56 120h-10z" fill="#ffffff" opacity=".6"/></g></g>`;
  const subtitulo = texto("INGENIERÍA EN SISTEMAS COMPUTACIONALES", {
    x: W / 2, y: 124, px: 3, alinear: "centro", fill: BLANCO, contorno: TINTA, sombra: null,
  });
  const lugar = texto("TECNM · INSTITUTO TECNOLÓGICO DE TEPIC", {
    x: W / 2, y: 150, px: 2, alinear: "centro", fill: "#ffd9a0", contorno: TINTA, sombra: null,
  });
  const start = texto("▶ PRESIONA START", {
    x: W / 2 + 20, y: 192, px: 4, alinear: "centro", fill: AMARILLO, contorno: TINTA, sombra: null, clase: "parpadeo",
  });
  const credito = texto("© 2026 JESÚS ALDAHIR · TEPIC, NAYARIT", {
    x: W / 2, y: 314, px: 2, alinear: "centro", fill: "#ffe3c2", sombra: "#4a2412",
  });

  const defs = `${c.defs}${sue.defs}
<linearGradient id="oro" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="56">
<stop offset="0" stop-color="#fff6bf"/><stop offset=".28" stop-color="#fff6bf"/>
<stop offset=".28" stop-color="#ffd23f"/><stop offset=".64" stop-color="#ffd23f"/>
<stop offset=".64" stop-color="#ff9a2e"/><stop offset="1" stop-color="#ff9a2e"/>
</linearGradient>`;

  const css = `${CSS_COMUN}
@keyframes paralajeM { to { transform: translateX(-420px) } }
@keyframes paralajeC { to { transform: translateX(-210px) } }
@keyframes paralajeN { to { transform: translateX(-${W}px) } }
@keyframes paralajeS { to { transform: translateX(-32px) } }
.montanas { animation: paralajeM 42s steps(105) infinite; }
.colinas { animation: paralajeC 7s steps(52) infinite; }
.nubes { animation: paralajeN 140s steps(210) infinite; }
.suelo { animation: paralajeS .32s steps(8) infinite; }
@keyframes cuadros { 0%, 24.9% { opacity: 1 } 25%, 100% { opacity: 0 } }
.cuadro { opacity: 0; animation: cuadros .5s steps(1, end) infinite; }
.c0 { opacity: 1; }
.polvo { opacity: 0; }
.c1 { animation-delay: -.375s } .c2 { animation-delay: -.25s } .c3 { animation-delay: -.125s }
@keyframes polvo { 0% { transform: translate(0, 0); opacity: 1 } 60% { opacity: 1 } 100% { transform: translate(-36px, -8px); opacity: 0 } }
.polvo { animation: polvo .6s steps(6) infinite; }
@keyframes caida { 0% { transform: translateY(-140px) } 70% { transform: translateY(6px) } 85% { transform: translateY(-4px) } 100% { transform: translateY(0) } }
.titulo { animation: caida 1.1s steps(11) both; }
@keyframes destelloNombre { 0%, 70% { transform: translateX(0) } 100% { transform: translateX(800px) } }
.destelloNombre { animation: destelloNombre 4s steps(40) infinite; }
@keyframes rebote { 0%, 49% { transform: translateY(0) } 50%, 100% { transform: translateY(-4px) } }
.gemas .salto { animation: rebote .8s steps(1, end) infinite; }
`;

  const cuerpo = `${c.s}
${estrellas()}
<g>${sol(704, 224, 60)}</g>
${capaNubes()}
${capaMontanas()}
${capaColinas()}
${sue.s}
${gemas()}
${personaje()}
<g class="titulo">${nombre.svg}${brillo}</g>
${subtitulo.svg}
${lugar.svg}
${start.svg}
${credito.svg}
${rect(0, 0, W, P, TINTA)}${rect(0, H - P, W, P, TINTA)}${rect(0, 0, P, H, TINTA)}${rect(W - P, 0, P, H, TINTA)}`;

  return documento(W, H, cuerpo, {
    titulo: "Pantalla de título: Jesús Aldahir, Ingeniería en Sistemas Computacionales, TecNM Tepic. Presiona start.",
    css,
    defs,
  });
}
