// 1 membuat folder pkg.json
import express from 'express'; // import library express
import cors from 'cors'; // import library cors
import mongoose from 'mongoose'; //import library mongosee untuk mongodb
import Product from './models/product.model.js'; //Mengimpor model Produk untuk CRUD 

const app = express(); // menjalankan fungsi express di variabel app
app.use(cors()); // menggunakan cors untuk keamanan penghubung
app.use(express.json()); // middleware untuk dibaca menggunakan format json


app.get('/', (req, res) => {
    res.send('Hello from node API Server');
});

app.post('/api/products', async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch(error) {
        res.status(400).json({message: error.message});
    }
});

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
