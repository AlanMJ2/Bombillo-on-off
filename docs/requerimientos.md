## Requerimientos del proyecto — Bombillo

Lista de requerimientos funcionales y no funcionales (detallada):

1. Sitio web que permita encender y apagar una bombilla usando únicamente HTML, CSS y JavaScript.
   - Criterio de aceptación: el usuario puede cambiar el estado de la bombilla con los controles proporcionados sin recargar la página.

2. Deben existir dos botones claramente identificados: `Encender` y `Apagar`.
   - Criterio de aceptación: los botones son accesibles mediante teclado (Tab + Enter/Espacio) y tienen etiquetas visibles y atributos ARIA adecuados.

3. El sitio debe ser responsive y funcionar correctamente en mobile, tablet y desktop.
   - Breakpoints sugeridos: mobile (≤ 600px), tablet (601px–1024px), desktop (> 1024px).
   - Criterio de aceptación: la UI se adapta (tamaño de controles, disposición) y la bombilla se ve correctamente en las tres categorías.

4. Usar colores amigables y un estilo futurista e innovador.
   - Paleta sugerida: fondos oscuros suaves (#0f1724), acentos cyan/neón (#00f0ff), highlights cálidos para luz de bombilla (#ffe68a).
   - Criterio de aceptación: contraste suficiente para legibilidad y una estética coherente.

5. Código eficiente y limpio siguiendo buenas prácticas.
   - Criterio de aceptación: separación de responsabilidades, funciones cortas, nombres descriptivos, sin código muerto.

6. Documentar todo el código con comentarios y JSDoc.
   - Criterio de aceptación: funciones públicas tienen JSDoc descrito, variables y bloques complejos tienen comentarios explicativos.

7. Crear un documento de explicación técnica dirigido a personas que están aprendiendo.
   - Criterio de aceptación: el `plan_de_implementacion.md` incluye una sección con explicación paso a paso para principiantes (qué hace cada archivo, cómo funciona el DOM, eventos, y ejemplos comentados).

Requisitos adicionales (no funcionales):

- Accesibilidad: uso de roles y atributos ARIA, soporte para teclado.
- Performance: sin librerías externas innecesarias, minimizar repaints y reflows.
- Mantenibilidad: documentación en `docs/` y `redme.md` que explique cómo mantener el proyecto.

Notas:

- Se recomienda usar un único archivo JS con funciones pequeñas y bien documentadas.
- El proyecto debe poder probarse simplemente abriendo `index.html` en un navegador moderno.

Fin de `requerimientos.md`.
