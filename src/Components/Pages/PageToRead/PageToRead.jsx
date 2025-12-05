import React, { use, useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import {
  getBooklistFromDatabase
} from "../../../utilities/utilities";
import { FaBookReader } from "react-icons/fa";

const PageToRead = () => {
  const books = useLoaderData();
  const [readinglist,setReadinglist]=useState([]);
  useEffect(() => {
    const readingListIds = getBooklistFromDatabase("readlist");
    console.log("Reading List IDs:", readingListIds);
    const readingListBooks = books.filter((book) =>
      readingListIds.includes(book.bookId)
    );
    setReadinglist(readingListBooks);
  }, []);

  return (
    <div className="md:px-[6rem] px-4 md:pb-[8rem] h-screen mt-[2rem]">
      <div className="p-6 text-center bg-gray-100 md:mt-6 font-serif text-2xl">
        <h1>Reading Progress</h1>
      </div>
      <div className="md:mt-[6rem] mt-[3rem] ">
        {readinglist.map((book) => (
          <div key={book.bookId}>
            <div className="grid grid-cols-2 gap-6  mt-4">
              <p className="text-start  font-bold w-full">
                <FaBookReader className="inline me-2 text-error" />
                {book.bookName}
              </p>
              <progress
                className="progress progress-error w-full h-10 "
                value={book.totalPages - 130}
                max={book.totalPages}
              ></progress>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PageToRead;
