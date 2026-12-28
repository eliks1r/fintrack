import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import ProductList from '../../components/product/ProductList.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';

export default function FavoritesPage() {
  const { favorites } = useCart();
  return <div className="route-page workspace-ui" lang="ru">
    <div className="workspace-intro">
      <span className="eyebrow">Ваша подборка</span>
      <h1>Избранное</h1>
      <p>Сохранённые товары доступны и после перезагрузки страницы.</p>
    </div>
    {favorites.length ? (
      <ProductList products={favorites} />
    ) : (
      <EmptyState icon="♥" message="В избранном пока пусто" description="Нажмите на сердечко рядом с понравившимся товаром.">
        <Link className="ui-button ui-button--primary" to="/products">Открыть магазин</Link>
      </EmptyState>
    )}
  </div>;
}
