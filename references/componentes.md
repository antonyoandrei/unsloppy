# Componentes con identidad y HTML semántico

## Empieza por el contrato
Antes de escribir estilos, enumera la intención, el contenido mínimo, los estados y qué debe permanecer en su sitio. Revisa primero el componente real más próximo. Mantén su API. Si solo se pide CSS y estructura, no toques datos, lógica de negocio, permisos, eventos, rutas ni dependencias. Conserva los selectores y atributos utilizados por pruebas o integraciones.

## Estructura que sobrevive sin CSS
- Documento con idioma correcto, título de ruta, enlace de salto si hay navegación reiterada, main identificable y encabezados jerárquicos. Usa nav para grupos de navegación y nombres distintos si hay varios. Un section debe representar un tema. Usa div para agrupar por estilo. Reserva article para unidades autónomas.
- Destino navegable con a y href real. Acción con button y type explícito. No anides controles. No conviertas una fila en botón cuando contiene acciones internas. Conserva atrás, abrir en pestaña y enlaces profundos.
- Colecciones con ul/ol y li. Datos comparables con table, caption y encabezados asociados. Pares atributo/valor con dl. Fecha legible con time y datetime. Imagen con alt útil o vacío si es decorativa. Pie de obra con figure y figcaption si aporta contexto.
- Campo con label asociado. Agrupa decisiones con fieldset y legend. Usa details para revelaciones sencillas y dialog para una interacción modal cuando encaje. Solo añade ARIA si comunica un estado o relación que falta. Comprueba nombre y función en el árbol de accesibilidad.

## Construcción por capas
1. Define roles de color en vez de dispersar hexadecimales. Separa superficie, contenido, texto secundario, contorno, foco, peligro y énfasis. Comparte las escalas de tipografía, radio y distancia entre componentes. Prueba fondo claro, oscuro y contraste forzado.
2. En un botón elevado separa la silueta y el foco de la cara interior. La primera mantiene la geometría y deja visible el contorno. Solo la segunda recorta detalles o se desplaza al pulsar. Evita brillos automáticos. Un indicador de carga sustituye visualmente al contenido en la misma celda sin cambiar el tamaño ni perder el nombre accesible.
3. En una lista usa una pista flexible para el nombre y reserva espacio para herramientas, cifras o duración. El texto se adapta antes de empujar los controles. En un formulario, una ayuda opcional no debe desplazar el comienzo de los campos de su fila. Un contador mantiene objetivos táctiles constantes y una cifra estable.
4. Si el componente se incrusta en otra aplicación, limita estilos y tokens a su raíz. Evita selectores globales, !important y altura fija para texto. Elige CSS normal, propiedades lógicas, grid y flex antes de calcular geometría con JS. Usa :focus-within para iluminar un grupo sin borrar el foco del control. En punteros táctiles no escondas acciones tras hover.
5. Cada detalle visual debe corresponder a una señal. Una textura o relieve puede distinguir superficie pulsable, panel de lectura o herramienta activa. Si se reduce transparencia, ofrece fondo opaco. Si se reduce movimiento, conserva el cambio de estado.

Consulta el [patrón CSS](../assets/controls.css) y la [estructura de ejemplo](../assets/controls.html) como referencia interna de la skill. Implementa una solución propia en el proyecto con sus tokens y contratos. No copies estos archivos a proyectos de terceros.

## Prueba de aceptación
Recorre sin ratón, sin estilos y con texto ampliado. Enfoca, introduce contenido largo, muestra un error, activa dos veces, espera, cancela y reintenta. Durante la espera, conserva el nombre del botón y evita envíos duplicados mediante el comportamiento existente. Si falta lógica y solo se pidió presentación, señala la limitación. Prueba un panel estrecho dentro de una pantalla ancha. Verifica que las acciones continúen accesibles y que el contorno no quede cortado.
