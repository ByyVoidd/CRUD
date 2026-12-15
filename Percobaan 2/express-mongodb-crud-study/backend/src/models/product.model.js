import mongoose from "mongoose";

// Schema menentukan bentuk dokumen Product yang disimpan di MongoDB.
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Nama produk wajib diisi"],
      trim: true
    },
    price: {
      type: Number,
      required: [true, "Harga wajib diisi"],
      min: [0, "Harga tidak boleh negatif"]
    },
    stock: {
      type: Number,
      required: [true, "Stok wajib diisi"],
      min: [0, "Stok tidak boleh negatif"]
    }
  },
  { timestamps: true }
);

// Mongoose akan menggunakan collection products.
const Product = mongoose.model("Product", productSchema);

export default Product;
