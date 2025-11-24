import User from "../models/userModel.js";
import Order from "../models/orderModel.js";
import Product from "../models/productModel.js";

// ================= User Reports =================
export const userReports = async (req, res) => {
  try {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const totalVerifiedUsers = await User.countDocuments({ isVerified: true });
    const verifiedUsersThisMonth = await User.countDocuments({ isVerified: true, createdAt: { $gte: startOfMonth } });
    const verifiedUsersToday = await User.countDocuments({ isVerified: true, createdAt: { $gte: startOfToday } });

    res.json({ totalVerifiedUsers, verifiedUsersThisMonth, verifiedUsersToday });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// ================= Order Reports =================
export const orderReports = async (req, res) => {
  try {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const totalOrders = await Order.countDocuments();
    const ordersThisMonth = await Order.countDocuments({ createdAt: { $gte: startOfMonth } });
    const ordersToday = await Order.countDocuments({ createdAt: { $gte: startOfToday } });

    res.json({ totalOrders, ordersThisMonth, ordersToday });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// ================= Best-Selling Items =================
export const bestItems = async (req, res) => {
  try {
    const items = await Product.aggregate([
      {
        $project: {
          name: 1,
          category: 1,
          quantitySold: 1,
          totalSales: { $multiply: ["$price", "$quantitySold"] },
        },
      },
      { $sort: { quantitySold: -1 } },
      { $limit: 4 },
    ]);
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// ================= Item Counts =================
export const itemCounts = async (req, res) => {
  try {
    const totalItems = await Product.countDocuments();
    const totalPerfumes = await Product.countDocuments({ category: "Perfume" });
    res.json({ totalItems, totalPerfumes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};
