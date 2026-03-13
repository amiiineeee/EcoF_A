import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI, reviewAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [product, setProduct] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);

    // Review form state
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submittingReview, setSubmittingReview] = useState(false);

    useEffect(() => {
        fetchProduct();
        fetchReviews();
    }, [id]);

    const fetchProduct = async () => {
        try {
            const response = await productAPI.getById(id);
            setProduct(response.data);
        } catch (error) {
            console.error('Error fetching product:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchReviews = async () => {
        try {
            const response = await reviewAPI.getByProduct(id);
            setReviews(response.data);
        } catch (error) {
            console.error('Error fetching reviews:', error);
        }
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login');
            return;
        }

        setSubmittingReview(true);
        try {
            await reviewAPI.create({
                product_id: id,
                rating,
                comment
            });
            setComment('');
            setRating(5);
            fetchReviews(); // Refresh reviews
            alert('Review submitted!');
        } catch (error) {
            console.error('Error submitting review:', error);
            alert('Failed to submit review');
        } finally {
            setSubmittingReview(false);
        }
    };

    const addToCart = () => {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItem = cart.find(item => item.product_id === parseInt(id));

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                product_id: parseInt(id),
                product,
                quantity
            });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        window.dispatchEvent(new Event('cartUpdated'));
        alert('Produit ajouté au panier !');
        navigate('/cart');
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500"></div>
            </div>
        );
    }

    if (!product) {
        return <div className="text-center py-16">Product not found</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-6">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-12">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-12">
                            {product.image ? (
                                <img src={product.image} alt={product.name} className="max-w-full h-auto" />
                            ) : (
                                <div className="text-9xl">📱</div>
                            )}
                        </div>

                        <div className="p-8">
                            <p className="text-sm text-gray-500 mb-2">{product.brand?.name}</p>
                            <h1 className="text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>

                            <div className="flex items-center gap-4 mb-6">
                                <p className="text-4xl font-bold text-blue-600">
                                    ${parseFloat(product.price).toFixed(2)}
                                </p>
                                <span className={`px-3 py-1 rounded-lg text-sm font-semibold ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                    }`}>
                                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
                                </span>
                            </div>

                            <p className="text-gray-700 mb-8 leading-relaxed">
                                {product.description || 'No description available.'}
                            </p>

                            {product.stock > 0 && (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <label className="font-semibold">Quantity:</label>
                                        <input
                                            type="number"
                                            min="1"
                                            max={product.stock}
                                            value={quantity}
                                            onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                                            className="w-20 px-3 py-2 border border-gray-300 rounded-lg"
                                        />
                                    </div>

                                    <button
                                        onClick={addToCart}
                                        className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold py-4 rounded-lg hover:shadow-xl transition-all duration-300"
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Reviews Section */}
                <div className="grid md:grid-cols-2 gap-12">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Customer Reviews</h2>
                        {reviews.length === 0 ? (
                            <p className="text-gray-500">No reviews yet. Be the first to review!</p>
                        ) : (
                            <div className="space-y-6">
                                {reviews.map((review) => (
                                    <div key={review.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="font-semibold text-gray-800">{review.user?.name}</span>
                                            <div className="flex text-yellow-500">
                                                {[...Array(5)].map((_, i) => (
                                                    <span key={i}>{i < review.rating ? '★' : '☆'}</span>
                                                ))}
                                            </div>
                                        </div>
                                        <p className="text-gray-600 italic">"{review.comment}"</p>
                                        <p className="text-xs text-gray-400 mt-2">
                                            {new Date(review.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Leave a Review</h2>
                        {user ? (
                            <form onSubmit={handleReviewSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Rating</label>
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => setRating(star)}
                                                className={`text-2xl ${star <= rating ? 'text-yellow-500' : 'text-gray-300'}`}
                                            >
                                                ★
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Comment</label>
                                    <textarea
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                        rows="4"
                                        placeholder="What did you think of this product?"
                                        required
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={submittingReview}
                                    className="w-full bg-gray-800 text-white font-bold py-3 rounded-lg hover:bg-gray-900 transition flex items-center justify-center gap-2"
                                >
                                    {submittingReview ? 'Submitting...' : 'Submit Review'}
                                </button>
                            </form>
                        ) : (
                            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 text-center">
                                <p className="text-blue-800 mb-4">You must be logged in to leave a review.</p>
                                <button
                                    onClick={() => navigate('/login')}
                                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                                >
                                    Log In
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
