import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import AuthGuard from './components/AuthGuard';
import AdminGuard from './components/AdminGuard';
import Home from './pages/Home';
import Login from './pages/Login';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import AdminDashboard from './pages/AdminDashboard';
import ManageProducts from './pages/ManageProducts';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import ManageBrands from './pages/ManageBrands';
import AddBrand from './pages/AddBrand';
import EditBrand from './pages/EditBrand';
import ManageOrders from './pages/ManageOrders';
import Checkout from './pages/Checkout';

export default function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    {/* Public Routes with Main Layout */}
                    <Route element={<MainLayout />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/products/:id" element={<ProductDetail />} />
                        <Route path="/cart" element={<Cart />} />

                        {/* Protected Customer Routes */}
                        <Route element={<AuthGuard />}>
                            <Route path="/checkout" element={<Checkout />} />
                            <Route path="/orders" element={<Orders />} />
                        </Route>
                    </Route>

                    {/* Admin Routes with Admin Layout */}
                    <Route element={<AdminGuard />}>
                        <Route element={<AdminLayout />}>
                            <Route path="/admin" element={<AdminDashboard />} />
                            <Route path="/admin/products" element={<ManageProducts />} />
                            <Route path="/admin/products/add" element={<AddProduct />} />
                            <Route path="/admin/products/edit/:id" element={<EditProduct />} />
                            <Route path="/admin/brands" element={<ManageBrands />} />
                            <Route path="/admin/brands/add" element={<AddBrand />} />
                            <Route path="/admin/brands/edit/:id" element={<EditBrand />} />
                            <Route path="/admin/orders" element={<ManageOrders />} />
                        </Route>
                    </Route>
                </Routes>
            </Router>
        </AuthProvider>
    );
}
