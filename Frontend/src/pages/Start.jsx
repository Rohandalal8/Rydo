import React from "react";
import { Link } from "react-router-dom";

const Start = () => {
  return (
    <div>
      <div className=" bg-cover bg-[url(images/start.png)] bg-center h-screen pt-2 flex justify-between flex-col w-full">
        <img className="w-16 ml-4 mt-4" src="images/logo.png" alt="" />
        <div className="bg-white py-4 px-4">
            <h2 className="text-2xl font-bold">Get Started with Rydo</h2>
            <Link to="/login" className="flex items-center justify-center inline-block mt-5 bg-black w-full text-white py-3 rounded text-center font-medium">Continue</Link>
        </div>
      </div>
    </div>
  );
};

export default Start;
