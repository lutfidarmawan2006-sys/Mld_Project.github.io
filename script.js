// Data buku dengan rating dan harga
const books = [
  {
    id: 1,
    title: "The Women of Arlington Hall",
    author: "Jane Healey",
    image: "buku3.jpg",
    price: "$12.99",
    rating: 4.5,
    description: "A female codebreaker puts her future and her heart on the line in a stirring novel about love, loyalty, betrayal, and Cold War spy games..."
  },
  {
    id: 2,
    title: "Mrs. Endicott’s Splendid Adventure",
    author: "Rhys Bowen",
    image: "buku4.jpg",
    price: "$10.49",
    rating: 4.2,
    description: "<b>Blindsided by betrayal in pre-WWII England, a woman charts a daring new course in this captivating tale of resilience, friendship, and new love by the bestselling author of The Rose Arbor and The Venice Sketchbook.</b>"
  }
];

// Buat tampilan bintang
function getStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  let stars = "★".repeat(full);
  if (half) stars += "½";
  return stars.padEnd(5, "☆"); // total 5 posisi
}

// Tampilkan daftar buku di index.html
function loadBooks() {
  const container = document.getElementById("book-list");
  books.forEach(book => {
    const bookDiv = document.createElement("div");
    bookDiv.style.margin = "20px";
    bookDiv.style.display = "inline-block";

    bookDiv.innerHTML = `
      <a href="detail.html?id=${book.id}">
        <img src="${book.image}" width="200"><br>
        <b>${book.title}</b><br>
        <i>${book.author}</i><br>
        <span style="color:orange">${getStars(book.rating)}</span> (${book.rating})<br>
        <b>${book.price}</b>
      </a>
    `;
    container.appendChild(bookDiv);
  });
}

// Tampilkan detail buku di detail.html
function loadDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const book = books.find(b => b.id === id);

  if (book) {
    document.getElementById("book-detail").innerHTML = `
      <h2>${book.title}</h2>
      <p><i>${book.author}</i></p>
      <img src="${book.image}" width="250"><br><br>
      <span style="color:orange">${getStars(book.rating)}</span> (${book.rating})<br>
      <h3 style="color:green">${book.price}</h3>
      <p>${book.description}</p>
      <a href="index.html">⬅ Back to list</a>
    `;
  }
}
