import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [showRemoveModal, setShowRemoveModal] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) window.location.href = "/login";

  const formatCurrency = (amount) =>
    "₱ " + amount.toLocaleString("en-PH", { minimumFractionDigits: 2 });

  // FETCH CART WITH IMAGE RETRIEVAL
  const fetchCart = async () => {
    try {
      const res = await axios.get(`/api/cart/${user._id}`);
      const mappedItems = res.data.items.map((item) => {
        let img = item.img || "";
        if (!img.startsWith("http")) {
          if (!img.startsWith("/")) img = "/" + img;
          img = `${axios.defaults.baseURL}${img}`;
        }
        return {
          id: item.productId,
          name: item.name,
          price: item.price,
          qty: item.quantity,
          stock: item.stock || item.quantity,
          img,
          checked: false,
        };
      });

      // Remove items with 0 stock
      const inStockItems = mappedItems.filter((i) => i.stock > 0);
      if (inStockItems.length < mappedItems.length) {
        const removedIds = mappedItems.filter((i) => i.stock === 0).map((i) => i.id);
        await axios.post("/api/cart/remove-multiple", {
          userId: user._id,
          productIds: removedIds,
        });
        localStorage.setItem("cartUpdated", Date.now());
      }

      setItems(inStockItems);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Toggle select all
  const toggleSelectAll = () => {
    const newState = selectAll === true ? false : true;
    setSelectAll(newState);
    setItems((prev) => prev.map((item) => ({ ...item, checked: newState })));
  };

  const toggleItemCheck = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const updateQty = async (id, qty) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;

    if (qty > item.stock) return alert("Cannot exceed available stock!");

    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty } : i))
    );
    try {
      await axios.put("/api/cart/update", {
        userId: user._id,
        productId: id,
        quantity: qty,
      });
      localStorage.setItem("cartUpdated", Date.now());
    } catch (err) {
      console.error(err);
    }
  };

  const confirmRemoveSelected = async () => {
    const selectedIds = items.filter((i) => i.checked).map((i) => i.id);
    if (!selectedIds.length) return;

    try {
      await axios.post("/api/cart/remove-multiple", {
        userId: user._id,
        productIds: selectedIds,
      });
      setItems((prev) => prev.filter((i) => !i.checked));
      setSelectAll(false);
      setShowRemoveModal(false);
      localStorage.setItem("cartUpdated", Date.now());
    } catch (err) {
      console.error(err);
    }
  };

  const removeSelected = () => {
    if (!items.some((i) => i.checked)) return;
    setShowRemoveModal(true);
  };

  const checkout = () => {
    const selected = items.filter((i) => i.checked);
    if (!selected.length) return alert("Please select items to checkout");

    localStorage.setItem("pendingPurchase", JSON.stringify(selected));
    navigate("/checkout");
  };

  const CartItem = ({ item }) => {
    const subtotal = item.price * item.qty;
    return (
      <div className={`grid grid-cols-[50px_2fr_1fr_1fr_1fr] gap-6 px-8 py-6 border-b items-center hover:bg-gray-50 transition ${item.checked ? "bg-indigo-50" : ""}`}>
        <div className="flex justify-center">
          <input type="checkbox" checked={item.checked} onChange={() => toggleItemCheck(item.id)} className="w-5 h-5 accent-[#2c2847]" />
        </div>
        <div className="flex items-center gap-4">
          <img src={item.img} className="w-20 h-20 object-cover rounded" />
          <span className="text-sm">{item.name}</span>
        </div>
        <div className="text-center font-medium">{formatCurrency(item.price)}</div>
        <div className="flex items-center justify-center w-full">
          <button onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))} className="px-3 py-1 border border-gray-300 rounded-l-full hover:bg-gray-100 transition">-</button>
          <span className="px-4 py-1 border-y border-gray-300 text-center">{item.qty}</span>
          <button onClick={() => updateQty(item.id, Math.min(item.stock, item.qty + 1))} className="px-3 py-1 border border-gray-300 rounded-r-full hover:bg-gray-100 transition">+</button>
        </div>
        <div className="text-center font-bold text-[#2c2847]">{formatCurrency(subtotal)}</div>
      </div>
    );
  };

  return (
    <div className="bg-gray-100 min-h-screen relative">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto px-6 py-16 mt-4">
        <h1 className="text-4xl font-semibold text-center mb-10 tracking-wide text-[#1E1C36] py-8 rounded-[10px]">Shopping Cart</h1>

        <div className="grid grid-cols-[2.5fr_1fr_1fr_1fr] bg-[#1E1C36] text-white py-4 px-8 text-center font-semibold rounded-t-[10px]">
          <div className="text-left">Product</div>
          <div>Price</div>
          <div>Quantity</div>
          <div>Subtotal</div>
        </div>

        <div className="flex items-center gap-3 px-8 py-4 bg-gray-50 border-b">
          <input
            type="checkbox"
            checked={selectAll === true}
            ref={(el) => { if (el) el.indeterminate = selectAll === "indeterminate"; }}
            onChange={toggleSelectAll}
            className="w-5 h-5 accent-[#2c2847]"
          />
          <label className="text-sm">Select All</label>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <i className="fas fa-shopping-cart text-6xl opacity-30 mb-4"></i>
            <p className="text-lg">Your cart is empty</p>
            <p className="text-sm">Add items to get started!</p>
          </div>
        ) : (
          items.map((item) => <CartItem key={item.id} item={item} />)
        )}

        <div className="flex justify-between px-8 py-6 bg-gray-50 rounded-b-[10px]">
          <button
            onClick={removeSelected}
            disabled={!items.some((i) => i.checked)}
            className="border-2 border-red-500 text-red-500 px-6 py-2 rounded-md font-semibold hover:bg-red-500 hover:text-white disabled:opacity-50"
          >
            Remove Item
          </button>
          <button
            onClick={checkout}
            disabled={!items.some((i) => i.checked)}
            className="bg-[#2c2847] text-white px-8 py-2 rounded-full font-semibold hover:bg-[#1f1a3d] disabled:opacity-50"
          >
            Check Out
          </button>
        </div>

        {/* Transparent Remove Modal */}
        {showRemoveModal && (
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <div className="bg-white rounded-lg p-6 w-96 shadow-lg text-center pointer-events-auto">
              <h2 className="text-xl font-semibold mb-4">Remove Selected Items?</h2>
              <p className="text-gray-600 mb-6">
                Are you sure you want to remove the selected items from your cart?
              </p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={confirmRemoveSelected}
                  className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600"
                >
                  Remove
                </button>
                <button
                  onClick={() => setShowRemoveModal(false)}
                  className="border border-gray-300 px-6 py-2 rounded hover:bg-gray-100"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
