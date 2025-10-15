export async function fetchBooks() {
  const response = await fetch("../books.json");
  const books = await response.json();
  return books;
}
