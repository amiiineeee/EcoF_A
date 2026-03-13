import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { brandAPI } from '../api/api';

export default function EditBrand() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchBrand();
    }, [id]);

    const fetchBrand = async () => {
        try {
            const response = await brandAPI.getById(id);
            setName(response.data.name);
        } catch (error) {
            console.error('Error fetching brand:', error);
            alert('Brand not found');
            navigate('/admin/brands');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setSaving(true);
            await brandAPI.update(id, { name });
            alert('Brand updated successfully!');
            navigate('/admin/brands');
        } catch (error) {
            console.error('Error updating brand:', error);
            alert('Failed to update brand');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/admin/brands')}
                    className="p-2 text-gray-600 hover:bg-gray-200 rounded-full transition"
                >
                    ← Back
                </button>
                <h2 className="text-3xl font-bold text-gray-800">Edit Brand</h2>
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
                    />
                </div>
                <button
                    type="submit"
                    disabled={saving}
                    className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
                >
                    {saving ? 'Saving...' : 'Update Brand'}
                </button>
            </form>
        </div>
    );
}
