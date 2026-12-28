import { act, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import useDebounce from './useDebounce.js';

function DebounceExample({ value, delay }) {
  return <output aria-label="Результат">{useDebounce(value, delay)}</output>;
}

it('useDebounce uses its default 500ms delay', async () => {
  vi.useFakeTimers();
  const { rerender } = render(<DebounceExample value="first" />);
  rerender(<DebounceExample value="second" />);
  await act(async () => { await vi.advanceTimersByTimeAsync(499); });
  expect(screen.getByLabelText('Результат')).toHaveTextContent('first');
  await act(async () => { await vi.advanceTimersByTimeAsync(1); });
  expect(screen.getByLabelText('Результат')).toHaveTextContent('second');
});

it('useDebounce supports a custom delay and cleans its timeout on unmount', async () => {
  vi.useFakeTimers();
  const { rerender, unmount } = render(<DebounceExample value="first" delay={100} />);
  rerender(<DebounceExample value="second" delay={100} />);
  await act(async () => { await vi.advanceTimersByTimeAsync(100); });
  expect(screen.getByLabelText('Результат')).toHaveTextContent('second');
  rerender(<DebounceExample value="third" delay={100} />);
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});
