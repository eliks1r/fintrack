import { ThemeProvider } from './ThemeContext.jsx';
import { AuthProvider } from './AuthContext.jsx';
import { TransactionsProvider } from './TransactionsContext.jsx';
import { CartProvider } from './CartContext.jsx';
export default function AppProviders({ children }) {
  return <ThemeProvider><AuthProvider><TransactionsProvider><CartProvider>{children}</CartProvider></TransactionsProvider></AuthProvider></ThemeProvider>;
}
