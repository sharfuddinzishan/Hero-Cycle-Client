import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../../../../Hooks/useAuth';
import GoogleButton from '../../GoogleButton/GoogleButton';

const Login = () => {
    // Retrieved firebase methos, state from custom hook
    const { signInGoogle, signInEmailPass, error } = useAuth();
    const [userInfo, setUserInfo] = useState({});
    const location = useLocation();
    const navigate = useNavigate();
    const redirect_uri = location.state?.from || '/home';

    // Get Input Values
    const handleInput = e => {
        const copyUser = { ...userInfo };
        copyUser[e.target.name] = e.target.value;
        setUserInfo(copyUser);
    }

    // Google POP up login 
    const handleGoogleLogin = () => {
        signInGoogle(navigate, redirect_uri);
    }

    // Handle login form with given password and email 
    const handleLoginForm = (e) => {
        e.preventDefault();
        signInEmailPass(userInfo?.email, userInfo?.pass, navigate, redirect_uri);
    }

    return (
        <>
            <div className="container p-3 p-md-5">
                <h1 className="text-center text-dark">Login Panel</h1>
                {error?.length ? <p className="h6 text-muted">{error}</p> : ''}
                <form onSubmit={handleLoginForm}>
                    <div className="mb-3">
                        <label className="form-label">Email address</label>
                        <input name="email" onBlur={handleInput} type="email" className="form-control" required autoComplete="off" />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input name="pass" onBlur={handleInput} type="password" className="form-control" required autoComplete="off" />
                    </div>
                    <button className="btn btn-primary w-100">Login</button>
                </form>
                <GoogleButton onClick={handleGoogleLogin} />
                <div className="alert alert-info mt-4">
                    <p className="mb-1"><b>Demo Admin:</b> admin@herocycle.com / 123456</p>
                    <p className="mb-0"><b>Demo User:</b> user@herocycle.com / 123456</p>
                </div>
            </div>
        </>
    );
};

export default Login;