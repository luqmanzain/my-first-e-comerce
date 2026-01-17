import { useNavigate } from 'react-router-dom';

const Cart = ({ cart, setCart }) => {
    const navigate = useNavigate();

    // Hitung Total Harga secara otomatis
    const totalHarga = cart.reduce((sum, item) => sum + (parseInt(item.harga) * (item.qty || 1)), 0);

    // Fungsi Update Jumlah (Quantity)
    const updateQty = (index, delta) => {
        const newCart = [...cart];
        const newQty = (newCart[index].qty || 1) + delta;
        
        if (newQty > 0) {
            newCart[index].qty = newQty;
            setCart(newCart);
        }
    };

    // Fungsi Hapus Barang
    const removeItem = (index) => {
        if (window.confirm("Hapus barang ini dari keranjang?")) {
            const newCart = cart.filter((_, i) => i !== index);
            setCart(newCart);
        }
    };

    return (
        <div className="container py-5">
            <h4 className="fw-bold mb-4">🛒 Keranjang Belanja ({cart.length} barang)</h4>
            
            {cart.length === 0 ? (
                <div className="text-center py-5 shadow-sm bg-white rounded-4">
                    <p className="text-muted fs-5">Wah, keranjang belanjamu kosong!</p>
                    <button className="btn btn-success px-5 py-2 fw-bold rounded-pill" onClick={() => navigate('/')}>
                        Cari Barang Sekarang
                    </button>
                </div>
            ) : (
                <div className="row g-4">
                    {/* LIST BARANG */}
                    <div className="col-md-8">
                        {cart.map((item, index) => (
                            <div className="card mb-3 border-0 shadow-sm p-3 rounded-4" key={index}>
                                <div className="row align-items-center">
                                    <div className="col-3 col-md-2">
                                        <img 
                                            src={`http://localhost:3000/uploads/${item.foto}`} 
                                            alt={item.nama_produk} 
                                            className="img-fluid rounded-3"
                                            style={{ objectFit: 'cover', height: '80px' }}
                                        />
                                    </div>
                                    <div className="col-5 col-md-6">
                                        <h6 className="fw-bold mb-1">{item.nama_produk}</h6>
                                        <p className="text-danger fw-bold mb-0">Rp {parseInt(item.harga).toLocaleString()}</p>
                                    </div>
                                    <div className="col-4 col-md-4 text-end">
                                        <div className="d-flex align-items-center justify-content-end mb-2">
                                            <button className="btn btn-sm btn-light border" onClick={() => updateQty(index, -1)}>-</button>
                                            <span className="mx-3 fw-bold">{item.qty || 1}</span>
                                            <button className="btn btn-sm btn-light border" onClick={() => updateQty(index, 1)}>+</button>
                                        </div>
                                        <button className="btn btn-sm text-muted" onClick={() => removeItem(index)}>Hapus</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* RINGKASAN PEMBAYARAN */}
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm p-4 rounded-4 sticky-top" style={{ top: '100px' }}>
                            <h6 className="fw-bold mb-4">Ringkasan Belanja</h6>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Total Harga ({cart.length} barang)</span>
                                <span>Rp {totalHarga.toLocaleString()}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span className="text-muted">Biaya Pengiriman</span>
                                <span className="text-success fw-bold">Gratis</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between mb-4">
                                <span className="fw-bold fs-5">Total Tagihan</span>
                                <span className="fw-bold fs-5 text-danger">Rp {totalHarga.toLocaleString()}</span>
                            </div>
                            <button 
                                className="btn btn-success btn-lg w-100 fw-bold rounded-3 py-3" 
                                onClick={() => alert('Terima kasih! Pesanan Anda sedang diproses.')}
                            >
                                Checkout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;