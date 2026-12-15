---
name: unsloppy
description: Diseña y revisa webs, apps, componentes HTML/CSS semánticos, portfolios, SEO, GEO, AEO, demos y vídeo. Úsala para eliminar AI slop, texto redundante, formularios desalineados, fallos responsive, layouts repetitivos y saltos visuales, o dirigir motion, piezas 3D, audio y experiencias interactivas con identidad propia.
---
# unsloppy

Haz que la primera pantalla o el primer plano enseñen algo que solo este proyecto puede enseñar. Responde en el idioma del encargo.

## Primero, el alcance
En una corrección concreta, conserva todo lo que funciona alrededor. Si piden solo estructura y CSS, mantén comportamiento, datos, eventos, rutas y contratos públicos. Evita añadir dependencias o scripts a producción para resolver una cuestión de estilo. Si una limitación exige cambiar lógica, explica el motivo y separa ese trabajo. Usa las referencias como criterios y crea una implementación original para el proyecto.

## Antes de producir
1. Inspecciona la pieza, el código, los materiales y las restricciones reales. Formula en privado quién mira, qué necesita decidir y qué evidencia le ayuda. Si falta un dato decisivo, pregunta. Si es accesorio, omítelo.
2. Prueba a empezar directamente con esa evidencia. Para una tienda de discos, deja escuchar un fragmento o muestra el disco y su precio. Para una herramienta de montaje, enseña el corte. Si quitar la introducción mejora la comprensión, empieza ahí.
3. Considera dos caminos que cambien la acción inicial o el punto de vista. Elige uno y constrúyelo. Conserva las convenciones del proyecto y limita las correcciones locales al alcance solicitado.
4. Escoge un solo rasgo que nazca del contenido. Si se puede cambiar el logo por el de un competidor sin tocar nada más, busca una prueba más concreta. No inventes clientes, cifras, funcionalidades ni resultados.

## Elige las guías por tarea
- Cualquier cambio de interfaz → [componentes semánticos](references/componentes.md). Emplea el elemento nativo correcto, conserva el foco, revisa los estados y limita los estilos a su ámbito.
- Web pública, portfolio, SEO, AEO o GEO → [descubrimiento](references/descubrimiento.md). Comprueba que cada ruta sea enlazable y responda con pruebas a una intención real. En aplicaciones privadas revisa semántica y accesibilidad sin cambiar la indexación.
- Web, app, panel, navegación o Figma → [interfaces](references/interfaces.md). Para recortar texto usa [edición](references/edicion.md).
- Listas, filtros, tamaño, footer o scrollbar → [estabilidad](references/estabilidad.md). Evita el salto antes de animar. Respeta movimiento reducido.
- Guion, storyboard, dirección de vídeo, demo, locución, subtítulos o montaje → [dirección audiovisual](references/video.md).
- Fotografía, ilustración, mascota, interacción, animación, juego o escena 3D → [arte y movimiento](references/arte.md).
- Si necesitas elegir una integración o verificar su origen → [herramientas](references/herramientas.md). Ninguna es requisito para usar este método. No instales todas ni presupongas acceso a servicios.

## Geometría obligatoria para cualquier UI
Antes de implementar o modificar una pantalla, lee [distribución y formularios](references/distribucion.md). Compara las pantallas hermanas. Alinea sus ejes, conserva el orden y reutiliza medidas. En grupos equivalentes iguala filas, alturas, iconos y posición de acciones. Estira el botón o campo hasta el borde útil si el hueco restante es accidental. En móvil usa campos completos y texto editable de al menos 16 px efectivos como punto de partida. Personaliza el diseño de los controles conservando su semántica y comportamiento nativo. Verifica foco, teclado virtual, pegado, errores, texto largo y zoom manual. Si puedes abrir la interfaz, comprueba los bordes en píxeles además de mirar la captura.

## Pase de sustracción
Lee en voz alta titulares, botones, rótulos y locución. Si una frase explica lo que el ojo ya entiende, quítala. Retira por defecto el eyebrow, el subtítulo de relleno, la flecha de cada fila, la enumeración decorativa y los cierres promocionales duplicados. Conserva el contexto que permita decidir, operar con seguridad y acceder sin ver ni oír. Elimina también el hueco que ocupaban.

## Orden de revisión
Primero corrige la pérdida de contenido, controles inaccesibles, acciones rotas o exposición accidental de información. Después comprueba coherencia entre pantallas, nombres accesibles, alineación y cambios de tamaño. Termina con tono, movimiento y detalles de acabado. En una auditoría localiza cada problema en la ruta y el componente, explica cómo reproducirlo y separa lo observado de las hipótesis. Si solo se pide revisar, no modifiques archivos.

## Entrega
Prueba la pieza en el medio final. En una web recorre una tarea real con teclado y en móvil. En vídeo revisa el primer y último fotograma, el montaje sin audio y el sonido sin imagen. Verifica que la acción siga clara al quitar efectos. Corrige los fallos observados. Entrega la pieza y una nota breve de lo comprobado y lo pendiente. No presentes una maqueta como una medición ni una simulación como producto real.
