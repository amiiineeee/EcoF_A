import React from 'react';
import { useNavigate } from 'react-router-dom';
import { productAPI } from '../api/api';
import ProductForm from '../components/ProductForm';

export default function AddProduct() {
    const navigate = useNavigate();

    const handleSubmit = async (formData) => {
        try {
            await productAPI.create(formData);
            alert('Product created successfully!');
            navigate('/admin/products');
        } catch (error) {
            console.error('Error creating product:', error);
            alert('Failed to create product: ' + (error.response?.data?.message || 'Unknown error'));
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/admin/products')}
                    className="p-2 text-gray-600 hover:bg-gray-200 rounded-full transition"
                >
                    ← Back
                </button>
                <h2 className="text-3xl font-bold text-gray-800">Add New Product</h2>
            </div>
            <ProductForm onSubmit={handleSubmit} buttonText="Create Product" />
        </div>
    );
}
