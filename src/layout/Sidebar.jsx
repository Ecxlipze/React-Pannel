import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaBox, FaShoppingCart, FaUsers } from 'react-icons/fa';

const Sidebar = () => {
    return (
        <div className="bg-white sidebar p-3 d-flex flex-column" style={{ width: '250px', minHeight: '100vh' }}>
            <h3 className="text-primary mb-4 text-center fw-bold">AdminPanel</h3>
            <ul className="nav nav-pills flex-column mb-auto">
                <li className="nav-item mb-2">
                    <NavLink to="/" className="nav-link d-flex align-items-center gap-2">
                        <FaHome /> Dashboard
                    </NavLink>
                </li>
                <li className="nav-item mb-2">
                    <NavLink to="/products" className="nav-link d-flex align-items-center gap-2">
                        <FaBox /> Products
                    </NavLink>
                </li>
                <li className="nav-item mb-2">
                    <NavLink to="/orders" className="nav-link d-flex align-items-center gap-2">
                        <FaShoppingCart /> Orders
                    </NavLink>
                </li>
                <li className="nav-item mb-2">
                    <NavLink to="/customers" className="nav-link d-flex align-items-center gap-2">
                        <FaUsers /> Customers
                    </NavLink>
                </li>
            </ul>
            <div className="mt-auto text-center text-muted small">
                &copy; 2023 Admin Panel
            </div>
        </div>
    );
};

export default Sidebar;
