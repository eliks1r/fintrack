import { StrictMode } from 'react';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import useFetch from './useFetch.js';
import { deferred, response } from '../test/apiFixtures.js';

function FetchExample({ url }) {
  const { data, loading, error, refetch } = useFetch(url);
  return <div>{loading ? <p role="status">Загрузка...</p> : error ? <p role="alert">{error}</p> : <p>{data?.title || 'Нет данных'}</p>}
    <button onClick={refetch}>Обновить</button></div>;
}

describe('useFetch reusable behavior', () => {
  it('loads arbitrary JSON from the supplied URL', async () => {
    fetch.mockResolvedValue(response({ title: 'Данные другого API' }));
    render(<FetchExample url="/another-api" />);
    expect(await screen.findByText('Данные другого API')).toBeVisible();
    expect(fetch).toHaveBeenCalledWith('/another-api', expect.objectContaining({ signal: expect.any(AbortSignal) }));
  });

  it('handles non-OK responses', async () => {
    fetch.mockResolvedValue({ ok: false, status: 404 });
    render(<FetchExample url="/missing" />);
    expect(await screen.findByRole('alert')).toHaveTextContent('HTTP 404');
  });

  it('handles JSON parsing failures without unhandled rejections', async () => {
    fetch.mockResolvedValue({ ok: true, json: vi.fn().mockRejectedValue(new SyntaxError('Invalid JSON')) });
    render(<FetchExample url="/broken-json" />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Не удалось загрузить данные');
    expect(screen.queryByText('Загрузка...')).not.toBeInTheDocument();
  });

  it('aborts the request when unmounted', () => {
    fetch.mockReturnValue(new Promise(() => {}));
    const { unmount } = render(<FetchExample url="/pending" />);
    const signal = fetch.mock.calls[0][1].signal;
    expect(signal.aborted).toBe(false);
    unmount();
    expect(signal.aborted).toBe(true);
  });

  it('ignores an old success even if the transport ignores abort', async () => {
    const oldRequest = deferred();
    const newRequest = deferred();
    fetch.mockReturnValueOnce(oldRequest.promise).mockReturnValueOnce(newRequest.promise);
    const { rerender } = render(<FetchExample url="/old" />);
    const oldSignal = fetch.mock.calls[0][1].signal;
    rerender(<FetchExample url="/new" />);
    expect(oldSignal.aborted).toBe(true);
    await act(async () => newRequest.resolve(response({ title: 'Свежие данные' })));
    expect(screen.getByText('Свежие данные')).toBeVisible();
    await act(async () => oldRequest.resolve(response({ title: 'Устаревшие данные' })));
    expect(screen.queryByText('Устаревшие данные')).not.toBeInTheDocument();
    expect(screen.getByText('Свежие данные')).toBeVisible();
  });

  it('ignores an old error without ending the newer loading state', async () => {
    const oldRequest = deferred();
    const newRequest = deferred();
    fetch.mockReturnValueOnce(oldRequest.promise).mockReturnValueOnce(newRequest.promise);
    const { rerender } = render(<FetchExample url="/old" />);
    rerender(<FetchExample url="/new" />);
    await act(async () => oldRequest.reject(new Error('Old failure')));
    expect(screen.getByRole('status')).toHaveTextContent('Загрузка...');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    await act(async () => newRequest.resolve(response({ title: 'Новый результат' })));
    expect(screen.getByText('Новый результат')).toBeVisible();
  });

  it('refetch aborts a pending request and starts a new one', async () => {
    const oldRequest = deferred();
    fetch.mockReturnValueOnce(oldRequest.promise).mockResolvedValueOnce(response({ title: 'Повторный результат' }));
    const user = userEvent.setup();
    render(<FetchExample url="/same-url" />);
    const oldSignal = fetch.mock.calls[0][1].signal;
    await user.click(screen.getByRole('button', { name: 'Обновить' }));
    expect(await screen.findByText('Повторный результат')).toBeVisible();
    expect(oldSignal.aborted).toBe(true);
    expect(fetch).toHaveBeenCalledTimes(2);
    await act(async () => oldRequest.resolve(response({ title: 'Старый результат' })));
    expect(screen.queryByText('Старый результат')).not.toBeInTheDocument();
  });

  it('cleans up StrictMode requests and displays the current response', async () => {
    fetch.mockImplementation((_url, { signal }) => new Promise((resolve, reject) => {
      signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
      queueMicrotask(() => resolve(response({ title: 'StrictMode работает' })));
    }));
    render(<StrictMode><FetchExample url="/strict" /></StrictMode>);
    expect(await screen.findByText('StrictMode работает')).toBeVisible();
    expect(fetch.mock.calls[0][1].signal.aborted).toBe(true);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('pauses for a null URL and clears previous data', async () => {
    fetch.mockResolvedValue(response({ title: 'Старые данные' }));
    const { rerender } = render(<FetchExample url="/data" />);
    await screen.findByText('Старые данные');
    rerender(<FetchExample url={null} />);
    expect(screen.getByText('Нет данных')).toBeVisible();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
