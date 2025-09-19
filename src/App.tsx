import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Clients from './pages/Clients';
import Vendors from './pages/Vendors';
import Warehouses from './pages/Warehouses';
import Categories from './pages/Categories';
import Users from './pages/Users';
import { ThemeProvider } from './theme/ThemeProvider';
import './App.css';

const App: React.FC = () => {
    return (
        <ThemeProvider>
            <BrowserRouter
                future={{
                    v7_startTransition: true,
                    v7_relativeSplatPath: true
                }}
            >
                <Routes>
                    <Route element={<Layout />}>
                        <Route index element={<Dashboard />} />
                        <Route path="products" element={<Products />} />
                        <Route path="orders" element={<Orders />} />
                        <Route path="clients" element={<Clients />} />
                        <Route path="vendors" element={<Vendors />} />
                        <Route path="warehouses" element={<Warehouses />} />
                        <Route path="categories" element={<Categories />} />
                        <Route path="users" element={<Users />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </ThemeProvider>
    );
};

export default App;