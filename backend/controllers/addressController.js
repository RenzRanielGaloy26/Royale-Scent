import Address from "../models/addressModel.js";

// =========================
// GET ALL ADDRESSES FOR USER
// =========================
export const getAddresses = async (req, res) => {
  const { userId } = req.params;
  try {
    const addresses = await Address.find({ userId }).sort({ isDefault: -1, createdAt: -1 });
    res.json(addresses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =========================
// ADD NEW ADDRESS
// =========================
export const addAddress = async (req, res) => {
  const { userId, recipientName, phone, street, city, province, zip, isDefault } = req.body;
  try {
    if (isDefault) {
      await Address.updateMany({ userId }, { isDefault: false });
    }
    const address = new Address({ userId, recipientName, phone, street, city, province, zip, isDefault });
    await address.save();
    res.json({ msg: "Address added", address });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =========================
// UPDATE ADDRESS
// =========================
export const updateAddress = async (req, res) => {
  const { id } = req.params;
  const { recipientName, phone, street, city, province, zip, isDefault } = req.body;

  try {
    if (isDefault) {
      const address = await Address.findById(id);
      if (address) await Address.updateMany({ userId: address.userId }, { isDefault: false });
    }

    const updated = await Address.findByIdAndUpdate(
      id,
      { recipientName, phone, street, city, province, zip, isDefault },
      { new: true }
    );

    res.json({ msg: "Address updated", address: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =========================
// DELETE ADDRESS
// =========================
export const deleteAddress = async (req, res) => {
  const { id } = req.params;
  try {
    await Address.findByIdAndDelete(id);
    res.json({ msg: "Address deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
