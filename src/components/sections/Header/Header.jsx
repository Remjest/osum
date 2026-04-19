import { NavLink, useLocation } from 'react-router-dom';
import Cookies from 'js-cookie';
import styles from './Header.module.css';
import classNames from 'classnames';

const Header = () => {
  const location = useLocation();
  const token = Cookies.get('access_token');
  const isAuthenticated = !!token;

  const points = [
    { path: "/", name: "Главная" },
    { path: "/rules", name: "Правила" },
    { path: "/schedule", name: "Расписание" },
    { path: "/search", name: "Поиск" },
    { path: "/contacts", name: "Контакты" },
  ]

  // Функция для формирования ссылки на страницу авторизации с запоминанием текущего пути
  const getLoginPath = () => {
    return {
      pathname: "/login",
      state: { from: location.pathname }
    };
  };

  return (
    <header className={styles.appHeader}>
      <div className={classNames("base-container", styles.headerContainer)}>
        <div className={styles.logo}>ОСУМ УИТ</div>
        
        <nav className={styles.mainNav}>
          {points.map(point => (
            <NavLink
              key={point.path}
              to={point.path}
              className={({ isActive }) => classNames(styles.navLink, { [styles.active]: isActive })}
            >
              {point.name}
            </NavLink>
          ))}
        </nav>
        
        {/* {!isAuthenticated && (
          <NavLink
            to={getLoginPath()}
            className={({ isActive }) => classNames(styles.navLink, { [styles.active]: isActive })}
          >
            Войти
          </NavLink>
        )} */}
        <NavLink
          to="/admin"
          className={({ isActive }) => classNames(styles.navLink, { [styles.active]: isActive })}
        >
          Администрирование
        </NavLink>
      </div>
    </header>
  );
};

export default Header;