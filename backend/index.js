// 1 membuat folder pkg.json
import express from 'express'; // import library express
import cors from 'cors'; // import library cors
import mongoose from 'mongoose'; //import library mongosee untuk mongodb

const app = express(); // menjalankan fungsi express di variabel app
app.use(cors()); // menggunakan cors untuk keamanan penghubung
app.use(express.json()); // middleware untuk dibaca menggunakan format json

app.get('/', (req, res) => {
    res.send('Hello from node API Server');
});

app.listen(5000, () => {
    console.log('server up and running');
}); // mengakses backend di port 5000

mongoose.connect("mongodb+srv://ByVoidd:oDGd7WdQzUkCcgdS@backend.xpco2ze.mongodb.net/")

