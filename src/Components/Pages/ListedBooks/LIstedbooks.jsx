import React, { useState }  from "react";
import { useLoaderData } from "react-router";
import BooklistTab from "./BooklistTab";

const LIstedbooks = () => {
  const books = useLoaderData();
  const[sortType,setSortType]=useState('')
  const handleSorting = (type) => {
    setSortType(type);
  }


  return (
    <div className="md:px-[6rem] px-4 text-center md:pb-[8rem]">
      <div className="p-6 text-center bg-gray-100 md:mt-6 font-serif text-2xl mt-4">
        <h1>Books On Your List</h1>
      </div>
      <div className="dropdown dropdown-hover md:mt-6 my-4">
        <div tabIndex={0} role="button"  className="btn btn-green text-white m-1">
          Sort By
        </div>
        <ul
          tabIndex="-1"
          className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
        >
          <li>
            <a onClick={()=>handleSorting('by-page')}>By Pages</a>
          </li>
          <li>
            <a onClick={()=>handleSorting('by-rating')}>By Rating</a>
          </li>
        </ul>
      </div>
      <div className="md:mt-[6rem]">
        <BooklistTab books={books} sortType={sortType}></BooklistTab>
      </div>
    </div>
  );
};

export default LIstedbooks;
