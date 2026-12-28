import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import MainLayout from './MainLayout.jsx';
import { ThemeProvider } from '../context/ThemeContext.jsx';
import { AuthProvider } from '../context/AuthContext.jsx';
import { TransactionsProvider } from '../context/TransactionsContext.jsx';
import { CartProvider } from '../context/CartContext.jsx';
import App from '../App.jsx';
import RegisterPage from '../pages/RegisterPage.jsx';
import CatalogPage from '../pages/CatalogPage.jsx';
import ProductsPage from '../pages/Products/ProductsPage.jsx';
import UsersPage from '../pages/UsersPage.jsx';
import UserDetailsPage from '../pages/UserDetailsPage.jsx';
import TasksPage from '../pages/TasksPage.jsx';
import { response, users, posts } from '../test/apiFixtures.js';

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
  vi.stubGlobal('scrollTo', vi.fn());
});

function renderLayout(path = '/') {
  return render(<MemoryRouter initialEntries={[path]}><ThemeProvider><AuthProvider><TransactionsProvider><CartProvider>
    <Routes><Route element={<MainLayout />}>
      <Route path="/" element={<App />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/catalog" element={<CatalogPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/users" element={<UsersPage />} />
      <Route path="/users/:id" element={<UserDetailsPage />} />
      <Route path="/tasks" element={<TasksPage />} />
    </Route></Routes>
  </CartProvider></TransactionsProvider></AuthProvider></ThemeProvider></MemoryRouter>);
}

describe('FinTrack layout', () => {
  it('keeps the main finance navigation', () => {
    renderLayout('/');
    const navigation = within(screen.getByRole('navigation', { name: 'Main navigation' }));
    for (const label of ['Dashboard', 'Analytics', 'Transactions', 'Plans', 'About', 'Магазин']) {
      expect(navigation.getByRole('link', { name: label })).toBeVisible();
    }
  });

  it('preserves the original dashboard', () => {
    renderLayout();
    expect(screen.getByRole('heading', { name: 'Take control of your money' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'View all transactions →' })).toHaveAttribute('href', '/transactions');
  });

  it('navigates to the catalog and sets its page title', async () => {
    fetch.mockResolvedValue(response({ products: [] }));
    const user = userEvent.setup();
    renderLayout('/');
    await user.click(screen.getByRole('link', { name: 'Магазин' }));
    expect(await screen.findByRole('heading', { name: 'Магазин товаров' })).toBeVisible();
    expect(document.title).toBe('Магазин товаров | FinTrack');
  });
});
