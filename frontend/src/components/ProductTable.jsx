import axios from 'axios';

const ProductTable = ({ products, refreshData }) => {
    
    const hapusBarang = async (id) => {
        if (confirm('Yakin ingin menghapus?')) {
            await axios.delete(`http://localhost:3000/hapus/${id}`);
            refreshData(); // Update data setelah hapus
        }
    };

    return (
        <div className="table-responsive">
            <table className="table table-hover align-middle">
                <thead className="table-light">
                    <tr>
                        <th>Foto</th>
                        <th>Nama</th>
                        <th>Harga</th>
                        <th>Stok</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((p) => (
                        <tr key={p.id}>
                            <td>
                                <img 
                                    src={p.foto ? `http://localhost:3000/uploads/${p.foto}` : 'https://via.placeholder.com/60'} 
                                    alt={p.nama_produk} 
                                    style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
                                />
                            </td>
                            <td><strong>{p.nama_produk}</strong></td>
                            <td>Rp {parseInt(p.harga).toLocaleString()}</td>
                            <td><span className="badge bg-info text-dark">{p.stok}</span></td>
                            <td>
                                <button onClick={() => hapusBarang(p.id)} className="btn btn-sm btn-outline-danger">
                                    Hapus
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProductTable;