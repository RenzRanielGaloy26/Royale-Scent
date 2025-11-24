import User from "../models/userModel.js";

// GET USER
export const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE PROFILE
export const updateUserProfile = async (req, res) => {
  try {
    const { name, email, phone, gender, image } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, gender, image },
      { new: true }
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD ADDRESS
export const addAddress = async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    const user = await User.findById(req.params.id);
    user.addresses.push({ name, phone, address });
    await user.save();
    res.json(user.addresses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE ADDRESS
export const updateAddress = async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    const user = await User.findById(req.params.id);
    const addr = user.addresses.id(req.params.addressId);
    if (!addr) return res.status(404).json({ message: "Address not found" });
    addr.name = name;
    addr.phone = phone;
    addr.address = address;
    await user.save();
    res.json(user.addresses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE ADDRESS
export const deleteAddress = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    user.addresses.id(req.params.addressId).remove();
    await user.save();
    res.json(user.addresses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
