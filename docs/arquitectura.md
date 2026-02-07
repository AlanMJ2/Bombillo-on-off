## Arquitectura técnica — Proyecto Bombillo

Descripción corta:

Este proyecto es una aplicación web estática y ligera que permite encender y apagar una representación visual de una bombilla usando únicamente HTML, CSS y JavaScript. Está diseñada para ser fácil de entender por principiantes y mantener código limpio y bien documentado.

Stack y decisiones de diseño:

- Cliente estático: HTML + CSS + JavaScript puro (sin frameworks) para mantenerlo accesible y didáctico.
- Organización: archivos estáticos en una estructura simple (p. ej. `index.html`, `css/styles.css`, `js/script.js`, `docs/*`).
- Estado: manejado en memoria en el navegador (una variable booleana `isOn`), sin persistencia ni back-end.

Componentes y responsabilidades:

- UI (HTML): estructura semántica (header, main, footer); dos botones (`Encender`, `Apagar`) y un elemento visual que representa la bombilla.
- Estilos (CSS): diseño responsive, paleta de colores amigable y estilo futurista con transiciones suaves y sombras.
- Lógica (JS): control de eventos, manipulación del DOM, accesibilidad (atributos ARIA) y animaciones.

Estructura de carpetas (propuesta):

```
Bombillo/
├─ index.html
├─ css/
│  └─ styles.css
├─ js/
│  └─ script.js
└─ docs/
   ├─ arquitectura.md
   ├─ requerimientos.md
   ├─ plan_de_implementacion.md
   └─ redme.md
```

Contrato (inputs/outputs):

- Inputs: interacción del usuario (clics/teclas) sobre los botones `Encender` y `Apagar`.
- Outputs: cambio visual de la bombilla (estilos y estado ARIA), y estados accesibles para lectores de pantalla.

Patrones y buenas prácticas a seguir:

- Separación de responsabilidades: estructura, estilos y comportamiento en archivos distintos.
- Variables y funciones con nombres descriptivos.
- Documentar con comentarios y JSDoc en el JS.
- Evitar manipulaciones innecesarias del DOM: usar técnicas eficientes (cachear selectores y solo actualizar lo necesario).
- Soporte responsive usando media queries y unidades relativas.

Consideraciones de accesibilidad (a11y):

- Etiquetas semánticas y botones `<button>`.
- Atributos `aria-pressed` o `aria-live` para notificar cambios de estado.
- Contraste de color suficiente para texto y controles.

Rendimiento y testeabilidad:

- Al ser una app estática, no hay dependencias externas ni carga de red adicional.
- Test manual: verificar en mobile/tablet/desktop, y con navegación por teclado.

Decisiones futuras:

- Si se requiere persistencia (por ejemplo, recordar el último estado), considerar localStorage.
- Para mayor escala o enseñanza, añadir tests automatizados y herramientas de build.

Fin de `arquitectura.md`.
