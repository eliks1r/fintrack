import Button from '../common/Button.jsx';
import Input from '../common/Input.jsx';
import Select from '../common/Select.jsx';
import Card from '../common/Card.jsx';
export default function ProductFilters({ query, category, sort, categories, onChange, onClear }) {
  return <Card className="store-filters" aria-label="Фильтры товаров">
    <Input type="search" label="Поиск товаров" placeholder="Название товара" value={query} onChange={(value) => onChange('q', value)} hint="Поиск применяется через 500 мс" />
    <Select label="Категория товара" value={category} onChange={(value) => onChange('category', value)}><option value="">Все категории</option>{categories.map((name) => <option key={name}>{name}</option>)}</Select>
    <Select label="Сортировка товаров" value={sort} onChange={(value) => onChange('sort', value)}><option value="title">По названию</option><option value="price-asc">Сначала дешевле</option><option value="price-desc">Сначала дороже</option><option value="rating">По рейтингу</option></Select>
    <Button variant="secondary" onClick={onClear}>Сбросить фильтры</Button>
  </Card>;
}
