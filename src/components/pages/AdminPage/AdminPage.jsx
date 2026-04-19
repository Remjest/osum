import React from 'react';
import { Outlet, useNavigate, NavLink } from 'react-router-dom';
import Cookies from 'js-cookie';
import styles from './AdminPage.module.css';

const AdminPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove('access_token');
    navigate('/');
  };

  return (
    <div className={styles.adminPage}>
      <div className={styles.header}>
        <h1 className={styles.pageTitle}>Администрирование ОСУМ</h1>
        <button className={styles.logoutButton} onClick={handleLogout}>
          Выйти
        </button>
      </div>
      
      <div className={styles.adminContent}>
        <div className={styles.sidebar}>
          <nav className={styles.nav}>
            <ul className={styles.navList}>
              <li className={styles.navItem}>
                <NavLink to="/admin/add-event" className={styles.navLink}>
                  Добавление мероприятия
                </NavLink>
              </li>
              <li className={styles.navItem}>
                <NavLink to="/admin/equipment" className={styles.navLink}>
                  Оборудование ОСУМ УИТ
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
        
        <div className={styles.mainContent}>
          <Outlet context={{ logout: handleLogout }} />
        </div>
      </div>
    </div>
  );
};

export default AdminPage;