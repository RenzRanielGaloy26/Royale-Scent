import Cart from "../models/cartModel.js";
import Product from "../models/productModel.js";

// ================================
// GET USER CART
// ================================
export const getCart = async (req, res) => {
  const { userId } = req.params;

  try {
    const cart = await Cart.findOne({ userId });

    if (!cart) return res.json({ items: [] });

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================================
// ADD ITEM / INCREASE QUANTITY
// ================================
export const addItemToCart = async (req, res) => {
  const { userId, productId, quantity } = req.body;

  try {
    const product = await Product.findById(productId);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({
        userId,
        items: [
          {
            productId,
            name: product.name,
            price: product.price,
            img: product.imageUrl,
            quantity,
          },
        ],
      });
    } else {
      const index = cart.items.findIndex(
        (i) => i.productId.toString() === productId
      );

      if (index !== -1) {
        cart.items[index].quantity += quantity; // add quantity like UI expects
      } else {
        cart.items.push({
          productId,
          name: product.name,
          price: product.price,
          img: product.imageUrl,
          quantity,
        });
      }
    }

    await cart.save();
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================================
// UPDATE QUANTITY (+ / -)
// UI MATCH: Your quantity buttons update directly.
// ================================
export const updateItemQuantity = async (req, res) => {
  const { userId, productId, quantity } = req.body;

  try {
    const cart = await Cart.findOne({ userId });
    if (!cart)
      return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find(
      (i) => i.productId.toString() === productId
    );

    if (!item)
      return res.status(404).json({ message: "Item not found" });

    // Prevent negative / zero quantities
    if (quantity <= 0) {
      cart.items = cart.items.filter(
        (i) => i.productId.toString() !== productId
      );
    } else {
      item.quantity = quantity;
    }

    await cart.save();
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================================
// REMOVE SINGLE ITEM
// UI MATCH: Your Remove button removes selected items.
// ================================
export const removeItemFromCart = async (req, res) => {
  const { userId, productId } = req.body;

  try {
    const cart = await Cart.findOne({ userId });
    if (!cart)
      return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter(
      (i) => i.productId.toString() !== productId
    );

    await cart.save();
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================================
// REMOVE MULTIPLE ITEMS (CHECKBOX)
// UI MATCH: “Select All” + “Remove Item” button
// ================================
export const removeItemsFromCart = async (req, res) => {
  const { userId, productIds } = req.body;

  try {
    const cart = await Cart.findOne({ userId });
    if (!cart)
      return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter(
      (i) => !productIds.includes(i.productId.toString())
    );

    await cart.save();
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
