import './NotFound.css';

export default function NotFound() {


    return (
        <div className="page-not-found">
            <h1 className="not-found-404">404</h1>
            <p className="not-found-title">Страница не найдена!</p>
            <a className="not-found-link" href="/">Вернуться на главную</a>
        </div>
    );
} 