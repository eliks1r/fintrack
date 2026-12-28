import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from './Button.jsx';
import Container from './Container.jsx';
import Logo from './Logo.jsx';
import Navigation from './Navigation.jsx';
import UserProfile from './UserProfile.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useTransactions } from '../context/TransactionsContext.jsx';
import { useCart } from '../context/CartContext.jsx';

function Header({ navItems, onAddTransaction, isMobile }) {
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { isLoading: transactionsLoading } = useTransactions();
  const { count, favorites } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onPointerDown = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [menuOpen]);

  useEffect(() => { if (!isMobile) setMenuOpen(false); }, [isMobile]);

  return (
    <header className="site-header">
      <Container maxWidth="1240px">
        <div className="site-header__inner">
          <Link to="/" className="site-header__brand" aria-label="FinTrack home">
            <Logo src="/logo.svg" altText="FinTrack Logo" width={128} height={34} />
          </Link>
          {/* navItems travel from App to Header to Navigation */}
          <div className="site-header__menu" ref={menuRef}>
            {isMobile && (
              <button
                type="button"
                className="site-header__menu-button"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span> Menu
              </button>
            )}
            {(!isMobile || menuOpen) && <Navigation navItems={navItems} id={isMobile ? 'mobile-navigation' : undefined} onNavigate={() => setMenuOpen(false)} />}
          </div>
          <div className="site-header__actions">
            <Link to="/favorites" className="header-store-link" aria-label={`Избранное, товаров: ${favorites.length}`}>
              <span aria-hidden="true" style={{ background: 'transparent', padding: 0, minWidth: 'auto', color: favorites.length ? '#d9465a' : 'inherit' }}>♥</span>
              <span>{favorites.length}</span>
            </Link>
            <Link to="/cart" className="header-store-link" aria-label={`Корзина, товаров: ${count}`}>Корзина <span>{count}</span></Link>
            <button
              type="button"
              className="header-icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
            </button>
            <Button
              text="+ Add"
              variant="primary"
              className="header-add-btn"
              onClick={onAddTransaction}
              isDisabled={transactionsLoading}
              aria-label="Add transaction"
            />
            {isAuthenticated ? <>
              <Link to="/profile" className="header-profile-link" aria-label="Open profile"><UserProfile user={user} /></Link>
              <button className="header-session-button" type="button" onClick={() => { logout(); navigate('/login', { replace: true }); }}>Logout</button>
            </> : <Link className="header-session-button" to="/login">Login</Link>}
          </div>
        </div>
      </Container>
    </header>
  );
}

export default Header;
