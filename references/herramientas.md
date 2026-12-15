# Referencias y elección de herramientas

Estas son fuentes de inspiración y posibles integraciones. Usa primero lo que exista en el proyecto. Verifica disponibilidad, permisos, coste y compatibilidad antes de incorporar una dependencia. Este paquete no incluye los programas enlazados.

1. [affectui](https://github.com/flohoeller/affectui) — Estados de agente y aprobación antes de efectos externos.
2. [codex](https://github.com/openai/codex) — Inspección del repositorio y comprobación del cambio.
3. [plugins](https://github.com/openai/plugins) — Conectar solo la capacidad necesaria para cada tarea.
4. [imagegen](https://github.com/openai/skills/tree/main/skills/.system/imagegen) — Dirección de encuadre y edición por una variable.
5. [hatch-pet](https://github.com/openai/skills/tree/main/skills/.curated/hatch-pet) — Silueta, pivote y coherencia de sprites.
6. [remotion](https://github.com/openai/plugins/tree/main/plugins/remotion) — Separar datos, escenas y exportación.
7. [hyperframes](https://github.com/openai/plugins/tree/main/plugins/hyperframes) — Componer primero en estático, con una línea de tiempo controlable.
8. [openai-sora-sample-app](https://github.com/openai/openai-sora-sample-app) — Planificación por tomas y tratamiento de fallos. Ejemplo histórico, comprueba disponibilidad.
9. [game-studio](https://github.com/openai/plugins/tree/main/plugins/game-studio) — Ciclo jugable corto con prueba de reinicio.
10. [shap-e](https://github.com/openai/shap-e) — Evaluar silueta y geometría antes de integrar un modelo generado.
11. [three.js](https://github.com/mrdoob/three.js) — Ajuste de cámara y gestión de recursos en tiempo real.
12. [figma](https://github.com/openai/plugins/tree/main/plugins/figma) — Componentes, variables y comparación con el diseño original.
13. [motion-design-skill](https://github.com/LottieFiles/motion-design-skill) — Ritmo y continuidad del gesto.
14. [GSAP](https://github.com/greensock/GSAP) — Coordinar secuencias y detenerlas al salir.
15. [motion](https://github.com/motiondivision/motion) — Transiciones reversibles entre estados de interfaz.
16. [speech](https://github.com/openai/skills/tree/main/skills/.curated/speech) — Locución dirigida y revisión de pronunciación.
17. [openai-fm](https://github.com/openai/openai-fm) — Comparación de lecturas con una variable controlada.
18. [whisper](https://github.com/openai/whisper) — Transcripción sincronizada y corrección editorial.
19. [openai-apps-sdk-examples](https://github.com/openai/openai-apps-sdk-examples) — Contrato de datos y estados del widget.
20. [remotion](https://github.com/remotion-dev/remotion) — Render reproducible a partir de fotogramas.

Referencias de diseño — [ejemplos de navegación de @koppkev](https://x.com/koppkev/status/2132780215038571005) y [criterios de dirección de Tobia Donadon](https://x.com/tobiadonadon_/status/2124269680122638822).

## Notas prácticas

### openai-sora-sample-app
Comprueba primero la disponibilidad actual del modelo y la API para esa cuenta. Lee README y el ejemplo de entorno. Separa formulario, envío, seguimiento y reproducción. Simula las respuestas si el servicio ya no está disponible. Prueba fallo, reintento y descarga sin generar clips de pago por defecto.

### shap-e
Revisa CUDA, memoria, espacio y compatibilidad de Python en un entorno aislado. Elige el notebook de texto o imagen según el material. Ensaya una muestra con semilla fija. Comprueba normales y escala al exportar PLY u OBJ, convierte a GLB para web y verifica la silueta desde tres ángulos.

### three.js
Usa la versión de three del proyecto y sus addons correspondientes. Carga GLB con GLTFLoader, encuadra con Box3 y ajusta cámara al redimensionar. Limita la densidad de píxeles, renderiza bajo demanda en escenas estáticas y libera geometrías, materiales y texturas al desmontar. Comprueba carga lenta, alternativa estática y controles accesibles.

### motion
Comprueba si existe motion o framer-motion y conserva la API compatible. En React usa layout para reordenar y AnimatePresence con claves estables para salidas. En JS usa animate y cancela al desmontar. Respeta reducción de movimiento, evita dos motores sobre transform y prueba clics rápidos y foco.

### openai-fm
Lee el ejemplo y verifica los modelos y voces disponibles. Mantén claves en servidor. Compara dos lecturas del mismo fragmento cambiando una variable por vez. Evita reproducción simultánea, identifica voz sintética y comprueba descarga y pronunciación. Para producir el audio usa una herramienta de voz autorizada.

### whisper
Comprueba ffmpeg, disponibilidad de whisper, memoria y modelo local. Usa un entorno aislado si falta. Prueba un fragmento con whisper audio.wav --language Spanish --task transcribe --output_format srt si el habla es española. Ajusta idioma al audio. Verifica tiempos, silencios y nombres antes de procesar el resto. Mantén el audio local.

### openai-apps-sdk-examples
Selecciona un ejemplo por interacción. Identifica el servidor MCP, el esquema de herramienta, structuredContent y el recurso de interfaz asociado. Sigue el gestor y lockfile del ejemplo. Sustituye datos por una muestra local, valida entradas en servidor y prueba carga, vacío, error y reanudación sin publicar.
