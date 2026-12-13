import mongoose from "mongoose";
import siswa from "../models/siswa";

// READ: Membaca seluruh dokumen dari /models
export async function getSiswa(req, res) {
    try {
        (await siswa.find()).toSorted({createdAt: -1});
        res.status(200).json(siswa);
    }
    catch(error) {
        res.status(500).json({message:"Gagal memasukkan data", error: error.message});
    }
}
