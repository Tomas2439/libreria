// 1. EL ARREGLO Y EL CONSTRUCTOR
const myLibrary = [];

function Book(title, author, pages, isRead) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
}

// Agregamos la función al prototipo para cambiar el estado
Book.prototype.toggleRead = function() {
  this.isRead = !this.isRead;
}

// 2. SELECCIÓN DE ELEMENTOS DEL DOM
const dialog = document.getElementById("book-dialog");
const openModalBtn = document.getElementById("open-modal-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const bookForm = document.getElementById("book-form");
const libraryContainer = document.getElementById("library-container");

// 3. LÓGICA DEL MODAL (Abrir y Cerrar)
openModalBtn.addEventListener("click", () => {
  dialog.showModal();
});

closeModalBtn.addEventListener("click", () => {
  dialog.close();
  bookForm.reset(); // Limpiamos el formulario por si escribieron algo y cancelaron
});

// 4. LÓGICA DEL FORMULARIO (Crear el libro)
bookForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Evita que la página se recargue

  // Capturamos los valores
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const isRead = document.getElementById("is-read").checked;

  // Creamos el libro y lo guardamos
  const newBook = new Book(title, author, pages, isRead);
  myLibrary.push(newBook);

  // Actualizamos la pantalla y cerramos el modal
  displayBooks();
  dialog.close();
  bookForm.reset(); 
});

// 5. LÓGICA PARA MOSTRAR LOS LIBROS (Renderizar)
function displayBooks() {
  // Vaciamos el contenedor primero para no duplicar todo
  libraryContainer.innerHTML = "";

  myLibrary.forEach((book, index) => {
    // Crear tarjeta principal
    const card = document.createElement("div");
    card.classList.add("book-card");

    // Crear textos
    const titleEl = document.createElement("h3");
    titleEl.textContent = book.title;

    const authorEl = document.createElement("p");
    authorEl.textContent = `Autor: ${book.author}`;

    const pagesEl = document.createElement("p");
    pagesEl.textContent = `Páginas: ${book.pages}`;

    // Crear botón de estado de lectura con sus clases CSS
    const readBtn = document.createElement("button");
    readBtn.textContent = book.isRead ? "Ya lo leí" : "Aún no lo leo";
    
    // Aplicamos los colores del CSS según el estado
    if (book.isRead) {
      readBtn.classList.add("btn-read");
    } else {
      readBtn.classList.add("btn-unread");
    }

    // Evento para cambiar de estado al hacer clic
    readBtn.addEventListener("click", () => {
      book.toggleRead();
      displayBooks(); // Volvemos a renderizar para que cambie el color y texto
    });

    // Crear botón de eliminar
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Eliminar";
    removeBtn.classList.add("btn-delete"); // Clase CSS para el botón rojo

    // Evento para borrar el libro
    removeBtn.addEventListener("click", () => {
      myLibrary.splice(index, 1);
      displayBooks(); // Volvemos a renderizar sin el libro borrado
    });

    // Ensamblar todo dentro de la tarjeta
    card.appendChild(titleEl);
    card.appendChild(authorEl);
    card.appendChild(pagesEl);
    card.appendChild(readBtn);
    card.appendChild(removeBtn);

    // Inyectar la tarjeta terminada en el HTML
    libraryContainer.appendChild(card);
  });
}

// 6. DATOS DE PRUEBA
// Dejamos un par de libros precargados para poder probar el diseño de inmediato
myLibrary.push(new Book("El Hobbit", "J.R.R. Tolkien", 295, true));
myLibrary.push(new Book("Hábitos Atómicos", "James Clear", 320, false));

// Llamada inicial para pintar los datos de prueba
displayBooks();