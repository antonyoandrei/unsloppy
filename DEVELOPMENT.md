# Mantenimiento local

El repositorio contiene una skill y sus pruebas. Para validar el código desde la raíz usa Node.js 22 o posterior con Chrome instalado. CHROME_PATH permite indicar otro ejecutable de Chromium.

```sh
npm ci --ignore-scripts
npm test
```

Las pruebas usan Chrome sin interfaz. Comprueban la semántica, los estados de carga, los nombres accesibles, la estabilidad, la detección de errores intencionados y el ejemplo bajo distintos anchos. Prueba aparte un teléfono real con teclado y zoom, lector de pantalla y contraste forzado.

Para crear el ZIP local ejecuta node tests/package.mjs. Se genera release/unsloppy con los archivos de uso. Comprime esa carpeta conservando su nombre. No incluyas .git, node_modules ni los archivos de desarrollo. No hay publicación automática. Mantén el repositorio privado si deseas impedir las copias públicas que permiten algunas plataformas.
