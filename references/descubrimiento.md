# Descubrimiento en webs públicas

Aplica a URLs que deban encontrarse públicamente. Nunca abras al rastreo un panel privado ni publiques datos personales para mejorar la indexación. No cambies políticas de robots, despliegue o analítica sin autorización.

## Qué necesita resolver la visita
Para cada ruta relaciona intención, respuesta verificable, evidencia visible, siguiente acción y URL preferida. No fuerces un bloque de preguntas por página.

- Portfolio. Empieza por una muestra y una frase precisa sobre lo que se hizo. Distingue tu responsabilidad del trabajo del equipo. Enlaza al caso completo y acredita recursos. Si no existen métricas verificadas, describe la decisión y muestra el resultado.
- Servicio. Explica alcance, destinatario y límites. Añade ubicación, condiciones o precios solo si se conocen. Evita páginas casi iguales por localidad.
- Producto o guía. Identifica versión, unidad, supuestos, pasos y excepciones. En una comparación conserva las unidades en encabezados de tabla. Un fragmento citado debe seguir siendo cierto fuera de su párrafo.

## SEO técnico
1. Comprueba respuesta HTTP, redirecciones y HTML inicial además del DOM hidratado. Una ruta pública importante debe abrirse directamente y expresar la misma información al recargar, compartir y navegar internamente. Si la interfaz se comporta como un escritorio con ventanas, da a cada caso público una URL y contenido inicial útil. Evita duplicar texto oculto para robots.
2. Usa un title específico, resumen fiel, un título principal claro como criterio editorial y enlaces internos descriptivos con href. Elige una canonical absoluta y coherente con enlaces y sitemap. No canonicalices traducciones hacia un único idioma. Si existen variantes, configura lang y alternates hreflang recíprocos, incluida la propia versión. Añade x-default solo cuando haya destino de reserva.
3. Genera metadatos de ruta, Open Graph, vista previa social y datos estructurados desde la misma fuente de contenido. Usa imágenes reales con dimensiones y URL absoluta al compartir. Evita diferir la imagen principal si es el elemento de mayor carga. Reserva relación de aspecto. Comprueba que el contenido sea usable antes de cargar fuentes y scripts grandes.
4. Limita sitemap a destinos canónicos indexables y comprueba que las rutas inexistentes no devuelvan una portada con estado 200. No confundas robots.txt con control de acceso ni con noindex. Antes de cambiar una directiva, confirma el entorno.
5. JSON-LD solo si el tipo describe la entidad real. Identificadores estables, autores reales y valores visibles coherentes. No inventes reseñas, fechas, credenciales ni FAQ. Comprueba sintaxis y, cuando proceda, la herramienta de resultados enriquecidos. Un JSON válido no garantiza elegibilidad.

## AEO y GEO
Para respuestas directas (AEO), redacta la respuesta mínima suficiente cerca de la pregunta real. Para uso en búsquedas generativas (GEO), deja inequívocos entidad, relación, contexto temporal y fuente. Mantén las afirmaciones junto a sus pruebas y enlaces primarios. Evita palabras clave repetidas, recursos invisibles, instrucciones a rastreadores en el contenido y FAQ redundantes. No prometas citas, posiciones ni presencia en motores de respuesta. No añadas archivos especiales por rutina.

## Revisión
Ejecuta [audit-page.js](../scripts/audit-page.js) en el documento de prueba, llama a auditPage() y revisa cada aviso según la intención. Después contrasta manualmente HTML inicial, estado HTTP, idiomas recíprocos, robots, sitemap, vista compartida y datos visibles. Distingue resultado local de indexación real. No envíes una URL privada a validadores externos.

Fuentes de consulta de Google Search Central — [búsqueda generativa](https://developers.google.com/search/docs/appearance/ai-features), [datos estructurados](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [variantes regionales](https://developers.google.com/search/docs/specialty/international/localized-versions) y [canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).
