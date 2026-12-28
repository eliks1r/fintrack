import { useCart } from '../../context/CartContext.jsx';
import CartItem from './CartItem.jsx';
export default function CartList() {
  const { items, setQuantity, removeFromCart } = useCart();
  return <ul className="store-cart-list" aria-label="Товары в корзине">{items.map((item) => <CartItem key={item.product.id} {...item} onQuantity={setQuantity} onRemove={removeFromCart} />)}</ul>;
}
