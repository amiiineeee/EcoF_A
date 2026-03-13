import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { orderAPI, paymentAPI } from '../api/api';

export default function Checkout() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(false);

    const [step, setStep] = useState(1); // 1: Shipping, 2: Payment

    const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' or 'cash'

    const [shippingData, setShippingData] = useState({
        address: '',
        phone: user?.phone || '',
        city: '',
        zip: ''
    });

    const [paymentData, setPaymentData] = useState({
        cardNumber: '',
        expiry: '',
        cvv: '',
        cardName: user?.name || ''
    });

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
        if (savedCart.length === 0) {
            navigate('/cart');
            return;
        }
        setCart(savedCart);
    }, []);

    const calculateTotal = () => {
        return cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    };

    const handleShippingSubmit = (e) => {
        e.preventDefault();
        setStep(2);
    };

    const handlePaymentSubmit = async (e) => {
        e.preventDefault();

        if (paymentMethod === 'card') {
            // Validation: Card Number (16 digits)
            const cardNumbersOnly = paymentData.cardNumber.replace(/\s/g, '');
            if (!/^\d{16}$/.test(cardNumbersOnly)) {
                alert('Le numéro de carte doit comporter exactement 16 chiffres.');
                return;
            }

            // Validation: Expiry (MM/AA)
            if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(paymentData.expiry)) {
                alert("Le format d'expiration doit être MM/AA (ex: 12/25).");
                return;
            }

            // Validation: CVV (3 digits)
            if (!/^\d{3}$/.test(paymentData.cvv)) {
                alert('Le code CVV doit comporter exactement 3 chiffres.');
                return;
            }
        }

        setLoading(true);
        try {
            // 1. Create Order
            const orderResponse = await orderAPI.create({
                user_id: user.id,
                shipping_address: `${shippingData.address}, ${shippingData.city}, ${shippingData.zip}`,
                phone: shippingData.phone,
                items: cart.map(item => ({
                    product_id: item.product_id,
                    quantity: item.quantity
                }))
            });

            const orderId = orderResponse.data.id;

            // 2. Create Payment Record
            const paymentStatus = paymentMethod === 'card' ? 'paid' : 'pending';
            const methodLabel = paymentMethod === 'card' ? 'credit_card' : 'cash_on_delivery';

            await paymentAPI.create({
                order_id: orderId,
                method: methodLabel,
                amount: calculateTotal(),
                status: paymentStatus,
                transaction_ref: paymentMethod === 'card'
                    ? 'PAY-' + Math.random().toString(36).substr(2, 9).toUpperCase()
                    : 'COD-' + Math.random().toString(36).substr(2, 9).toUpperCase()
            });

            localStorage.removeItem('cart');
            alert(paymentMethod === 'card' ? 'Paiement réussi !' : 'Commande enregistrée (paiement à la livraison) !');
            navigate('/orders');
        } catch (error) {
            console.error('Checkout error:', error);
            alert('Échec de la commande : ' + (error.response?.data?.message || 'Erreur inconnue'));
        } finally {
            setLoading(false);
        }
    };

    // Helper to allow only numbers and limit length
    const handleCardNumberChange = (e) => {
        const val = e.target.value.replace(/\D/g, '').substring(0, 16);
        setPaymentData({ ...paymentData, cardNumber: val });
    };

    const handleCVVChange = (e) => {
        const val = e.target.value.replace(/\D/g, '').substring(0, 3);
        setPaymentData({ ...paymentData, cvv: val });
    };

    const handleExpiryChange = (e) => {
        let val = e.target.value.replace(/\D/g, '').substring(0, 4);
        if (val.length > 2) {
            val = val.substring(0, 2) + '/' + val.substring(2);
        }
        setPaymentData({ ...paymentData, expiry: val });
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-6 max-w-4xl">
                <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Finaliser ma commande</h1>

                {/* Progress Bar */}
                <div className="flex items-center justify-center mb-12">
                    <div className="flex items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-300'}`}>1</div>
                        <div className={`w-20 h-1 bg-gray-300 ${step >= 2 ? 'bg-blue-600' : ''}`}></div>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-300'}`}>2</div>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                        {step === 1 ? (
                            <form onSubmit={handleShippingSubmit} className="bg-white p-8 rounded-2xl shadow-md space-y-4">
                                <h2 className="text-xl font-bold mb-4">Informations de livraison</h2>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Adresse</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Ex: 123 Rue de la Liberté"
                                        value={shippingData.address}
                                        onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })}
                                        className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Ville</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Ex: Fès"
                                            value={shippingData.city}
                                            onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                                            className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Code Postal</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Ex: 30000"
                                            value={shippingData.zip}
                                            onChange={(e) => setShippingData({ ...shippingData, zip: e.target.value })}
                                            className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Téléphone</label>
                                    <input
                                        type="tel"
                                        required
                                        placeholder="0612345678"
                                        value={shippingData.phone}
                                        onChange={(e) => setShippingData({ ...shippingData, phone: e.target.value })}
                                        className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition"
                                >
                                    Continuer vers le paiement
                                </button>
                            </form>
                        ) : (
                            <form onSubmit={handlePaymentSubmit} className="bg-white p-8 rounded-2xl shadow-md space-y-6">
                                <h2 className="text-xl font-bold mb-4">Mode de paiement</h2>

                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setPaymentMethod('card')}
                                        className={`p-4 border-2 rounded-xl flex flex-col items-center gap-2 transition ${paymentMethod === 'card' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}
                                    >
                                        <span className="text-2xl">💳</span>
                                        <span className="font-semibold">Carte Bancaire</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setPaymentMethod('cash')}
                                        className={`p-4 border-2 rounded-xl flex flex-col items-center gap-2 transition ${paymentMethod === 'cash' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}
                                    >
                                        <span className="text-2xl">💵</span>
                                        <span className="font-semibold">À la livraison</span>
                                    </button>
                                </div>

                                {paymentMethod === 'card' ? (
                                    <div className="space-y-4 pt-4 border-t">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Nom sur la carte</label>
                                            <input
                                                type="text"
                                                required={paymentMethod === 'card'}
                                                value={paymentData.cardName}
                                                onChange={(e) => setPaymentData({ ...paymentData, cardName: e.target.value })}
                                                className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Numéro de carte</label>
                                            <input
                                                type="text"
                                                required={paymentMethod === 'card'}
                                                placeholder="0000 0000 0000 0000"
                                                value={paymentData.cardNumber}
                                                onChange={handleCardNumberChange}
                                                className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Expiration (MM/AA)</label>
                                                <input
                                                    type="text"
                                                    required={paymentMethod === 'card'}
                                                    placeholder="MM/AA"
                                                    value={paymentData.expiry}
                                                    onChange={handleExpiryChange}
                                                    className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Code de sécurité (CVV)</label>
                                                <input
                                                    type="text"
                                                    required={paymentMethod === 'card'}
                                                    placeholder="123"
                                                    value={paymentData.cvv}
                                                    onChange={handleCVVChange}
                                                    className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="bg-green-50 p-6 rounded-xl border border-green-200 text-green-800 flex items-center gap-4">
                                        <span className="text-3xl">ℹ️</span>
                                        <p>Vous paierez le montant total de <strong>{calculateTotal().toFixed(2)} $</strong> directement en espèces lors de la livraison de vos produits.</p>
                                    </div>
                                )}

                                <div className="flex gap-4 pt-6">
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="flex-1 bg-gray-200 text-gray-800 font-bold py-3 rounded-lg hover:bg-gray-300 transition"
                                    >
                                        Retour
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="flex-[2] bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold py-3 rounded-lg hover:shadow-lg transition disabled:opacity-50"
                                    >
                                        {loading ? 'Traitement...' : (paymentMethod === 'card' ? `Payer ${calculateTotal().toFixed(2)} $` : 'Confirmer la commande')}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>

                    <div className="md:col-span-1">
                        <div className="bg-white p-6 rounded-2xl shadow-md">
                            <h2 className="text-xl font-bold mb-4">Récapitulatif</h2>
                            <div className="space-y-3 mb-6">
                                {cart.map((item) => (
                                    <div key={item.product_id} className="flex justify-between text-sm">
                                        <span className="text-gray-600">{item.product.name} x{item.quantity}</span>
                                        <span className="font-semibold">${(item.product.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t pt-4">
                                <div className="flex justify-between text-lg font-bold">
                                    <span>Total</span>
                                    <span className="text-blue-600">${calculateTotal().toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
