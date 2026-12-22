/**
 * Todo el texto de las imágenes está aquí. Si cambias algo, vuelve a correr:
 *   node generador/generar.mjs
 * Usa MAYÚSCULAS o minúsculas, da igual: la fuente pixelada solo tiene mayúsculas.
 * Caracteres disponibles: A-Z, Á É Í Ó Ú Ñ Ü, 0-9 y  . , : ! ¡ ? ¿ - / + · ( ) @ & '
 */

export const DIALOGO = [
  "¡Hola, viajero! Soy Jesús Aldahir Hernández.",
  "Estudio Ingeniería en Sistemas Computacionales",
  "en el Instituto Tecnológico de Tepic (TecNM).",
  "Creo apps web que resuelven problemas reales.",
];

export const JUGADOR = {
  nombre: "Jesús Aldahir Hernández Medina",
  apodo: "Aldahir",
  datos: [
    ["Clase", "Estudiante de Ing. en Sistemas"],
    ["Gremio", "TecNM · Tec de Tepic"],
    ["Región", "Tepic, Nayarit, México"],
  ],
  idiomas: [
    // nivel de 0 a 6 (A1=1 ... C2=6)
    ["Español", 6, "Nativo"],
    ["Inglés", 3, "B1"],
  ],
  // Barra de experiencia: avance de la carrera hasta la titulación.
  carrera: { inicio: "2022-08-01", fin: "2027-06-30", meta: "Titulación · jun 2027" },
  habilidades: ["Product Owner", "Full stack", "Diseño en Figma", "Ponente AWS", "Soporte TI y redes"],
  misionActual: "Gestor de citas para barbería",
};

/**
 * tipo:   "escolar", "externo" o "personal" (etiqueta de la izquierda)
 * estado: "en curso" o "completada" (etiqueta de la derecha)
 * nota:   renglón de color debajo del subtítulo
 */
export const MISIONES = [
  {
    archivo: "mision-biblioteca.svg",
    numero: 1,
    tipo: "externo",
    estado: "completada",
    titulo: "Portal Biblioteca",
    sub: "Biblioteca Solón Argüello",
    nota: "Con apoyo del TecNM Tepic · 2026",
    objetivo: "Actividades, registro de usuarios, inscripciones y catálogo Koha.",
    equipo: ["React · TypeScript · FastAPI", "Supabase · Docker · Nginx"],
  },
  {
    archivo: "mision-barberia.svg",
    numero: 2,
    tipo: "personal",
    estado: "en curso",
    titulo: "Gestor de citas",
    sub: "Para la barbería de un amigo",
    nota: "Trabajo personal · 2026",
    objetivo: "Reservas sin tarjeta, avisos por WhatsApp y agenda para cada barbero.",
    equipo: ["Next.js · TypeScript", "PostgreSQL"],
  },
  {
    archivo: "mision-studio-lila.svg",
    numero: 3,
    tipo: "escolar",
    estado: "completada",
    titulo: "Studio Lila",
    sub: "Estudio fotográfico",
    nota: "Proyecto escolar · 2025",
    objetivo: "Productos, clientes y pedidos del estudio en un solo panel.",
    equipo: ["PHP · MySQL · JavaScript", "HTML · CSS"],
  },
  {
    archivo: "mision-emenu.svg",
    numero: 4,
    tipo: "escolar",
    estado: "completada",
    titulo: "eMenú",
    sub: "Pedidos para restaurantes",
    nota: "Proyecto escolar · 2025",
    objetivo: "Las órdenes pasan de la mesa a la cocina, sin comandas en papel.",
    equipo: ["Java · SQL Server · Azure"],
  },
];

export const INVENTARIO = [
  { categoria: "Lenguajes", color: "#ffd23f", objetos: ["Java", "JavaScript", "TypeScript", "Python", "PHP", "SQL", "HTML", "CSS"] },
  { categoria: "Frameworks", color: "#5fe0ff", objetos: ["React", "Next.js", "FastAPI", "API REST", "GraphQL"] },
  { categoria: "Bases datos", color: "#7be05a", objetos: ["PostgreSQL", "Supabase", "SQL Server", "MySQL", "MongoDB", "Neo4j"] },
  { categoria: "Nube/DevOps", color: "#ff9a2e", objetos: ["AWS", "Azure", "Docker", "Nginx", "Git", "GitHub"] },
  { categoria: "Herramientas", color: "#ff6b9a", objetos: ["Figma", "Postman", "Jira", "Notion", "Draw.io", "Excel"] },
];

export const LOGROS = [
  { nombre: "PMI Kickoff: Dirección de Proyectos Ágiles", detalle: "Fundamentos · Project Management Institute · sep 2026", hecho: true },
  { nombre: "PMI Kickoff: Dirección de Proyectos Predictivos", detalle: "Fundamentos · Project Management Institute · sep 2026", hecho: true },
  { nombre: "Introducción a la Ciberseguridad", detalle: "Cisco Networking Academy · ene 2026", hecho: true },
];

export const PARTIDAS = [
  {
    titulo: "Soporte Técnico y Redes",
    lugar: "DIF Estatal Nayarit",
    fecha: "ago 2025 - may 2026",
    detalle: "Reparación de equipo, cableado y gestión de la red.",
  },
  {
    titulo: "Miembro y ponente",
    lugar: "AWS Student Builder Group",
    fecha: "sep - oct 2026",
    detalle: "Meetup AWS Core Concepts y taller Serverlesspresso.",
  },
];

export const BOTONES = [
  { archivo: "boton-jugador.svg", texto: "Jugador", icono: "corazon", color: ["#e8434f", "#ff7a7f", "#a3203a"] },
  { archivo: "boton-misiones.svg", texto: "Misiones", icono: "espada", color: ["#e0702a", "#ffa45c", "#9c4416"] },
  { archivo: "boton-inventario.svg", texto: "Inventario", icono: "cofre", color: ["#2a9c55", "#5fd37f", "#1a6638"] },
  { archivo: "boton-logros.svg", texto: "Logros", icono: "trofeo", color: ["#7b4fd6", "#a682ff", "#4f2f99"] },
  { archivo: "boton-contacto.svg", texto: "Contacto", icono: "sobre", color: ["#2f6fd6", "#5f9bff", "#1d469a"] },
  { archivo: "boton-linkedin.svg", texto: "LinkedIn", icono: "maletin", color: ["#0a66c2", "#4a94e0", "#06437f"], ancho: 200 },
  { archivo: "boton-correo.svg", texto: "Correo", icono: "sobre", color: ["#d64545", "#ff7a6f", "#912a2a"], ancho: 200 },
];

export const NIVELES = [
  { archivo: "nivel-1-jugador.svg", texto: "Nivel 1 · Jugador", icono: "corazon" },
  { archivo: "nivel-2-misiones.svg", texto: "Nivel 2 · Misiones", icono: "espada" },
  { archivo: "nivel-3-inventario.svg", texto: "Nivel 3 · Inventario", icono: "cofre" },
  { archivo: "nivel-4-logros.svg", texto: "Nivel 4 · Logros", icono: "trofeo" },
  { archivo: "nivel-5-bitacora.svg", texto: "Nivel 5 · Partidas guardadas", icono: "disco" },
  { archivo: "nivel-6-mapa.svg", texto: "Nivel 6 · Mapa de contribuciones", icono: "mapa" },
  { archivo: "nivel-final-contacto.svg", texto: "Nivel final · Contacto", icono: "sobre" },
];
