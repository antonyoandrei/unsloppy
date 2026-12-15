# Dirección de arte e interacción

## Imagen
Define el sujeto con un verbo, un material observable y un encuadre. Usa referencias por atributos concretos, como la luz lateral o la densidad tipográfica. Para una serie fija lente, fondo, temperatura y escala, y prueba una sola variable por iteración. Compara miniaturas juntas. Verifica manos, reflejos, bordes y fidelidad del producto. Mantén logos y texto como capas editables.

Para una mascota, prueba primero la silueta a tamaño de uso. Fija pivote y línea de suelo. Exporta estados de reposo y acción alineados. Revisa transparencia sobre blanco y negro y evita deriva entre cuadros.

## Movimiento
Dibuja los estados inicial, intermedio y final. Anima la relación entre ellos. Para un menú, el origen debe indicar dónde cerrarlo. Para un filtro, mantén quieto el control y desplaza solo resultados afectados. Usa un único dueño por propiedad. Empieza por CSS. Usa Motion para continuidad entre componentes y GSAP para secuencias coordinadas si el proyecto ya lo requiere.
Para cambios de tamaño usa por defecto 240 ms, una curva simétrica y el mismo trayecto de vuelta. Interrumpe desde el valor visible. Reserva el rebote para objetos que sugieran inercia. En reducción de movimiento conserva estado y foco sin recorrido. Prueba teclado, toque, inversión rápida y salida de la vista. Cancela listeners y animaciones al desmontar.

## 3D y juego
Usa volumen si girar, explorar o jugar revela algo. Para un producto define escala, pivote y vistas que permitan comparar. Revisa normales, silueta y geometría generada antes de preparar GLB. En Three.js ajusta cámara a los límites del modelo, controla densidad de píxeles y libera recursos. Proporciona vista estática y controles accesibles.
Para una interacción jugable prototipa una acción, respuesta y reintento antes de añadir acabado. Separa simulación y dibujo. Prueba pausa, pérdida de foco, reinicio, pantalla estrecha y entrada sin ratón. Si no se entiende por qué se falló, mejora la respuesta visual o sonora antes de añadir tutorial.
