// Do your work here...
const bookForm = document.getElementById("bookForm");
const incompleteBookList = document.getElementById("incompleteBookList");
const completeBookList = document.getElementById("completeBookList");
let foundBook = [];

function onLoad() {
  incompleteBookList.innerHTML = "";
  completeBookList.innerHTML = "";
  const books =
    foundBook.length > 0
      ? foundBook
      : JSON.parse(localStorage.getItem("books")) || [];
  books.forEach((book) => {
    const container = document.createElement("div");
    container.setAttribute("data-bookid", book.id);
    container.setAttribute("data-testid", "bookItem");

    container.innerHTML = `
    <h3 data-testid="bookItemTitle">${book.title}</h3>
    <p data-testid="bookItemAuthor">Penulis: ${book.author}</p>
    <p data-testid="bookItemYear">Tahun: ${book.year}</p>
    <div>
      <button data-testid="bookItemIsCompleteButton" onclick="toggleBookStatus(${book.id})">${book.isComplete ? "Belum Selesai dibaca" : "Selesai dibaca"}</button>
      <button data-testid="bookItemDeleteButton" onclick="deleteBook(${book.id})">Hapus</button>
      <button data-testid="bookItemEditButton" onclick="editBook(${book.id})">Edit</button>
    </div>
  `;

    book.isComplete
      ? completeBookList.appendChild(container)
      : incompleteBookList.appendChild(container);
  });
}

onLoad();

bookForm.addEventListener("submit", (e) => {
  const bookFormTitle = document.getElementById("bookFormTitle").value;
  const bookFormAuthor = document.getElementById("bookFormAuthor").value;
  const bookFormYear = Number(document.getElementById("bookFormYear").value);
  const bookFormIsComplete =
    document.getElementById("bookFormIsComplete").checked;
  const book = {
    id: new Date().getTime(),
    title: bookFormTitle,
    author: bookFormAuthor,
    year: bookFormYear,
    isComplete: bookFormIsComplete,
  };
  const newBooks = JSON.parse(localStorage.getItem("books")) || [];
  newBooks.push(book);
  localStorage.setItem("books", JSON.stringify(newBooks));
  onLoad();
  e.preventDefault();
});

function toggleBookStatus(id) {
  const books = JSON.parse(localStorage.getItem("books")) || [];
  const updateBooks = books.map((book) => {
    if (book.id === id) {
      return {
        ...book,
        isComplete: !book.isComplete,
      };
    }
    return book;
  });
  localStorage.setItem("books", JSON.stringify(updateBooks));
  onLoad();
}

function deleteBook(id) {
  const book = JSON.parse(localStorage.getItem("books")) || [];
  const updateBooks = book.filter((book) => book.id !== id);
  localStorage.setItem("books", JSON.stringify(updateBooks));
  onLoad();
}

const searchBook = document.getElementById("searchBook");

searchBook.addEventListener("submit", (e) => {
  const searchBookTitle = document.getElementById("searchBookTitle").value;
  const books = JSON.parse(localStorage.getItem("books"));
  foundBook = books.filter(
    (book) => book.title.toLowerCase() === searchBookTitle.toLowerCase(),
  );
  onLoad();
  e.preventDefault();
});

function editBook(id) {
  const books = JSON.parse(localStorage.getItem("books")) || [];
  const book = books.find((book) => book.id === id);

  const overlay = document.createElement("div");
  overlay.setAttribute("id", "overlay");
  const modal = document.createElement("div");
  modal.setAttribute("class", "modal");
  modal.innerHTML = `
    <h2>Edit Buku</h2>
    <form id="editForm">
      <input id="editTitle" type="text" value="${book.title}" placeholder="Judul" /><br/>
      <input id="editAuthor" type="text" value="${book.author}" placeholder="Penulis" /><br/>
      <input id="editYear" type="number" value="${book.year}" placeholder="Tahun" /><br/>
      <label>
        <input id="editIsComplete" type="checkbox" ${book.isComplete ? "checked" : ""} />
        Selesai dibaca
      </label><br/>
      <button type="submit">Simpan</button>
      <button type="button" id="cancelEdit">Batal</button>
    </form>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  document.getElementById("cancelEdit").addEventListener("click", () => {
    document.body.removeChild(overlay);
  });

  document.getElementById("editForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const updatedBooks = books.map((b) => {
      if (b.id === id) {
        return {
          ...b,
          title: document.getElementById("editTitle").value,
          author: document.getElementById("editAuthor").value,
          year: document.getElementById("editYear").value,
          isComplete: document.getElementById("editIsComplete").checked,
        };
      }
      return b;
    });
    localStorage.setItem("books", JSON.stringify(updatedBooks));
    document.body.removeChild(overlay);
    onLoad();
  });
}
