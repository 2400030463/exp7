export class Cart {
  constructor() {
    this.items = [];
  }

  addBook(book) {
    this.items.push(book);
  }

  removeBook(index) {
    this.items.splice(index, 1);
  }

  getTotal() {
    return this.items.reduce((sum, book) => sum + book.price, 0).toFixed(2);
  }
}
