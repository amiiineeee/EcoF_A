import React, { useState, useEffect } from 'react';
import { orderAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Orders() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await orderAPI.getAll();
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl font-bold text-gray-800 mb-8">My Orders</h1>

                {orders.length === 0 ? (
                    <div className="text-center py-16">
                        <p className="text-xl text-gray-500 mb-4">No orders found</p>
                        <button
                            onClick={() => navigate('/')}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                        >
                            Start Shopping
                        </button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order.id} className="bg-white rounded-xl shadow-md p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-800">
                                            Order #{order.id}
                                        </h3>
                                        <p className="text-gray-500">
                                            {new Date(order.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <span className={`px-4 py-2 rounded-lg font-semibold ${order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                            order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                                                order.status === 'paid' ? 'bg-yellow-100 text-yellow-700' :
                                                    'bg-gray-100 text-gray-700'
                                        }`}>
                                        {order.status.toUpperCase()}
                                    </span>
                                </div>

                                <div className="mb-4">
                                    <p className="text-gray-600"><strong>Shipping Address:</strong> {order.shipping_address}</p>
                                    <p className="text-gray-600"><strong>Phone:</strong> {order.phone || 'N/A'}</p>
                                </div>

                                <div className="border-t pt-4">
                                    <h4 className="font-semibold mb-2">Items:</h4>
                                    {order.order_items?.map((item) => (
                                        <div key={item.id} className="flex justify-between text-gray-600 mb-1">
                                            <span>{item.product?.name} x{item.quantity}</span>
                                            <span>${parseFloat(item.line_total).toFixed(2)}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t mt-4 pt-4">
                                    <div className="flex justify-between text-2xl font-bold text-gray-800">
                                        <span>Total:</span>
                                        <span>${parseFloat(order.total).toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
