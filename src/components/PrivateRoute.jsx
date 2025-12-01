import React from 'react';
import { Navigate } from 'react-router-dom';
import { storage } from '../utils/storage';

const PrivateRoute = ({ children }) => {
    const isAuth = storage.get('auth', false);

    if (!isAuth) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default PrivateRoute;
