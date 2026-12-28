import { Link } from 'react-router-dom';
import Container from './Container.jsx';
import Logo from './Logo.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

function Footer({ copyrightText, socialLinks }) {
  const { theme } = useTheme();
  return (
    <footer className="site-footer" data-theme={theme}>
      <Container maxWidth="1240px">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <Logo src="/logo.svg" altText="FinTrack Logo" width={132} height={36} />
            <p>Simple tools for a clearer financial picture — track income, expenses, savings goals, and explore FinTrack Market in one workspace.</p>
            <div className="site-footer__links" aria-label="Social links">
              {socialLinks.map((link) => (
                <a key={link.platform} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.platform}>
                  <span aria-hidden="true">{link.icon}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="site-footer__col">
            <h3>Finance</h3>
            <nav className="site-footer__nav" aria-label="Finance footer links">
              <Link to="/">Dashboard</Link>
              <Link to="/statistics">Analytics</Link>
              <Link to="/transactions">Transactions</Link>
              <Link to="/plans">Plans</Link>
              <Link to="/about">About</Link>
            </nav>
          </div>
          <div className="site-footer__col">
            <h3>Market &amp; Account</h3>
            <nav className="site-footer__nav" aria-label="Market footer links">
              <Link to="/products">Каталог товаров</Link>
              <Link to="/favorites">Сохранённые товары</Link>
              <Link to="/cart">Оформление заказа</Link>
              <Link to="/profile">Account Overview</Link>
              <Link to="/register">Регистрация</Link>
            </nav>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>{copyrightText}</span>
          <span>Made for smarter everyday money decisions · SFT6311 Final Project</span>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
