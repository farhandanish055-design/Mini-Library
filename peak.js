const myLibrary = [];

// Constructor (based template)
function Book(title, author, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

// Prototype function toggle read(button kecik bila dh read utk tekan)
Book.prototype.toggleRead = function () {
  this.read = !this.read;
};

// Add book to array (as a record)
function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
}

// Display books (based structure lepas dh isi dia akan appear benda ni)
function displayBooks() {
  const container = document.getElementById("library");
  container.innerHTML = "";

  myLibrary.forEach((book) => {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.dataset.id = book.id;

    card.innerHTML = `
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <p>${book.pages} pages</p>
      <p>Status: ${book.read ? "Read" : "Not Read"}</p>
      <button class="toggle">Toggle Read</button>
      <button class="remove">Remove</button>
    `;

    container.appendChild(card);
  });
}

// Form submit utk submit bila isi (add book)
const form = document.getElementById("bookForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const read = document.getElementById("read").checked;

  addBookToLibrary(title, author, pages, read);

  displayBooks();

  form.reset();
});

// Handle remove + toggle kat bawah bila dh ada record so that bole buang por add
document.getElementById("library").addEventListener("click", function (e) {
  const id = e.target.parentElement.dataset.id;

  if (e.target.classList.contains("remove")) {
    const index = myLibrary.findIndex(book => book.id === id);
    myLibrary.splice(index, 1);
  }

  if (e.target.classList.contains("toggle")) {
    const book = myLibrary.find(book => book.id === id);
    book.toggleRead();
  }

  displayBooks();
});

