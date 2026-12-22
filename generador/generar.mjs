/**
 * Genera todas las imágenes del perfil en la carpeta assets/.
 * Uso (desde la raíz del repositorio):  node generador/generar.mjs
 * No necesita instalar nada: solo Node.js 18 o más nuevo.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { BOTONES, DIALOGO, INVENTARIO, JUGADOR, LOGROS, MISIONES, NIVELES, PARTIDAS } from "./datos.mjs";
import { revisarSprite } from "./pixel.mjs";
import { CARRERA, DE_PIE, RETRATO } from "./sprites.mjs";
import { pantallaTitulo } from "./titulo.mjs";
import {
  boton, continuar, dialogo, hojaJugador, inventario, logros, nivel, partidas, tarjetaMision,
} from "./ui.mjs";

CARRERA.forEach((c, i) => revisarSprite(`carrera ${i}`, c.mapa));
revisarSprite("de pie", DE_PIE);
revisarSprite("retrato", RETRATO);

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const carpeta = join(raiz, "assets");
mkdirSync(carpeta, { recursive: true });

const archivos = {
  "titulo.svg": pantallaTitulo(),
  "dialogo.svg": dialogo(DIALOGO, JUGADOR.apodo),
  "jugador.svg": hojaJugador(JUGADOR),
  "inventario.svg": inventario(INVENTARIO),
  "logros.svg": logros(LOGROS),
  "partidas.svg": partidas(PARTIDAS),
  "continuar.svg": continuar(),
};
for (const b of BOTONES) archivos[b.archivo] = boton(b);
for (const n of NIVELES) archivos[n.archivo] = nivel(n);
for (const m of MISIONES) archivos[m.archivo] = tarjetaMision(m);

let total = 0;
for (const [nombre, contenido] of Object.entries(archivos)) {
  writeFileSync(join(carpeta, nombre), contenido);
  const kb = Buffer.byteLength(contenido) / 1024;
  total += kb;
  console.log(`${nombre.padEnd(28)} ${kb.toFixed(1).padStart(6)} KB`);
}
console.log(`${"Total".padEnd(28)} ${total.toFixed(1).padStart(6)} KB`);
