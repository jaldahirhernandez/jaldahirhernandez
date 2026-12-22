/**
 * Botones, encabezados de nivel y ventanas tipo RPG del perfil.
 * Todas las ventanas miden 840 de ancho (lo que mide el README en una pantalla grande).
 */
import {
  AMARILLO, BLANCO, CIAN, CSS_COMUN, GRIS, ROSA, TINTA, VERDE,
  anchoTexto, caja, documento, partir, r2, rect, sprite, texto, ventana,
} from "./pixel.mjs";
import {
  BOCA, DE_PIE, ICONOS, PALETA_ICONOS, PALETA_PERSONAJE, PARPADO, RETRATO,
} from "./sprites.mjs";

const W = 840;
const P = 2;
const SUAVE = "#dfe3ff";
const may = (t) => t.toUpperCase();

/**
 * Texto pixelado (tamaño 2 por defecto). Con `limite` revisa que no se salga de la ventana:
 * si un texto de datos.mjs es demasiado largo, el generador se detiene y dice cuál es.
 */
const T = (cadena, x, y, o = {}) => {
  const { limite, ...resto } = o;
  const r = texto(may(cadena), { x, y, px: 2, ...resto });
  if (limite && r.x0 + r.ancho > limite) {
    throw new Error(`El texto "${cadena}" es demasiado largo: sobran ${Math.ceil((r.x0 + r.ancho - limite) / ((resto.px ?? 2) * 6))} letras aprox. Acórtalo en datos.mjs.`);
  }
  return r.svg;
};
const icono = (nombre, x, y, px = 2) => sprite(ICONOS[nombre], PALETA_ICONOS, { x, y, px });

/** Línea punteada horizontal. */
const punteada = (x1, x2, y, color, paso = 8) => {
  let s = "";
  for (let x = x1; x + 4 <= x2; x += paso) s += rect(x, y, 4, 2, color);
  return s;
};

/** Retrato con marco, parpadeo y (opcional) boca que habla. */
function retrato(x, y, px, { animBoca = "" } = {}) {
  const ancho = RETRATO[0].length * px;
  const alto = RETRATO.length * px;
  let s = caja(x - 8, y - 8, ancho + 16, alto + 16, TINTA);
  s += caja(x - 6, y - 6, ancho + 12, alto + 12, BLANCO);
  s += rect(x - 2, y - 2, ancho + 4, alto + 4, "#0e1230");
  s += rect(x, y, ancho, alto, "#26306e");
  // pequeño fondo a rayas
  for (let i = 0; i < RETRATO.length; i += 4) s += rect(x, y + i * px, ancho, px * 2, "#2b367a");
  s += sprite(RETRATO, PALETA_PERSONAJE, { x, y, px });
  s += `<g class="parpado">${sprite(PARPADO, PALETA_PERSONAJE, { x, y, px })}</g>`;
  if (animBoca) s += `<g opacity="0">${animBoca}${sprite(BOCA, PALETA_PERSONAJE, { x, y, px })}</g>`;
  return s;
}

const CSS_PARPADEO = `
@keyframes parpado { 0%, 91% { opacity: 0 } 92%, 96% { opacity: 1 } 97%, 100% { opacity: 0 } }
.parpado { opacity: 0; animation: parpado 4s steps(1, end) infinite; }
`;

