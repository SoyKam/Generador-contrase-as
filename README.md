OBJETIVO DEL PROYECTO Y TECNOLOGÍAS

* Objetivo: Este proyecto se realiza con fines de aprendizaje y como banco de pruebas para experimentar con nuevas herramientas y consolidar conocimientos de HTML, CSS y JavaScript.

Clic para probar la página: [Link Aqui](https://soykam.github.io/Generador-contra/)
  
* Privacidad y seguridad: la página funciona completamente en el navegador; no envía ni almacena contraseñas en ningún servidor. La generación prioriza fuentes de aleatoriedad criptográfica del navegador.
* Tecnologías usadas:
  - HTML5 con estructura clara y accesible.
  - CSS3 con Grid/Flexbox, variables CSS, y estilos de controles nativos.
  - JavaScript sin librerías externas, utilizando Web Crypto API (getRandomValues) y Clipboard API.

* Por qué estas tecnologías:
  - Portabilidad: sin dependencias externas; funciona con solo abrir index.html.
  - Seguridad: aleatoriedad criptográficamente segura cuando está disponible; algoritmo de barajado Fisher–Yates.
  - Rendimiento y tamaño: código mínimo y rápido, con estilos y scripts separados para caché y mantenibilidad.
  - Accesibilidad: uso de atributos ARIA (aria-live, aria-valuenow/label), etiquetas y elementos semánticos nativos del navegador.
  - Mantenibilidad: separación en tres archivos (HTML, CSS, JS) con responsabilidades claras y comentarios descriptivos.


FUNCIONAMIENTO DE LA PÁGINA Y ESTRUCTURA

* Flujo de uso:
  - El usuario ajusta la longitud con el control deslizante.
  - Pulsa “Generar” para crear una contraseña que siempre contendrá al menos una mayúscula, una minúscula, un número y un símbolo.
  - Puede copiar la contraseña con “Copiar”; se muestra un mensaje temporal (toast) de confirmación.
  - Al cargar la página se genera una contraseña inicial para evidenciar el funcionamiento.

* Estructura en HTML:
  - header: contiene el título principal “Generador de Contraseñas Seguras”.
  - main > section#generator: bloque principal de la herramienta, identificado para estilos y scripting.
  - Área de salida:
    - label + input#passwordOutput (solo lectura) para mostrar la contraseña generada.
    - button#copyBtn para copiar la contraseña al portapapeles.
    - p#passwordHelp con ayuda contextual y aria-describedby para accesibilidad.
  - Formulario de controles form#generatorForm:
    - label + input#lengthRange (type="range") para seleccionar longitud (6–20).
    - output#lengthValue que refleja en vivo el valor del slider.
    - button#generateBtn para disparar la generación (submit del formulario).
  - Mensaje temporal de copiado: div#copyToast con role="status", aria-live="polite" y aria-atomic="true" para anunciar la acción a tecnologías de asistencia.
  - footer: nota/consejo de seguridad.
  - Decisión de marcado: no se usan clases en el HTML; los estilos y scripts se basan en IDs y selectores de elementos para mantener el marcado limpio.

* Estructura en CSS:
  - Variables globales en :root para colores, radios, sombras y tipografías, facilitando cambios temáticos.
  - Layout:
    - body usa CSS Grid para estructurar header, main y footer.
    - main centra la sección principal.
    - #generator es una “card” con borde, radio y sombra, dispuesta en grid con espacios predecibles.
  - Controles:
    - #field define una cuadrícula para input de contraseña y botón de copiado.
    - #lengthRow define una cuadrícula para slider y su output de valor.
    - Estilo del slider (#lengthRange) incluyendo track y thumb personalizados con soporte WebKit/Firefox.
  - Tipografía y legibilidad:
    - #passwordOutput usa fuente monoespaciada para facilitar lectura de contraseñas.
    - Estados de foco con color de realce y anillo de enfoque para accesibilidad.
  - Botones:
    - button define estilos base; #generateBtn aplica variante primaria mediante variables; #copyBtn variante “ghost”.
    - button[disabled] reduce opacidad y cambia cursor.
  - Toast:
    - #copyToast inicia oculto con transición de opacidad/traslado.
    - La visibilidad se controla con el atributo data-visible="true" para evitar clases en HTML.
  - Responsividad:
    - Media query para pantallas pequeñas: ajusta padding y apila el botón “Copiar” bajo el campo.
  - Decisión de estilos: toda la configuración visual se concentra en style.css; el HTML permanece sin clases para simplificar el marcado.

* Estructura en JavaScript:
  - Selección de elementos por ID (document.getElementById) para manipular UI sin depender de clases.
  - Conjuntos de caracteres:
    - UPPERCASE, LOWERCASE, NUMBERS, SYMBOLS definen el universo permitido.
  - Utilidades de seguridad:
    - secureRandomInt(max): genera enteros con Crypto.getRandomValues y rechazo para evitar sesgo; tiene fallback a Math.random si no está disponible.
    - secureShuffle(arr): baraja con Fisher–Yates usando índices seguros.
    - randomCharFrom(charset): toma caracteres aleatorios de un conjunto.
  - Generación:
    - generatePassword(length): garantiza al menos un carácter de cada categoría, completa hasta la longitud solicitada con el conjunto combinado y baraja el resultado para evitar patrones.
  - Copiado y confirmación:
    - copyToClipboard(text): usa navigator.clipboard.writeText si existe; fallback con textarea + execCommand.
    - showCopyToast(): muestra el toast estableciendo data-visible="true" y lo oculta tras un temporizador.
  - Gestión de eventos:
    - Submit del formulario y clic en #generateBtn llaman a handleGenerate() para crear la contraseña.
    - Input del slider actualiza #lengthValue y aria-valuenow.
    - Clic en #copyBtn copia el contenido de #passwordOutput y lanza el toast.
  - Inicialización:
    - updateLengthValue() sincroniza el valor visible del slider al cargar.
    - Se desactiva el botón de copiado hasta tener una contraseña.
    - Se genera una contraseña inicial para verificar funcionamiento.
  - Decisiones de UX:
    - Mensajes no intrusivos y accesibles (aria-live polite).
    - Controles nativos estilizados para mantener compatibilidad y rendimiento.
