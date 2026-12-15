# unsloppy

Skill de Antonyo Andrei para Codex. Empieza por lo que la persona viene a hacer y elimina lo que se interpone. Aplica ese criterio al contenido, a los componentes y a la forma de comprobar el resultado.

**Versión 1.0.0 · Uso personal gratuito · [Licencia](LICENSE)**

## Un ejemplo

Una web de reservas abre con «Reservas / Reserva tu cita / Selecciona una fecha para reservar tu cita». El calendario aparece al hacer scroll.

Con unsloppy, la primera pantalla muestra «Elige fecha», la disponibilidad y la zona horaria. Al cambiar de mes, las flechas se mantienen bajo el dedo. Un mensaje de error queda asociado al campo. Antes de confirmar se ven el precio, la duración y las condiciones.

## Instalación local

Descomprime el paquete y coloca la carpeta que contiene SKILL.md en el directorio de skills de Codex. Si tienes configurado CODEX_HOME, usa su subcarpeta skills. Reinicia Codex y escribe $unsloppy en una conversación nueva.

| Sistema | Ruta final |
| --- | --- |
| Windows | %USERPROFILE%\.codex\skills\unsloppy\SKILL.md |
| macOS y Linux | ~/.codex/skills/unsloppy/SKILL.md |

El paquete de uso incluye las guías, los ejemplos y los dos scripts de diagnóstico. No requiere instalar Node ni un plugin. Las herramientas de producción dependen del proyecto concreto.

## Pruébala con un encargo

> $unsloppy Revisa solo el HTML y el CSS del checkout. Conserva eventos y lógica. Prueba una etiqueta larga, el estado de carga y el formulario dentro de una columna estrecha.

> $unsloppy Audita el portfolio en español e inglés. Comprueba que cada proyecto tenga una URL compartible, una respuesta útil y metadatos coherentes. Separa los hallazgos observados de lo que requiera verificar producción.

> $unsloppy Dirige una demo vertical de 15 segundos con mis capturas. Abre con el resultado, conserva el gesto que lo explica y verifica la lectura sin sonido.

## Qué consulta Codex

[SKILL.md](SKILL.md) selecciona las guías según el encargo.

| Trabajo | Referencias |
| --- | --- |
| Dirección y texto | [Interfaces](references/interfaces.md) · [Edición](references/edicion.md) |
| Implementación | [Semántica](references/componentes.md) · [Distribución](references/distribucion.md) · [Estabilidad](references/estabilidad.md) |
| Web pública | [SEO, GEO y AEO](references/descubrimiento.md) |
| Audiovisual | [Dirección de vídeo](references/video.md) · [Arte y movimiento](references/arte.md) |
| Integraciones opcionales | [Fuentes y herramientas](references/herramientas.md) |

## Comprobaciones locales

Abre el [formulario de referencia](assets/controls.html) en un navegador. Su [CSS](assets/controls.css) responde al ancho del contenedor. Es una muestra estática sin persistencia.

Los scripts opcionales se ejecutan en el contexto de la página de prueba. Lee y carga [audit-layout.js](scripts/audit-layout.js) y [audit-page.js](scripts/audit-page.js) en las herramientas de desarrollo de una página propia. Después usa selectores del proyecto.

```js
auditLayout({
  peers: ['.actions button'],
  fill: ['.fields input', '.fields select']
})
auditPage({ publicPage: false })
```

Cada selector de peers identifica controles que deberían medir lo mismo de alto. Cada selector de fill identifica elementos que deben llenar el interior del padre directo. Usa auditPage() sin argumentos para incluir señales de indexación pública. Las comprobaciones leen el DOM local. No envían datos. Un resultado vacío solo cubre los criterios automatizados. Comprueba también el árbol accesible, el teclado real, el HTML inicial y las respuestas del servidor.

## Autoría

© 2026 Antonyo Andrei. Código visible bajo [licencia personal](LICENSE). No se autoriza su redistribución, reventa ni uso profesional o comercial por terceros. Para consultar otros usos, escribe a hello@antonyoandrei.com.
