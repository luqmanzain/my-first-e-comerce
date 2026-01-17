import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductForm from '../components/ProductForm'; // Perhatikan '../' karena pindah folder
import ProductTable from '../components/ProductTable';

const AdminDashboard = () => {
    const [products, setProducts] = useState([]);

    const loadData = async () => {
        const res = await axios.get('http://localhost:3000/barang');
        setProducts(res.data);
    };

    useEffect(() => { loadData(); }, []);

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-4"><ProductForm refreshData={loadData} /></div>
                <div className="col-md-8"><ProductTable products={products} refreshData={loadData} /></div>
            </div>
        </div>
    );
};

export default AdminDashboard; // WAJIB ADA INI