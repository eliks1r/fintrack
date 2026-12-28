// Объекты объявлены вне компонента: их ссылки стабильны между рендерами.
export const products = [
  { id: 1, name: 'Ноутбук для учёбы', category: 'Электроника', price: 245000, rating: 4.8 },
  { id: 2, name: 'Беспроводная мышь', category: 'Электроника', price: 6500, rating: 4.5 },
  { id: 3, name: 'Механическая клавиатура', category: 'Электроника', price: 23500, rating: 4.7 },
  { id: 4, name: 'Наушники', category: 'Электроника', price: 18900, rating: 4.6 },
  { id: 5, name: 'Монитор 24 дюйма', category: 'Электроника', price: 72500, rating: 4.9 },
  { id: 6, name: 'Портативный аккумулятор', category: 'Электроника', price: 12500, rating: 4.4 },
  { id: 7, name: 'Книга «Изучаем React»', category: 'Книги', price: 8900, rating: 4.9 },
  { id: 8, name: 'Книга «JavaScript для начинающих»', category: 'Книги', price: 7200, rating: 4.7 },
  { id: 9, name: 'Книга «Основы финансов»', category: 'Книги', price: 5900, rating: 4.6 },
  { id: 10, name: 'Книга «Чистый код»', category: 'Книги', price: 9900, rating: 4.8 },
  { id: 11, name: 'Ежедневник', category: 'Канцелярия', price: 3200, rating: 4.3 },
  { id: 12, name: 'Набор ручек', category: 'Канцелярия', price: 1400, rating: 4.2 },
  { id: 13, name: 'Блокнот в точку', category: 'Канцелярия', price: 2100, rating: 4.5 },
  { id: 14, name: 'Набор маркеров', category: 'Канцелярия', price: 2800, rating: 4.4 },
  { id: 15, name: 'Настольный органайзер', category: 'Канцелярия', price: 4500, rating: 4.6 },
  { id: 16, name: 'Городской рюкзак', category: 'Аксессуары', price: 18700, rating: 4.8 },
  { id: 17, name: 'Чехол для ноутбука', category: 'Аксессуары', price: 5500, rating: 4.5 },
  { id: 18, name: 'Бутылка для воды', category: 'Аксессуары', price: 3900, rating: 4.7 },
  { id: 19, name: 'Термокружка', category: 'Аксессуары', price: 6200, rating: 4.6 },
  { id: 20, name: 'Кошелёк', category: 'Аксессуары', price: 4900, rating: 4.3 },
  { id: 21, name: 'Настольная лампа', category: 'Для дома', price: 11900, rating: 4.8 },
  { id: 22, name: 'Подставка для ноутбука', category: 'Для дома', price: 7900, rating: 4.7 },
  { id: 23, name: 'Коврик для рабочего стола', category: 'Для дома', price: 4200, rating: 4.4 },
  { id: 24, name: 'Настенные часы', category: 'Для дома', price: 6800, rating: 4.2 },
];

export const categories = [...new Set(products.map((product) => product.category))];
