import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthForm from '../../forms/AuthForm/AuthForm';
import styles from './LoginPage.module.css';

const LoginPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLoginSuccess = (redirectTo) => {
    // Перенаправляем на сохранённый путь или главную страницу
    navigate(redirectTo, { replace: true });
  };

  return (
    <AuthForm onLoginSuccess={handleLoginSuccess} />
  );
};

export default LoginPage;