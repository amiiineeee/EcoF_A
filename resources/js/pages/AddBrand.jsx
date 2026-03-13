import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { brandAPI } from '../api/api';

export default function AddBrand() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            await brandAPI.create({ name });
            alert('Brand created successfully!');
            navigate('/admin/brands');
        } catch (error) {
            console.error('Error creating brand:', error);
            alert('Failed to create brand');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/admin/brands')}
                    className="p-2 text-gray-600 hover:bg-gray-200 rounded-full transition"
                >
                    ← Back
                </button>
                <h2 className="text-3xl font-bold text-gray-800">Add New Brand</h2>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-md max-w-md mx-auto space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Brand Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g. Samsung"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
                >
                    {loading ? 'Creating...' : 'Create Brand'}
                </button>
            </form>
        </div>
    );
}
