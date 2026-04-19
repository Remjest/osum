import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';
import classNames from 'classnames';

const Header = () => {

  const points = [
    { path: "/", name: "Главная" },
    { path: "/rules", name: "Правила" },
    { path: "/schedule", name: "Расписание" },
    { path: "/search", name: "Поиск" },
    { path: "/contacts", name: "Контакты" },
    { path: "/api-tester", name: "API" },
  ]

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

        <div className={styles.userMenu}>
          <span>Администрирование</span>
        </div>
      </div>
    </header>
  );
};

export default Header;