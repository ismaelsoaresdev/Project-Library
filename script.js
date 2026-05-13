const myLibrary = [];
const libraryContainer = document.querySelector('#library-container');
const dialog = document.querySelector('#book-dialog');
const showButton = document.querySelector('#new-book-btn');
const cancelButton = document.querySelector('#cancel-btn');
const bookForm = document.querySelector('#book-form');

class Book{ constructor(title, author, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
} 
  toggleRead() {
  this.read = !this.read
};
}



function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
}

function removeBook(id) {
  const index = myLibrary.findIndex(book => book.id === id);
  myLibrary.splice(index, 1);
  displayBooks();
}

function displayBooks() {
  libraryContainer.innerHTML = "";
  myLibrary.forEach((book) => {
    const bookCard = document.createElement('div');
    bookCard.classList.add('book-card');
    bookCard.setAttribute('data-id', book.id);
    bookCard.innerHTML = `
      <h3>${book.title}</h3>
      <p>Author: ${book.author}</p>
      <p>Pages: ${book.pages}</p>
      <p>Status: ${book.read ? "Read ✅" : "Not read ❌"}</p>
      <button class="remove-btn">Remove</button>
    `;

    const statusBtn = document.createElement('button');
    statusBtn.textContent = "Toggle Read Status";
    statusBtn.classList.add('status-btn');

    statusBtn.addEventListener('click', () => {
      book.toggleRead();
      displayBooks();
    });

    bookCard.appendChild(statusBtn);

    const removeBtn = bookCard.querySelector('.remove-btn');
    removeBtn.addEventListener('click', () => {
      removeBook(book.id);
    });

    libraryContainer.appendChild(bookCard);
  });
}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, true);
addBookToLibrary("1984", "George Orwell", 328, false);
displayBooks();

showButton.addEventListener('click', () => {
  dialog.showModal();
});

cancelButton.addEventListener('click', () => {
  dialog.close();
  bookForm.reset();
});

bookForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const title = document.querySelector('#title').value;
  const author = document.querySelector('#author').value;
  const pages = document.querySelector('#pages').value;
  const read = document.querySelector('#read').checked;

  addBookToLibrary(title, author, pages, read);
  displayBooks();

  bookForm.reset();
  dialog.close();
});


const authorInput = document.getElementById("author");

authorInput.addEventListener("input", () => {

  authorInput.setCustomValidity("");
  authorInput.checkValidity();
});

authorInput.addEventListener("invalid", () => {
  
  if (authorInput.value === "") {
    authorInput.setCustomValidity("The author name must be filled!");
  }
});