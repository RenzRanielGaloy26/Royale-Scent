import express from "express";
import { placeOrder, getOrdersByUser } from "../controllers/orderController.js";

const router = express.Router();

router.post("/place", placeOrder);
router.get("/:userId", getOrdersByUser);

export default router;
