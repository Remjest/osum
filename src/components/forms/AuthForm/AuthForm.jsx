import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Cookies from 'js-cookie';
import Auth from '../../../api/functions/developerAuth';
import styles from './AuthForm.module.css'
import classNames from 'classnames';

const AuthForm = ({ onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();
    
    // Получаем путь для перенаправления из state.location или используем главную страницу по умолчанию
    const redirectTo = location.state?.from || '/';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const token = await Auth(email, password);

            if (token) {
                // expires: 7 — срок жизни 7 дней
                // secure: true — только по HTTPS
                // sameSite: 'Strict' — защита от CSRF
                Cookies.set('access_token', token, { expires: 7, sameSite: 'Strict' });
                
                // Если передана функция onLoginSuccess, вызываем её с путем для перенаправления
                if (onLoginSuccess) {
                    onLoginSuccess(redirectTo);
                } else {
                    // Иначе перенаправляем на сохранённый путь или главную страницу
                    navigate(redirectTo, { replace: true });
                }
            } else {
                throw new Error('Токен не получен от сервера');
            }
        } catch (err) {
            setError(err.message || 'Ошибка входа');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`base-container ${styles.formContainer}`}>
            <div className={styles.logo}>ОСУМ УИТ</div>
            <form className={styles.form} onSubmit={handleSubmit}>
                <h2 className={styles.formTitle}>Вход в систему</h2>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                
                <div className={styles.formPoint}>
                    <label>Email: <span style={{ color: 'red' }}>*</span></label>
                    <input
                        placeholder='Введите email'
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className={styles.formPoint}>
                    <label>Пароль: <span style={{ color: 'red' }}>*</span></label>
                    <input
                        placeholder='Введите пароль'
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button className={classNames(styles.formButton, {
                    [styles.disabled] : loading
                })} type="submit" disabled={loading}>
                    {loading ? 'Входим...' : 'Войти'}
                </button>
            </form>
        </div>
    );
};

export default AuthForm;