/* ============================== Botones ============================== */
export function boton({ texto: etiqueta, icono: ic, color: [base, claro, oscuro], ancho = 160 }) {
  const H = 48;
  let s = caja(0, 0, ancho, H, TINTA, 4);
  s += caja(2, 2, ancho - 4, H - 4, oscuro, 2);
  s += caja(2, 2, ancho - 4, H - 8, base, 2);
  s += rect(6, 4, ancho - 12, 2, claro);
  s += rect(4, 6, 2, H - 16, claro);
  s += rect(ancho - 10, 8, 2, 2, claro) + rect(ancho - 14, 8, 2, 2, claro);
  s += `<clipPath id="cuerpo"><rect x="4" y="4" width="${ancho - 8}" height="${H - 10}"/></clipPath>
<g clip-path="url(#cuerpo)"><g class="barrido"><path d="M-40 0h16l-24 48h-16z" fill="#fff" opacity=".35"/><path d="M-16 0h6l-24 48h-6z" fill="#fff" opacity=".25"/></g></g>`;
  const ancho_t = anchoTexto(may(etiqueta)) * 2;
  const total = 14 + 8 + ancho_t;
  const x0 = Math.round((ancho - total) / 2 / 2) * 2;
  s += icono(ic, x0, 15);
  s += T(etiqueta, x0 + 22, 15, { fill: BLANCO, sombra: oscuro });
  const css = `${CSS_COMUN}
@keyframes barrido { 0%, 75% { transform: translateX(0) } 100% { transform: translateX(${ancho + 80}px) } }
.barrido { animation: barrido 3.2s steps(24) infinite; }`;
  return documento(ancho, H, s, { titulo: etiqueta, css });
}

/* ========================= Encabezado de nivel ========================= */
export function nivel({ texto: etiqueta, icono: ic }) {
  const H = 52;
  let s = caja(0, 0, W, H, TINTA, 4);
  s += caja(2, 2, W - 4, H - 4, "#11132e", 2);
  s += caja(2, 2, W - 4, H - 8, "#1c1f4a", 2);
  s += rect(6, 4, W - 12, 2, "#2e3478");
  s += icono(ic, 16, 16, 3);
  const t = texto(may(etiqueta), { x: 50, y: 16, px: 3, fill: AMARILLO, contorno: TINTA, sombra: null });
  s += t.svg;
  const finTexto = 50 + t.ancho + 18;
  s += punteada(finTexto, W - 140, 26, "#4a52a8");
  s += `<g class="sube">${T("▲ MENÚ", W - 20, 19, { alinear: "der", fill: CIAN })}</g>`;
  const css = `${CSS_COMUN}
@keyframes sube { 0%, 49% { transform: translateY(0) } 50%, 100% { transform: translateY(-2px) } }
.sube { animation: sube 1s steps(1, end) infinite; }`;
  return documento(W, H, s, { titulo: `${etiqueta}. Clic para volver al menú.`, css });
}

/* ============================== Diálogo ============================== */
export function dialogo(lineas, apodo) {
  const H = 184;
  const xT = 188;
  const ys = [56, 84, 112, 140];
  const dt = 0.05;
  let t = 0.6;
  const tramos = [];
  for (const l of lineas) {
    tramos.push([t, t + l.length * dt]);
    t += l.length * dt + 0.3;
  }
  const total = r2(t + 4.5);
  const kt = (v) => (v / total).toFixed(4);

  let s = ventana({ x: 0, y: 0, w: W / P, h: H / P, P });

  // Boca: abre y cierra mientras se escribe el texto.
  const val = [0];
  const tiempos = [0];
  for (const [a, b] of tramos) {
    for (let u = a, abierta = true; u < b; u += 0.12, abierta = !abierta) {
      val.push(abierta ? 1 : 0);
      tiempos.push(u);
    }
    val.push(0);
    tiempos.push(b);
  }
  const animBoca = `<animate attributeName="opacity" dur="${total}s" repeatCount="indefinite" calcMode="discrete" values="${val.join(";")}" keyTimes="${tiempos.map(kt).join(";")}"/>`;
  s += retrato(28, 28, 4, { animBoca });

  s += T(apodo, xT, 22, { fill: AMARILLO });
  s += punteada(xT, W - 24, 42, "#6f7bd6");

  // Máquina de escribir: cada renglón se descubre letra por letra.
  lineas.forEach((linea, i) => {
    const l = may(linea);
    const [a] = tramos[i];
    const anchos = [0];
    const ks = [0];
    for (let k = 1; k <= l.length; k++) {
      anchos.push(anchoTexto(l.slice(0, k)) * 2 + 4);
      ks.push(a + (k - 1) * dt);
    }
    const y = ys[i];
    s += `<clipPath id="renglon${i}"><rect x="${xT - 2}" y="${y - 8}" height="28" width="0"><animate attributeName="width" dur="${total}s" repeatCount="indefinite" calcMode="discrete" values="${anchos.join(";")}" keyTimes="${ks.map(kt).join(";")}"/></rect></clipPath>`;
    s += `<g clip-path="url(#renglon${i})">${T(l, xT, y, { fill: BLANCO, limite: W - 24 })}</g>`;
  });
  s += `<g class="parpadeo">${T("▼", W - 30, 156, { alinear: "der", fill: AMARILLO })}</g>`;

  return documento(W, H, s, {
    titulo: lineas.join(" "),
    css: CSS_COMUN + CSS_PARPADEO,
  });
}

