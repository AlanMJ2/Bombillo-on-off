## Plan de implementación — Bombillo

Este documento describe los pasos para implementar la aplicación y contiene una explicación técnica orientada a aprendices.

1) Tareas principales

- Crear estructura de archivos (index.html, css/styles.css, js/script.js).
- Diseñar la UI: icono/representación de la bombilla y dos botones (`Encender`, `Apagar`).
- Implementar lógica JS para alternar estado y actualizar la vista.
- Añadir estilos responsivos y paleta futurista.
- Documentar con comentarios y JSDoc.
- Probar en mobile/tablet/desktop y con teclado/lector de pantalla.

2) Ejemplo mínimo de implementación (plantilla)

HTML (ejemplo resumido):

```html
<!-- index.html -->
<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Bombillo - Encender/Apagar</title>
    <link rel="stylesheet" href="css/styles.css" />
  </head>
  <body>
    <main>
      <h1>Bombillo</h1>
      <div class="bulb" id="bulb" aria-live="polite" aria-atomic="true" aria-label="Estado de la bombilla: apagada"></div>
      <div class="controls">
        <button id="onBtn">Encender</button>
        <button id="offBtn">Apagar</button>
      </div>
    </main>
    <script src="js/script.js"></script>
  </body>
</html>
```

CSS (extracto con estilo futurista y responsive):

```css
/* css/styles.css */
:root{
  --bg: #0f1724;
  --accent: #00f0ff;
  --light: #ffe68a;
  --muted: #94a3b8;
}
body{background:var(--bg);color:var(--muted);font-family:Inter,Segoe UI,Arial,sans-serif;display:flex;justify-content:center;align-items:center;height:100vh;margin:0}
.bulb{width:180px;height:180px;border-radius:50%;background:linear-gradient(180deg,#1f2937,#0b1220);box-shadow:0 8px 30px rgba(0,0,0,.6);transition:box-shadow .25s,filter .25s}
.bulb.on{background:radial-gradient(circle at 30% 30%,var(--light) 0 20%, #fff3b8 40%, #ffd 60%);filter:drop-shadow(0 0 20px rgba(255,230,138,.45));}
.controls{margin-top:20px;display:flex;gap:12px}
button{background:linear-gradient(180deg,#071025,#0b1726);color:var(--accent);border:1px solid rgba(0,240,255,.12);padding:10px 18px;border-radius:10px;cursor:pointer}
@media (max-width:600px){.bulb{width:120px;height:120px}}
```

JavaScript (ejemplo con JSDoc y comentarios):

```javascript
// js/script.js
/**
 * Estado de la bombilla en memoria.
 * @type {boolean}
 */
let isOn = false;

// Selectores cacheados
const bulbEl = document.getElementById('bulb');
const onBtn = document.getElementById('onBtn');
const offBtn = document.getElementById('offBtn');

/**
 * Actualiza la vista de la bombilla según el estado.
 */
function render() {
  if (isOn) {
    bulbEl.classList.add('on');
    bulbEl.setAttribute('aria-label', 'Estado de la bombilla: encendida');
  } else {
    bulbEl.classList.remove('on');
    bulbEl.setAttribute('aria-label', 'Estado de la bombilla: apagada');
  }
}

/**
 * Enciende la bombilla.
 */
function turnOn() {
  isOn = true;
  render();
}

/**
 * Apaga la bombilla.
 */
function turnOff() {
  isOn = false;
  render();
}

// Event listeners
onBtn.addEventListener('click', turnOn);
offBtn.addEventListener('click', turnOff);

// Inicializar vista
render();
```

3) Explicación técnica para aprendices (resumen)

- ¿Qué hace HTML aquí? Define la estructura: un contenedor para la bombilla y dos botones.
- ¿Qué hace CSS? Da forma y estilo, define la apariencia cuando la bombilla está `on` o `off` y aplica estilos responsivos.
- ¿Qué hace JS? Mantiene el estado en una variable `isOn`, escucha los clics de los botones y actualiza la UI modificando clases y atributos ARIA.
- JSDoc: sirve para documentar funciones y tipos. Por ejemplo `@type {boolean}` o descripciones `/** Function description */`.

4) Pruebas y checklist de entrega

- Probar que al pulsar `Encender` aparece la clase `.on` y cambia el `aria-label`.
- Verificar que `Apagar` revierte el estado.
- Asegurar accesibilidad por teclado y contraste de colores.
- Verificar en mobile/tablet/desktop y en navegadores principales.

5) Tareas extras (mejoras posteriores)

- Guardar estado en localStorage.
- Añadir animaciones más complejas (p. ej. parpadeo).
- Añadir pequeñas pruebas unitarias (si se incorporan herramientas de build).

Fin de `plan_de_implementacion.md`.
