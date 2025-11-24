import React from "react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-[#1E1C36] text-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo or App Name */}
        <h1 className="text-xl font-semibold">MyApp</h1>

        {/* Navigation (optional) */}
        <nav className="hidden sm:flex space-x-6 text-sm">
          <a href="#" className="hover:text-gray-300 transition-colors">Home</a>
          <a href="#" className="hover:text-gray-300 transition-colors">About</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