/* ========================= Hoja de personaje ========================= */
export function hojaJugador(j) {
  let s = "";
  s += retrato(32, 32, 5);
  s += T(j.apodo, 118, 218, { alinear: "centro", fill: AMARILLO });
  for (let i = 0; i < 5; i++) {
    s += `<g class="late" style="animation-delay:-${(i * 0.18).toFixed(2)}s">${icono("corazon", 52 + i * 28, 246, 3)}</g>`;
  }

  const xL = 236;
  const xV = 356;
  s += T(j.nombre, xL, 30, { px: 3, fill: AMARILLO });
  s += punteada(xL, W - 24, 64, "#6f7bd6");
  let y = 80;
  for (const [etq, val] of j.datos) {
    s += T(etq, xL, y, { fill: CIAN }) + T(val, xV, y, { fill: BLANCO, limite: W - 24 });
    y += 26;
  }

  // Idiomas con barras de 6 segmentos.
  s += T("Idiomas", xL, y, { fill: CIAN });
  let x = xV;
  for (const [nombre, nivelIdioma, etiqueta] of j.idiomas) {
    s += T(nombre, x, y, { fill: BLANCO });
    x += anchoTexto(may(nombre)) * 2 + 10;
    for (let k = 0; k < 6; k++) {
      s += rect(x + k * 10, y, 8, 14, TINTA) + rect(x + k * 10 + 2, y + 2, 4, 10, k < nivelIdioma ? VERDE : "#2a3480");
    }
    x += 66;
    s += T(etiqueta, x, y, { fill: GRIS });
    x += anchoTexto(may(etiqueta)) * 2 + 26;
  }
  y += 26;

  // Barra de experiencia: avance de la carrera.
  const ini = new Date(j.carrera.inicio).getTime();
  const fin = new Date(j.carrera.fin).getTime();
  const avance = Math.min(1, Math.max(0, (Date.now() - ini) / (fin - ini)));
  const largo = 180;
  s += T("EXP", xL, y, { fill: CIAN });
  s += rect(xV, y, largo, 14, TINTA) + rect(xV + 2, y + 2, largo - 4, 10, "#10164a");
  const lleno = Math.round((largo - 4) * avance / 2) * 2;
  s += `<rect x="${xV + 2}" y="${y + 2}" width="${lleno}" height="10" fill="url(#exp)"><animate attributeName="width" dur="9s" repeatCount="indefinite" values="0;${lleno};${lleno}" keyTimes="0;.22;1"/></rect>`;
  s += rect(xV + 2, y + 2, largo - 4, 2, "#ffffff", ' opacity=".25"');
  s += T(j.carrera.meta, xV + largo + 12, y, { fill: GRIS });
  y += 30;

  // Poderes como fichas que se acomodan solas en renglones.
  s += T("Poderes", xL, y + 5, { fill: CIAN });
  x = xV;
  let yF = y;
  for (const h of j.habilidades) {
    const a = anchoTexto(may(h)) * 2 + 16;
    if (x + a > W - 24) {
      x = xV;
      yF += 30;
    }
    s += caja(x, yF, a, 24, TINTA) + caja(x + 2, yF + 2, a - 4, 20, "#3d4bc4") + rect(x + 4, yF + 2, a - 8, 2, "#6f7bf0");
    s += T(h, x + 8, yF + 5, { fill: BLANCO });
    x += a + 8;
  }
  y = yF + 38;
  s += T("Misión", xL, y, { fill: CIAN });
  s += `<g class="parpadeo">${T("!", xV, y, { fill: AMARILLO })}</g>`;
  s += T(j.misionActual, xV + 12, y, { fill: AMARILLO, limite: W - 24 });
  const H = Math.max(300, y + 40);
  s = ventana({ x: 0, y: 0, w: W / P, h: H / P, P }) + s;

  const defs = `<linearGradient id="exp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff9a2e"/><stop offset="1" stop-color="#ffd23f"/></linearGradient>`;
  const css = `${CSS_COMUN}${CSS_PARPADEO}
@keyframes late { 0%, 49% { transform: translateY(0) } 50%, 100% { transform: translateY(-2px) } }
.late { animation: late 1.1s steps(1, end) infinite; }`;
  return documento(W, H, s, {
    titulo: `Hoja de personaje. ${j.nombre}. ${j.datos.map((d) => d.join(": ")).join(". ")}. Idiomas: ${j.idiomas.map((i) => `${i[0]} ${i[2]}`).join(", ")}. Poderes: ${j.habilidades.join(", ")}. Misión actual: ${j.misionActual}.`,
    css,
    defs,
  });
}

