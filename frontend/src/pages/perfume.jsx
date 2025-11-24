import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Perfume() {
  const [perfumes, setPerfumes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/perfumes")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setPerfumes(data.perfumes);
      })
      .catch((err) => console.error(err));
  }, []);

  // Split array into chunks of size 4
  const chunkArray = (arr, size) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  };

  const rows = chunkArray(perfumes, 4);

  const renderPerfumeCard = (p) => (
    <div
      key={p._id}
      onClick={() => navigate(`/perfume/${p._id}`)}
      className="flex flex-col items-center cursor-pointer
                 transform transition-transform duration-200
                 hover:-translate-y-[10px] mb-8"
    >
      <div className="w-40 h-56 mb-4 flex items-center justify-center border rounded overflow-hidden">
        {p.photo ? (
          <img
            src={p.photo}
            alt={p.name}
            className="object-contain max-h-full max-w-full"
          />
        ) : (
          "No Image"
        )}
      </div>
      <h3 className="text-center text-sm font-semibold mb-2 max-w-[160px]">
        {p.name}
      </h3>
      <div className="flex flex-col items-center">
        <span className="text-lg font-bold">
          ₱{Number(p.price).toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </span>
        <span className="text-sm line-through text-gray-400">
          ₱{Number(p.originalPrice || p.price).toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </span>
        <span className="text-xs text-gray-500 mt-1">
          ({p.sold ?? 0}) Sold
        </span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white p-12 flex flex-col items-center">
      {rows.map((row, index) => (
        <div
          key={index}
          className={
            row.length === 4
              ? "grid grid-cols-4 gap-16 justify-items-center mb-8"
              : "flex gap-16 justify-center mb-8"
          }
        >
          {row.map(renderPerfumeCard)}
        </div>
      ))}
    </div>
  );
}

export default Perfume;
