import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatMoney, useTransactions } from '../context/TransactionsContext.jsx';

export default function ProfileOverviewPage() {
  const { user } = useAuth();
  const { totalCount, balance } = useTransactions();
  const { orders, favorites } = useCart();
  const ownOrders = orders.filter((order) => order.userId === user.id);

  return <div className="profile-content">
    <div className="profile-kpi-grid">
      <div className="profile-kpi"><span>Balance</span><strong>{formatMoney(balance)}</strong></div>
      <div className="profile-kpi"><span>Transactions</span><strong>{totalCount}</strong></div>
      <div className="profile-kpi"><span>Favorites</span><strong>{favorites.length}</strong></div>
      <div className="profile-kpi"><span>Orders</span><strong>{ownOrders.length}</strong></div>
    </div>
    <p><strong>Name:</strong> {user.name}</p>
    <p><strong>Role:</strong> {user.role}</p>
    {user.email && <p><strong>Email:</strong> {user.email}</p>}
    {user.country && <p><strong>Country:</strong> {user.country}</p>}
    <div className="ui-actions" style={{ marginTop: 18 }}>
      <Link className="button button--primary" to="/transactions">View your transaction history →</Link>
      <Link className="button button--outline" to="/profile/orders">Мои заказы</Link>
    </div>
  </div>;
}
