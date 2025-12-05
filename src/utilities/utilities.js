export const loadBookData = async () => {
  try {
    const bookData = await fetch("/booksData.json");
    if (!bookData.ok) {
      throw new Error("Failed to fetch book data");
    }
    const books = await bookData.json();
    return books;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
};
export const addBooksToDatabase = (listType, bookId) => {
  const bookdata = localStorage.getItem(listType);
  const booklist = bookdata ? JSON.parse(bookdata) : [];
  const isExits = booklist.find((id) => id === bookId);
  if (!isExits) {
    booklist.push(bookId);
    localStorage.setItem(listType, JSON.stringify(booklist));
  } else {
    return;
  }
};
export const getBooklistFromDatabase = (listType) => {
  const bookdata = localStorage.getItem(listType);
  return bookdata ? JSON.parse(bookdata) : [];
}
