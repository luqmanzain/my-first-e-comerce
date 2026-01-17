import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ProductDetail = ({ addToCart }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:3000/barang`).then(res => {
            const found = res.data.find(p => p.id === parseInt(id));
            setProduct(found);
        });
    }, [id]);

    if (!product) return <div className="text-center py-5">Memuat produk...</div>;

    return (
        <div className="container py-5">
            <button className="btn btn-sm btn-outline-secondary mb-4" onClick={() => navigate(-1)}>← Kembali</button>
            <div className="row">
                <div className="col-md-5 mb-4">
                    <img src={`http://localhost:3000/uploads/${product.foto}`} className="img-fluid rounded-4 shadow" alt={product.nama_produk} />
                </div>
                <div className="col-md-7">
                    <span className="badge bg-success mb-2">{product.kategori}</span>
                    <h2 className="fw-bold">{product.nama_produk}</h2>
                    <h3 className="text-danger fw-bold my-3">Rp {parseInt(product.harga).toLocaleString()}</h3>
                    <hr />
                    <h6 className="fw-bold">Deskripsi Produk:</h6>
                    <p className="text-muted" style={{whiteSpace: 'pre-line'}}>{product.deskripsi || 'Tidak ada deskripsi.'}</p>
                    <button className="btn btn-success btn-lg w-100 mt-4 fw-bold" onClick={() => addToCart(product)}>
                        Beli Sekarang
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;