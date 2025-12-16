class Book {
  constructor(book, author) {
    this.book = book;
    this.author = author;
    this.read = false;

  }
  getTitle(){
    return this.book
  }
  getAuthor(){
    return this.author
  }
  isRead() {
    return this.read;
  }
  markRead() {
    this.read = true;
  }

}
