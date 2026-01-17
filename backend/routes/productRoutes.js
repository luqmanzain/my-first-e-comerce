const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const multer = require('multer');

const storage = multer.diskStorage({
    destination: (req, file, cb) => { cb(null, 'uploads/'); },
    filename: (req, file, cb) => { cb(null, Date.now() + '-' + file.originalname); }
});
const upload = multer({ storage: storage });

// Rute Produk
router.get('/barang', productController.getAllProducts);
router.post('/tambah', upload.single('foto'), productController.createProduct);
router.delete('/hapus/:id', productController.deleteProduct);

// Rute Keranjang (Cart) - BARU
router.get('/cart', productController.getCart);
router.post('/cart', productController.addToCartDB);
router.delete('/cart/:id', productController.removeFromCartDB);

module.exports = router;