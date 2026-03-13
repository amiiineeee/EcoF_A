import React, { useState, useEffect } from 'react';
import { productAPI, brandAPI } from '../api/api';
import ProductCard from '../components/ProductCard';

export default function Home() {
    const [products, setProducts] = useState([]);
    const [brands, setBrands] = useState([]);
    const [selectedBrand, setSelectedBrand] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, [selectedBrand]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const params = selectedBrand ? { brand_id: selectedBrand } : {};
            const [productsRes, brandsRes] = await Promise.all([
                productAPI.getAll(params),
                brandAPI.getAll()
            ]);
            setProducts(productsRes.data);
            setBrands(brandsRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white py-16">
                <div className="container mx-auto px-6">
                    <h1 className="text-5xl font-bold mb-4">Welcome to AmineStore</h1>
                    <p className="text-xl">Discover the latest smartphones at unbeatable prices</p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-8">
                <div className="mb-8">
                    <label className="block text-gray-700 font-semibold mb-2">Filter by Brand:</label>
                    <select
                        value={selectedBrand}
                        onChange={(e) => setSelectedBrand(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">All Brands</option>
                        {brands.map((brand) => (
                            <option key={brand.id} value={brand.id}>
                                {brand.name}
                            </option>
                        ))}
                    </select>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500"></div>
                    </div>
                ) : products.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <p className="text-xl text-gray-500">No products found</p>
                    </div>
                )}
            </div>
        </div>
    );
}
