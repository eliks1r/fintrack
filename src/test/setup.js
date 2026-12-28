import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
  vi.stubGlobal('scrollTo', vi.fn());
  // RTL's microtask drain detects fake timers through the Jest-compatible API.
  vi.stubGlobal('jest', { advanceTimersByTime: vi.advanceTimersByTime });
  // An unmocked API call must never reach the real network in this suite.
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Unmocked request')));
});

afterEach(() => {
  cleanup();
  vi.clearAllTimers();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
