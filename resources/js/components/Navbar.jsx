import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const [cart, setCart] = useState([]);
    const { user, logout, isAdmin } = useAuth();

    useEffect(() => {
        const loadCart = () => {
            const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
            setCart(savedCart);
        };

        loadCart();

        // Listen for storage changes from other tabs/components
        window.addEventListener('storage', loadCart);
        // Also listen for a custom event we can trigger
        window.addEventListener('cartUpdated', loadCart);

        return () => {
            window.removeEventListener('storage', loadCart);
            window.removeEventListener('cartUpdated', loadCart);
        };
    }, []);

    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <nav className="bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-lg">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <Link to="/" className="text-2xl font-bold hover:text-blue-200 transition">
                        AmineStore
                    </Link>

                    <div className="flex items-center space-x-6">
                        <Link to="/" className="hover:text-blue-200 transition">
                            Products
                        </Link>

                        {user ? (
                            <>
                                <Link to="/orders" className="hover:text-blue-200 transition">
                                    My Orders
                                </Link>

                                {user.role === 'admin' && (
                                    <Link to="/admin" className="hover:text-blue-200 transition">
                                        Admin
                                    </Link>
                                )}

                                <Link to="/cart" className="relative hover:text-blue-200 transition">
                                    Cart
                                    {cartCount > 0 && (
                                        <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>

                                <span className="text-sm">Hi, {user.name}</span>

                                <button
                                    onClick={logout}
                                    className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition shadow"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link
                                to="/login"
                                className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition shadow"
                            >
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
