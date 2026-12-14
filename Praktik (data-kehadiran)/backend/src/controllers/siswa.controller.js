import mongoose from "mongoose";
import siswa from "../models/siswa";

// READ: Membaca seluruh dokumen dari /models
export const getAllSiswa = async(req, res) => {
    try {
        const datasiswa = await siswa.find();
        res.status(200).json(datasiswa);
    }
    catch(error) {
        res.status(500).json({message:"Gagal memasukkan data", error: error.message});
    };
};

// READ: mengambil satu dota dari MongoDB
export const getSiswaById = async(req, res) => {
    try {
        const siswa = await siswa.findById(req.params.id);
        if (!siswa) {
            return res.status(404).json({message: "Data tidak ditemukan."})
        }
        res.status(200).json(siswa);
    }
    catch(error) {
        res.status(500).json({message:"Gagal memasukkan data", error: error.message});
    };
};

// CREATE: membuat satu data baru ke MongoDB
export const createSiswa = async(req, res) => {
    try {
        const siswaBaru = await siswa.create(req.body);
        res.status(201).json(siswaBaru);
    }
    catch(error) {
        res.status(400).json({message:"Gagal memasukkan data", error: error.message});
    };
};

// EDIT: mengedit satu data ke MongoDB
export const updateSiswa = async(req, res) => {
    try {
        const siswaEdit = await siswa.findByIdAndUpdate(req.params.id, req.body, 
        { new: true, runValidator: true});

        if(!siswaEdit) {
            return res.status(404).json({ message: "Data tidak ditemukan." });
        }
        res.status(201).json(siswaEdit);
    }
    catch(error) {
        res.status(400).json({message:"Gagal memasukkan data", error: error.message});
    };
};
// DELETE: menghapus satu data ke MongoDB
export const deleteSiswa = async(req, res) => {
    try {
        const siswaHapus = await siswa.findByIdAndDelete(req.params.id);

        if(!siswaHapus) {
            return res.status(404).json({ message: "Data tidak ditemukan." });
        }
        res.status(200).json(siswaEdit);
    }
    catch(error) {
        res.status(400).json({message:"Gagal memasukkan data", error: error.message});
    };
};