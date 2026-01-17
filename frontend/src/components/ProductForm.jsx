import { useState, useRef } from 'react';
import axios from 'axios';

const ProductForm = ({ refreshData }) => {
    const [nama, setNama] = useState('');
    const [harga, setHarga] = useState('');
    const [stok, setStok] = useState('');
    const [deskripsi, setDeskripsi] = useState('');
    const [kategori, setKategori] = useState('Umum');
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null); // State untuk preview gambar
    const fileInputRef = useRef(null); // Ref untuk reset input file

    // Fungsi handle gambar
    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        setFile(selectedFile);
        if (selectedFile) {
            setPreview(URL.createObjectURL(selectedFile)); // Buat URL sementara untuk gambar
        }
    };

    const simpanBarang = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('nama_produk', nama);
        formData.append('harga', harga);
        formData.append('stok', stok);
        formData.append('deskripsi', deskripsi);
        formData.append('kategori', kategori);
        formData.append('foto', file);

        try {
            const response = await axios.post('http://localhost:3000/tambah', formData);
            alert("Berhasil! Produk masuk ke marketplace.");
            
            // RESET FORM SEMPURNA
            setNama(''); 
            setHarga(''); 
            setStok(''); 
            setDeskripsi(''); 
            setKategori('Umum');
            setFile(null);
            setPreview(null);
            if (fileInputRef.current) fileInputRef.current.value = ""; // Reset input file secara fisik
            
            refreshData(); // Refresh tabel di AdminDashboard
        } catch (error) {
            console.error("Error simpan:", error.response?.data || error.message);
            alert("Gagal simpan barang. Cek koneksi backend!");
        }
    };

    return (
        <div className="card p-4 shadow-sm border-0 rounded-4">
            <h5 className="fw-bold mb-4">Upload Produk Baru</h5>
            <form onSubmit={simpanBarang}>
                <div className="mb-3">
                    <label className="form-label small fw-bold">Detail Barang</label>
                    <input type="text" className="form-control mb-2 py-2" placeholder="Nama Produk (Contoh: Kaos Polos Hitam)" value={nama} onChange={(e) => setNama(e.target.value)} required />
                    <div className="row g-2">
                        <div className="col-md-6">
                            <input type="number" className="form-control mb-2" placeholder="Harga (Rp)" value={harga} onChange={(e) => setHarga(e.target.value)} required />
                        </div>
                        <div className="col-md-6">
                            <input type="number" className="form-control mb-2" placeholder="Stok" value={stok} onChange={(e) => setStok(e.target.value)} required />
                        </div>
                    </div>
                    <select className="form-select mb-2" value={kategori} onChange={(e) => setKategori(e.target.value)}>
                        <option value="Umum">Pilih Kategori</option>
                        <option value="Elektronik">Elektronik</option>
                        <option value="Pakaian">Pakaian</option>
                        <option value="Makanan">Makanan</option>
                        <option value="Hobi">Hobi</option>
                    </select>
                    <textarea className="form-control mb-2" placeholder="Tuliskan deskripsi lengkap produk..." value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} rows="3"></textarea>
                </div>

                <div className="mb-3">
                    <label className="form-label small fw-bold">Foto Produk</label>
                    <input 
                        type="file" 
                        className="form-control mb-2" 
                        ref={fileInputRef}
                        onChange={handleFileChange} 
                        accept="image/*"
                    />
                    
                    {/* PREVIEW GAMBAR SEBELUM UPLOAD */}
                    {preview && (
                        <div className="mt-2 text-center border rounded p-2 bg-light">
                            <img src={preview} alt="Preview" style={{ maxHeight: '150px', maxWidth: '100%' }} />
                            <p className="small text-muted mb-0 mt-1">Preview Foto</p>
                        </div>
                    )}
                </div>

                <button type="submit" className="btn btn-success w-100 fw-bold py-2 shadow-sm">
                    Simpan ke Marketplace
                </button>
            </form>
        </div>
    );
};

export default ProductForm;