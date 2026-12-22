/**
 * Personaje chibi (estilo 16 bits): cuerpo de 16 x 24 y retrato de 16 x 16.
 * Basado en Aldahir: cabello oscuro corto, sudadera café con cordón, jeans y tenis blancos.
 * Cada letra es un color de PALETA_PERSONAJE; "." es transparente.
 */

export const PALETA_PERSONAJE = {
  K: "#1a1220", // contorno
  H: "#2b1b14", // cabello
  h: "#55372a", // brillo del cabello
  S: "#c98a5a", // piel
  s: "#9e633a", // sombra de piel
  W: "#8d7463", // sudadera
  w: "#5f4b3f", // sombra de la sudadera
  c: "#efe6d6", // cordón de la sudadera
  P: "#34406a", // pantalón
  p: "#222a4a", // sombra del pantalón
  B: "#f0eef8", // tenis
  b: "#a9a6c4", // suela
  n: "#3a1a1a", // boca abierta
  m: "#d05a5a", // lengua
};

/* El cuerpo se arma por partes: cabeza + torso + piernas. 16 columnas de ancho. */
const CABEZA = [
  ".....KKKKK......",
  "...KKHHHHHKK....",
  "..KHHHHHHHHHK...",
  "..KHhhHHHHHHHK..",
  ".KHhHHHHHHHHHK..",
  ".KHHHHHHHHHHHHK.",
  ".KHHHHHHHSSHHSK.",
  ".KHHHHSSSSSSSSK.",
  ".KHHHsSSSSKSSSK.",
  "..KHHsSSSSKSSSSK",
  "..KHsSSSSSSSSSK.",
  "...KKsSSSSSKKK..",
  ".....KKsSSK.....",
];

const TORSO = {
  // brazo hacia adelante
  adelante: [
    "...KWWWKKKWK....",
    "..KWWWWWWWcWK...",
    "..KWwWWWWWcWWK..",
    "..KWwWWWWWwSSK..",
    "..KwwWWWWWWSSK..",
    "...KwwwwwwwKK...",
  ],
  // brazo al costado
  abajo: [
    "...KWWWKKKWK....",
    "..KWWWWWWWcWK...",
    "..KWwWWWWWcWK...",
    "..KWwWWWWwWWK...",
    "..KwwWWWwSSWK...",
    "...KwwwwSSwK....",
  ],
  // brazo hacia atrás
  atras: [
    "...KWWWKKKWK....",
    "..KWWWWWWWcWK...",
    ".KSWwWWWWWcWK...",
    ".KSSwWWWWWWWK...",
    "..KwwWWWWWWwK...",
    "...KwwwwwwwK....",
  ],
};

const PIERNAS = {
  // zancada: pierna cercana adelante
  zancadaA: [
    "...KPPPPPPPK....",
    "..KpppKKPPPPK...",
    ".KppK...KPPPK...",
    "KBBK.....KBBBK..",
    "Kbb......KbbbbK.",
  ],
  // zancada: pierna lejana adelante
  zancadaB: [
    "...KPPPPPPPK....",
    "..KPPPKKpppPK...",
    ".KPPK...KpppK...",
    "KBBK.....KBBBK..",
    "Kbb......KbbbbK.",
  ],
  // piernas cruzándose (en el aire)
  paso: [
    "...KPPPPPPPK....",
    "...KPPPPPPK.....",
    "..KBBKPPPK......",
    "...KbKBBBK......",
    ".....KbbbK......",
  ],
  // de pie
  quieto: [
    "...KPPPPPPPK....",
    "...KPPPKPPPK....",
    "...KPPPKPPPK....",
    "..KBBBKKBBBBK...",
    "..KbbbK.KbbbbK..",
  ],
};

/** Ciclo de carrera de 4 cuadros. `arriba`: ese cuadro va un pixel más alto. */
export const CARRERA = [
  { mapa: [...CABEZA, ...TORSO.atras, ...PIERNAS.zancadaA], arriba: false },
  { mapa: [...CABEZA, ...TORSO.abajo, ...PIERNAS.paso], arriba: true },
  { mapa: [...CABEZA, ...TORSO.adelante, ...PIERNAS.zancadaB], arriba: false },
  { mapa: [...CABEZA, ...TORSO.abajo, ...PIERNAS.paso], arriba: true },
];

export const DE_PIE = [...CABEZA, ...TORSO.abajo, ...PIERNAS.quieto];

/** Retrato de frente para el diálogo y la hoja de personaje. 16 x 16. */
export const RETRATO = [
  "....KKKKKKKK....",
  "...KHHHHHHHHK...",
  "..KHHhhHHHHHHK..",
  "..KHhHHHHHHHHK..",
  ".KHHHHHHHHHHHHK.",
  ".KHHSSSHHSSSHHK.",
  ".KHSSSSSSSSSSHK.",
  ".KSSSKSSSSKSSSK.",
  ".KSSSKSSSSKSSSK.",
  ".KsSSSSSSSSSSsK.",
  "..KsSSSssSSSsK..",
  "...KKsSSSSsKK...",
  "..KWWKKSSKKWWK..",
  ".KWWWWcKKcWWWWK.",
  "KWWWWWcwwcWWWWWK",
  "KWWWWWWwwWWWWWWK",
];

/** Ojos cerrados (se pone encima del retrato al parpadear). */
export const PARPADO = [
  "................",
  "................",
  "................",
  "................",
  "................",
  "................",
  "................",
  ".....S....S.....",
  ".....K....K.....",
];

/** Boca abierta (cuando habla). */
export const BOCA = [
  "................",
  "................",
  "................",
  "................",
  "................",
  "................",
  "................",
  "................",
  "................",
  "................",
  "......nnnn......",
  ".......mm.......",
];