/* ============================== Misión ============================== */
/** Etiqueta con fondo de color y texto oscuro. Devuelve el SVG y su ancho. */
function pastilla(x, etiqueta, fondo, luz, dibujo = null, clase = "") {
  const extra = dibujo ? 18 : 0;
  const ancho = anchoTexto(etiqueta) * 2 + 16 + extra;
  let s = `<g${clase ? ` class="${clase}"` : ""}>${caja(x, 15, ancho, 24, TINTA)}${caja(x + 2, 17, ancho - 4, 20, fondo)}${rect(x + 4, 17, ancho - 8, 2, luz)}`;
  if (dibujo) s += sprite(dibujo, { "#": TINTA, v: TINTA }, { x: x + 8, y: 20, px: 2 });
  s += T(etiqueta, x + 8 + extra, 20, { fill: TINTA, sombra: null }) + "</g>";
  return { svg: s, ancho };
}

/** Tipos de proyecto (etiqueta de la izquierda). */
const TIPOS = {
  escolar: { texto: "ESCOLAR", fondo: CIAN, luz: "#c4f6ff", nota: CIAN, dibujo: ICONOS.birrete },
  externo: { texto: "EXTERNO", fondo: "#ff9a2e", luz: "#ffc98a", nota: "#ffb46b", dibujo: ICONOS.edificio },
  personal: { texto: "PERSONAL", fondo: ROSA, luz: "#ffb8cc", nota: "#ff9dbb", dibujo: ICONOS.persona },
};

/** Estados (etiqueta de la derecha). */
const ESTADOS = {
  "en curso": { texto: "EN CURSO", fondo: AMARILLO, luz: "#fff3a8", clase: "brillo" },
  completada: { texto: "COMPLETADA", fondo: VERDE, luz: "#b8f5a0", dibujo: ICONOS.palomita },
};

