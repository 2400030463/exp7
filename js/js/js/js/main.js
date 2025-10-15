import { fetchBooks } from "./books.js";
import { Cart } from "./cart.js";
import { displayBooks, updateCartUI } from "./ui.js";

const cart = new Cart();
const viewCartBtn = document.getElementById("viewCartBtn");
const cartSection = document.getElementById("cart-section");
const closeCartBtn = document.getElementById("closeCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");

// Load books and display
fetchBooks().then((books) => displayBooks(books, cart));

// Cart toggle
viewCartBtn.addEventListener("click", () => {
  cartSection.classList.remove("hidden");
  updateCartUI(cart);
});

closeCartBtn.addEventListener("click", () => {
  cartSection.classList.add("hidden");
});

checkoutBtn.addEventListener("click", () => {
  if (cart.items.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Proceeding to checkout...");
  }
});
