import { memo } from 'react';
import { Link } from 'react-router-dom';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';
import { itemLimit, money } from '../../utils/shop.js';
import ProductImage from './ProductImage.jsx';

function ProductCard({ product, favorite, quantity = 0, onAdd, onFavorite }) {
  const limit = itemLimit(product);
  return (
    <Card as="article" className="store-product" aria-labelledby={`product-${product.id}`}>
      <Link to={`/products/${product.id}`} className="store-product-image" tabIndex={-1} aria-hidden="true">
        <ProductImage src={product.thumbnail} loading="lazy" />
      </Link>
      <div className="store-product-meta">
        <span className="store-category-pill">{product.category}</span>
        <span className="store-rating-pill" aria-label={`Рейтинг ${product.rating}`}>★ {product.rating}</span>
      </div>
      <h2 id={`product-${product.id}`}><Link to={`/products/${product.id}`}>{product.title}</Link></h2>
      <p>{product.brand || 'Коллекция FinTrack'}</p>
      <strong className="store-price">{money(product.price)}</strong>
      <div className="ui-actions store-product-actions">
        <Button onClick={() => onAdd(product)} disabled={!limit || quantity >= limit} aria-label={`В корзину: ${product.title}`}>
          {!limit ? 'Нет в наличии' : quantity ? `В корзине: ${quantity} · ещё +1` : 'В корзину'}
        </Button>
        <Button
          variant="secondary"
          className="store-fav-btn"
          onClick={() => onFavorite(product)}
          aria-label={`Избранное: ${product.title}`}
          aria-pressed={favorite}
        >
          {favorite ? '♥' : '♡'}
        </Button>
      </div>
    </Card>
  );
}
// Stable callbacks and primitive selection props let unchanged cards skip rerenders.
export default memo(ProductCard);
