import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar: React.FC = () => {
    const links = [
        { to: '/', label: 'Dashboard' },
        { to: '/products', label: 'Products' },
        { to: '/orders', label: 'Orders' },
        { to: '/clients', label: 'Clients' },
        { to: '/vendors', label: 'Vendors' },
        { to: '/warehouses', label: 'Warehouses' },
        { to: '/categories', label: 'Categories' },
        { to: '/users', label: 'Users' },
    ];

    return (
        <aside className="sidebar">
            <nav>
                {links.map((l) => (
                    <NavLink key={l.to} to={l.to} className={({ isActive }) => isActive ? 'navlink navlink--active' : 'navlink'} end>
                        {l.label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;