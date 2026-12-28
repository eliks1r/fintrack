import { useNavigate, useParams } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import { productUrl } from '../../services/api.js';
import { useCart } from '../../context/CartContext.jsx';
import { itemLimit, money } from '../../utils/shop.js';
import Card from '../../components/common/Card.jsx';
import Button from '../../components/common/Button.jsx';
import Loader from '../../components/common/Loader.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import Tabs from '../../components/patterns/Tabs.jsx';
import ProductImage from '../../components/product/ProductImage.jsx';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const validId = /^\d+$/.test(id ?? '') && Number(id) > 0;
  const { data: product, loading, error, refetch } = useFetch(validId ? productUrl(id) : null);
  const { quantities, favoriteIds, addToCart, toggleFavorite } = useCart();
  const limit = product ? itemLimit(product) : 0;
  return <div className="route-page workspace-ui" lang="ru">
    <Button variant="secondary" onClick={() => navigate('/products')}>← Назад к товарам</Button>
    {!validId ? <ErrorMessage message="Некорректный адрес товара." /> : loading ? <Loader /> : error ? <ErrorMessage message={error} onRetry={refetch} /> : product && <>
      <Card className="store-detail">
        <ProductImage src={product.images?.[0] || product.thumbnail} alt={product.title} className="store-detail-image" />
        <div>
          <div className="store-product-meta" style={{ justifyContent: 'flex-start', marginBottom: 10 }}>
            <span className="store-category-pill">{product.category}</span>
            <span className="store-rating-pill">★ {product.rating}</span>
          </div>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <p className="ui-muted">{product.brand || 'FinTrack Market'}</p>
          <strong className="store-price">{money(product.price)}</strong>
          <div>
            <span className={`store-stock-pill ${limit ? 'store-stock-pill--in' : 'store-stock-pill--out'}`}>
              {limit ? `В наличии: ${product.stock}` : 'Нет в наличии'}
            </span>
          </div>
          <div className="ui-actions">
            <Button disabled={!limit || (quantities[product.id] ?? 0) >= limit} onClick={() => addToCart(product)}>В корзину</Button>
            <Button variant="secondary" className="store-fav-btn" aria-pressed={favoriteIds.includes(product.id)} onClick={() => toggleFavorite(product)}>
              {favoriteIds.includes(product.id) ? 'Убрать из избранного' : 'В избранное'}
            </Button>
          </div>
          {!!quantities[product.id] && <p className="badge badge--green" role="status" style={{ marginTop: 14 }}>В корзине: {quantities[product.id]}</p>}
        </div>
      </Card>
      <Card><Tabs label="Подробности товара"><Tabs.List><Tabs.Tab>Описание</Tabs.Tab><Tabs.Tab>Доставка</Tabs.Tab></Tabs.List>
        <Tabs.Panel><p>{product.description}</p><p>Артикул: {product.sku || product.id}</p></Tabs.Panel>
        <Tabs.Panel><p>{product.shippingInformation || 'Условия доставки уточняются при оформлении учебного заказа.'}</p><p>{product.returnPolicy || 'Возврат согласно условиям поставщика.'}</p></Tabs.Panel>
      </Tabs></Card>
    </>}
  </div>;
}
