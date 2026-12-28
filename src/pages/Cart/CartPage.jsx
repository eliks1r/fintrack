import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { money } from '../../utils/shop.js';
import CartList from '../../components/cart/CartList.jsx';
import Card from '../../components/common/Card.jsx';
import Button from '../../components/common/Button.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import Modal from '../../components/common/Modal.jsx';

export default function CartPage() {
  const { items, count, total, placeOrder, clearCart, storageAvailable } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [confirm, setConfirm] = useState(false);
  const navigate = useNavigate();
  function checkout() {
    if (!isAuthenticated) { navigate('/login', { state: { from: '/cart' } }); return; }
    setConfirm(true);
  }
  return <div className="route-page workspace-ui" lang="ru">
    <div className="workspace-intro">
      <span className="eyebrow">Покупки под контролем</span>
      <h1>Корзина</h1>
      <p>Проверьте товары и количество перед оформлением учебного заказа.</p>
    </div>
    {!storageAvailable && <p role="alert" className="ui-error">Браузер не разрешил сохранение. Корзина работает до перезагрузки страницы.</p>}
    {!items.length ? (
      <EmptyState icon="🛍" message="Корзина пуста" description="Выберите товары в каталоге.">
        <Link to="/products" className="ui-button ui-button--primary">Перейти к товарам</Link>
      </EmptyState>
    ) : (
      <div className="store-cart-layout">
        <Card><CartList /></Card>
        <Card title="Ваш заказ" className="store-cart-summary">
          <div className="store-summary-row"><span>Количество товаров</span><strong>{count}</strong></div>
          <div className="store-summary-row"><span>Доставка</span><strong>Не включена</strong></div>
          <div className="store-summary-total">
            <span>Итого</span>
            <strong className="store-price">{money(total)}</strong>
          </div>
          <div className="ui-actions">
            <Button onClick={checkout}>Оформить учебный заказ</Button>
            <Button variant="secondary" onClick={clearCart}>Очистить корзину</Button>
          </div>
          <p className="ui-muted" style={{ marginTop: 14 }}>Учебный заказ: без оплаты и передачи данных на сервер.</p>
        </Card>
      </div>
    )}
    <Modal isOpen={confirm && items.length > 0} onClose={() => setConfirm(false)} title="Подтвердить учебный заказ">
      <p>{count} товаров на сумму {money(total)}. Заказ появится в вашем профиле. Деньги не списываются.</p>
      <div className="ui-actions">
        <Button onClick={() => { if (user) { placeOrder(user.id); setConfirm(false); navigate('/profile/orders'); } }}>Создать заказ</Button>
        <Button variant="secondary" onClick={() => setConfirm(false)}>Вернуться в корзину</Button>
      </div>
    </Modal>
  </div>;
}
