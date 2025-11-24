import React from "react";

export default function AdminSidebar() {
  return (
    <aside className="w-56 bg-[#1f233e] text-white p-6 h-screen fixed left-0 top-0">
      <h2 className="text-2xl font-semibold mb-6">
        <a href="/Dashboard" className="hover:text-gray-300">Dashboard</a>
      </h2>

      <ul className="space-y-4">
        <li>
          <a href="/Customer-Management" className="hover:text-gray-300">
            Customer Management
          </a>
        </li>

        <li>
          <a href="/fragrance-inventory" className="hover:text-gray-300">
            Fragrance Inventory
          </a>
        </li>

        <li>
          <a href="/Order-Management" className="hover:text-gray-300">
            Order Management
          </a>
        </li>
      </ul>
    </aside>
  );
}
