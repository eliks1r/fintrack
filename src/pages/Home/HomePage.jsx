import { Link } from 'react-router-dom';
import App from '../../App.jsx';

export default function HomePage() {
  return <>
    <App />
    <section className="market-showcase" lang="ru" aria-label="Каталог и полезные инструменты">
      <div className="market-showcase__copy">
        <span className="eyebrow">FinTrack Market</span>
        <h2>Покупайте осознанно в едином пространстве</h2>
        <p>
          Исследуйте живой каталог товаров из DummyJSON, сравнивайте цены и рейтинги,
          сохраняйте избранное и оформляйте учебные заказы прямо рядом с вашим бюджетом.
        </p>
        <div className="ui-actions">
          <Link to="/products" className="ui-button ui-button--primary">Открыть магазин →</Link>
          <Link to="/favorites" className="ui-button ui-button--secondary">Избранное</Link>
        </div>
      </div>
      <div className="market-showcase__features">
        <Link to="/products" className="market-mini-tile">
          <span className="market-mini-tile__icon" aria-hidden="true">🛍</span>
          <strong>Каталог</strong>
          <span>Поиск, категории и сортировка</span>
        </Link>
        <Link to="/favorites" className="market-mini-tile">
          <span className="market-mini-tile__icon" aria-hidden="true">♥</span>
          <strong>Избранное</strong>
          <span>Сохранение в localStorage</span>
        </Link>
        <Link to="/cart" className="market-mini-tile">
          <span className="market-mini-tile__icon" aria-hidden="true">🧾</span>
          <strong>Корзина</strong>
          <span>Контроль суммы и заказы</span>
        </Link>
      </div>
    </section>
  </>;
}
