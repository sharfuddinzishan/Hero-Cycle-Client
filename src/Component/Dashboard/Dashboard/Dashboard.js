import React from 'react';
import { NavLink } from 'react-router-dom';
import './Dashboard.css';
import DashBoardHome from '../DashBoardHome/DashBoardHome'
import AddBicycle from '../../Admin/AddBicycle/AddBicycle'
import AllBicycles from '../../Admin/AllBicycles/AllBicycles'
import AllOrders from '../../Admin/AllOrders/AllOrders'
import MyOrders from '../../User/MyOrders/MyOrders'
import AddReviews from '../../User/AddReviews/AddReviews'
import MyReviews from '../../User/MyReviews/MyReviews'
import Pay from '../../User/Pay/Pay'
import AdminRoute from '../../../PrivateRoute/AdminRoute'
import {
    Routes,
    Route
} from "react-router-dom";
import useFirebase from '../../../Hooks/useFirebase';
import MakeAdmin from '../../Admin/MakeAdmin/MakeAdmin';
import UserRoute from './../../../PrivateRoute/UserRoute';

const Dashboard = () => {
    let url = '/dashboard';
    let { isAdmin, logOut,loadingAdmin } = useFirebase();
    if (loadingAdmin) return <div className='text-center'>
        <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
        </div>
        <div className="spinner-border text-secondary" role="status">
            <span className="visually-hidden">Loading...</span>
        </div>
        <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
        </div>
        <div className="spinner-border text-danger" role="status">
            <span className="visually-hidden">Loading...</span>
        </div>
        <div className="spinner-border text-warning" role="status">
            <span className="visually-hidden">Loading...</span>
        </div>
        <div className="spinner-border text-info" role="status">
            <span className="visually-hidden">Loading...</span>
        </div>
        <div className="spinner-border text-light" role="status">
            <span className="visually-hidden">Loading...</span>
        </div>
        <div className="spinner-border text-dark" role="status">
            <span className="visually-hidden">Loading...</span>
        </div>
    </div>;

    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-4 col-md-3 m-0 p-0">
                        <ul className="list-unstyled">
                            <li className="bg-secondary mb-1 text-center">
                                <NavLink className="nav-link text-light"
                                    to={`${url}`}
                                    style={({ isActive }) => isActive ? { fontWeight: "bold", color: "#636" } : undefined}>
                                    Dashboard Home
                                </NavLink>
                            </li>
                            {
                                isAdmin && <>
                                    <li className="bg-info mb-1 text-center">
                                        <NavLink className="nav-link text-light"
                                            to={`${url}/admin/add/bycycle`}
                                            style={({ isActive }) => isActive ? { fontWeight: "bold", color: "#636" } : undefined}>
                                            Add Bicycle
                                        </NavLink>
                                    </li>
                                    <li className="bg-info mb-1 text-center">
                                        <NavLink className="nav-link text-light"
                                            to={`${url}/admin/show/bicycles`}
                                            style={({ isActive }) => isActive ? { fontWeight: "bold", color: "#636" } : undefined}>
                                            All Bicycles
                                        </NavLink>
                                    </li>
                                    <li className="bg-info mb-1 text-center">
                                        <NavLink className="nav-link text-light"
                                            to={`${url}/admin/show/orders`}
                                            style={({ isActive }) => isActive ? { fontWeight: "bold", color: "#636" } : undefined}>
                                            All Orders
                                        </NavLink>
                                    </li>
                                    {/* <li className="bg-info mb-1 text-center">
                                        <NavLink className="nav-link text-light"
                                            to={`${url}/admin/makeadmin`}
                                            style={({ isActive }) => isActive ? { fontWeight: "bold", color: "#636" } : undefined}>
                                            Make Admin
                                        </NavLink>
                                    </li> */}
                                    <span className="w-100 d-block border border-2 border-top" ></span>
                                </>
                            }
                            {
                                !isAdmin && <>
                                    <li className="bg-info mb-1 text-center">
                                        <NavLink className="nav-link text-light"
                                            to={`${url}/user/show/orders`}
                                            style={({ isActive }) => isActive ? { fontWeight: "bold", color: "#636" } : undefined}>
                                            My Orders
                                        </NavLink>
                                    </li>
                                    <li className="bg-info mb-1 text-center">
                                        <NavLink className="nav-link text-light"
                                            to={`${url}/user/payments`}
                                            style={({ isActive }) => isActive ? { fontWeight: "bold", color: "#636" } : undefined}>
                                            Pay
                                        </NavLink>
                                    </li>
                                    <li className="bg-info mb-1 text-center">
                                        <NavLink className="nav-link text-light"
                                            to={`${url}/user/add/reviews`}
                                            style={({ isActive }) => isActive ? { fontWeight: "bold", color: "#636" } : undefined}>
                                            Add Reviews
                                        </NavLink>
                                    </li>
                                    <li className="bg-info mb-1 text-center">
                                        <NavLink className="nav-link text-light"
                                            to={`${url}/user/show/reviews`}
                                            style={({ isActive }) => isActive ? { fontWeight: "bold", color: "#636" } : undefined}>
                                            All Reviews
                                        </NavLink>
                                    </li>
                                </>
                            }
                            <li className="bg-info mb-1 text-center">
                                <NavLink onClick={logOut} className="nav-link text-light"
                                    to="/"
                                    style={({ isActive }) => isActive ? { fontWeight: "bold", color: "#636" } : undefined}>
                                    LogOut
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                    <div className="col-8 col-md-9">
                        <Routes>
                            <Route index element={<DashBoardHome></DashBoardHome>} />
                            <Route path="admin/add/bycycle" element={<AdminRoute><AddBicycle></AddBicycle></AdminRoute>} />
                            <Route path="admin/show/bicycles" element={<AdminRoute><AllBicycles></AllBicycles></AdminRoute>} />
                            <Route path="admin/show/orders" element={<AdminRoute><AllOrders></AllOrders></AdminRoute>} />
                            <Route path="admin/makeadmin" element={<AdminRoute><MakeAdmin></MakeAdmin></AdminRoute>} />
                            <Route path="user/show/orders" element={<UserRoute><MyOrders></MyOrders></UserRoute>} />
                            <Route path="user/add/reviews" element={<UserRoute><AddReviews></AddReviews></UserRoute>} />
                            <Route path="user/show/reviews" element={<UserRoute><MyReviews></MyReviews></UserRoute>} />
                            <Route path="user/payments" element={<UserRoute><Pay></Pay></UserRoute>} />
                            <Route path="user/show/payments/:orderID" element={<UserRoute><Pay></Pay></UserRoute>} />
                        </Routes>
                    </div>
                </div>

            </div>
        </>
    );
};

export default Dashboard;