import React from "react";
import { TbFaceIdError } from "react-icons/tb";

const NotFound = () => {
  return (
    <div className=" h-screen flex justify-center items-center gap-2">
      <TbFaceIdError className="text-6xl text-gray-700 " />
      <h1 className="text-4xl font-bold text-gray-700">
        {" "}
        404 - Page Not Found!
      </h1>
      <TbFaceIdError className="text-6xl text-gray-700 " />
    </div>
  );
};

export default NotFound;
