import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FiShoppingCart } from "react-icons/fi";
import Header from "../components/Header";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`/api/product/${id}`);
        const p = res.data;
        p.imageUrl = p.imageUrl.startsWith("/")
          ? "http://localhost:5000" + p.imageUrl
          : p.imageUrl;
        setProduct(p);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProduct();
  }, [id]);

  const handleNotLoggedIn = () => navigate("/login");

  const addToCart = async () => {
    if (!user) return handleNotLoggedIn();
    if (product.quantity === 0) return toast.error("Out of stock!");

    try {
      await axios.post("/api/cart/add", {
        userId: user._id,
        productId: product._id,
        quantity,
      });

      // Trigger cart count update in Header
      localStorage.setItem("cartUpdated", Date.now());

      toast.success("Added to cart!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to add to cart");
    }
  };

  const buyNow = () => {
    if (!user) return handleNotLoggedIn();
    if (product.quantity === 0) return toast.error("Out of stock!");

    const pendingPurchase = [{ ...product, qty: quantity }];
    localStorage.setItem("pendingPurchase", JSON.stringify(pendingPurchase));
    navigate("/checkout");
  };

  if (!product) return <div className="text-center py-40">Loading...</div>;

  return (
    <div className="container mx-auto px-6 py-12">
      <Header />
      <div className="flex flex-col lg:flex-row gap-12 mt-12">
        <div className="flex-1 bg-gray-100 rounded-xl overflow-hidden shadow-md">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-[650px] object-contain p-6"
          />
        </div>

        <div className="flex-1 flex flex-col gap-6 mt-26">
          <h1 className="text-6xl font-semibold text-gray-900">{product.name}</h1>

          <div className="space-y-2 text-gray-700">
            <p>
              <span className="font-medium">Fragrance:</span> {product.fragranceFamily}
            </p>
            <p>
              <span className="font-medium">Gender:</span> {product.gender}
            </p>
            <p>
              <span className="font-medium">Occasion:</span> {product.occasion}
            </p>
          </div>

          <div className="text-2xl font-bold text-gray-900">
            ₱{product.price.toLocaleString()}
          </div>
          <p className="text-gray-500">({product.quantity}) In Stock</p>

          <div className="flex items-center mt-2 w-40">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-4 py-2 border border-gray-300 rounded-l-full hover:bg-gray-100 transition"
              disabled={product.quantity === 0}
            >
              -
            </button>
            <span className="px-6 py-2 border-y border-gray-300 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
              className="px-4 py-2 border border-gray-300 rounded-r-full hover:bg-gray-100 transition"
              disabled={product.quantity === 0}
            >
              +
            </button>
          </div>

          <div className="flex gap-4 mt-4">
            <button
              onClick={addToCart}
              disabled={product.quantity === 0}
              className={`flex items-center justify-center flex-1 border border-gray-300 rounded-full p-3 text-[#141726] hover:bg-gray-100 transition-all duration-200 ${
                product.quantity === 0 ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <FiShoppingCart size={22} />
            </button>
            <button
              onClick={buyNow}
              disabled={product.quantity === 0}
              className={`flex items-center justify-center flex-2 bg-[#141726] text-white font-medium py-3 px-6 rounded-full transition-all duration-200 hover:bg-[#1d2238] ${
                product.quantity === 0 ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={1000} />

    </div>
  );
}
