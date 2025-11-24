// Checkout.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function Checkout() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [total, setTotal] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [showAddressSelector, setShowAddressSelector] = useState(false);

  useEffect(() => {
    const pendingPurchase = JSON.parse(localStorage.getItem("pendingPurchase"));
    const SERVER_URL = "http://localhost:5000";

    if (pendingPurchase && pendingPurchase.length > 0) {
      const fixedProducts = pendingPurchase.map((p) => {
        // FIX: support both imageUrl and img
        let img = p.img || p.imageUrl || "";

        if (!img.startsWith("http")) {
          if (!img.startsWith("/")) img = "/" + img;
          img = SERVER_URL + img;
        }

        return { ...p, img };
      });

      setProducts(fixedProducts);

      const totalAmount = fixedProducts.reduce(
        (sum, p) => sum + p.price * p.qty,
        0
      );
      setTotal(totalAmount);
    }

    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/user/${user._id}`);
      const userAddresses = res.data.addresses || [];
      setAddresses(userAddresses);
      if (userAddresses.length > 0) setSelectedAddress(userAddresses[0]);
    } catch (err) {
      console.error(err);
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) return alert("Please select an address.");
    if (!products || products.length === 0)
      return alert("No products to place order.");

    try {
      const orderItems = products.map((p) => ({
        productId: p.id || p._id,
        quantity: p.qty,
        price: p.price,
        name: p.name,
      }));

      await axios.post("http://localhost:5000/api/order/place", {
        userId: user._id,
        items: orderItems,
        totalAmount: total,
        shippingAddress: selectedAddress.address,
      });

      const cartProductIds = products.map((p) => p.id || p._id);
      await axios.post("http://localhost:5000/api/cart/remove-multiple", {
        userId: user._id,
        productIds: cartProductIds,
      });

      localStorage.removeItem("pendingPurchase");
      setShowModal(true);

      setTimeout(() => navigate("/profilepage"), 3000);
    } catch (err) {
      console.error(err);
      alert("Failed to place order. Please try again.");
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans relative">
      <Header />
      <div className="max-w-[1200px] mx-auto px-5 mt-16">
        <div className="text-[#1E1C36] text-center py-6 rounded-md">
          <h1 className="text-4xl font-semibold text-center tracking-wide text-[#1E1C36] py-8 rounded-[10px]">
            Check Out
          </h1>
        </div>

        <div className="bg-white p-8 mt-6 rounded-xl shadow-md relative">
          {/* ADDRESS DISPLAY */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <FaMapMarkerAlt /> Delivery Address
            </h3>

            {selectedAddress && (
              <div className="p-4 border rounded mb-2">
                <p>{selectedAddress.name}</p>
                <p>{selectedAddress.phone}</p>
                <p>{selectedAddress.address}</p>
              </div>
            )}

            {addresses.length > 1 && (
              <button
                onClick={() => setShowAddressSelector(!showAddressSelector)}
                className="mt-2 text-sm px-2 py-1 bg-[#1E1C36] text-white rounded"
              >
                {showAddressSelector
                  ? "Close Address Selector"
                  : "Change Address"}
              </button>
            )}

            {showAddressSelector &&
              addresses.map((addr) => (
                <div
                  key={addr._id}
                  className={`p-4 border rounded mb-2 cursor-pointer ${
                    selectedAddress?._id === addr._id
                      ? "border-[#1E1C36]"
                      : "border-gray-300"
                  }`}
                  onClick={() => {
                    setSelectedAddress(addr);
                    setShowAddressSelector(false);
                  }}
                >
                  <p>{addr.name}</p>
                  <p>{addr.phone}</p>
                  <p>{addr.address}</p>
                </div>
              ))}
          </div>

          {/* PRODUCTS TABLE */}
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#2b2847] text-white text-center">
                  <th className="py-3 px-5 text-left">Product Ordered</th>
                  <th className="py-3 px-5">Unit Price</th>
                  <th className="py-3 px-5">Quantity</th>
                  <th className="py-3 px-5">Item Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {products.map((item, i) => (
                  <tr key={i} className="border-b">
                    <td className="py-4 px-5 flex items-center gap-4">
                      <img
                        src={item.img}
                        className="w-14 h-14 rounded object-cover"
                        alt={item.name}
                      />
                      <span>{item.name}</span>
                    </td>
                    <td className="text-center">₱ {item.price.toFixed(2)}</td>
                    <td className="text-center">{item.qty}</td>
                    <td className="text-center">
                      ₱ {(item.price * item.qty).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* TOTAL PAYMENT */}
          <div className="bg-gray-50 p-6 rounded-lg text-right text-2xl font-semibold text-[#2c2654]">
            Total Payment: ₱ {total.toFixed(2)}
          </div>

          <button
            onClick={handlePlaceOrder}
            className="w-full mt-6 bg-[#2c2847] text-white py-4 rounded text-lg font-semibold hover:bg-[#1f1a3d]"
          >
            Place Order
          </button>

          {/* SUCCESS MODAL MESSAGE */}
          {showModal && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-xl shadow-lg text-center w-96 max-w-full pointer-events-auto">
              <h2 className="text-2xl font-bold mb-2">Thank you for your order!</h2>
              <p className="text-gray-600">
                Processing your order... <br /> Check your order in your profile
                for status.
              </p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
