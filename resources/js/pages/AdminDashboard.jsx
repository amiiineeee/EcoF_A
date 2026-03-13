import React, { useState, useEffect } from 'react';
import { productAPI, brandAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
    const { user, isAdmin } = useAuth();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [brands, setBrands] = useState([]);
    const [activeTab, setActiveTab] = useState('products');

    useEffect(() => {
        if (!user || !isAdmin()) {
            navigate('/');
            return;
        }
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [productsRes, brandsRes] = await Promise.all([
                productAPI.getAll(),
                brandAPI.getAll()
            ]);
            setProducts(productsRes.data);
            setBrands(brandsRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const deleteProduct = async (id) => {
        if (!confirm('Are you sure?')) return;
        try {
            await productAPI.delete(id);
            fetchData();
        } catch (error) {
            alert('Error deleting product');
        }
    };

    const deleteBrand = async (id) => {
        if (!confirm('Are you sure?')) return;
        try {
            await brandAPI.delete(id);
            fetchData();
        } catch (error) {
            alert('Error deleting brand');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

                <div className="bg-white rounded-xl shadow-md mb-6">
                    <div className="flex border-b">
                        <button
                            onClick={() => setActiveTab('products')}
                            className={`px-6 py-4 font-semibold transition ${activeTab === 'products'
                                    ? 'text-blue-600 border-b-2 border-blue-600'
                                    : 'text-gray-600 hover:text-gray-800'
                                }`}
                        >
                            Products
                        </button>
                        <button
                            onClick={() => setActiveTab('brands')}
                            className={`px-6 py-4 font-semibold transition ${activeTab === 'brands'
                                    ? 'text-blue-600 border-b-2 border-blue-600'
                                    : 'text-gray-600 hover:text-gray-800'
                                }`}
                        >
                            Brands
                        </button>
                    </div>

                    <div className="p-6">
                        {activeTab === 'products' ? (
                            <div>
                                <h2 className="text-2xl font-bold mb-4">Products</h2>
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b">
                                                <th className="text-left py-3 px-4">ID</th>
                                                <th className="text-left py-3 px-4">Name</th>
                                                <th className="text-left py-3 px-4">Brand</th>
                                                <th className="text-left py-3 px-4">Price</th>
                                                <th className="text-left py-3 px-4">Stock</th>
                                                <th className="text-left py-3 px-4">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {products.map((product) => (
                                                <tr key={product.id} className="border-b hover:bg-gray-50">
                                                    <td className="py-3 px-4">{product.id}</td>
                                                    <td className="py-3 px-4">{product.name}</td>
                                                    <td className="py-3 px-4">{product.brand?.name}</td>
                                                    <td className="py-3 px-4">${product.price}</td>
                                                    <td className="py-3 px-4">{product.stock}</td>
                                                    <td className="py-3 px-4">
                                                        <button
                                                            onClick={() => deleteProduct(product.id)}
                                                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                                                        >
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <h2 className="text-2xl font-bold mb-4">Brands</h2>
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b">
                                                <th className="text-left py-3 px-4">ID</th>
                                                <th className="text-left py-3 px-4">Name</th>
                                                <th className="text-left py-3 px-4">Slug</th>
                                                <th className="text-left py-3 px-4">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {brands.map((brand) => (
                                                <tr key={brand.id} className="border-b hover:bg-gray-50">
                                                    <td className="py-3 px-4">{brand.id}</td>
                                                    <td className="py-3 px-4">{brand.name}</td>
                                                    <td className="py-3 px-4">{brand.slug}</td>
                                                    <td className="py-3 px-4">
                                                        <button
                                                            onClick={() => deleteBrand(brand.id)}
                                                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                                                        >
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
