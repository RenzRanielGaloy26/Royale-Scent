import React from "react";

export default function AdminNavbar() {
  return (
    <nav className="bg-[#1f233e] text-white h-[70px] px-8 flex items-center justify-between">
      <h1 className="text-xl font-semibold">Admin</h1>

      <div className="flex items-center">
        <div className="w-10 h-10 bg-white rounded-full mr-3"></div>
        <span className="text-sm">Admin123</span>
      </div>
    </nav>
  );
}
