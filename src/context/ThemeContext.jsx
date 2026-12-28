import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);
const STORAGE_KEY = 'fintrack-theme';

export function ThemeProvider({ children }) {
  const [manualTheme, setManualTheme] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'dark' || saved === 'light' ? saved : null;
  });
  const [systemTheme, setSystemTheme] = useState('light');

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => setSystemTheme(media.matches ? 'dark' : 'light');
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  const theme = manualTheme ?? systemTheme;
  function setTheme(value) {
    if (value !== 'dark' && value !== 'light') return;
    setManualTheme(value);
    localStorage.setItem(STORAGE_KEY, value);
  }
  function toggleTheme() { setTheme(theme === 'dark' ? 'light' : 'dark'); }

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}

