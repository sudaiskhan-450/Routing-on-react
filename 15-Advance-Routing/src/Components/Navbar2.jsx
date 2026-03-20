import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar2 = () => {
  let navigate = useNavigate();

  return (
    <div className="py-3 px-5 bg-cyan-700">
      <button
        onClick={() => {
          navigate("/");
        }}
        className="text-white text-xl bg-gray-800 px-5 py-2 active:scale-95 cursor-pointer rounded-lg m-2"
      >
        Back to Home Page
      </button>
      <button
        onClick={() => {
          navigate(-1);
        }}
        className="text-white text-xl bg-gray-800 px-5 py-2 active:scale-95 cursor-pointer rounded-lg m-2"
      >
        Back
      </button>
       <button
        onClick={() => {
          navigate(+1);
        }}
        className="text-white text-xl bg-gray-800 px-5 py-2 active:scale-95 cursor-pointer rounded-lg m-2"
      >
        Next
      </button>
    </div>
  );
};

export default Navbar2;
