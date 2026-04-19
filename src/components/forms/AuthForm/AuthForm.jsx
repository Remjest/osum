import { useState } from 'react';
import Cookies from 'js-cookie';
import Auth from '../../../api/functions/developerAuth';
import styles from './AuthForm.module.css'
import classNames from 'classnames';

const AuthForm = ({ onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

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
                
                onLoginSuccess();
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