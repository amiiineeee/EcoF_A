import React, { useState, useEffect } from 'react';
import { brandAPI } from '../api/api';
import { Link } from 'react-router-dom';

export default function ManageBrands() {
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBrands();
    }, []);

    const fetchBrands = async () => {
        try {
            setLoading(true);
            const response = await brandAPI.getAll();
            setBrands(response.data);
        } catch (error) {
            console.error('Error fetching brands:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this brand? This might affect products associated with it.')) return;
        try {
            await brandAPI.delete(id);
            setBrands(brands.filter(b => b.id !== id));
        } catch (error) {
            alert('Failed to delete brand');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-gray-800">Brands Management</h2>
                <Link
                    to="/admin/brands/add"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow"
                >
                    + Add New Brand
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                {loading ? (
                    <div className="p-8 flex justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-blue-500"></div>
                    </div>
                ) : (
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-gray-700">ID</th>
                                <th className="px-6 py-4 font-semibold text-gray-700">Brand Name</th>
                                <th className="px-6 py-4 font-semibold text-gray-700">Slug</th>
                                <th className="px-6 py-4 font-semibold text-gray-700 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {brands.map((brand) => (
                                <tr key={brand.id} className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-4 text-gray-600">{brand.id}</td>
                                    <td className="px-6 py-4 font-medium text-gray-800">{brand.name}</td>
                                    <td className="px-6 py-4 text-gray-500">{brand.slug}</td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        <Link
                                            to={`/admin/brands/edit/${brand.id}`}
                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(brand.id)}
                                            className="text-red-600 hover:text-red-800 font-medium"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
