import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { money } from '../../utils/shop.js';
import Card from '../../components/common/Card.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';

export default function OrdersPage() {
  const { orders } = useCart();
  const { user } = useAuth();
  const ownOrders = orders.filter((order) => order.userId === user.id);
  return <div className="workspace-ui profile-content" lang="ru">
    <h2>Мои заказы</h2>
    {!ownOrders.length ? (
      <EmptyState icon="🧾" message="Заказов пока нет" description="Завершите оформление в корзине.">
        <Link to="/products" className="text-link">Выбрать товары →</Link>
      </EmptyState>
    ) : (
      <ul className="store-orders">
        {ownOrders.map((order) => (
          <li key={order.id}>
            <Card className="store-order-card">
              <div className="store-order-head">
                <div>
                  <h3>Заказ №{order.id.slice(0, 8)}</h3>
                  <p className="ui-muted" style={{ margin: 0 }}>{new Date(order.date).toLocaleDateString('ru-RU')} · Учебный заказ</p>
                </div>
                <span className="badge badge--green">Оформлен</span>
              </div>
              <ul>
                {order.items.map(({ product, quantity }) => (
                  <li key={product.id}>
                    <Link to={`/products/${product.id}`} className="text-link">{product.title}</Link> × {quantity}
                  </li>
                ))}
              </ul>
              <strong className="store-price" style={{ fontSize: 20, marginBottom: 0 }}>Итого: {money(order.total)}</strong>
            </Card>
          </li>
        ))}
      </ul>
    )}
  </div>;
}
