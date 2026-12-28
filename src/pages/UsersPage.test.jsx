import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import UsersPage from './UsersPage.jsx';
import { deferred, response, users } from '../test/apiFixtures.js';

function renderUsers() {
  return render(<MemoryRouter><UsersPage /></MemoryRouter>);
}

async function loadedUsers() {
  fetch.mockResolvedValue(response(users));
  renderUsers();
  await screen.findByRole('heading', { name: 'Leanne Graham' });
}

describe('UsersPage', () => {
  it('displays accessible loading while a request is pending', () => {
    fetch.mockReturnValue(new Promise(() => {}));
    renderUsers();
    expect(screen.getByRole('status')).toHaveTextContent('Загрузка...');
  });

  it('displays API results and all required card fields', async () => {
    await loadedUsers();
    expect(screen.getByRole('heading', { name: 'Leanne Graham' })).toBeVisible();
    expect(screen.getByText('@Bret')).toBeVisible();
    expect(screen.getByRole('link', { name: 'leanne@example.com' })).toHaveAttribute('href', 'mailto:leanne@example.com');
    expect(screen.getByText('1-770-736-8031')).toBeVisible();
    expect(screen.getAllByText('Romaguera').length).toBeGreaterThan(0);
    expect(screen.getAllByRole('article')).toHaveLength(3);
  });

  it('displays a useful network error', async () => {
    fetch.mockRejectedValue(new TypeError('Failed to fetch'));
    renderUsers();
    expect(await screen.findByRole('alert')).toHaveTextContent('Проверьте подключение');
    expect(screen.queryByText('Загрузка...')).not.toBeInTheDocument();
  });

  it('displays an HTTP error without trying to parse the response', async () => {
    const json = vi.fn();
    fetch.mockResolvedValue({ ok: false, status: 503, json });
    renderUsers();
    expect(await screen.findByRole('alert')).toHaveTextContent('HTTP 503');
    expect(json).not.toHaveBeenCalled();
  });

  it('searches case-insensitively at 500ms without another request', async () => {
    await loadedUsers();
    vi.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    await user.type(screen.getByRole('searchbox', { name: 'Поиск по имени' }), 'lEaNnE');
    await act(async () => { await vi.advanceTimersByTimeAsync(499); });
    expect(screen.getAllByRole('article')).toHaveLength(3);
    await act(async () => { await vi.advanceTimersByTimeAsync(1); });
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Leanne Graham' })).toBeVisible();
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('restarts the debounce when typing continues', async () => {
    await loadedUsers();
    vi.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    await user.type(screen.getByRole('searchbox'), 'Er');
    await act(async () => { await vi.advanceTimersByTimeAsync(300); });
    await user.type(screen.getByRole('searchbox'), 'vin');
    await act(async () => { await vi.advanceTimersByTimeAsync(499); });
    expect(screen.getAllByRole('article')).toHaveLength(3);
    await act(async () => { await vi.advanceTimersByTimeAsync(1); });
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Ervin Howell' })).toBeVisible();
  });

  it('retries after an error with a fresh request and recovers', async () => {
    const retry = deferred();
    fetch.mockRejectedValueOnce(new Error('Offline')).mockReturnValueOnce(retry.promise);
    const user = userEvent.setup();
    renderUsers();
    await screen.findByRole('alert');
    await user.click(screen.getByRole('button', { name: 'Повторить запрос' }));
    expect(screen.getByText('Загрузка...')).toBeVisible();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    await act(async () => retry.resolve(response(users)));
    expect(await screen.findByRole('heading', { name: 'Leanne Graham' })).toBeVisible();
    expect(fetch).toHaveBeenCalledTimes(2);
    expect(fetch.mock.calls[1][1].signal).not.toBe(fetch.mock.calls[0][1].signal);
  });

  it('refreshes an already successful request', async () => {
    const user = userEvent.setup();
    await loadedUsers();
    fetch.mockResolvedValueOnce(response([users[1]]));
    await user.click(screen.getByRole('button', { name: 'Повторить запрос' }));
    expect(await screen.findByRole('heading', { name: 'Ervin Howell' })).toBeVisible();
    expect(screen.queryByRole('heading', { name: 'Leanne Graham' })).not.toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('filters by company locally', async () => {
    const user = userEvent.setup();
    await loadedUsers();
    await user.selectOptions(screen.getByRole('combobox', { name: 'Компания' }), 'Romaguera');
    expect(screen.getAllByRole('article')).toHaveLength(2);
    expect(screen.queryByRole('heading', { name: 'Ervin Howell' })).not.toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('combines company and name filters', async () => {
    await loadedUsers();
    vi.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    await user.selectOptions(screen.getByRole('combobox'), 'Romaguera');
    await user.type(screen.getByRole('searchbox'), 'clementine');
    await act(async () => { await vi.advanceTimersByTimeAsync(500); });
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Clementine Bauch' })).toBeVisible();
  });

  it('displays the exact no-results feedback', async () => {
    await loadedUsers();
    vi.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    await user.type(screen.getByPlaceholderText('Введите имя пользователя'), 'НетТакогоИмени');
    await act(async () => { await vi.advanceTimersByTimeAsync(500); });
    expect(screen.getByText('Пользователи не найдены', { exact: true })).toBeVisible();
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });

  it('clears search and company immediately, restoring the full list', async () => {
    await loadedUsers();
    vi.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    await user.type(screen.getByRole('searchbox'), 'Leanne');
    await user.selectOptions(screen.getByRole('combobox'), 'Deckow');
    await act(async () => { await vi.advanceTimersByTimeAsync(500); });
    expect(screen.getByText('Пользователи не найдены')).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Очистить поиск' }));
    expect(screen.getByRole('searchbox')).toHaveValue('');
    expect(screen.getByRole('combobox')).toHaveValue('');
    expect(screen.getAllByRole('article')).toHaveLength(3);
    await act(async () => { await vi.advanceTimersByTimeAsync(500); });
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('handles an empty successful API response', async () => {
    fetch.mockResolvedValue(response([]));
    renderUsers();
    expect(await screen.findByText('Пользователи не найдены')).toBeVisible();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('links each card to its dynamic details route', async () => {
    await loadedUsers();
    expect(screen.getByRole('link', { name: 'Подробнее: Leanne Graham' })).toHaveAttribute('href', '/users/1');
  });
});
