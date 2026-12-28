import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useDebounce from '../../hooks/useDebounce.js';
import { PRODUCTS_URL } from '../../services/api.js';
import { filterProducts } from '../../utils/shop.js';
import ProductFilters from '../../components/product/ProductFilters.jsx';
import ProductList from '../../components/product/ProductList.jsx';
import Loader from '../../components/common/Loader.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';

const emptyProducts = [];
export default function ProductsPage() {
  const { data, loading, error, refetch } = useFetch(PRODUCTS_URL);
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const category = params.get('category') ?? '';
  const sort = params.get('sort') ?? 'title';
  const debounced = useDebounce(query, 500);
  const products = data?.products ?? emptyProducts;
  const categories = useMemo(() => [...new Set(products.map((product) => product.category))].sort(), [products]);
  const visibleProducts = useMemo(() => filterProducts(products, { query: query.trim() ? debounced : '', category, sort }), [products, query, debounced, category, sort]);
  function updateParam(key, value) {
    setParams((previous) => { const next = new URLSearchParams(previous); if (value) next.set(key, value); else next.delete(key); return next; }, { replace: true });
  }
  return <div className="route-page workspace-ui" lang="ru">
    <div className="workspace-intro">
      <span className="eyebrow">FinTrack Market</span>
      <h1>Магазин товаров</h1>
      <p>Выбирайте, сравнивайте и сохраняйте понравившееся. Цены каталога указаны в долларах США.</p>
    </div>
    <ProductFilters query={query} category={category} sort={sort} categories={categories} onChange={updateParam} onClear={() => setParams({})} />
    {loading ? <Loader skeleton /> : error ? <ErrorMessage message={error} onRetry={refetch} /> : <>
      <div className="store-count-bar">
        <p className="ui-muted" role="status" style={{ margin: 0 }}>Найдено товаров: {visibleProducts.length} из {products.length}</p>
        {category && <span className="badge badge--green">Категория: {category}</span>}
      </div>
      {visibleProducts.length ? <ProductList products={visibleProducts} /> : <EmptyState icon="⌕" message="Товары не найдены" description="Попробуйте изменить поиск или категорию." />}
    </>}
  </div>;
}
