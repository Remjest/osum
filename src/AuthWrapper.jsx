import React, { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Cookies from 'js-cookie';
import AuthForm from "./components/forms/AuthForm/AuthForm";

export default function AuthWrapper() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = () => {
        const token = Cookies.get('access_token');
        if (token) {
            setIsAuthenticated(true);
        } else {
            setIsAuthenticated(false);
        }
        setIsLoading(false);
    };

    const handleLogout = () => {
        Cookies.remove('access_token');
        setIsAuthenticated(false);
        navigate('/');
    };

    const handleLoginSuccess = () => {
        setIsAuthenticated(true);
        navigate('/'); 
    };

    if (isLoading) {
        return <div>Проверка авторизации...</div>;
    }

    return (
        <>
            {isAuthenticated ? (
                <Outlet context={{ logout: handleLogout }} /> 
            ) : (
                <AuthForm onLoginSuccess={handleLoginSuccess} />
            )}
        </>
    );
}