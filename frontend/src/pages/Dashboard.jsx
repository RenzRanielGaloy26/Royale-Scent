import { useState, useEffect } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [userReports, setUserReports] = useState({
    totalVerifiedUsers: 0,
    verifiedUsersThisMonth: 0,
    verifiedUsersToday: 0,
  });

  const [orderReports, setOrderReports] = useState({
    totalOrders: 0,
    ordersThisMonth: 0,
    ordersToday: 0,
  });

  const [itemCounts, setItemCounts] = useState({
    totalItems: 0,
    totalPerfumes: 0,
  });

  const [bestItems, setBestItems] = useState([]);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const userRes = await axios.get("http://localhost:5000/api/admin/userReports");
        setUserReports(userRes.data || {});

        const orderRes = await axios.get("http://localhost:5000/api/admin/orderReports");
        setOrderReports(orderRes.data || {});

        const itemsRes = await axios.get("http://localhost:5000/api/admin/itemCounts");
        setItemCounts(itemsRes.data || {});

        const bestRes = await axios.get("http://localhost:5000/api/admin/bestItems");
        setBestItems(bestRes.data || []);
      } catch (err) {
        console.error("Error fetching reports:", err);
      }
    };

    fetchReports();
  }, []);

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <aside className="w-56 bg-[#1f233e] text-white p-6 h-screen fixed left-0 top-0">
        <h2 className="text-2xl font-semibold mb-6">
          <a href="/Dashboard" className="hover:text-gray-300">Dashboard</a>
        </h2>
        <ul className="space-y-4">
          <li><a href="/Customer-Management" className="hover:text-gray-300">Customer Management</a></li>
          <li><a href="/fragrance-inventory" className="hover:text-gray-300">Fragrance Inventory</a></li>
          <li><a href="/Order-Management" className="hover:text-gray-300">Order Management</a></li>
        </ul>
      </aside>

      {/* Main Content */}
      <div className="flex-1 ml-56 p-6">

        {/* Navbar */}
        <nav className="bg-[#1f233e] text-white h-[70px] px-8 flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold">Admin</h1>
          <div className="flex items-center">
            <div className="w-10 h-10 bg-white rounded-full mr-3"></div>
            <span className="text-sm">Admin123</span>
          </div>
        </nav>

        {/* Dashboard Title */}
        <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

        {/* User Reports */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-600 text-center">
            <h3 className="text-xl font-semibold text-gray-600">Total Verified Users</h3>
            <p className="text-4xl font-bold text-blue-700 mt-3">
              {userReports.totalVerifiedUsers ?? 0}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-600 text-center">
            <h3 className="text-xl font-semibold text-gray-600">Verified This Month</h3>
            <p className="text-4xl font-bold text-green-700 mt-3">
              {userReports.verifiedUsersThisMonth ?? 0}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-600 text-center">
            <h3 className="text-xl font-semibold text-gray-600">Verified Today</h3>
            <p className="text-4xl font-bold text-purple-700 mt-3">
              {userReports.verifiedUsersToday ?? 0}
            </p>
          </div>
        </div>

        {/* Order Reports */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-orange-600 text-center">
            <h3 className="text-xl font-semibold text-gray-600">Total Orders</h3>
            <p className="text-4xl font-bold text-orange-700 mt-3">
              {orderReports.totalOrders ?? 0}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-teal-600 text-center">
            <h3 className="text-xl font-semibold text-gray-600">Orders This Month</h3>
            <p className="text-4xl font-bold text-teal-700 mt-3">
              {orderReports.ordersThisMonth ?? 0}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-indigo-600 text-center">
            <h3 className="text-xl font-semibold text-gray-600">Orders Today</h3>
            <p className="text-4xl font-bold text-indigo-700 mt-3">
              {orderReports.ordersToday ?? 0}
            </p>
          </div>
        </div>

        {/* Item Counts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-yellow-600 text-center">
            <h3 className="text-xl font-semibold text-gray-600">Total Items</h3>
            <p className="text-4xl font-bold text-yellow-700 mt-3">
              {itemCounts.totalItems ?? 0}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-600 text-center">
            <h3 className="text-xl font-semibold text-gray-600">Total Perfumes</h3>
            <p className="text-4xl font-bold text-purple-700 mt-3">
              {itemCounts.totalPerfumes ?? 0}
            </p>
          </div>
        </div>

        {/* Best-Selling Items */}
        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-4">Top 4 Best-Selling Items</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestItems?.length > 0 ? (
              bestItems.map((item) => (
                <div key={item._id} className="bg-white p-6 rounded-xl shadow-md text-center">
                  <h3 className="text-xl font-semibold text-gray-600">
                    {item.name || "Unknown Product"}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {item.category || "N/A"}
                  </p>

                  <p className="text-lg font-bold text-teal-600 mt-2">
                    ₱{((item.totalSales ?? 0).toLocaleString())} — {item.quantitySold ?? 0} Sold
                  </p>
                </div>
              ))
            ) : (
              <p className="col-span-4 text-center text-gray-600">
                No best-selling products found.
              </p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
