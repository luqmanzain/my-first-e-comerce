import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import AdminDashboard from './pages/AdminDashboard';
import KatalogUser from './pages/KatalogUser';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import './App.css'; 

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  // Ambil data keranjang dari database saat aplikasi dimuat
  const loadCart = async () => {
    try {
      const res = await axios.get('http://localhost:3000/cart');
      setCart(res.data);
    } catch (err) { console.error("Gagal muat keranjang"); }
  };

  useEffect(() => { loadCart(); }, [location]);

  // Fungsi Tambah (Kirim ke Backend)
  const addToCart = async (product) => {
    try {
      await axios.post('http://localhost:3000/cart', { product_id: product.id });
      loadCart(); // Refresh data keranjang
      alert(`🛒 ${product.nama_produk} tersimpan di akunmu!`);
    } catch (err) { alert("Gagal simpan keranjang"); }
  };

  return (
    <div className="app-container">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm py-2">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">📦 MY-STORE</Link>
          <div className="ms-auto d-flex align-items-center">
            <Link className="nav-link text-white px-3" to="/">Katalog</Link>
            <div className="position-relative me-4 cursor-pointer" onClick={() => navigate('/cart')} style={{cursor:'pointer'}}>
              <span className="fs-4">🛒</span>
              {cart.length > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cart.reduce((total, item) => total + item.qty, 0)}
                </span>
              )}
            </div>
            <Link to="/admin"><button className="btn btn-outline-light btn-sm rounded-pill px-3">Admin</button></Link>
          </div>
        </div>
      </nav>

      <main className="min-vh-100">
        <Routes>
          <Route path="/" element={<KatalogUser addToCart={addToCart} />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/produk/:id" element={<ProductDetail addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} refreshCart={loadCart} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;