import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../api/api';
import ProductForm from '../components/ProductForm';

export default function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            const response = await productAPI.getById(id);
            setProduct(response.data);
        } catch (error) {
            console.error('Error fetching product:', error);
            alert('Product not found');
            navigate('/admin/products');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (formData) => {
        try {
            await productAPI.update(id, formData);
            alert('Product updated successfully!');
            navigate('/admin/products');
        } catch (error) {
            console.error('Error updating product:', error);
            alert('Failed to update product');
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/admin/products')}
                    className="p-2 text-gray-600 hover:bg-gray-200 rounded-full transition"
                >
                    ← Back
                </button>
                <h2 className="text-3xl font-bold text-gray-800">Edit Product</h2>
            </div>
            {product && (
                <ProductForm
                    initialData={product}
                    onSubmit={handleSubmit}
                    buttonText="Update Product"
                />
            )}
        </div>
    );
}
