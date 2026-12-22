# Generador del perfil retro

Las imágenes de `assets/` son SVG animados dibujados con código: pixel art original, sin imágenes externas ni fuentes descargadas.

## Cambiar un texto

1. Edita `datos.mjs` (nombre, misiones, inventario, logros, experiencia, botones).
2. Desde la raíz del repositorio, corre:

   ```bash
   node generador/generar.mjs
   ```

3. Sube los cambios de `assets/`.

Si un texto no cabe en su ventana, el generador se detiene y te dice cuál acortar.

## Archivos

| Archivo | Qué hace |
|---|---|
| `datos.mjs` | Todo el contenido del perfil |
| `pixel.mjs` | Fuente pixelada de 5x7, sprites, ventanas y armado del SVG |
| `personaje.mjs` | Personaje de 16 x 24 (4 cuadros de carrera y de pie) y retrato de 16 x 16 |
| `sprites.mjs` | Nubes e íconos |
| `titulo.mjs` | Pantalla de título con paralaje |
| `ui.mjs` | Botones, encabezados de nivel y ventanas tipo RPG |
| `generar.mjs` | Escribe todos los archivos en `assets/` |

Para cambiar los colores del personaje (cabello, piel, sudadera, jeans, tenis), edita `PALETA_PERSONAJE` en `personaje.mjs`.

Las animaciones respetan la opción del sistema "reducir movimiento".
