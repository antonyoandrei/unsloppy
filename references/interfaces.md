## Antes del primer boceto
Aplica este criterio sin que el usuario tenga que pedir «quita el AI slop». Si el encargo es una corrección local, limita la intervención a ese alcance. Respeta las decisiones explícitas del usuario y los componentes que ya funcionan.

1. Identifica qué viene a hacer la persona, qué necesita ver para decidir y qué material real existe. Empieza por ese material. No inventes métricas, clientes, disponibilidad ni testimonios.
2. Prueba mentalmente la página sin cabecera promocional. Para explorar obras, abre con una obra identificable. Para reservar, enseña la disponibilidad. Para retomar trabajo, recupera el último estado. Conserva un hero solo si ofrece la mejor demostración, orientación o acción inicial. Mantén un título semántico útil aunque sea discreto.
3. En proyectos nuevos considera dos recorridos que cambien lo que el usuario puede hacer primero. Elige uno por utilidad y personalidad. Cambiar colores, tipografía o alineación de la misma plantilla no cuenta como alternativa. En una web existente conserva la continuidad entre páginas sin repetir su composición por inercia.
4. Asigna a cada bloque una pregunta que aún no se haya respondido. Si no tiene una, elimínalo o intégralo donde se toma la decisión. No reserves huecos para servicios, proceso, cifras, testimonios, FAQ o cierre comercial antes de tener contenido que los justifique.
5. Busca un rasgo propio en el producto, la voz, el encuadre o la interacción. Sustituye mentalmente el nombre por el de un competidor. Si todo encaja igual, vuelve al material específico. Una composición sobria puede bastar. Nunca añadas una animación para aprobar esta prueba.

## Edición por defecto
- Suprime por defecto la cadena de etiqueta superior (eyebrow), titular, subtítulo, párrafo y botón. Empieza con la pieza mínima que orienta. Añade solo aquello cuya ausencia cause una pérdida concreta. No repitas el nombre de la navegación en la etiqueta, el título y el cuerpo.
- Elimina subtítulos que parafrasean, introducciones que anuncian lo visible, adjetivos sin prueba y explicaciones del propio diseño. Evita «Explora nuestra selección», «Aquí podrás», «Descubre cómo» y «Diseñado para…» cuando se puede mostrar el contenido o nombrar la acción directamente. Nunca dejes instrucciones del encargo en la UI.
- Quita flechas diagonales por fila, numeración ornamental, líneas divisorias, iconos, chips y rótulos en mayúsculas que solo llenan espacio. Usa tablas para comparar atributos, listas para recorrer títulos y tarjetas cuando cada objeto requiera una unidad visual o acciones propias. No conviertas todas las secciones en índices con flechas.
- Revisa secuencias repetidas de tres tarjetas, bento, imagen y texto alternados, titulares gigantes, serif en cursiva con palabra de color, halos morados, rejillas técnicas y cuatro KPI de igual peso. Si se eligieron por costumbre, cambia la jerarquía o elimina el bloque. Evita sustituirlos por otro cliché editorial.
- Un enlace debe seguir pareciendo interactivo sin ornamentos. Usa textos de acción concretos, subrayado, foco y estados reconocibles. Conserva indicadores funcionales de desplegado, orden o dirección. Mantén etiquetas de formulario, contexto de navegación, errores recuperables, condiciones de precio, privacidad, unidades y avisos necesarios. No ocultes información imprescindible en hover.

## Revisión antes de entregar
Lee los títulos seguidos y luego todo el texto visible. Si dos frases cumplen la misma función en el mismo contexto, conserva la más precisa. Prueba a retirar cada rótulo, subtítulo, flecha y llamada repetida. Si sigue claro qué es, qué cambia y cómo actuar, retíralo también del DOM y limpia el espacio sobrante. Conserva las repeticiones que eviten perder contexto en un flujo largo.

Revisa el primer pantallazo y la página completa en móvil y escritorio. Comprueba qué contenido real aparece antes de desplazarse, dónde se repite una silueta y qué se pierde sin animación. Corrige el resultado, no te limites a enumerar problemas. Si no puedes renderizar, distingue la revisión de código de la visual. Consulta [casos de edición](edicion.md) si hay dudas sobre qué conservar. No muestres el proceso de revisión salvo que se solicite.

## Navegación según la tarea
Mantén la navegación convencional si ya resuelve la tarea. Solo si mejora el uso, elige un patrón. Mantén visibles los destinos frecuentes cuando quepan.
- Morphing menu — transforma el botón en panel conservando su esquina de origen para pocas rutas con previsualización.
- Bouncy bar — ensancha una barra compacta con un solo rebote leve para marcas lúdicas.
- Layered drawer — revela un índice por capas desde arriba para familias de contenido.
- Side push — desplaza el lienzo lateralmente para mantener contexto en catálogos amplios.
- Bottom bar — abre hacia arriba desde el pulgar en móvil, respetando el área segura.
- Serif drawer — usa una columna tipográfica para índices editoriales cuando la marca lo permita.
- Diagonal slide — revela una imagen mediante recorte diagonal en portfolios, sin inclinar el texto.
- Expanding pill — abre un selector corto desde su propio control sin mover los vecinos.
- Page drop — para colecciones visuales, baja la página y descubre detrás un índice de portadas. Conserva una franja de la página y la posición de scroll. En móvil apila destinos en una lista con desplazamiento propio.
- Push-down drawer — expande en el flujo un directorio con columnas cuando interesa seguir leyendo debajo.

