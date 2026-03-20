import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/connection.js';
import productRoutes from './routes/productRoutes.js';

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// DB Connection
connectDB();

// Routes
app.use('/api/products', productRoutes);

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});