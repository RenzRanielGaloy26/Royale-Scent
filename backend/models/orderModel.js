import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  perfumeVariant: { type: String },
  name: { type: String, required: true },
});

const orderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [orderItemSchema],
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["ordered", "packed", "delivery", "received"],
      default: "ordered",
    },
    shippingAddress: { type: String, required: true },
    timeline: {
      orderedAt: { type: Date, default: Date.now },
      packedAt: { type: Date },
      deliveryAt: { type: Date },
      receivedAt: { type: Date },
    },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
