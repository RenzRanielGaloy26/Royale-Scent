import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", sales: 65000 },
  { month: "Feb", sales: 68000 },
  { month: "Mar", sales: 66000 },
  { month: "Apr", sales: 72000 },
  { month: "May", sales: 70000 },
  { month: "Jun", sales: 74000 },
  { month: "Jul", sales: 78000 },
  { month: "Aug", sales: 76000 },
  { month: "Sep", sales: 80000 },
  { month: "Oct", sales: 84000 },
  { month: "Nov", sales: 88000 },
];

export default function SalesChart() {
  return (
    <div className="mt-8 bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">
        Monthly Perfume Sales Report
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#1f233e"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
