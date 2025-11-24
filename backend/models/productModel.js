import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, default: "Perfume" }, 
    price: { type: Number, required: true },
    quantity: { type: Number, default: 0, required: true },
    imageUrl: { type: String, required: true },
    fragranceFamily: { type: String, default: "Floral" },
    gender: { type: String, enum: ["Women", "Men"], default: "Women" },
    occasion: { type: String, default: "Daily" },

    // Updated to match adminController.js
    quantitySold: { type: Number, default: 0 },  
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
