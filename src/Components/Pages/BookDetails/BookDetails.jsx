import React from "react";
import { useLoaderData, useParams } from "react-router";

const BookDetails = () => {
  const { bookId } = useParams();
  const books = useLoaderData();
  const book = books.find((b) => String(b.bookId) === String(bookId));
  console.log(book);
  return (
    <div className=" md:p-[6rem] p-4">
      <div className="grid md:grid-cols-2 grid-cols-1 gap-6 ">
        <div className="md:p-[4rem] p-4 bg-gray-100 shadow-lg rounded-2xl ">
          <img
            className="object-cover w-full rounded-xl h-78 md:h-full"
            src={book?.image}
            alt={book?.title}
          />
        </div>
        <div>
          <h2 className="font-serif text-2xl font-bold my-2">
            {book?.bookName}
          </h2>
          <p>By: {book?.author}</p>
          <hr className="text-gray-300 my-2" />
          <p>{book?.category}</p>
          <hr className="text-gray-300 my-2" />
          <p className="my-6">
            <span className="font-bold">Review:</span>{" "}
            <span className="font-mono"> {book?.review}</span>
          </p>
          <div className="flex gap-6 my-4">
            <p className="font-bold">Tags:</p>
            <p>
              <div className="badge badge-soft badge-error">
                {book?.tags[0]}
              </div>
            </p>
            <p>
              <div className="badge badge-soft badge-error">
                {book?.tags[1]}
              </div>
            </p>
          </div>
          <hr className="text-gray-300 my-2" />
          <div>
            <div className="overflow-x-auto">
              <table className="table">
                <tbody>
                  {/* row 1 */}
                  <tr>
                    <td className="text-gray-500">Page Count</td>
                    <td className="font-bold">{book?.totalPages}</td>
                  </tr>
                  <tr>
                    <td className="text-gray-500">Year Published</td>
                    <td className="font-bold">{book?.yearOfPublishing}</td>
                  </tr>
                  <tr>
                    <td className="text-gray-500">Publisher</td>
                    <td className="font-bold">{book?.publisher}</td>
                  </tr>
                  <tr>
                    <td className="text-gray-500">Rating</td>
                    <td className="font-bold">{book?.rating}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="m-4">
            <a className="btn btn-sm me-1 text-white  btn-error">Read Now</a>
            <a className="btn btn-sm text-white ms-1 btn-green">Wishlist+</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
