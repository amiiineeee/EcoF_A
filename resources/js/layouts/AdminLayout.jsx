import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function AdminLayout() {
    return (
        <div className="flex flex-col min-h-screen bg-gray-100">
            <Navbar />
            <div className="flex flex-grow">
                <aside className="w-64 bg-white shadow-md hidden md:block">
                    <nav className="mt-8 px-4 space-y-2">
                        <Link to="/admin" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition">
                            Dashboard
                        </Link>
                        <Link to="/admin/products" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition">
                            Manage Products
                        </Link>
                        <Link to="/admin/brands" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition">
                            Manage Brands
                        </Link>
                        <Link to="/admin/orders" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition">
                            Manage Orders
                        </Link>
                    </nav>
                </aside>
                <main className="flex-grow p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
