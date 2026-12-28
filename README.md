# FinTrack — Personal Finance Dashboard & Market

Финальный проект по курсу **SFT6311 Front-end Development**. Единое SPA-приложение, объединяющее личный финансовый дашборд (**FinTrack**) и встроенный каталог товаров (**FinTrack Market**).

## Запуск проекта

Требуется Node.js 22+ (или LTS 20+).

```bash
npm install
npm run dev
```

По умолчанию Vite запускает проект на `http://localhost:5173`.
Также доступны команды:

- `npm run build` — production-сборка в `dist/`
- `npm run preview` — предпросмотр собранного приложения
- `npm test` — запуск автотестов (Vitest + React Testing Library)

## Стек технологий

- **React 19** (функциональные компоненты, хуки)
- **React Router 7** (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, `useParams`, `useSearchParams`, `useNavigate`, `Outlet`, защищённые маршруты)
- **Vite 7**
- **Context API** + пользовательские хуки
- **REST API** (`DummyJSON` для каталога и деталей товара) + имитация асинхронной загрузки транзакций
- **CSS Design System** (`src/styles/tokens.css`, `src/styles/polish.css`) с поддержкой светлой и тёмной тем
- **Vitest** & **React Testing Library**

## Реализованные маршруты

| Путь | Описание |
| --- | --- |
| `/` | Главная страница: дашборд, KPI, аналитика расходов, цель накоплений, транзакции, планы, отзывы и витрина FinTrack Market |
| `/transactions`, `/transactions/:id` | История транзакций (поиск с debounce, фильтры, сортировка, пагинация, URL query-параметры) и детальный чек транзакции |
| `/statistics` | Сводная аналитика и прогресс цели накоплений |
| `/plans`, `/about` | Финансовые планы (с избранным) и информация о проекте |
| `/products`, `/products/:id` | Каталог товаров из DummyJSON (поиск с debounce, категория, сортировка, URL query-параметры) и карточка товара с compound `Tabs` |
| `/favorites`, `/cart` | Избранные товары и корзина с контролем остатка и оформлением учебного заказа |
| `/login`, `/register` | Контролируемые формы входа и регистрации с клиентской валидацией без сторонних библиотек |
| `/profile`, `/profile/orders`, `/profile/settings` | Защищённые (`ProtectedRoute`) вложенные страницы профиля, истории заказов и настроек темы/данных |
| `/404` и `*` | Страница 404 для несуществующих маршрутов |

## Архитектура и выполнение ТЗ

- **Компоненты и структура**: `components/`, `pages/`, `context/`, `hooks/`, `layouts/`, `routes/`, `services/`, `styles/`, `utils/`. Переиспользуемые компоненты: `Button`, `Card`, `Badge`, `Modal`, `Container`, `Loader`, `EmptyState`, `ErrorMessage`, `Tabs`.
- **Context API (4 контекста)**:
  - `ThemeContext` (`useTheme`) — светлая/тёмная тема с сохранением в `localStorage` и синхронизацией с системной темой.
  - `AuthContext` (`useAuth`) — учебная сессия пользователя (пароль **не сохраняется** и никуда не отправляется).
  - `TransactionsContext` (`useTransactions`) — CRUD-операции над транзакциями, расчёт баланса/доходов/расходов и сохранение в `localStorage`.
  - `CartContext` (`useCart`) — корзина, избранное и заказы через `useReducer` с сохранением в `localStorage`.
- **Побочные эффекты и cleanup**: `AbortController` при загрузке API и имитации загрузки транзакций, `clearTimeout` для debounce-поиска и toast-уведомлений, `removeEventListener` для клавиши `Escape`, клика вне меню, `resize`, `scroll` и `matchMedia`, динамическое обновление `document.title`.
- **Оптимизация производительности**:
  - `React.memo` на карточке товара `ProductCard` (предотвращает лишние перерендеры неизменившихся карточек).
  - `useMemo` для фильтрации/сортировки товаров, категорий расходов, KPI и значений всех провайдеров контекста.
  - `useCallback` для обработчиков `CartContext`, `TransactionsContext`, `MainLayout` и `TransactionHistory`.
  - Изоляция таймера `SavingsTimer` в `StatisticsSection`, чтобы секундный тик не перерисовывал графики и карточки статистики.
- **UX и доступность (A11y)**:
  - Семантические теги (`<header>`, `<nav>`, `<main>`, `<footer>`, `<article>`, `<section>`), skip-link для клавиатурной навигации, фокус-ловушка и закрытие по `Escape` в модальных окнах, `aria-*` атрибуты, `label`/`htmlFor`.
  - Shimmer-скелетоны для загрузки транзакций и каталога, оформленные состояния Empty/Error и страница 404.
  - Адаптивная вёрстка под десктоп, планшет и мобильные экраны.

> Примечание: авторизация и оформление заказов в FinTrack Market работают локально в браузере в учебных целях (без реальной оплаты и отправки паролей на сервер).
