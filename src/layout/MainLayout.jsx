import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const MainLayout = () => {
    return (
        <div className="d-flex">
            <Sidebar />
            <div className="flex-grow-1 d-flex flex-column" style={{ height: '100vh', overflowY: 'auto' }}>
                <Navbar />
                <div className="main-content flex-grow-1 bg-light">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default MainLayout;
