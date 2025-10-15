export function displayBooks(books, cart) {
  const bookList = document.getElementById("book-list");
  bookList.innerHTML = "";

  books.forEach((book, index) => {
    const div = document.createElement("div");
    div.classList.add("book");
    div.innerHTML = `
      <h3>${book.title}</h3>
      <p>Author: ${book.author}</p>
      <p>Price: $${book.price}</p>
      <p>Status: ${book.availability}</p>
      <button ${book.availability !== "in stock" ? "disabled" : ""} data-index="${index}">Add to Cart</button>
    `;
    bookList.appendChild(div);
  });

  // Event listeners for Add to Cart
  document.querySelectorAll(".book button").forEach((btn, i) => {
    btn.addEventListener("click", () => {
      cart.addBook(books[i]);
      updateCartUI(cart);
      alert(`${books[i].title} added to cart!`);
    });
  });
}

export function updateCartUI(cart) {
  const cartItems = document.getElementById("cart-items");
  const total = document.getElementById("cart-total");
  cartItems.innerHTML = "";

  cart.items.forEach((book, i) => {
    const li = document.createElement("li");
    li.textContent = `${book.title} - $${book.price}`;
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "❌";
    removeBtn.addEventListener("click", () => {
      cart.removeBook(i);
      updateCartUI(cart);
    });
    li.appendChild(removeBtn);
    cartItems.appendChild(li);
  });

  total.textContent = `Total: $${cart.getTotal()}`;
}