## Estabilidad visual obligatoria

Aplica estas reglas también en cambios pequeños. Antes de tocar filtros, listas, pestañas, mensajes, acordeones o resultados asíncronos, identifica qué cambia de tamaño, qué hermanos desplaza, dónde queda el footer y quién controla el scroll. Mantén estables los controles bajo el dedo o el cursor.

1. Evita primero el desplazamiento. Reserva espacio proporcional al contenido previsible con min-block-size, aspect-ratio, columnas estables y cifras tabulares. Conserva los resultados previos durante la carga. Evita el paso intermedio por una lista vacía. Para vistas breves de tamaño conocido, superpón sus estados en la misma celda de grid y desactiva el estado oculto con inert y visibility. Evita grandes huecos y alturas rígidas que corten traducciones o zoom.
2. Mantén el footer en el flujo, al fondo en páginas cortas y después del contenido en las largas. Si debe permanecer inmóvil al filtrar, reserva el espacio suficiente o, en paneles de aplicación, delimita una zona de resultados con scroll propio accesible. Evita fijarlo sobre contenido o añadir scroll anidado a una página normal. Cuando el documento deba crecer, acompaña el cambio de tamaño del padre en una sola transición. Nunca animes el footer por separado.
3. Estabiliza el ancho útil del scroll real. Usa scrollbar-gutter: stable para reservar el canal. Si se cruza repetidamente el umbral de desbordamiento y se requiere una barra clásica permanente, usa overflow-y: scroll desde el inicio. Las barras superpuestas dependen del sistema. Evita alternar overflow con cada actualización, duplicar compensaciones o usar 100vw para el contenido. Conserva el ancla de lectura al cambiar filas superiores.
4. Si varía el alto o ancho, interpola la dimensión real del contenedor entre medidas, incluso al retirar elementos. Sigue [la receta de tamaño y scroll](estabilidad.md). Evita scale sobre texto, transition: all, topes arbitrarios y saltos al restaurar auto. Al reinterrumpir, parte del valor visible, cancela trabajo obsoleto y conserva la última intención.
5. Entrada y salida recorren el mismo trayecto en sentidos inversos, con idéntica duración base y arranque suave. Por defecto usa 240 ms y ease-in-out simétrico para acelerar y frenar sin golpe. Si se pide ease-in literal, aplícalo en ambos sentidos. Sin rebotes, esperas escalonadas ni salidas instantáneas en cambios de tamaño. Con reducción de movimiento, resuelve al instante y conserva la estabilidad.
6. Comprueba 0 → 1 → muchos → 0, carga lenta, error, alternancia rápida, inversión a mitad, zoom, redimensionado y cambios cerca del final del documento. Verifica por fotogramas que no haya saltos laterales, recortes finales, barras intermitentes ni solapamientos. En páginas cortas compara la posición del footer antes y después. En las largas revisa que siga al contenido sin saltos. Comprueba foco y scroll también con movimiento reducido.

## Movimiento
Usa CSS para estados simples. Reserva animaciones programadas para secuencias que necesiten sincronización. Una interacción comunica origen, destino o cambio de estado. Si solo retrasa el acceso al contenido, elimínala. No ocultes la página a la espera de que se active el scroll.

## Comprobación
Usa nav, enlaces y botón con aria-expanded y aria-controls. Sincroniza estado visual y tabulación, admite Escape y devuelve el foco al cerrar con teclado. Solo si es modal, confina foco y desactiva el fondo. Prueba abrir, invertir a mitad, seleccionar, cerrar y volver atrás. Verifica teclado, tacto, zoom, contraste, móvil estrecho y escritorio. Con prefers-reduced-motion elimina el desplazamiento y el rebote. Prefiere CSS nativo para transiciones simples. Informa de lo probado y lo pendiente.



## Interfaz de producto
Diseña alrededor de la siguiente decisión. Ante una tarea de IA larga, muestra la operación real en curso, qué se puede cancelar y dónde quedará el resultado. Separa borrador, aprobación, envío y confirmación. Si una operación falla, conserva la entrada y evita enviar dos veces. Nunca simules porcentajes.
En Figma, inspecciona el marco, componentes, variables y estados. Reutiliza los tokens de producción y compara a igual tamaño. Para widgets de Apps SDK define contrato de datos y estados vacío, parcial, error y éxito antes de dibujar. Mantén secretos y validaciones en servidor.
