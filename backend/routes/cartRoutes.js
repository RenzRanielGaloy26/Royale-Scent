import express from "express";
import {
  getCart,
  addItemToCart,
  updateItemQuantity,
  removeItemFromCart,
  removeItemsFromCart,
} from "../controllers/cartController.js";

const router = express.Router();

// =========================
// CART ROUTES
// =========================

// Get user's cart
router.get("/:userId", getCart);

// Add item to cart
router.post("/add", addItemToCart);

// Update item quantity (+ / -)
router.put("/update", updateItemQuantity);

// Remove single item
router.delete("/remove", removeItemFromCart);

// Remove multiple items (Select All / checkboxes)
router.post("/remove-multiple", removeItemsFromCart);

export default router;
