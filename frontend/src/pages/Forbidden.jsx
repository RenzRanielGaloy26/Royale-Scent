import React from "react";
import { Link } from "react-router-dom";

const Forbidden = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100 text-center px-6">
      <h1 className="text-6xl font-bold text-red-600 mb-4">403</h1>
      <h2 className="text-3xl font-semibold text-gray-800 mb-2">Access Denied</h2>
      <p className="text-gray-600 text-lg mb-6">
        You do not have permission to access this page.
      </p>

      <Link
        to="/"
        className="bg-[#1f233e] text-white px-6 py-3 rounded-md text-lg hover:bg-[#2a2a4d] transition"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default Forbidden;

