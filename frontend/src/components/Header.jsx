import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import { PiUser, PiHandbag } from "react-icons/pi";
import axios from "axios";

const Header = () => {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const user = JSON.parse(localStorage.getItem("user"));

  const fetchCartCount = async () => {
    if (!user) return;
    try {
      const res = await axios.get(`/api/cart/${user._id}`);
      const count = res.data.items?.length || 0;
      setCartCount(count);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCartCount();
    const handleStorage = () => fetchCartCount();
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [user]);

  return (
    <header className="fixed top-0 left-0 w-full bg-[#1E1C36] text-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="cursor-pointer text-2xl font-semibold tracking-wide" onClick={() => navigate("/Homepage")}>
          PERFUME
        </h1>

        <nav className="hidden md:flex space-x-8 font-medium">
          <span className="cursor-pointer hover:text-gray-300 transition-colors" onClick={() => navigate("/Homepage")}>Home</span>
          <span className="cursor-pointer hover:text-gray-300 transition-colors" onClick={() => navigate("/Women-Fragrance")}>Shop</span>
          <span className="cursor-pointer hover:text-gray-300 transition-colors" onClick={() => navigate("/AboutUs")}>About Us</span>
        </nav>

        <div className="flex items-center space-x-5 text-xl relative">
          {/* <FiSearch className="cursor-pointer hover:text-gray-300 transition-colors" /> */}
          <PiUser
            className="cursor-pointer hover:text-gray-300 transition-colors"
            onClick={() => {
              if (user) navigate("/profilepage");
              else {
                localStorage.setItem("pendingAction", "profile");
                navigate("/login");
              }
            }}
          />
          <div className="relative">
            <PiHandbag
              className="cursor-pointer hover:text-gray-300 transition-colors"
              onClick={() => {
                if (user) navigate("/cart");
                else {
                  localStorage.setItem("pendingAction", "addToCart");
                  navigate("/login");
                }
              }}
            />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
