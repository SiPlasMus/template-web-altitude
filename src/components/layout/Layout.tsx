import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

const Layout: React.FC = () => {
    return (
        <div className="layout">
            <Sidebar />
            <div className="layout__main">
                <Header />
                <main className="content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;