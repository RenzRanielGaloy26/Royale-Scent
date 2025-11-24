import express from "express";
import {
  getUser,
  updateUserProfile,
  addAddress,
  updateAddress,
  deleteAddress,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/:id", getUser);
router.put("/:id", updateUserProfile);
router.post("/:id/address", addAddress);
router.put("/:id/address/:addressId", updateAddress);
router.delete("/:id/address/:addressId", deleteAddress);

export default router;
