import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import UserDetailsPage from './UserDetailsPage.jsx';
import UsersPage from './UsersPage.jsx';
import { deferred, posts, response, users } from '../test/apiFixtures.js';

function renderDetails(path = '/users/1') {
  return render(<MemoryRouter initialEntries={[path]}><Routes>
    <Route path="/users" element={<UsersPage />} /><Route path="/users/:id" element={<UserDetailsPage />} />
  </Routes></MemoryRouter>);
}

function mockDetails() {
  fetch.mockImplementation(async (url) => {
    if (url.endsWith('/posts')) return response(posts);
    if (url.endsWith('/users/1')) return response(users[0]);
    if (url.endsWith('/users')) return response(users);
    throw new Error(`Unexpected URL: ${url}`);
  });
}

describe('UserDetailsPage and routing', () => {
  it('supports direct navigation and displays user details and posts', async () => {
    mockDetails();
    renderDetails();
    expect(await screen.findByRole('heading', { name: 'Leanne Graham' })).toBeVisible();
    expect(screen.getByText('Gwenborough, Kulas Light, Apt. 556, 92998')).toBeVisible();
    expect(screen.getByText('hildegard.org')).toBeVisible();
    expect(await screen.findByRole('heading', { name: posts[0].title })).toBeVisible();
    expect(screen.getByText(posts[0].body)).toBeVisible();
    expect(fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users/1', expect.any(Object));
    expect(fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users/1/posts', expect.any(Object));
  });

  it('opens details from a user card and returns to the list', async () => {
    mockDetails();
    const user = userEvent.setup();
    renderDetails('/users');
    await user.click(await screen.findByRole('link', { name: 'Подробнее: Leanne Graham' }));
    expect(await screen.findByRole('heading', { name: 'Публикации пользователя' })).toBeVisible();
    await user.click(screen.getByRole('link', { name: '← Назад' }));
    expect(await screen.findByRole('heading', { name: 'Каталог пользователей' })).toBeVisible();
    expect(await screen.findByRole('link', { name: 'Подробнее: Ervin Howell' })).toBeVisible();
  });

  it('shows and retries a user HTTP error', async () => {
    fetch.mockImplementation(async (url) => url.endsWith('/posts') ? response(posts) : { ok: false, status: 404 });
    const user = userEvent.setup();
    renderDetails();
    expect(await screen.findByRole('alert')).toHaveTextContent('HTTP 404');
    fetch.mockResolvedValueOnce(response(users[0]));
    await user.click(screen.getByRole('button', { name: 'Повторить запрос' }));
    expect(await screen.findByRole('heading', { name: 'Leanne Graham' })).toBeVisible();
  });

  it('shows posts loading separately from user details', async () => {
    const pendingPosts = deferred();
    fetch.mockImplementation((url) => url.endsWith('/posts') ? pendingPosts.promise : Promise.resolve(response(users[0])));
    renderDetails();
    await screen.findByRole('heading', { name: 'Leanne Graham' });
    expect(screen.getByText('Загрузка публикаций...')).toBeVisible();
    await act(async () => pendingPosts.resolve(response(posts)));
    expect(await screen.findByText(posts[0].title)).toBeVisible();
  });

  it('retries posts independently without losing the user details', async () => {
    fetch.mockImplementation(async (url) => url.endsWith('/posts') ? { ok: false, status: 500 } : response(users[0]));
    const user = userEvent.setup();
    renderDetails();
    expect(await screen.findByRole('alert')).toHaveTextContent('HTTP 500');
    expect(screen.getByRole('heading', { name: 'Leanne Graham' })).toBeVisible();
    fetch.mockResolvedValueOnce(response(posts));
    await user.click(screen.getByRole('button', { name: 'Повторить запрос' }));
    expect(await screen.findByRole('heading', { name: posts[0].title })).toBeVisible();
    expect(fetch.mock.calls.filter(([url]) => url.endsWith('/users/1'))).toHaveLength(1);
  });

  it('handles an empty posts response', async () => {
    fetch.mockImplementation(async (url) => response(url.endsWith('/posts') ? [] : users[0]));
    renderDetails();
    expect(await screen.findByText('Публикаций пока нет.')).toBeVisible();
  });

  it('rejects malformed user IDs without requests', () => {
    renderDetails('/users/invalid');
    expect(screen.getByRole('heading', { name: 'Пользователь не найден' })).toBeVisible();
    expect(fetch).not.toHaveBeenCalled();
  });
});
