// js/script.js
// Lógica para encender y apagar la bombilla.

/**
 * Estado de la bombilla (true = encendida, false = apagada).
 * @type {boolean}
 */
let isOn = false;

// Cachear selectores del DOM para evitar búsquedas repetidas
const bulbEl = document.getElementById('bulb');
const onBtn = document.getElementById('onBtn');
const offBtn = document.getElementById('offBtn');
// Contenedor de la luna (usado para reflejar estado en elementos decorativos)
const bulbWrapper = document.querySelector('.bulb-wrapper');

/**
 * Renderiza la vista de la bombilla según el estado `isOn`.
 * Actualiza clases y atributos ARIA para accesibilidad.
 */
function render() {
  if (!bulbEl || !onBtn || !offBtn) return; // seguridad

  if (isOn) {
    bulbEl.classList.add('on');
    bulbEl.setAttribute('aria-label', 'Bombilla encendida');
    onBtn.setAttribute('aria-pressed', 'true');
    offBtn.setAttribute('aria-pressed', 'false');
    // marcar el contenedor para que elementos decorativos (nubes) reflejen la luz
    if (bulbWrapper) bulbWrapper.classList.add('is-on');
  } else {
    bulbEl.classList.remove('on');
    bulbEl.setAttribute('aria-label', 'Bombilla apagada');
    onBtn.setAttribute('aria-pressed', 'false');
    offBtn.setAttribute('aria-pressed', 'true');
    if (bulbWrapper) bulbWrapper.classList.remove('is-on');
  }
}

/**
 * Enciende la bombilla.
 * Evita operaciones innecesarias si ya está encendida.
 */
function turnOn() {
  if (isOn) return; // ya encendida
  isOn = true;
  render();
}

/**
 * Apaga la bombilla.
 * Evita operaciones innecesarias si ya está apagada.
 */
function turnOff() {
  if (!isOn) return; // ya apagada
  isOn = false;
  render();
}

/**
 * Maneja eventos de teclado en los botones para accesibilidad.
 * Soporta Enter y Espacio para activar.
 * @param {KeyboardEvent} e
 * @param {Function} action
 */
function handleKeyActivate(e, action) {
  const code = e.code || e.key;
  if (code === 'Enter' || code === 'Space' || code === ' ') {
    e.preventDefault();
    action();
  }
}

// Listeners de eventos
onBtn.addEventListener('click', turnOn);
offBtn.addEventListener('click', turnOff);  

onBtn.addEventListener('keydown', (e) => handleKeyActivate(e, turnOn));
offBtn.addEventListener('keydown', (e) => handleKeyActivate(e, turnOff));

// Inicializar la vista al cargar el script
render();

// Fin de script.js
