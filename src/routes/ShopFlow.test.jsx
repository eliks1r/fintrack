import { act, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderApp } from '../test/renderApp.jsx';
import { demoSession, mockShopApi, products } from '../test/shopFixtures.js';
import { deferred, response } from '../test/apiFixtures.js';
import { SHOP_STORAGE_KEY } from '../context/CartContext.jsx';

beforeEach(mockShopApi);
async function enterLogin(user) {
  await user.type(screen.getByRole('textbox', { name: 'Имя' }), 'Айдар');
  await user.type(screen.getByRole('textbox', { name: 'Email' }), 'aidar@example.com');
  await user.type(screen.getByLabelText('Пароль'), 'demo123');
  await user.selectOptions(screen.getByRole('combobox', { name: 'Страна' }), 'Казахстан');
  await user.click(screen.getByRole('checkbox', { name: 'Понимаю, что это учебный вход' }));
  await user.click(screen.getByRole('button', { name: 'Войти' }));
}
async function loadCatalog() {
  renderApp('/products');
  await screen.findByRole('heading', { name: 'Green Backpack' });
}

describe('Integrated Online Store', () => {
  it('loads products from the API through the real routes', async () => {
    await loadCatalog();
    expect(screen.getByRole('heading', { name: 'Магазин товаров' })).toBeVisible();
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(fetch).toHaveBeenCalledWith('https://dummyjson.com/products?limit=0', expect.objectContaining({ signal: expect.any(AbortSignal) }));
    expect(screen.getByRole('button', { name: 'В корзину: Blue Backpack' })).toBeDisabled();
  });
  it('shows catalog loading before the API settles', async () => {
    const request = deferred(); fetch.mockReturnValue(request.promise);
    renderApp('/products'); expect(screen.getByText('Загрузка...')).toBeVisible();
    await act(async () => request.resolve(response({ products })));
    expect(await screen.findByRole('heading', { name: 'Green Backpack' })).toBeVisible();
  });
  it('recovers from a catalog HTTP error with retry', async () => {
    fetch.mockResolvedValueOnce({ ok: false, status: 503 });
    const user = userEvent.setup(); renderApp('/products');
    expect(await screen.findByRole('alert')).toHaveTextContent('HTTP 503');
    await user.click(screen.getByRole('button', { name: 'Повторить запрос' }));
    expect(await screen.findByRole('heading', { name: 'Green Backpack' })).toBeVisible();
    expect(fetch).toHaveBeenCalledTimes(2);
  });
  it('searches after 500ms without refetching and clears an empty result', async () => {
    await loadCatalog(); vi.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    await user.type(screen.getByRole('searchbox', { name: 'Поиск товаров' }), 'LAMP');
    await act(async () => { await vi.advanceTimersByTimeAsync(499); }); expect(screen.getAllByRole('article')).toHaveLength(3);
    await act(async () => { await vi.advanceTimersByTimeAsync(1); }); expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Desk Lamp' })).toBeVisible(); expect(fetch).toHaveBeenCalledTimes(1);
    await user.clear(screen.getByRole('searchbox')); await user.type(screen.getByRole('searchbox'), 'nothing');
    await act(async () => { await vi.advanceTimersByTimeAsync(500); }); expect(screen.getByText('Товары не найдены')).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Сбросить фильтры' })); expect(screen.getAllByRole('article')).toHaveLength(3);
  });
  it('reads search, category and sort from URL parameters', async () => {
    renderApp('/products?q=backpack&category=bags&sort=price-desc');
    await screen.findByRole('heading', { name: 'Green Backpack' });
    expect(screen.getByRole('searchbox')).toHaveValue('backpack');
    expect(screen.getByRole('combobox', { name: 'Категория товара' })).toHaveValue('bags');
    const list = within(screen.getByRole('list', { name: 'Товары' }));
    expect(list.getAllByRole('heading').map((heading) => heading.textContent)).toEqual(['Blue Backpack', 'Green Backpack']);
  });
  it('combines category and price sorting locally', async () => {
    const user = userEvent.setup(); await loadCatalog();
    await user.selectOptions(screen.getByRole('combobox', { name: 'Категория товара' }), 'bags');
    await user.selectOptions(screen.getByRole('combobox', { name: 'Сортировка товаров' }), 'price-asc');
    expect(screen.getAllByRole('article')).toHaveLength(2);
    expect(within(screen.getByRole('list', { name: 'Товары' })).getAllByRole('heading').map((heading) => heading.textContent)).toEqual(['Green Backpack', 'Blue Backpack']);
    expect(fetch).toHaveBeenCalledTimes(1);
  });
  it('opens a product, switches real compound Tabs and navigates back', async () => {
    const user = userEvent.setup(); await loadCatalog();
    await user.click(screen.getByRole('link', { name: 'Green Backpack' }));
    expect(await screen.findByRole('heading', { name: 'Green Backpack', level: 1 })).toBeVisible();
    expect(screen.getByRole('tabpanel')).toHaveTextContent('A useful green backpack.');
    await user.click(screen.getByRole('tab', { name: 'Доставка' })); expect(screen.getByRole('tabpanel')).toHaveTextContent('Условия доставки');
    await user.click(screen.getByRole('button', { name: '← Назад к товарам' }));
    expect(await screen.findByRole('heading', { name: 'Магазин товаров' })).toBeVisible();
  });
  it('supports direct product navigation and adding from details', async () => {
    const user = userEvent.setup(); renderApp('/products/1');
    await screen.findByRole('heading', { name: 'Green Backpack' });
    await user.click(screen.getByRole('button', { name: 'В корзину' })); expect(screen.getByText('В корзине: 1')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Корзина, товаров: 1' })).toBeVisible();
  });
  it('adds, changes quantity, enforces stock and removes a cart item', async () => {
    const user = userEvent.setup(); await loadCatalog();
    await user.click(screen.getByRole('button', { name: 'В корзину: Green Backpack' }));
    await user.click(screen.getByRole('link', { name: 'Корзина, товаров: 1' }));
    expect(screen.getByRole('heading', { name: 'Корзина', level: 1 })).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Увеличить количество: Green Backpack' }));
    expect(screen.getByRole('spinbutton', { name: 'Количество Green Backpack' })).toHaveValue(2);
    expect(screen.getAllByText(/40,00/).length).toBeGreaterThan(0);
    await user.click(screen.getByRole('button', { name: 'Увеличить количество: Green Backpack' }));
    expect(screen.getByRole('button', { name: 'Увеличить количество: Green Backpack' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'Уменьшить количество: Green Backpack' }));
    expect(screen.getByRole('spinbutton')).toHaveValue(2);
    await user.click(screen.getByRole('button', { name: 'Удалить из корзины: Green Backpack' }));
    expect(screen.getByText('Корзина пуста')).toBeVisible(); expect(screen.getByRole('link', { name: 'Корзина, товаров: 0' })).toBeVisible();
  });
  it('shares favorites between catalog and favorites page', async () => {
    const user = userEvent.setup(); await loadCatalog();
    await user.click(screen.getByRole('button', { name: 'Избранное: Green Backpack' }));
    await user.click(screen.getByRole('link', { name: 'Избранное, товаров: 1' }));
    expect(screen.getAllByRole('article')).toHaveLength(1);
    await user.click(screen.getByRole('button', { name: 'Избранное: Green Backpack' }));
    expect(screen.getByText('В избранном пока пусто')).toBeVisible();
  });
  it('restores persisted cart and favorites after remount', async () => {
    const user = userEvent.setup(); const app = renderApp('/products');
    await screen.findByRole('heading', { name: 'Green Backpack' });
    await user.click(screen.getByRole('button', { name: 'В корзину: Green Backpack' }));
    await user.click(screen.getByRole('button', { name: 'Избранное: Green Backpack' }));
    app.unmount(); renderApp('/cart');
    expect(screen.getByRole('heading', { name: 'Green Backpack' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Избранное, товаров: 1' })).toBeVisible();
  });
  it('handles corrupt persisted data without crashing', () => {
    localStorage.setItem(SHOP_STORAGE_KEY, '{broken'); renderApp('/cart');
    expect(screen.getByText('Корзина пуста')).toBeVisible();
  });
  it('redirects an unauthenticated nested profile route to login and returns after login', async () => {
    const user = userEvent.setup(); renderApp('/profile/orders');
    expect(await screen.findByRole('heading', { name: 'Вход в профиль' })).toBeVisible();
    await enterLogin(user);
    expect(await screen.findByRole('heading', { name: 'Мои заказы' })).toBeVisible(); expect(screen.getByText('Заказов пока нет')).toBeVisible();
  });
  it('validates and resets the controlled login form', async () => {
    const user = userEvent.setup(); renderApp('/login');
    await user.click(screen.getByRole('button', { name: 'Войти' })); expect(screen.getAllByRole('alert')).toHaveLength(5);
    await user.type(screen.getByRole('textbox', { name: 'Имя' }), 'Тест');
    await user.click(screen.getByRole('button', { name: 'Сбросить' })); expect(screen.getByRole('textbox', { name: 'Имя' })).toHaveValue('');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
  it('registers with the preserved controlled form and opens the protected profile', async () => {
    const user = userEvent.setup(); renderApp('/register');
    await user.type(screen.getByRole('textbox', { name: 'Имя' }), 'Айдар');
    await user.type(screen.getByRole('textbox', { name: 'Email' }), 'aidar@example.com');
    await user.type(screen.getByLabelText('Пароль'), 'demo123');
    await user.type(screen.getByRole('spinbutton', { name: 'Возраст' }), '21');
    await user.selectOptions(screen.getByRole('combobox', { name: 'Страна' }), 'Казахстан');
    await user.click(screen.getByRole('radio', { name: 'Мужской' })); await user.click(screen.getByRole('checkbox', { name: 'React' }));
    await user.click(screen.getByRole('button', { name: 'Зарегистрироваться' }));
    expect(screen.getByText('Форма успешно отправлена')).toBeVisible();
    expect(localStorage.getItem('fintrack-demo-session')).not.toContain('demo123');
    await user.click(screen.getByRole('link', { name: 'Профиль создан — перейти в личный кабинет →' }));
    expect(await screen.findByRole('heading', { name: 'Your profile' })).toBeVisible();
  });
  it('completes checkout, empties the cart and creates an order in the nested profile', async () => {
    localStorage.setItem('fintrack-demo-session', JSON.stringify(demoSession));
    const user = userEvent.setup(); await loadCatalog();
    await user.click(screen.getByRole('button', { name: 'В корзину: Green Backpack' }));
    await user.click(screen.getByRole('link', { name: 'Корзина, товаров: 1' }));
    await user.click(screen.getByRole('button', { name: 'Оформить учебный заказ' }));
    const dialog = screen.getByRole('dialog', { name: 'Подтвердить учебный заказ' });
    await user.click(within(dialog).getByRole('button', { name: 'Создать заказ' }));
    expect(await screen.findByRole('heading', { name: 'Мои заказы' })).toBeVisible();
    expect(screen.getByRole('heading', { name: /Заказ №/ })).toBeVisible(); expect(screen.getByRole('link', { name: 'Green Backpack' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Корзина, товаров: 0' })).toBeVisible();
  });
  it('requires login for checkout, then restores the cart page', async () => {
    const user = userEvent.setup(); await loadCatalog();
    await user.click(screen.getByRole('button', { name: 'В корзину: Green Backpack' })); await user.click(screen.getByRole('link', { name: 'Корзина, товаров: 1' }));
    await user.click(screen.getByRole('button', { name: 'Оформить учебный заказ' })); await screen.findByRole('heading', { name: 'Вход в профиль' });
    await enterLogin(user); expect(await screen.findByRole('heading', { name: 'Корзина', level: 1 })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Green Backpack' })).toBeVisible();
  });
  it('shows 404 for unknown URLs and an explicit /404 route', () => {
    const app = renderApp('/does-not-exist'); expect(screen.getByRole('heading', { name: 'Page Not Found' })).toBeVisible();
    app.unmount(); renderApp('/404'); expect(screen.getByRole('heading', { name: 'Page Not Found' })).toBeVisible();
  });
  it('handles an empty API catalog', async () => {
    fetch.mockResolvedValue(response({ products: [], total: 0 })); renderApp('/products');
    expect(await screen.findByText('Товары не найдены')).toBeVisible();
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });
  it('rejects a malformed product ID without an API request', () => {
    renderApp('/products/invalid'); expect(screen.getByRole('alert')).toHaveTextContent('Некорректный адрес товара.');
    expect(fetch).not.toHaveBeenCalled();
  });
  it('keeps orders scoped to the current demo profile', async () => {
    localStorage.setItem('fintrack-demo-session', JSON.stringify(demoSession));
    localStorage.setItem(SHOP_STORAGE_KEY, JSON.stringify({ products: {}, cart: {}, favorites: [], orders: [
      { id: 'another-person-order', userId: 'someone-else', date: '2026-11-13T10:00:00.000Z', items: [{ product: products[0], quantity: 1 }], total: 20 },
    ] }));
    renderApp('/profile/orders'); expect(await screen.findByText('Заказов пока нет')).toBeVisible();
    expect(screen.queryByText(/another-person/)).not.toBeInTheDocument();
  });
  it('logout protects the profile again', async () => {
    localStorage.setItem('fintrack-demo-session', JSON.stringify(demoSession));
    const user = userEvent.setup(); renderApp('/profile/orders');
    await screen.findByRole('heading', { name: 'Мои заказы' });
    await user.click(screen.getByRole('button', { name: 'Logout' }));
    expect(await screen.findByRole('heading', { name: 'Вход в профиль' })).toBeVisible();
    expect(localStorage.getItem('fintrack-demo-session')).toBeNull();
    await user.click(screen.getByRole('link', { name: 'Магазин' }));
    await screen.findByRole('heading', { name: 'Магазин товаров' });
    expect(screen.queryByRole('link', { name: 'Open profile' })).not.toBeInTheDocument();
  });
  it('exposes the dashboard and store through the real route tree', async () => {
    const user = userEvent.setup(); renderApp('/');
    expect(screen.getByRole('heading', { name: 'Take control of your money' })).toBeVisible();
    await user.click(screen.getByRole('link', { name: 'Магазин' }));
    expect(await screen.findByRole('heading', { name: 'Магазин товаров' })).toBeVisible();
  });
});
