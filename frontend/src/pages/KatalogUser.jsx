import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const KatalogUser = ({ addToCart }) => {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('Semua');
    const navigate = useNavigate();

    const loadProducts = async () => {
        const res = await axios.get('http://localhost:3000/barang');
        setProducts(res.data);
    };

    useEffect(() => { loadProducts(); }, []);

    const filtered = products.filter((p) => {
        const matchSearch = p.nama_produk.toLowerCase().includes(search.toLowerCase());
        const matchCategory = category === 'Semua' || p.kategori === category;
        return matchSearch && matchCategory;
    });

    return (
        <div className="container py-4">
            <input 
                type="text" className="form-control mb-4 shadow-sm rounded-pill py-2 px-4" 
                placeholder="Cari barang..." onChange={(e) => setSearch(e.target.value)} 
            />
            
            <div className="d-flex gap-2 mb-4 overflow-auto pb-2">
                {['Semua', 'Elektronik', 'Pakaian', 'Makanan', 'Hobi'].map((kat) => (
                    <button 
                        key={kat} onClick={() => setCategory(kat)}
                        className={`btn btn-sm rounded-pill px-4 ${category === kat ? 'btn-success' : 'btn-light border'}`}
                    >
                        {kat}
                    </button>
                ))}
            </div>

            <div className="row g-3">
                {filtered.map((p) => (
                    <div className="col-6 col-md-3 col-lg-2" key={p.id}>
                        <div className="card h-100 border-0 shadow-sm product-card-universal" onClick={() => navigate(`/produk/${p.id}`)} style={{cursor: 'pointer'}}>
                            <img 
                                src={p.foto ? `http://localhost:3000/uploads/${p.foto}` : 'https://via.placeholder.com/200'} 
                                className="card-img-top" style={{ height: '150px', objectFit: 'cover' }} alt={p.nama_produk}
                            />
                            <div className="card-body p-2 d-flex flex-column">
                                <p className="small text-truncate mb-1">{p.nama_produk}</p>
                                <h6 className="fw-bold text-danger">Rp {parseInt(p.harga).toLocaleString()}</h6>
                                <button 
                                    className="btn btn-success btn-sm w-100 mt-auto fw-bold"
                                    onClick={(e) => { e.stopPropagation(); addToCart(p); }}
                                >
                                    + Keranjang
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default KatalogUser;