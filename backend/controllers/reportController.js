import User from "../models/userModel.js";
import Order from "../models/orderModel.js";
import Product from "../models/productModel.js";

export const getCombinedReports = async (req, res) => {
  try {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);

    // ========== USERS ==========
    const totalUsers = await User.countDocuments();
    const verifiedUsers = await User.countDocuments({ isVerified: true });
    const usersToday = await User.countDocuments({ createdAt: { $gte: startOfToday } });
    const usersThisMonth = await User.countDocuments({ createdAt: { $gte: startOfMonth } });
    const usersLastMonth = await User.countDocuments({
      createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth },
    });

    // ========== ORDERS ==========
    const totalOrders = await Order.countDocuments();
    const receivedOrders = await Order.countDocuments({ status: "received" });

    const revenueData = await Order.aggregate([
      { $match: { status: "received" } },
      { $group: { _id: null, totalRevenue: { $sum: "$totalAmount" } } },
    ]);
    const totalRevenue = revenueData[0]?.totalRevenue || 0;

    // BEST SELLERS
    const bestSellersAgg = await Order.aggregate([
      { $unwind: "$items" },
      { $group: { _id: "$items.productId", totalSold: { $sum: "$items.quantity" } } },
      { $sort: { totalSold: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },
      {
        $project: {
          _id: 1,
          totalSold: 1,
          name: "$product.name",
          price: "$product.price",
        },
      },
    ]);

    // ========== PRODUCTS ==========
    const totalProducts = await Product.countDocuments();

    const inventoryValueAgg = await Product.aggregate([
      { $project: { value: { $multiply: ["$quantity", "$price"] } } },
      { $group: { _id: null, totalValue: { $sum: "$value" } } },
    ]);
    const inventoryValue = inventoryValueAgg[0]?.totalValue || 0;

    res.json({
      users: {
        totalUsers,
        verifiedUsers,
        usersToday,
        usersThisMonth,
        usersLastMonth,
      },
      orders: {
        totalOrders,
        receivedOrders,
        totalRevenue,
        bestSellers: bestSellersAgg,
      },
      products: {
        totalProducts,
        inventoryValue,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch combined reports" });
  }
};
