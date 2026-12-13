import mongoose from 'mongoose';

// Menentukan apa saja yang ingin dijadikan sebuah database MongoDB

const siswaSchema = new mongoose.Schema(
    {
        nama: {
            type: String,
            required: [true, "nama tidak valid!"],
            trim: true
        },
        kelas: {
            type: String,
            required: [true, "Silahkan isi kelas anda!"],
            trim: true,
            uppercase: true,
            // Validasi format seperti: X RPL 1
            match: [/^(X|XI|XII|x|xi|xii)\s[A-Za-z]+\s\d+$/, "Format kelas tidak valid"]
        },
        sakit: {
            type: Number,
            default: 0,
            min: [0, "jumlah tidak boleh minus"],
        },
        izin: {
            type: Number,
            default: 0,
            min: [0, "jumlah tidak boleh minus"],
        },
        alfa: {
            type: Number,
            default: 0,
            min: [0, "jumlah tidak boleh minus"],
        },
    },
    {
        timestamps: true
    },
);

const siswa = mongoose.model("siswa", siswaSchema);
export default siswa;

