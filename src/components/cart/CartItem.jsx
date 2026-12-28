import { Link } from 'react-router-dom';
import Button from '../common/Button.jsx';
import { itemLimit, money } from '../../utils/shop.js';
import ProductImage from '../product/ProductImage.jsx';
export default function CartItem({ product, quantity, onQuantity, onRemove }) {
  return <li className="store-cart-item"><ProductImage src={product.thumbnail} />
    <div className="store-cart-description"><h2><Link to={`/products/${product.id}`}>{product.title}</Link></h2><p>{money(product.price)} за штуку</p></div>
    <div className="store-quantity" role="group" aria-label={`Количество: ${product.title}`}>
      <Button variant="secondary" disabled={quantity <= 1} onClick={() => onQuantity(product.id, quantity - 1)} aria-label={`Уменьшить количество: ${product.title}`}>−</Button>
      <label><span className="sr-only">Количество {product.title}</span><input type="number" min="1" max={itemLimit(product)} step="1" value={quantity} onChange={(event) => onQuantity(product.id, Number(event.target.value))} /></label>
      <Button variant="secondary" disabled={quantity >= itemLimit(product)} onClick={() => onQuantity(product.id, quantity + 1)} aria-label={`Увеличить количество: ${product.title}`}>+</Button>
    </div><strong>{money(Math.round(product.price * 100) * quantity / 100)}</strong>
    <Button variant="danger" onClick={() => onRemove(product.id)} aria-label={`Удалить из корзины: ${product.title}`}>Удалить</Button>
  </li>;
}
