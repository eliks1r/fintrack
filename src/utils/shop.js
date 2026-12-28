export const money = (value) => new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'USD' }).format(value);
export const itemLimit = (product) => Math.max(0, Math.min(99, Math.floor(Number(product.stock) || 0)));
export const isProduct = (product) => product && Number.isInteger(product.id) && product.id > 0 && typeof product.title === 'string' && Number.isFinite(product.price) && product.price >= 0;
export const cartTotal = (items) => items.reduce((sum, { product, quantity }) => sum + Math.round(product.price * 100) * quantity, 0) / 100;

export function filterProducts(products, { query = '', category = '', sort = 'title' }) {
  const needle = query.trim().toLocaleLowerCase();
  const filtered = products.filter((product) => product.title.toLocaleLowerCase().includes(needle) && (!category || product.category === category));
  return filtered.sort((a, b) => sort === 'price-asc' ? a.price - b.price : sort === 'price-desc' ? b.price - a.price : sort === 'rating' ? b.rating - a.rating : a.title.localeCompare(b.title));
}
