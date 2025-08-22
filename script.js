
/* Selección de elementos */
const passwordInput = document.getElementById("passwordOutput");
const copyBtn = document.getElementById("copyBtn");
const lengthRange = document.getElementById("lengthRange");
const lengthValue = document.getElementById("lengthValue");
const generateBtn = document.getElementById("generateBtn");
const generatorForm = document.getElementById("generatorForm");
const copyToast = document.getElementById("copyToast");

/* Constantes de caracteres */
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.?/";

/* Utilidades seguras */

/**
 * Devuelve un entero aleatorio seguro en el rango [0, max)
 * Usa Web Crypto si está disponible, si no, recurre a Math.random (fallback).
 * @param {number} max - límite superior exclusivo
 * @returns {number}
 */
function secureRandomInt(max) {
  if (max <= 0) return 0;

  const cryptoObj = globalThis.crypto || globalThis.msCrypto;
  if (cryptoObj && typeof cryptoObj.getRandomValues === "function") {
    const maxUint32 = 0xffffffff;
    const threshold = maxUint32 - (maxUint32 % max);
    const uint32 = new Uint32Array(1);
    let value;
    do {
      cryptoObj.getRandomValues(uint32);
      value = uint32[0];
    } while (value >= threshold);
    return value % max;
  }

  // Fallback con Math.random
  return Math.floor(Math.random() * max);
}

/**
 * Baraja de forma segura un array in-place con Fisher-Yates
 * @template T
 * @param {T[]} arr
 * @returns {T[]}
 */
function secureShuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Devuelve un carácter aleatorio de una cadena dada
 * @param {string} charset
 * @returns {string}
 */
function randomCharFrom(charset) {
  const index = secureRandomInt(charset.length);
  return charset.charAt(index);
}

/* Generación de contraseña */
/**
 * Genera una contraseña que incluye al menos:
 * - 1 mayúscula
 * - 1 minúscula
 * - 1 número
 * - 1 símbolo
 * @param {number} length
 * @returns {string}
 */
function generatePassword(length) {
  const minRequired = 4;
  const safeLength = Math.max(Number(length) || 12, minRequired);

  const requiredChars = [
    randomCharFrom(UPPERCASE),
    randomCharFrom(LOWERCASE),
    randomCharFrom(NUMBERS),
    randomCharFrom(SYMBOLS),
  ];

  const combined = UPPERCASE + LOWERCASE + NUMBERS + SYMBOLS;
  const result = [...requiredChars];

  for (let i = result.length; i < safeLength; i++) {
    result.push(randomCharFrom(combined));
  }

  secureShuffle(result);
  return result.join("");
}

/* Copiado al portapapeles y toast */
let toastTimer = null;

/** Muestra el mensaje temporal de copiado usando data-visible */
function showCopyToast() {
  if (!copyToast) return;
  clearTimeout(toastTimer);
  copyToast.setAttribute("data-visible", "true");
  toastTimer = setTimeout(() => {
    copyToast.removeAttribute("data-visible");
  }, 1800);
}

/**
 * Copia el texto al portapapeles
 * @param {string} text
 * @returns {Promise<void>}
 */
async function copyToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    await navigator.clipboard.writeText(text);
    return;
  }
  const temp = document.createElement("textarea");
  temp.value = text;
  temp.setAttribute("readonly", "");
  temp.style.position = "fixed";
  temp.style.top = "-9999px";
  document.body.appendChild(temp);
  temp.select();
  try {
    document.execCommand("copy");
  } finally {
    document.body.removeChild(temp);
  }
}

/* Gestión de eventos */
/** Sincroniza el valor visible del slider */
function updateLengthValue() {
  if (!lengthRange || !lengthValue) return;
  lengthValue.value = lengthRange.value;
  lengthValue.textContent = lengthRange.value;
  lengthRange.setAttribute("aria-valuenow", lengthRange.value);
}

/** Maneja la acción de generar */
function handleGenerate(e) {
  if (e && typeof e.preventDefault === "function") e.preventDefault();
  if (!passwordInput || !lengthRange || !copyBtn) return;
  const length = Number(lengthRange.value) || 12;
  const password = generatePassword(length);
  passwordInput.value = password;
  copyBtn.disabled = password.length === 0;
}

// Listeners
if (generatorForm) {
  generatorForm.addEventListener("submit", handleGenerate);
}
if (generateBtn) {
  generateBtn.addEventListener("click", handleGenerate);
}
if (lengthRange) {
  lengthRange.addEventListener("input", updateLengthValue);
}
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    if (!passwordInput) return;
    const value = passwordInput.value.trim();
    if (!value) return;
    try {
      await copyToClipboard(value);
      showCopyToast();
    } catch {
      // Silencioso para UX
    }
  });
}

/* Inicialización */
updateLengthValue();
if (copyBtn) copyBtn.disabled = true;
// Genera una contraseña inicial para validar que todo funciona
handleGenerate();