export function tarjetaMision(m) {
  const A = 416;
  const H = 256;
  const tipo = TIPOS[m.tipo];
  const estado = ESTADOS[m.estado];
  if (!tipo) throw new Error(`Tipo desconocido en "${m.titulo}": "${m.tipo}". Usa: ${Object.keys(TIPOS).join(", ")}.`);
  if (!estado) throw new Error(`Estado desconocido en "${m.titulo}": "${m.estado}". Usa: ${Object.keys(ESTADOS).join(", ")}.`);

  let s = ventana({ x: 0, y: 0, w: A / P, h: H / P, P });
  s += pastilla(20, tipo.texto, tipo.fondo, tipo.luz, tipo.dibujo).svg;
  const anchoEstado = anchoTexto(estado.texto) * 2 + 16 + (estado.dibujo ? 18 : 0);
  s += pastilla(A - 20 - anchoEstado, estado.texto, estado.fondo, estado.luz, estado.dibujo, estado.clase).svg;

  s += T(m.titulo, 20, 52, { px: 3, fill: AMARILLO, limite: A - 40 });
  s += T(m.sub, 20, 84, { fill: BLANCO, limite: A - 20 });
  s += T(m.nota, 20, 106, { fill: tipo.nota, limite: A - 20 });
  s += punteada(20, A - 20, 128, "#6f7bd6");
  const renglones = partir(may(m.objetivo), 31);
  if (renglones.length > 3) throw new Error(`El objetivo de "${m.titulo}" ocupa ${renglones.length} renglones (máximo 3). Acórtalo en datos.mjs.`);
  let y = 140;
  for (const linea of renglones) {
    s += T(linea, 20, y, { fill: SUAVE });
    y += 20;
  }
  if (m.equipo.length > 2) throw new Error(`"${m.titulo}" tiene ${m.equipo.length} renglones de tecnologías (máximo 2).`);
  y = 206;
  for (const linea of m.equipo) {
    s += T(linea, 20, y, { fill: CIAN, limite: A - 20 });
    y += 20;
  }
  // destello en la esquina
  s += `<g class="destello" style="animation-delay:-${(m.numero * 0.7).toFixed(1)}s">${rect(A - 30, 52, 2, 10, BLANCO)}${rect(A - 34, 56, 10, 2, BLANCO)}</g>`;
  return documento(A, H, s, {
    titulo: `${m.titulo} (${m.sub}). ${m.nota}. Estado: ${m.estado}. ${m.objetivo} Tecnologías: ${m.equipo.join(" · ")}.`,
    css: CSS_COMUN,
  });
}

/* ============================== Inventario ============================== */
export function inventario(categorias) {
  const H = 292;
  let s = ventana({ x: 0, y: 0, w: W / P, h: H / P, P });
  const posiciones = [];
  categorias.forEach((c, i) => {
    const x = 28 + i * 160;
    s += T(c.categoria, x, 24, { fill: c.color });
    s += rect(x, 44, anchoTexto(may(c.categoria)) * 2, 2, c.color, ' opacity=".55"');
    c.objetos.forEach((o, j) => {
      const y = 58 + j * 26;
      s += sprite(ICONOS.gema, { "#": c.color }, { x, y: y + 2, px: 2 });
      s += T(o, x + 16, y, { fill: BLANCO, limite: x + 154 });
      posiciones.push([x - 14, y]);
    });
  });
  const total = categorias.reduce((n, c) => n + c.objetos.length, 0);
  s += T(`Objetos: ${total}`, W - 24, 262, { alinear: "der", fill: GRIS });

  // Cursor que salta entre objetos.
  const ruta = [0, 1, 2, 9, 10, 14, 15, 19, 20, 22, 25, 26, 3, 11, 17, 28];
  const pasos = ruta.filter((r) => r < posiciones.length);
  const frames = pasos
    .map((r, k) => `${((k / pasos.length) * 100).toFixed(2)}% { transform: translate(${posiciones[r][0]}px, ${posiciones[r][1]}px) }`)
    .join("\n");
  s += `<g class="cursor">${T("▶", 0, 0, { fill: AMARILLO })}</g>`;
  const css = `${CSS_COMUN}
@keyframes cursor { ${frames} }
.cursor { transform: translate(${posiciones[0][0]}px, ${posiciones[0][1]}px); animation: cursor ${(pasos.length * 0.7).toFixed(1)}s steps(1, end) infinite; }`;
  return documento(W, H, s, {
    titulo: `Inventario. ${categorias.map((c) => `${c.categoria}: ${c.objetos.join(", ")}`).join(". ")}.`,
    css,
  });
}

