import React, { useState, useEffect } from 'react';
import { orderAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function ManageOrders() {
    const { user, isAdmin } = useAuth();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user || !isAdmin()) {
            navigate('/');
            return;
        }
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await orderAPI.getAll();
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            await orderAPI.update(orderId, { status: newStatus });
            alert(`Order #${orderId} marked as ${newStatus}`);
            fetchOrders();
        } catch (error) {
            console.error('Error updating order status:', error);
            alert('Failed to update order status');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-gray-800">Manage Orders</h2>
                <button
                    onClick={fetchOrders}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
                >
                    Refresh
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50 border-b">
                                <th className="text-left py-4 px-6 font-semibold">Order ID</th>
                                <th className="text-left py-4 px-6 font-semibold">Customer</th>
                                <th className="text-left py-4 px-6 font-semibold">Total</th>
                                <th className="text-left py-4 px-6 font-semibold">Status</th>
                                <th className="text-left py-4 px-6 font-semibold">Date</th>
                                <th className="text-center py-4 px-6 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.length > 0 ? (
                                orders.map((order) => (
                                    <tr key={order.id} className="border-b hover:bg-gray-50 transition">
                                        <td className="py-4 px-6 font-medium text-gray-900">#{order.id}</td>
                                        <td className="py-4 px-6 text-gray-600">
                                            {order.user?.name}
                                            <br />
                                            <span className="text-xs text-gray-400">{order.user?.email}</span>
                                            <div className="mt-2 text-xs border-t pt-1">
                                                <strong className="text-gray-500">Items:</strong>
                                                {order.order_items?.map(item => (
                                                    <div key={item.id} className="ml-1 italic text-blue-500">
                                                        - {item.product?.name} (x{item.quantity})
                                                    </div>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 font-semibold text-blue-600">
                                            ${parseFloat(order.total).toFixed(2)}
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                                order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                                                    order.status === 'paid' ? 'bg-blue-100 text-blue-700' :
                                                        'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {order.status.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-gray-500">
                                            {new Date(order.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex justify-center gap-2">
                                                {order.status === 'pending' && (
                                                    <>
                                                        <button
                                                            onClick={() => updateStatus(order.id, 'paid')}
                                                            className="px-3 py-1 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600 transition shadow-sm"
                                                        >
                                                            Accept
                                                        </button>
                                                        <button
                                                            onClick={() => updateStatus(order.id, 'cancelled')}
                                                            className="px-3 py-1 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition shadow-sm"
                                                        >
                                                            Refuse
                                                        </button>
                                                    </>
                                                )}
                                                {order.status === 'paid' && (
                                                    <button
                                                        onClick={() => updateStatus(order.id, 'shipped')}
                                                        className="px-3 py-1 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition shadow-sm"
                                                    >
                                                        Mark Shipped
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="py-8 text-center text-gray-500">
                                        No orders found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
