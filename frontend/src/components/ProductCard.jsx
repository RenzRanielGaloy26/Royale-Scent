import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product, isAdmin, onEdit, onDelete }) {
  const handleDeleteClick = () => {
    if (window.confirm("Delete this product?")) {
      onDelete(product._id);
    }
  };

  return (
    <div className="bg-white rounded-lg p-4 shadow-md transition-transform transform hover:translate-y-[-2px] hover:shadow-lg">
      {/* CLICK TO VIEW PRODUCT DETAILS */}
      <Link to={`/product/${product._id}`} className="block">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-56 object-contain bg-gray-100 rounded-md"
        />
        <div className="mt-3 text-sm font-medium">{product.name}</div>

        <div className="mt-2 flex justify-between items-center">
          <span className="font-semibold text-lg">
            ₱
            {product.price.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>

        <div className="mt-3 text-xs text-gray-500">
          <span className="block">({product.quantity}) in stock</span>
          <span className="italic">
            {product.fragranceFamily} • {product.gender} • {product.occasion}
          </span>
        </div>
      </Link>

      {/* ADMIN CONTROLS */}
      {isAdmin && (
        <div className="mt-4 flex gap-2">
          <button
            className="w-full py-2 text-sm font-semibold text-white bg-[#1b1935] rounded-md hover:bg-[#3a3554]"
            onClick={() => onEdit(product)}
          >
            Edit
          </button>
          <button
            className="w-full py-2 text-sm font-semibold text-white bg-red-500 rounded-md hover:bg-red-600"
            onClick={handleDeleteClick}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