/* ============================== Logros ============================== */
export function logros(lista) {
  const H = 62 + lista.length * 48 + 10;
  let s = ventana({ x: 0, y: 0, w: W / P, h: H / P, P });
  const hechos = lista.filter((l) => l.hecho).length;
  s += T("Logros desbloqueados", 24, 24, { fill: AMARILLO });
  s += icono("trofeo", W - 120, 24);
  s += T(`${hechos} / ${lista.length}`, W - 24, 24, { alinear: "der", fill: BLANCO });
  s += punteada(24, W - 24, 46, "#6f7bd6");
  lista.forEach((l, i) => {
    const y = 62 + i * 48;
    if (l.hecho) {
      s += icono("trofeo", 24, y + 6, 3);
      s += `<g class="destello" style="animation-delay:-${(i * 0.9).toFixed(1)}s">${rect(44, y + 2, 2, 8, BLANCO)}${rect(41, y + 5, 8, 2, BLANCO)}</g>`;
      s += T(l.nombre, 64, y, { fill: BLANCO, limite: W - 24 });
      s += T(l.detalle, 64, y + 22, { fill: CIAN, limite: W - 24 });
    } else {
      s += `<g class="empujon">${icono("candado", 24, y + 6, 3)}</g>`;
      s += T(l.nombre, 64, y, { fill: GRIS, limite: W - 180 });
      s += T(l.detalle, 64, y + 22, { fill: "#8a90c8", limite: W - 24 });
      s += `<g class="parpadeo">${T("En progreso", W - 24, y, { alinear: "der", fill: AMARILLO })}</g>`;
    }
  });
  return documento(W, H, s, {
    titulo: `Logros: ${lista.map((l) => `${l.nombre} (${l.detalle})`).join(". ")}.`,
    css: CSS_COMUN,
  });
}

/* ========================== Partidas guardadas ========================== */
export function partidas(lista) {
  const n = lista.length + 1;
  const H = 24 + n * 96 + 12;
  let s = ventana({ x: 0, y: 0, w: W / P, h: H / P, P });
  const ranura = (y, contenido, activa = false) =>
    caja(24, y, W - 48, 84, TINTA) +
    caja(26, y + 2, W - 52, 80, activa ? "#5f6bd6" : "#4a52a8") +
    rect(30, y + 6, W - 60, 72, activa ? "#1d2690" : "#141a5c") +
    contenido;
  lista.forEach((p, i) => {
    const y = 24 + i * 96;
    let c = icono("disco", 44, y + 14, 3);
    c += T(`Archivo ${i + 1}`, 44, y + 48, { fill: AMARILLO });
    c += T(p.titulo, 180, y + 14, { fill: BLANCO, limite: W - 260 });
    c += T(p.fecha, W - 44, y + 14, { alinear: "der", fill: GRIS });
    c += T(p.lugar, 180, y + 36, { fill: CIAN, limite: W - 44 });
    c += T(p.detalle, 180, y + 58, { fill: SUAVE, limite: W - 44 });
    s += ranura(y, c);
  });
  const y = 24 + lista.length * 96;
  let c = `<g class="empujon">${T("▶", 40, y + 36, { fill: AMARILLO })}</g>`;
  c += T(`Archivo ${n}`, 58, y + 36, { fill: AMARILLO });
  c += `<g class="parpadeo">${T("Nueva partida", 180, y + 14, { fill: BLANCO })}</g>`;
  c += T("¿Tu equipo busca a alguien? ¡Hablemos!", 180, y + 36, { fill: CIAN });
  c += T("Ve al nivel final: contacto", 180, y + 58, { fill: SUAVE });
  s += ranura(y, c, true);
  return documento(W, H, s, {
    titulo: `Partidas guardadas (experiencia). ${lista.map((p) => `${p.titulo}, ${p.lugar}, ${p.fecha}: ${p.detalle}`).join(" ")} Archivo ${n}: nueva partida, ¿tu equipo busca a alguien?`,
    css: CSS_COMUN,
  });
}

