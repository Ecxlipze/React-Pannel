import React from 'react';
import { useNavigate } from 'react-router-dom';
import { storage } from '../utils/storage';

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        storage.remove('auth');
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white px-4 shadow-sm">
            <div className="container-fluid">
                <span className="navbar-brand mb-0 h1">Admin Dashboard</span>
                <div className="d-flex">
                    <div className="dropdown">
                        <button
                            className="btn btn-outline-secondary dropdown-toggle"
                            type="button"
                            id="dropdownMenuButton"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            Admin User
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuButton">
                            <li><button className="dropdown-item text-danger" onClick={handleLogout}>Logout</button></li>
                        </ul>
                    </div>
                    {/* Fallback logout button if dropdown js isn't working perfectly without popper */}
                    <button className="btn btn-danger ms-2" onClick={handleLogout}>Logout</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
