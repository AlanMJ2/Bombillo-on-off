## README — Proyecto Bombillo

Resumen del proyecto:

Bombillo es una pequeña aplicación web estática que permite encender y apagar una representación visual de una bombilla usando solo HTML, CSS y JavaScript.

Propósito:

- Ser un ejemplo didáctico de una app web mínima y accesible.
- Mostrar buenas prácticas: separación de responsabilidades, código limpio, documentación y uso de JSDoc.

Contenido del repositorio (resumen):

- `index.html` — página principal con la UI.
- `css/styles.css` — estilos principales con diseño responsive y paleta futurista.
- `js/script.js` — lógica para encender/apagar la bombilla, documentada con JSDoc.
- `docs/` — documentación del proyecto (arquitectura, requerimientos, plan de implementación y este README).

Cómo probar localmente:

1. Abrir `index.html` en un navegador moderno. (No se necesita servidor.)
2. En mobile/tablet/desktop verificar que los botones `Encender` y `Apagar` funcionan.

Regla obligatoria de mantenimiento (muy importante):

> Este archivo `redme.md` debe mantenerse actualizado con cada cambio o mejora del proyecto. Cada vez que se añade funcionalidad, se corrige un bug, o se modifica diseño/estructura/estilos, se debe:

1. Actualizar la sección pertinente de `redme.md` describiendo el cambio (qué, por qué, y cómo probarlo).
2. Añadir una entrada breve en el control de versiones (commit) con un mensaje claro que refiera al cambio.
3. Si el cambio afecta diseños o APIs internas, actualizar también `docs/arquitectura.md` y/o `docs/plan_de_implementacion.md`.

Ejemplo de mensaje de commit recomendado:

```
feat(ui): añadir animación de encendido para la bombilla

docs: actualizar redme.md y plan_de_implementacion.md indicando la nueva animación
```

Normas de documentación y código:

- Todas las funciones públicas en `js/` deben llevar JSDoc describiendo parámetros, retornos y comportamiento.
- Mantener el CSS modular y comentar bloques complejos.
- Evitar código duplicado; extraer utilidades si es necesario.

Contacto/seguimiento:

- Para cualquier mejora mayor (nueva funcionalidad, refactor grande), crear una breve propuesta en `docs/` y notificar en el sistema de control de versiones (issues/PRs).

Fin de `redme.md`.
