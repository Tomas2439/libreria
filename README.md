# Proyecto Librería 📚

Este es mi proyecto "Library" (Librería) construido como parte del currículo de desarrollo web de [The Odin Project](https://www.theodinproject.com/). 

El objetivo principal de este proyecto fue poner en práctica mis conocimientos sobre objetos y constructores en JavaScript, además de manipular el DOM de forma dinámica para conectar la lógica de datos con la interfaz de usuario.

## 🚀 Características

* **Agregar nuevos libros:** Mediante un botón que abre un modal interactivo con un formulario.
* **Visualización en tarjetas:** Cada libro guardado se muestra en una tarjeta individual detallando su título, autor, número de páginas y estado.
* **Cambiar estado de lectura:** Un botón interactivo que permite alternar fácilmente si el libro ya fue leído o aún está pendiente.
* **Eliminar libros:** Posibilidad de quitar libros de la biblioteca en tiempo real.
* **Diseño moderno:** Interfaz limpia utilizando variables CSS, CSS Grid y efectos de sombra/transición para una mejor experiencia de usuario.

## 🛠️ Tecnologías utilizadas

* **HTML5:** Estructura de la página y uso de la etiqueta nativa `<dialog>` para el modal.
* **CSS3:** Variables globales (`:root`), Grid layout para organizar la cuadrícula de tarjetas de forma responsiva, Flexbox y estilos de interacción (hover states).
* **JavaScript (Vanilla):**
  * Constructores de objetos.
  * Prototipos (`Book.prototype`).
  * Manipulación de arreglos (`push()`, `splice()`, `forEach()`).
  * Manipulación del DOM y manejo de eventos (`addEventListener`).

## 🧠 Lo que aprendí

Durante la construcción de este proyecto, consolidé varios conceptos clave:
    
1. **Prevenir la recarga de formularios:** Entendí la importancia vital de utilizar `e.preventDefault()` al procesar un evento *submit* para evitar que la página se recargue y borre el estado de la aplicación.
2. **El poder de `<dialog>`:** Descubrí cómo crear ventanas modales utilizando los métodos nativos `showModal()` y `close()` de JavaScript, aprovechando el bloqueo de fondo (backdrop) que ofrece el navegador sin necesidad de código extra.
3. **Sincronización de Datos y Pantalla:** Implementé el patrón de limpiar el contenedor principal (`innerHTML = ""`) y volver a renderizar todo el arreglo desde cero después de cada modificación (agregar, cambiar estado o eliminar un libro). Esto asegura que la interfaz siempre refleje el estado real del arreglo de datos.
