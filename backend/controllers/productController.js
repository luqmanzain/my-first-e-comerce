const db = require('../config/db');

// --- LOGIKA PRODUK ---

exports.createProduct = async (req, res) => {
    try {
        const { nama_produk, harga, stok, deskripsi, kategori } = req.body;
        const foto = req.file ? req.file.filename : '';
        const query = 'INSERT INTO products (nama_produk, harga, stok, foto, deskripsi, kategori) VALUES (?, ?, ?, ?, ?, ?)';
        await db.query(query, [nama_produk, harga, stok, foto, deskripsi, kategori]);
        res.json({ pesan: "Berhasil!" });
    } catch (err) {
        console.error("SQL Error:", err.message);
        res.status(500).json({ error: err.message });
    }
};

exports.getAllProducts = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM products ORDER BY id DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        await db.query('DELETE FROM products WHERE id = ?', [req.params.id]);
        res.json({ pesan: "Terhapus!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// --- LOGIKA KERANJANG (CART) ---

exports.getCart = async (req, res) => {
    try {
        // Menggabungkan tabel cart dan products untuk mengambil info gambar & harga
        const query = `
            SELECT cart.id AS cart_id, products.id AS product_id, products.nama_produk, 
                   products.harga, products.foto, cart.qty 
            FROM cart 
            JOIN products ON cart.product_id = products.id
        `;
        const [rows] = await db.query(query);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.addToCartDB = async (req, res) => {
    const { product_id } = req.body;
    try {
        // Cek jika produk sudah ada di keranjang
        const [exist] = await db.query('SELECT * FROM cart WHERE product_id = ?', [product_id]);
        
        if (exist.length > 0) {
            await db.query('UPDATE cart SET qty = qty + 1 WHERE product_id = ?', [product_id]);
        } else {
            await db.query('INSERT INTO cart (product_id, qty) VALUES (?, 1)', [product_id]);
        }
        res.json({ pesan: "Berhasil disimpan ke keranjang database" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.removeFromCartDB = async (req, res) => {
    try {
        await db.query('DELETE FROM cart WHERE id = ?', [req.params.id]);
        res.json({ pesan: "Item keranjang dihapus" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};