/* ============================== Continuar ============================== */
export function continuar() {
  const H = 232;
  let s = caja(0, 0, W, H, "#3a3f8f", 4) + caja(2, 2, W - 4, H - 4, "#06071a", 4);
  // líneas de pantalla CRT
  const defs = `<pattern id="crt" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="2" fill="#ffffff" opacity=".035"/></pattern>`;
  s += rect(0, 0, W, H, "url(#crt)");
  const ciclo = 13;
  const pregunta = texto("¿CONTINUAR?", { x: 0, y: 0, px: 6, fill: AMARILLO, contorno: "#7a3200", sombra: null });
  const anchoTotal = pregunta.ancho + 24 + 30;
  const x0 = Math.round((W - anchoTotal) / 2 / 6) * 6;
  s += `<g class="pregunta" transform="translate(${x0} 44)">${pregunta.svg}</g>`;
  let css = `${CSS_COMUN}
.digito { opacity: 0; } .d9 { opacity: 1; } .gracias { opacity: 0; }
@keyframes pregunta { 0% { opacity: 1 } ${((10 / ciclo) * 100).toFixed(2)}% { opacity: 0 } 100% { opacity: 0 } }
.pregunta { animation: pregunta ${ciclo}s steps(1, end) infinite; }
@keyframes gracias { 0% { opacity: 0 } ${((10 / ciclo) * 100).toFixed(2)}% { opacity: 1 } 100% { opacity: 1 } }
.gracias { animation: gracias ${ciclo}s steps(1, end) infinite; }
`;
  for (let d = 9; d >= 0; d--) {
    const i = 9 - d;
    const a = ((i / ciclo) * 100).toFixed(2);
    const b = (((i + 1) / ciclo) * 100).toFixed(2);
    const dig = texto(String(d), { x: x0 + pregunta.ancho + 24, y: 44, px: 6, fill: BLANCO, contorno: "#3a3f8f", sombra: null });
    s += `<g class="digito d${d}">${dig.svg}</g>`;
    css += `@keyframes d${d} { 0% { opacity: ${i === 0 ? 1 : 0} } ${i === 0 ? "" : `${a}% { opacity: 1 } `}${b}% { opacity: 0 } 100% { opacity: 0 } }
.d${d} { animation: d${d} ${ciclo}s steps(1, end) infinite; }
`;
  }
  s += `<g class="gracias">${texto("¡GRACIAS POR JUGAR!", { x: W / 2, y: 50, px: 5, alinear: "centro", fill: AMARILLO, contorno: "#7a3200", sombra: null }).svg}</g>`;
  s += `<g class="parpadeo">${T("Envía un mensaje para seguir la aventura", W / 2, 124, { alinear: "centro", fill: BLANCO })}</g>`;
  s += T("▼ Elige una opción ▼", W / 2, 166, { alinear: "centro", fill: CIAN });
  // el personaje esperando y una moneda girando
  s += sprite(DE_PIE, PALETA_PERSONAJE, { x: 44, y: H - 6 - DE_PIE.length * 3, px: 3 });
  s += `<g class="salto">${icono("moneda", 736, 150, 5)}</g>`;
  return documento(W, H, s, {
    titulo: "¿Continuar? Envía un mensaje para seguir la aventura. Elige una opción: LinkedIn o correo.",
    css,
    defs,
  });
}
