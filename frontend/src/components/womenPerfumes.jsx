import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function WomenPerfume() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadWomenPerfumes = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/product");
        const women = res.data.filter((p) => p.gender === "Women").slice(0, 4);

        setProducts(women);
      } catch (err) {
        console.error("Error loading women perfumes:", err);
      }
    };

    loadWomenPerfumes();
  }, []);

  return (
    <section className="bg-[#f9f9f9] py-16 fade-in">
      <div className="max-w-6xl mx-auto px-6">
        {/* TITLE */}
        <h2 className="text-center text-3xl font-semibold text-pink-500 mb-10">
          Women's Perfume
        </h2>

        {/* AUTO-FILL GRID LIKE CSS */}
        <div
          className="grid gap-8 mt-8"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
          }}
        >
          {products.map((product) => (
            <div
              key={product._id}
              onClick={() => navigate(`/product/${product._id}`)}
              className="bg-white rounded-[14px] shadow-md p-4 cursor-pointer 
                         transition-all duration-200 hover:-translate-y-1"
            >
              {/* IMAGE */}
              <div className="w-full h-[260px] rounded-[12px] overflow-hidden flex items-center justify-center bg-gray-200">
                <img
                  src={`http://localhost:5000${product.imageUrl}`}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* INFO */}
              <div className="mt-3 text-left">
                <h3 className="text-[15px] font-medium text-[#333] mb-2 leading-tight line-clamp-2 min-h-[40px]">
                  {product.name}
                </h3>

                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[18px] font-bold text-[#111]">
                    ₱{product.price.toLocaleString()}
                  </span>
                </div>

                <p className="text-[13px] text-gray-500">
                  ({product.sold}) Sold
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* VIEW ALL BUTTON */}
        <div className="text-center mt-10">
          <button
            onClick={() => navigate("/women-fragrance")}
            className="bg-[#1e1c36] text-white py-3 px-14 text-[16px] rounded-sm 
                       transition-all duration-300 hover:-translate-y-[2px] hover:shadow-lg"
          >
            View All
          </button>
        </div>
      </div>
    </section>
  );
}
