import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import AdminAddProduct from "../components/AddAdminProduct";
import Header from "../components/Header";
import Footer from "../components/Footer";
import axios from "axios";

export default function WomenFragrance() {
  const [products, setProducts] = useState([]);
  const [role, setRole] = useState("user");
  const [showForm, setShowForm] = useState(false);

  // FILTER + SORT STATE
  const [familyFilter, setFamilyFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("All");
  const [occasionFilter, setOccasionFilter] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // EDIT MODAL STATE
  const [editingProduct, setEditingProduct] = useState(null);
  const [editValues, setEditValues] = useState({
    name: "",
    price: "",
    quantity: "",
    fragranceFamily: "",
    gender: "",
    occasion: ""
  });

  // FETCH PRODUCTS WITH IMAGE FIX
  const fetchProducts = async () => {
    try {
      const res = await axios.get("/api/product");
      const mapped = res.data.map((p) => {
        let imageUrl = p.imageUrl || "";
        if (!imageUrl.startsWith("http")) {
          if (!imageUrl.startsWith("/")) imageUrl = "/" + imageUrl;
          imageUrl = `${axios.defaults.baseURL}${imageUrl}`;
        }
        return { ...p, imageUrl };
      });
      setProducts(mapped);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAdded = (newProduct) => {
    let apiImage = newProduct.imageUrl || "";
    if (!apiImage.startsWith("http")) {
      if (!apiImage.startsWith("/")) apiImage = "/" + apiImage;
      apiImage = `${axios.defaults.baseURL}${apiImage}`;
    }

    setProducts((prev) => [{ ...newProduct, imageUrl: apiImage }, ...prev]);
    setShowForm(false);
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete product");
    }
  };

  // EDIT
  const openEditModal = (product) => {
    setEditingProduct(product);
    setEditValues({
      name: product.name,
      price: product.price.toString(),
      quantity: product.quantity.toString(),
      fragranceFamily: product.fragranceFamily || "",
      gender: product.gender || "",
      occasion: product.occasion || ""
    });
  };

  const closeEditModal = () => {
    setEditingProduct(null);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditValues((prev) => ({ ...prev, [name]: value }));
  };

  // INTEGER INPUT HANDLERS
  const setEditPrice = (value) =>
    setEditValues((prev) => ({ ...prev, price: value }));

  const setEditQuantity = (value) =>
    setEditValues((prev) => ({ ...prev, quantity: value }));

  const handleInt = (setter) => (e) => {
    const v = e.target.value;
    if (v === "") return setter("");
    if (/^\d+$/.test(v)) setter(v);
  };

  const saveEdit = async (e) => {
    e.preventDefault();
    try {
      const body = {
        name: editValues.name,
        price: Number(editValues.price),
        quantity: Number(editValues.quantity),
        fragranceFamily: editValues.fragranceFamily,
        gender: editValues.gender,
        occasion: editValues.occasion
      };

      const res = await axios.put(`/api/products/${editingProduct._id}`, body);

      setProducts((prev) =>
        prev.map((p) => (p._id === editingProduct._id ? { ...p, ...res.data } : p))
      );
      closeEditModal();
    } catch (err) {
      console.error(err);
      alert("Failed to update product");
    }
  };

  // FILTER + SORT LOGIC
  const getVisibleProducts = () => {
    let list = [...products];

    if (familyFilter !== "All") {
      list = list.filter((p) => p.fragranceFamily === familyFilter);
    }
    if (genderFilter !== "All") {
      list = list.filter((p) => p.gender === genderFilter);
    }
    if (occasionFilter !== "All") {
      list = list.filter((p) => p.occasion === occasionFilter);
    }

    switch (sortBy) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "popular":
        list.sort((a, b) => (b.sold || 0) - (a.sold || 0));
        break;
      default:
        break;
    }

    return list;
  };

  const visibleProducts = getVisibleProducts();

  return (
    <div className="w-full font-sans">
      <Header />
      <div className="p-10">
        <h2 className="text-3xl text-center mb-8 mt-20">All Products</h2>

        {/* ADMIN BUTTON + FORM */}
        {role === "admin" && (
          <div className="text-center mb-8">
            {!showForm ? (
              <button
                className="bg-[#1e1b2e] text-white px-6 py-3 rounded-lg text-sm cursor-pointer"
                onClick={() => setShowForm(true)}
              >
                + Add Product
              </button>
            ) : (
              <button
                className="bg-[#777] text-white px-6 py-3 rounded-lg text-sm cursor-pointer"
                onClick={() => setShowForm(false)}
              >
                ✕ Close Form
              </button>
            )}

            {showForm && <AdminAddProduct onAdded={handleAdded} />}
          </div>
        )}

        {/* FILTER & SORT BAR */}
        <div className="flex justify-between mb-10">
          <div className="flex gap-5 items-center">
            <span className="text-sm opacity-70">Filter by</span>

            <select
              className="p-2 rounded-md border border-gray-300"
              value={familyFilter}
              onChange={(e) => setFamilyFilter(e.target.value)}
            >
              <option value="All">Fragrance Families</option>
              <option value="Floral">Floral</option>
              <option value="Citrus">Citrus</option>
              <option value="Woody">Woody</option>
              <option value="Oriental">Oriental</option>
              <option value="Fresh">Fresh</option>
            </select>

            <select
              className="p-2 rounded-md border border-gray-300"
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Women">Women</option>
              <option value="Men">Men</option>
            </select>

            <select
              className="p-2 rounded-md border border-gray-300"
              value={occasionFilter}
              onChange={(e) => setOccasionFilter(e.target.value)}
            >
              <option value="All">Occasions</option>
              <option value="Daily">Daily</option>
              <option value="Office">Office</option>
              <option value="Date Night">Date Night</option>
              <option value="Party">Party</option>
              <option value="Special Event">Special Event</option>
            </select>
          </div>

          <div className="flex items-center">
            <select
              className="p-2 rounded-md border border-gray-300"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Sort by</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-4 gap-10">
          {visibleProducts.map((p) => (
            <ProductCard
              key={p._id}
              product={p}
              isAdmin={role === "admin"}
              onEdit={openEditModal}
              onDelete={handleDelete}
            />
          ))}
        </div>

        {/* PAGINATION */}
        <div className="flex justify-center items-center gap-3 mt-12">
          <span>&lt;</span>
          <span className="text-sm cursor-pointer bg-[#1b1935] text-white p-2 rounded-lg">1</span>
          <span className="text-sm cursor-pointer">2</span>
          <span className="text-sm cursor-pointer">3</span>
          <span className="text-sm cursor-pointer">4</span>
          <span className="text-sm cursor-pointer">5</span>
          <span>...</span>
          <span>&gt;</span>
        </div>
      </div>

      {/* EDIT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50" onClick={closeEditModal}>
          <div className="bg-white rounded-lg p-6 w-[360px] max-w-[95%] shadow-lg" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl mb-4">Edit Product</h3>
            <form onSubmit={saveEdit} className="flex flex-col gap-3">
              <input
                type="text"
                name="name"
                value={editValues.name}
                onChange={handleEditChange}
                className="p-2 rounded-md border border-gray-300"
                placeholder="Product name"
              />

              <input
                type="text"
                value={editValues.price}
                onChange={handleInt(setEditPrice)}
                className="p-2 rounded-md border border-gray-300"
                placeholder="Price"
              />

              <input
                type="text"
                value={editValues.quantity}
                onChange={handleInt(setEditQuantity)}
                className="p-2 rounded-md border border-gray-300"
                placeholder="Quantity"
              />

              <select
                name="fragranceFamily"
                value={editValues.fragranceFamily}
                onChange={handleEditChange}
                className="p-2 rounded-md border border-gray-300"
              >
                <option value="">Fragrance Family</option>
                <option value="Floral">Floral</option>
                <option value="Citrus">Citrus</option>
                <option value="Woody">Woody</option>
                <option value="Oriental">Oriental</option>
                <option value="Fresh">Fresh</option>
              </select>

              <select
                name="gender"
                value={editValues.gender}
                onChange={handleEditChange}
                className="p-2 rounded-md border border-gray-300"
              >
                <option value="">All</option>
                <option value="Women">Women</option>
                <option value="Men">Men</option>
              </select>

              <select
                name="occasion"
                value={editValues.occasion}
                onChange={handleEditChange}
                className="p-2 rounded-md border border-gray-300"
              >
                <option value="">Occasion</option>
                <option value="Daily">Daily</option>
                <option value="Office">Office</option>
                <option value="Date Night">Date Night</option>
                <option value="Party">Party</option>
                <option value="Special Event">Special Event</option>
              </select>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={closeEditModal}
                  className="bg-gray-300 px-4 py-2 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#1b1935] text-white px-4 py-2 rounded-lg"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}
