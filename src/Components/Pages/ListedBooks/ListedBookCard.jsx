import { Rating, RoundedStar } from "@smastrom/react-rating";
import React from "react";
import { FaCalendarCheck, FaPeopleRoof, FaStar } from "react-icons/fa6";


const ListedBookCard = ({ book, type, setReadList, setWishlist }) => {
  const handleRemoval = (bookId, type) => {
    const storedBookdata = localStorage.getItem(type);
    const storedIds = storedBookdata ? JSON.parse(storedBookdata) : [];
    const newIds = storedIds.filter((id) => String(id) !== String(bookId));
    localStorage.setItem(type, JSON.stringify(newIds));
    if (type === "readlist") {
      setReadList((prev) =>
        prev.filter((book) => String(book.bookId) !== String(bookId))
      );
    } else {
      setWishlist((prev) =>
        prev.filter((book) => String(book.bookId) !== String(bookId))
      );
    }
  };

  return (
    <div className="mt-6 text-start">
      <div className="card md:card-side bg-base-100 shadow-md">
        <figure className="">
          <img
            className="w-full max-w-sm h-78 object-cover rounded-lg shadow-lg 
             border border-gray-200 bg-gray-100"
            src={book.image}
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{book.bookName}</h2>
          <div>
            <div className="flex mb-3">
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
            <div className="flex  text-gray-500">
              <p>Genre: {book.category}</p>
              <p className="text-end" >Pages: {book.totalPages}</p>
            </div>
          </div>
          <div className="flex justify-between">
            <p className="font-bold">Tags</p>
            {book.tags.map((tag, index) => (
              <p key={index} className="badge badge-soft badge-error me-2">
                {tag}
              </p>
            ))}
          </div>
          <div className="text-gray-500 mt-2">
            <p className="inline">
              <FaPeopleRoof className="inline text-xl me-2" /> Publisher:
            </p>
            <p className="inline"> {book.publisher}</p>
          </div>
          <div className="text-gray-500 mt-2">
            <p className="inline">
              <FaCalendarCheck className="inline text-xl me-2" /> Year of
              Publishing:
            </p>
            <p className="inline"> {book.yearOfPublishing}</p>
          </div>
          <hr className="text-gray-300 mt-4" />
          <div className=" grid grid-cols-1 md:grid-cols-2 gap-2 mt-4">
            <button className="btn btn-xs btn-outline btn-secondary ">
              Start Reading
            </button>
            <button
              onClick={() => handleRemoval(book.bookId, type)}
              className="btn btn-xs btn-outline btn-secondary"
            >
              Remove from {type}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListedBookCard;
