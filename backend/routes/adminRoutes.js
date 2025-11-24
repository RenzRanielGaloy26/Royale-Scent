import express from 'express';
import {
  userReports,
  orderReports,
  bestItems,
  itemCounts
} from '../controllers/adminController.js';

const router = express.Router();

// Admin Routes for fetching reports
router.get('/userReports', userReports); // Fetch user reports
router.get('/orderReports', orderReports); // Fetch order reports
router.get('/bestItems', bestItems); // Fetch best-selling items (top 4)
router.get('/itemCounts', itemCounts); // Fetch total items and total perfumes

export default router;
