import { useMemo } from 'react';
import StatCard from '../StatCard.jsx';
import { formatMoney } from '../../context/TransactionsContext.jsx';

function calculateAveragePrice(products) {
  return products.length ? products.reduce((sum, product) => sum + product.price, 0) / products.length : 0;
}

function calculateAverageRating(products) {
  return products.length ? products.reduce((sum, product) => sum + product.rating, 0) / products.length : 0;
}

function calculateSomething(products) {
  const start = performance.now();
  let result = 0;
  // Искусственная нагрузка для демонстрации кеширования, не бизнес-логика.
  for (const product of products) {
    for (let index = 0; index < 30000; index += 1) {
      result += Math.sqrt(product.price + index) * product.rating;
    }
  }
  return Math.round(result);
}

function StatsView({ count, averagePrice, averageRating, heavyResult }) {
  return <section aria-label="Статистика товаров">
    <div className="stats-grid lab-stats">
      <StatCard title="Найдено товаров" value={count} change="Каталог" isPositive contextLabel="по текущим фильтрам" />
      <StatCard title="Средняя цена" value={formatMoney(Math.round(averagePrice))} change="Цена" isPositive contextLabel="среди найденных" />
      <StatCard title="Средний рейтинг" value={count ? `${averageRating.toFixed(2)} / 5` : '—'} change="Рейтинг" isPositive contextLabel="среди найденных" />
    </div>
    <p className="lab-heavy-result">Результат учебного тяжёлого вычисления: <output>{heavyResult.toLocaleString('ru-RU')}</output></p>
  </section>;
}

export default function ProductStats({ products }) {
  // Counter и корзина не входят в зависимости: вычисления не повторяются.
  const averagePrice = useMemo(() => calculateAveragePrice(products), [products]);
  const averageRating = useMemo(() => calculateAverageRating(products), [products]);
  const heavyResult = useMemo(() => calculateSomething(products), [products]);

  return <StatsView count={products.length} averagePrice={averagePrice} averageRating={averageRating} heavyResult={heavyResult} />;
}

// Тот же результат без мемоизации: при каждом рендере всё считается заново.
export function UnoptimizedProductStats({ products }) {
  const averagePrice = calculateAveragePrice(products);
  const averageRating = calculateAverageRating(products);
  const heavyResult = calculateSomething(products);

  return <StatsView count={products.length} averagePrice={averagePrice} averageRating={averageRating} heavyResult={heavyResult} />;
}
