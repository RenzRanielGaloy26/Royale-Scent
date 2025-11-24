import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function MenPerfume() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadMenPerfumes = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/product");
        const men = res.data
          .filter((p) => p.gender === "Men")
          .slice(0, 4);

        setProducts(men);
      } catch (err) {
        console.error("Error loading men perfumes:", err);
      }
    };

    loadMenPerfumes();
  }, []);

  return (
    <section className="bg-[#f9f9f9] py-16 fade-in">
      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-center text-3xl font-semibold text-pink-500 mb-10">
          Men's Perfume
        </h2>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-10">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white border border-gray-300 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* IMAGE */}
              <div className="w-full h-[200px] bg-gradient-to-br from-gray-200 to-gray-300">
                <img
                  src={`http://localhost:5000${product.imageUrl}`}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* DETAILS */}
              <div className="p-5">
                <h3 className="text-[14px] font-normal mb-2 line-clamp-2 min-h-[40px]">
                  {product.name}
                </h3>

                <div className="flex items-center gap-3 mb-1">
                  <span className="text-[18px] font-semibold text-[#1e1c36]">
                    ₱{product.price.toLocaleString()}
                  </span>
                </div>

                <p className="text-[12px] text-gray-500">
                  ({product.sold}) Sold
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* VIEW ALL BUTTON */}
        <div className="text-center">
          <button
            onClick={() => navigate("/women-fragrance")}
            className="bg-[#1e1c36] text-white py-3 px-14 text-[16px] rounded-sm transition-all duration-300 hover:-translate-y-[2px] hover:shadow-lg shadow-[rgba(44,44,84,0.3)]"
          >
            View All
          </button>
        </div>

      </div>
    </section>
  );
}
