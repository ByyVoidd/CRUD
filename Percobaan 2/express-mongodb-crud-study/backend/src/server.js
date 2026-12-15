import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import productRoutes from "./routes/product.routes.js";

const app = express();

// Middleware: mengizinkan frontend lokal mengakses API dan membaca JSON body.
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Endpoint pemeriksaan sederhana.
app.get("/", (req, res) => {
  res.json({ message: "Product API is running" });
});

// Semua route produk diawali /api/products.
app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 5000;

try {
  await connectDB();
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
} catch (error) {
  console.error("Server gagal dijalankan:", error.message);
  process.exit(1);
}
