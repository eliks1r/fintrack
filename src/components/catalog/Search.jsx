import { categories } from '../../data/products.js';

export default function Search({ query, category, sort, onQueryChange, onCategoryChange, onSortChange }) {
  return <div className="lab-catalog-filters">
    <div className="lab-field">
      <label htmlFor="product-search">Поиск по названию</label>
      <input id="product-search" type="search" value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Например, ноутбук" />
    </div>
    <div className="lab-field">
      <label htmlFor="product-category">Категория</label>
      <select id="product-category" value={category} onChange={(event) => onCategoryChange(event.target.value)}>
        <option value="all">Все категории</option>
        {categories.map((item) => <option key={item} value={item}>{item}</option>)}
      </select>
    </div>
    <div className="lab-field">
      <label htmlFor="product-sort">Сортировка</label>
      <select id="product-sort" value={sort} onChange={(event) => onSortChange(event.target.value)}>
        <option value="price-asc">Цена: по возрастанию</option>
        <option value="price-desc">Цена: по убыванию</option>
        <option value="rating">Рейтинг: сначала лучшие</option>
      </select>
    </div>
  </div>;
}
