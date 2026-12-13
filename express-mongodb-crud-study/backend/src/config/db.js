import mongoose from "mongoose";

export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri.startsWith("ISI_")) {
    throw new Error("MONGODB_URI belum diisi. Periksa file backend/.env");
  }

  await mongoose.connect(uri);
  console.log("MongoDB connected");
}
