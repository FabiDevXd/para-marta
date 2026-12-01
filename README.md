# 🎂 Carta de cumpleaños para mamá

Página web animada (HTML + CSS + JS puro, sin dependencias) con un sobre que cae, se abre y revela una tarjeta de cumpleaños con un mensaje de amor. Responsive para escritorio y móvil.

## Archivos

- `index.html` — estructura y mensaje de la tarjeta
- `style.css` — diseño, colores pastel y animaciones
- `script.js` — globos, figuras flotantes, confeti y secuencia de la animación

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub y sube los 4 archivos a la raíz.
2. Ve a **Settings → Pages**.
3. En **Build and deployment**, elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
4. Guarda. En uno o dos minutos tu página estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Personalizar el mensaje

Abre `index.html` y edita los textos dentro de `<section class="page">` (busca `Querida mamá,` y los párrafos con la clase `line`). Si agregas más párrafos, ajusta el número de `--i` para que aparezcan en orden.

## Colores

Los tonos del fondo están en `body` (`style.css`); las figuras y globos usan las paletas `SHAPE_COLORS` y `BALLOON_COLORS` al inicio de `script.js`.