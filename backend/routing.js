// 1 membuat folder pkg.json
import express from 'express'; // import library express
import cors from 'cors'; // import library cors
import mongoose from 'mongoose'; //import library mongosee untuk mongodb
import Product from './models/product.model.js'; //Mengimpor model Produk untuk CRUD 

const app = express(); // menjalankan fungsi express di variabel app
app.use(cors()); // menggunakan cors untuk keamanan penghubung
app.use(express.json()); // middleware untuk dibaca menggunakan format json
app.use(express.urlencoded({extended: false}));

// TEST API (TERHUBUNGNYA BACKEND KE DATABASE MONGODB)
app.get('/', (req, res) => {
    res.send('Hello from node API Server');
});

// MELIHAT SEMUA PRODUK DI DATABASE (GET = http://localhost:5000/api/products/)
app.get('/api/products', async (req, res) => {
    try {
        const product = await Product.find({});
        res.status(201).json(product);
    }
    catch(error) {
        res.status(400).json({message: error.message});
    }
});

// MELIHAT SEBUAH PRODUK SPESIFIK DI DATABASE (GET = http://localhost:5000/api/products/6b1a4b99f9b02d529fead890(contoh saja))
app.get('/api/product/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const product = await Product.findById(id);
        res.status(201).json(product);
    }
    catch(error) {
        res.status(400).json({message: error.message});
    }
});

// MENYIMPAN SEBUAH DATABASE BARU (POST = http://localhost:5000/api/products/)
app.post('/api/products', async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } 
    catch(error) {
        res.status(400).json({message: error.message});
    }
});

// MENGEDIT SUATU DATA DARI SEBUAH DATABASE
app.put('/api/product/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const product = await Product.findByIdAndUpdate(id, req.body);
        
        if (!product) {
            return res.status(400).json({message: "Product not found"});
        }
        const UpdatedProduct = await Product.findById(id);
        res.status(201).json(UpdatedProduct);
    }
    catch(error) {
        res.status(400).json({message: error.message});
    }
});

// MENGHAPUS SUATU DATA DARI SEBUAH DATABASE
app.delete('/api/product/:id', async (req, res) => {
    try{
        const {id} = req.params;
        const product = await Product.findByIdAndDelete(id, req.body);

        if (!product) {
            return res.status(400).json({message: "Product not found"});
        }
        res.status(201).json({message: "The product deleted successfully"}); 
    }
    catch(error) {
        res.status(400).json({message: error.message});
    }
});

// MEMASTIKAN DATABASE PADA BACKEND DAPAT DIAKSES MENGGUNAKAN MONGOOSE & SERVER LOKAL DAPAT DIJALANKAN DENGAN NODEMON
mongoose.connect("mongodb+srv://admin1:MybfeYMrq0M8Y4vo@backend.xpco2ze.mongodb.net/Node-API?retryWrites=true&w=majority")
.then(() => {
    console.log("Connected to database");
    app.listen(5000, () => {
    console.log('server up and running');
}); // mengakses backend di port 5000
})
.catch(() => {
    console.log("Connection failed");
})
