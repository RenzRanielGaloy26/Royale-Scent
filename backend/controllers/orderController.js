import Order from "../models/orderModel.js";
import Product from "../models/productModel.js"

export const placeOrder = async (req, res) => {
  try {
    const { userId, items, totalAmount, shippingAddress } = req.body;
    const order = new Order({
      userId,
      items,
      totalAmount,
      shippingAddress,
    });

     for (let item of items) {
      const product = await Product.findById(item.productId);
      if (!product) continue;
      product.quantity = Math.max(0, product.quantity - item.quantity);
      await product.save();
    }

    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get orders by user
export const getOrdersByUser = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
