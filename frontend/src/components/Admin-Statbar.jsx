import React from "react";

export default function AdminStatsCard({ title, value, change }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
      <h1 className="text-4xl font-bold mt-2">{value}</h1>
      <p className="inline-block bg-green-100 text-green-700 px-2 py-1 rounded-md text-xs mt-3">
        {change}
      </p>
    </div>
  );
}
