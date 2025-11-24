import Product from "../models/productModel.js";  

// Add New Product
export const addProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.json({ message: "Product added successfully", product });
  } catch (error) {
    res.json({ error: error.message });
  }
};

// Get All Products
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.json({ error: error.message });
  }
};

// Get Product By ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.json({ message: "Product not found" });

    res.json(product);
  } catch (error) {
    res.json({ error: error.message });
  }
};

// Update Product
export const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }  // return updated version
    );

    if (!updatedProduct)
      return res.json({ message: "Product not found" });

    res.json({
      message: "Product updated successfully",
      updatedProduct,
    });
  } catch (error) {
    res.json({ error: error.message });
  }
};

// Delete Product
export const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct)
      return res.json({ message: "Product not found" });

    res.json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.json({ error: error.message });
  }
};
