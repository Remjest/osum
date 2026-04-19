import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import Cookies from 'js-cookie';
import AuthForm from '../forms/AuthForm/AuthForm';

const AuthRoute = ({ children, requireAuth = false }) => {
  const location = useLocation();
  const token = Cookies.get('access_token');
  const isAuthenticated = !!token;

  // Если страница требует авторизации, но пользователь не авторизован
  if (requireAuth && !isAuthenticated) {
    // Перенаправляем на страницу авторизации с сохранением пути для возврата
    return <Navigate to={{ pathname: '/login', state: { from: location.pathname } }} />;
  }

  // Если пользователь авторизован и пытается попасть на страницу авторизации
  if (!requireAuth && isAuthenticated && location.pathname === '/login') {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AuthRoute;