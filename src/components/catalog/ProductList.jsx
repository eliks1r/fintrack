import MemoProductItem, { ProductItem } from './ProductItem.jsx';

export default function ProductList({ products, onAddToCart, optimized }) {
  const Item = optimized ? MemoProductItem : ProductItem;

  if (products.length === 0) {
    return <p className="transactions__empty" role="status">Товары не найдены. Измените поиск или категорию.</p>;
  }

  return <div className="plans__grid lab-products">
    {products.map((product) => <Item key={product.id} product={product} onAddToCart={onAddToCart} />)}
  </div>;
}
