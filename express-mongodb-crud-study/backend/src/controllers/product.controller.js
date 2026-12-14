import mongoose from "mongoose";
import Product from "../models/product.model.js";

// READ: mengambil seluruh dokumen produk.
export async function getProducts(req, res) {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil produk", error: error.message });
  }
}

// READ: mengambil satu dokumen berdasarkan MongoDB ObjectId.
export async function getProductById(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "ID produk tidak valid" });
    }

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Produk tidak ditemukan" });

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil produk", error: error.message });
  }
}

// CREATE: membuat dokumen baru.
export async function createProduct(req, res) {
  try {
    const { name, price, stock } = req.body;

    if (!name?.trim() || price === undefined || stock === undefined) {
      return res.status(400).json({ message: "name, price, dan stock wajib diisi" });
    }

    const product = await Product.create({ name, price, stock });
    res.status(201).json({ message: "Produk berhasil dibuat", data: product });
  } catch (error) {
    res.status(400).json({ message: "Gagal membuat produk", error: error.message });
  }
}

// UPDATE: memperbarui dokumen berdasarkan ID.
export async function updateProduct(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "ID produk tidak valid" });
    }

    const { name, price, stock } = req.body;
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { name, price, stock },
      { new: true, runValidators: true }
    );

    if (!product) return res.status(404).json({ message: "Produk tidak ditemukan" });
    res.status(200).json({ message: "Produk berhasil diperbarui", data: product });
  } catch (error) {
    res.status(400).json({ message: "Gagal memperbarui produk", error: error.message });
  }
}

// DELETE: menghapus dokumen berdasarkan ID.
export async function deleteProduct(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "ID produk tidak valid" });
    }

    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Produk tidak ditemukan" });

    res.status(200).json({ message: "Produk berhasil dihapus", data: product });
  } catch (error) {
    res.status(500).json({ message: "Gagal menghapus produk", error: error.message });
  }
}
