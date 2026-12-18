import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuth from './../Hooks/useAuth';

const PrivateRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();
    if (loading) return 'loading';
    return user.email ? children : <Navigate to="/account" state={{ from: location }} replace />;
};

export default PrivateRoute;
