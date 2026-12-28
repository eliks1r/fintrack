import { useCart } from '../../context/CartContext.jsx';
import ProductCard from './ProductCard.jsx';
export default function ProductList({ products }) {
  const { favoriteIds, quantities, addToCart, toggleFavorite } = useCart();
  return <ul className="store-product-grid" aria-label="Товары">{products.map((product) => <li key={product.id}>
    <ProductCard product={product} favorite={favoriteIds.includes(product.id)} quantity={quantities[product.id] ?? 0} onAdd={addToCart} onFavorite={toggleFavorite} />
  </li>)}</ul>;
}
