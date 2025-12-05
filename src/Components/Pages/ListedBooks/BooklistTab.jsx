import React, { useEffect, useState } from "react";
import { getBooklistFromDatabase } from "../../../utilities/utilities";
import ListedBookCard from "./ListedBookCard";

const BooklistTab = ({ books, sortType }) => {
  const [readList, setReadList] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  useEffect(() => {
    console.log("sortType in BooklistTab:", sortType);
    const storedReadList = getBooklistFromDatabase("readlist");
    const storedWishlist = getBooklistFromDatabase("wishlist");
    const readListBooks = books.filter((book) =>
      storedReadList.includes(book.bookId)
    );
    const wishListBooks = books.filter((book) =>
      storedWishlist.includes(book.bookId)
    );
    if (sortType === "by-page") {
      const sortedReadListBooks = readListBooks.sort(
        (a, b) => a.totalPages - b.totalPages
      );
      const sortedWishListBooks = wishListBooks.sort(
        (a, b) => a.totalPages - b.totalPages
      );
      setReadList(sortedReadListBooks);
      setWishlist(sortedWishListBooks);
      return;
    }
    if (sortType === "by-rating") {
      const sortedReadListBooks = readListBooks.sort(
        (a, b) => b.rating - a.rating
      );
      const sortedWishListBooks = wishListBooks.sort(
        (a, b) => b.rating - a.rating
      );
      setReadList(sortedReadListBooks);
      setWishlist(sortedWishListBooks);
      return;
    }

    setReadList(readListBooks);
    setWishlist(wishListBooks);
  }, [books, sortType]);
  return (
    <div>
      {/* name of each tab group should be unique */}
      <div className="tabs tabs-lift">
        <div className="tab-content bg-base-100 border-base-300 p-6"></div>

        <label className="tab">
          <input type="radio" name="my_tabs_4" defaultChecked />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-4 me-2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z"
            />
          </svg>
          Readlist
        </label>
        <div className="tab-content bg-base-100 border-base-300 p-6 ">
          <div>
            {readList.length === 0 ? (
              <p className="text-center">No books in your readlist.</p>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {readList.map((book) => (
                  <ListedBookCard
                    key={book.bookId}
                    book={book}
                    type="readlist"
                    setWishlist={setWishlist}
                    setReadList={setReadList}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <label className="tab">
          <input type="radio" name="my_tabs_4" />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-4 me-2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
            />
          </svg>
          Wishlist
        </label>
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <div>
            {wishlist.length === 0 ? (
              <p className="text-center">No books in your wishlist.</p>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {wishlist.map((book) => (
                  <ListedBookCard
                    key={book.bookId}
                    book={book}
                    type="wishlist"
                    setWishlist={setWishlist}
                    setReadList={setReadList}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BooklistTab;
