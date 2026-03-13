import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../api/api';

export default function Cart() {
    const [cart, setCart] = useState([]);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        loadCart();
        window.addEventListener('cartUpdated', loadCart);
        window.addEventListener('storage', loadCart);
        return () => {
            window.removeEventListener('cartUpdated', loadCart);
            window.removeEventListener('storage', loadCart);
        };
    }, []);

    const loadCart = () => {
        try {
            const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
            console.log('Cart loaded:', savedCart);
            setCart(savedCart);
        } catch (error) {
            console.error('Error parsing cart:', error);
            setCart([]);
        }
    };

    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) return;

        const updatedCart = cart.map(item =>
            item.product_id === productId ? { ...item, quantity: newQuantity } : item
        );
        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
    };

    const removeItem = (productId) => {
        const updatedCart = cart.filter(item => item.product_id !== productId);
        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
    };

    const calculateTotal = () => {
        return cart.reduce((sum, item) => {
            const price = item.product?.price || 0;
            return sum + (price * item.quantity);
        }, 0);
    };

    const handleCheckout = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        navigate('/checkout');
    };

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center bg-white p-12 rounded-3xl shadow-xl max-w-lg mx-6">
                    <div className="text-6xl mb-6">🛒</div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Votre panier est vide</h2>
                    <p className="text-gray-500 mb-8">On dirait que vous n'avez pas encore ajouté de produits. Découvrez nos offres !</p>
                    <button
                        onClick={() => navigate('/')}
                        className="px-8 py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-xl hover:shadow-lg transition transform hover:-translate-y-1"
                    >
                        Continuer mes achats
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl font-bold text-gray-800 mb-8">Mon Panier</h1>

                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        {cart.map((item) => (
                            <div key={item.product_id} className="bg-white rounded-xl shadow-md p-6 flex items-center gap-6">
                                <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                                    {item.product?.image ? (
                                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-4xl">📱</span>
                                    )}
                                </div>

                                <div className="flex-1">
                                    <h3 className="text-xl font-semibold text-gray-800">{item.product?.name || 'Produit inconnu'}</h3>
                                    <p className="text-gray-500">{item.product?.brand?.name}</p>
                                    <p className="text-2xl font-bold text-blue-600 mt-2">
                                        {item.product?.price ? `${parseFloat(item.product.price).toFixed(2)} $` : '0.00 $'}
                                    </p>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex items-center border rounded-lg overflow-hidden">
                                        <button
                                            onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                                            className="px-3 py-1 bg-gray-50 hover:bg-gray-100"
                                        >-</button>
                                        <span className="px-4 py-1 bg-white border-x font-semibold">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                                            className="px-3 py-1 bg-gray-50 hover:bg-gray-100"
                                        >+</button>
                                    </div>
                                    <button
                                        onClick={() => removeItem(item.product_id)}
                                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                                        title="Supprimer"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Récapitulatif</h2>

                            <div className="space-y-4 mb-6">
                                {cart.map((item) => (
                                    <div key={item.product_id} className="flex justify-between text-gray-600 text-sm">
                                        <span>{item.product?.name} x{item.quantity}</span>
                                        <span className="font-semibold">${((item.product?.price || 0) * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t pt-4 mb-8">
                                <div className="flex justify-between text-2xl font-bold text-gray-800">
                                    <span>Total</span>
                                    <span className="text-blue-600">{calculateTotal().toFixed(2)} $</span>
                                </div>
                            </div>

                            <button
                                onClick={handleCheckout}
                                className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold py-4 rounded-xl hover:shadow-xl transition transform hover:-translate-y-1"
                            >
                                Passer à la caisse
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
