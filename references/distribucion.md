# Distribución y formularios

## Contrato de familia
Inspecciona dos vistas contiguas antes de cambiar una. Identifica el contenedor, sus márgenes, anchos máximos, la base de las etiquetas, la columna de acciones y la altura de los controles. Reutiliza el componente compartido. Al cambiar de pestaña o paso, el título, la navegación y la acción equivalente deben conservar sus ejes si el contenido lo permite. Si una página ya tiene reglas correctas, corrige el caso que se desvía.

- Distribuye según el espacio del contenedor. Reduce columnas antes de comprimir etiquetas, iconos o áreas táctiles. Conserva el orden lógico del DOM, la lectura y la tabulación al apilar. No mezcles puntos de ruptura para componentes equivalentes.
- Un campo principal junto a una acción secundaria ocupa la fracción flexible. Dos acciones equivalentes comparten el ancho. Una acción principal aislada en una ficha compacta, formulario móvil o diálogo llega hasta el borde interior. Mantén el margen de seguridad. No estires botones de icono, enlaces de texto ni una acción breve a través de un monitor entero.
- Si sobra una celda al final de una cuadrícula, distingue el hueco de una acción del espacio legítimo de una colección incompleta. No ensanches una única tarjeta hasta romper su parentesco. Prueba cantidades impares y el último elemento.
- En filas equivalentes usa la misma cuadrícula para avatar, texto, importes y acciones. Igual tamaño de icono, marco de imagen, padding y altura mínima. Alinea importes por el final con cifras tabulares. En tarjetas hermanas iguala la altura por fila, alinea el pie y permite que el cuerpo crezca. Si se comparan datos por columnas, comparte pistas con subgrid o usa una tabla semántica.
- Prueba títulos de una y tres líneas, traducciones largas, errores y datos ausentes. Si deben medir igual, deja que el contenido mayor determine la altura de sus pares. No recortes nombres, errores o precios para mantener una medida. En listas extensas con detalles libremente variables, iguala el resumen y permite expandir el detalle.

## Campos personalizados
Diseña familia propia de input, textarea, select, checkbox, radio, búsqueda y botones. Comparte tipografía, radio, altura, borde, fondo, espaciado, foco y alineación de iconos. Personaliza sobre elementos HTML nativos. Usa accent-color cuando baste. Si reemplazas una flecha, preserva el indicador en contraste forzado. Evita recrear el selector del sistema con divs. Un combobox complejo requiere teclado, nombre accesible, estado abierto, opción activa y Escape.

Incluye etiqueta visible asociada, name, type, autocomplete e inputmode adecuados. El placeholder es un ejemplo. Conserva gestores de contraseñas, autocompletado, selección, pegado, lector de pantalla y envío con Enter. Contempla vacío, relleno, hover, foco visible, solo lectura, deshabilitado, error, autofill y envío pendiente. Relaciona el error con aria-describedby y aria-invalid cuando proceda. No dependas solo del color. Mantén el ancho del borde al enfocar. Reserva el espacio de iconos y del texto de estado previsible.

## Móvil
El ancho completo resuelve la alineación. El zoom de enfoque es otro problema. En móviles, especialmente Safari en iOS, parte de un tamaño calculado de al menos 16 px en campos editables y select. Evita escalarlos con transform. No uses maximum-scale=1 ni user-scalable=no. Conserva el zoom del usuario. Asegura un viewport con width=device-width e initial-scale=1.
Comprueba que el teclado no cubra el campo, el error ni el botón final. Desplaza lo imprescindible sin recentrar toda la pantalla. Si la barra inferior es fija reserva su altura y safe-area-inset-bottom. Prefiere flujo normal si la barra invade el formulario. Comprueba orientación horizontal, notches y fechas nativas. No declares probado Safari real a partir de una emulación de ancho.

## Base adaptable
Aplica estas clases al contenedor del formulario, a una fila de campos, a cada etiqueta envolvente y a sus controles. Ajusta tokens al proyecto. Una fila de acciones comparte el ancho y se apila cuando dos etiquetas ya no caben.

```css
.u-form { container-type:inline-size; inline-size:100%; min-inline-size:0; }
.u-form, .u-form * { box-sizing:border-box; }
.u-fields, .u-actions {
  display:grid; gap:0.75rem;
  grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr));
}
.u-actions { grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr)); }
.u-field { display:flex; flex-direction:column; gap:0.375rem; min-inline-size:0; }
.u-control, .u-action {
  min-inline-size:0; inline-size:100%; min-block-size:max(44px,2.875rem);
  border:1px solid var(--border,currentColor); border-radius:var(--radius,0.5rem);
  background:var(--surface,Canvas); color:var(--ink,CanvasText);
  padding:0.625rem 0.875rem; font:inherit; font-size:max(1rem,16px);
  line-height:1.35; overflow-wrap:anywhere;
}
.u-action { background:var(--ink,CanvasText); color:var(--surface,Canvas); }
.u-form :focus-visible { outline:3px solid var(--focus,Highlight); outline-offset:2px; }
textarea.u-control { resize:vertical; min-block-size:7rem; }
.u-cards { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,16rem),1fr)); gap:1rem; }
.u-card { display:flex; flex-direction:column; min-inline-size:0; overflow-wrap:anywhere; }
.u-card > footer { margin-block-start:auto; }
@container (max-width: 24rem) {
  .u-fields, .u-actions { grid-template-columns:minmax(0,1fr); }
}
```

Consulta también el [ejemplo de controles](../assets/controls.html) y su [CSS aislado](../assets/controls.css). Si dos etiquetas ocupan distinto número de líneas, comparte una pista para ellas mediante subgrid o pasa los campos a una columna. No apliques u-control a casillas, radios o campos ocultos. En botones con varias líneas permite crecer a la fila.

## Verificación
Compara 320, 390, 768 y 1440 px, justo antes y después del cambio de columnas, y con texto ampliado. En vistas equivalentes compara coordenadas relativas al mismo contenedor, con tolerancia de 1 px por redondeo. Si hay navegador, usa [la comprobación opcional](../scripts/audit-layout.js) en la página de prueba. Pasa selectores de grupos homogéneos sin mezclar filas de distinto propósito. Comprueba a mano el orden de tabulación, foco, contraste y zoom. El script no certifica accesibilidad.
