const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/productRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Gunakan routes
app.use('/', productRoutes);

app.listen(3000, () => console.log("Server rapi jalan di port 3000"));