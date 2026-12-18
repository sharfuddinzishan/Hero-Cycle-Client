import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../Hooks/useAuth';

const UserRoute = ({ children }) => {
    const { isAdmin, loadingAdmin, user } = useAuth();
    if (loadingAdmin) return 'Loading';
    return user.email && !isAdmin ? children : <Navigate to="/" replace />;
};

export default UserRoute;
