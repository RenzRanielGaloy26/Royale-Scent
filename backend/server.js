// backend/server.js
import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/database.js';

import authRoutes from './routes/authRoutes.js'; // user fetch/update
import productRoutes from './routes/productRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import userRoutes from "./routes/userRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import path from 'path';
const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173", // your React app
    credentials: true,
  })
);

app.get('/', (req, res) => res.send('API IS RUNNING'));

// Routes
app.use('/api/auth', authRoutes);      // includes GET /user/:id and PUT /user/:id
app.use('/api/product', productRoutes);
app.use('/api/cart', cartRoutes);
app.use("/api/user", userRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/admin", adminRoutes);
app.use(express.static("public"));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Start Server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
