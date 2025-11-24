import React, { useState } from "react";
import axios from "axios";

export default function AdminAddProduct({ onAdded }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [family, setFamily] = useState("");
  const [gender, setGender] = useState("");
  const [occasion, setOccasion] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleIntegerOnly = (setter) => (e) => {
    const value = e.target.value;
    if (value === "") return setter("");
    if (/^\d+$/.test(value)) setter(value);
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!name || !price || !quantity || !family || !gender || !occasion || !image) {
      return setMessage("All fields are required");
    }

    if (parseInt(price) <= 0 || parseInt(quantity) <= 0) {
      return setMessage("Price and Quantity must be positive numbers");
    }

    setLoading(true);
    setMessage("");

    try {
      const form = new FormData();
      form.append("name", name);
      form.append("price", parseInt(price));
      form.append("quantity", parseInt(quantity));
      form.append("fragranceFamily", family);
      form.append("gender", gender);
      form.append("occasion", occasion);
      form.append("image", image);

      const res = await axios.post(
        (import.meta.env.VITE_API_URL || "http://localhost:5000") +
          "/api/products",
        form,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setName("");
      setPrice("");
      setQuantity("");
      setFamily("");
      setGender("");
      setOccasion("");
      setImage(null);

      setMessage("✅ Product added successfully!");
      if (onAdded) onAdded(res.data);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="w-full max-w-lg mx-auto bg-white p-6 rounded-xl shadow-md border border-gray-200" onSubmit={submit}>
      <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">Add Product (Admin)</h3>

      <div className="grid grid-cols-1 gap-4">
        <input
          type="text"
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg text-sm"
        />

        <input
          type="text"
          placeholder="Price"
          value={price}
          onChange={handleIntegerOnly(setPrice)}
          className="w-full p-3 border border-gray-300 rounded-lg text-sm"
        />

        <input
          type="text"
          placeholder="Quantity"
          value={quantity}
          onChange={handleIntegerOnly(setQuantity)}
          className="w-full p-3 border border-gray-300 rounded-lg text-sm"
        />

        <select
          className="w-full p-3 border border-gray-300 rounded-lg text-sm"
          value={family}
          onChange={(e) => setFamily(e.target.value)}
        >
          <option value="">Fragrance Family</option>
          <option value="Floral">Floral</option>
          <option value="Citrus">Citrus</option>
          <option value="Woody">Woody</option>
          <option value="Oriental">Oriental</option>
          <option value="Fresh">Fresh</option>
        </select>

        <select
          className="w-full p-3 border border-gray-300 rounded-lg text-sm"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="">Gender</option>
          <option value="Women">Women</option>
          <option value="Men">Men</option>
          <option value="Unisex">Unisex</option>
        </select>

        <select
          className="w-full p-3 border border-gray-300 rounded-lg text-sm"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
        >
          <option value="">Occasion</option>
          <option value="Daily">Daily</option>
          <option value="Office">Office</option>
          <option value="Date Night">Date Night</option>
          <option value="Party">Party</option>
          <option value="Special Event">Special Event</option>
        </select>
      </div>

      <div className="flex justify-between items-center mt-6">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          className="text-sm text-gray-700"
        />

        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-[#1e1b2e] text-white rounded-lg text-sm transition duration-200 hover:bg-[#3a3554] disabled:bg-gray-400"
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </div>

      {message && <div className="mt-4 text-center text-sm text-gray-700">{message}</div>}
    </form>
  );
}
