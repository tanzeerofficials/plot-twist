import React from "react";
import { FaRegHeart, FaRegStar, FaStar } from "react-icons/fa6";
import { addBooksToDatabase } from "../../../utilities/utilities";
import { Rating, RoundedStar } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { NavLink } from "react-router";

const BookCard = ({ book }) => {
  const handleAddToBooklist = (listType, bookId) => {
    addBooksToDatabase(listType, bookId);
  };

  return (
    <NavLink to={`/book-details/${book.bookId}`} className="w-full flex">
      <div className="card bg-base-100 w-full  shadow-sm h-">
        <div className="p-4 ">
          <figure className="p-6 bg-gray-100">
            <img className="w-30 h-42" src={book.image} alt={book.title} />
          </figure>
        </div>

        <div className="card-body text-start font-serif">
          <div className="flex gap-2 mb-2">
            {book.tags.map((tag, index) => (
              <div className="badge badge-soft badge-error" key={index}>
                {tag}
              </div>
            ))}
          </div>
          <h2 className="card-title">{book.bookName}</h2>
          <p className="text-gray-500">{book.category}</p>
          <div className="flex justify-between items-center">
            <p>By: {book.author}</p>
            <div>
              <Rating
                style={{ maxWidth: 100 }}
                value={book.rating}
                readOnly
                itemStyles={{
                  itemShapes: RoundedStar, // optional: nicer shape
                  activeFillColor: "#f59e0b", // amber/orange when filled
                  inactiveFillColor: "#e5e7eb", // gray-200 when empty
                }}
              />
            </div>
          </div>
          <hr className="text-gray-200" />

          <div>
            <div className="flex justify-between items-center">
              <button
                onClick={() => handleAddToBooklist("readlist", book.bookId)}
                title="Add To Readlist"
                className="btn  btn-outline btn-error  btn-sm"
              >
                Readlist+
              </button>
              <button
                onClick={() => handleAddToBooklist("wishlist", book.bookId)}
                title="Add To Wishlist"
                className="btn  btn-outline btn-error  btn-sm"
              >
                WishList+
              </button>
            </div>
          </div>
        </div>
      </div>
    </NavLink>
  );
};

export default BookCard;
