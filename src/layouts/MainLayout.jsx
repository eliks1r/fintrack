import { useCallback, useEffect, useMemo, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Container from '../components/Container.jsx';
import Footer from '../components/Footer.jsx';
import Header from '../components/Header.jsx';
import Modal from '../components/Modal.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useTransactions } from '../context/TransactionsContext.jsx';

const navItems = [
  { id: 1, label: 'Dashboard', link: '/' },
  { id: 2, label: 'Analytics', link: '/statistics' },
  { id: 3, label: 'Transactions', link: '/transactions' },
  { id: 4, label: 'Plans', link: '/plans' },
  { id: 5, label: 'About', link: '/about' },
  { id: 12, label: 'Магазин', link: '/products' },
];
const socialLinks = [
  { platform: 'Instagram', url: 'https://www.instagram.com/', icon: 'Instagram' },
  { platform: 'Telegram', url: 'https://telegram.org/', icon: 'Telegram' },
  { platform: 'LinkedIn', url: 'https://www.linkedin.com/', icon: 'LinkedIn' },
];

export default function MainLayout() {
  const { theme } = useTheme();
  const { removeTransaction } = useTransactions();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const titles = {
      '/': 'Dashboard',
      '/transactions': 'Transactions',
      '/statistics': 'Analytics',
      '/plans': 'Plans',
      '/about': 'About',
      '/login': 'Login',
      '/profile': 'Profile',
      '/profile/settings': 'Settings',
      '/profile/orders': 'Мои заказы',
      '/register': 'Регистрация',
      '/products': 'Магазин товаров',
      '/favorites': 'Избранное',
      '/cart': 'Корзина',
    };
    const title =
      titles[location.pathname] ||
      (location.pathname.startsWith('/transactions/') ? 'Transaction Details'
        : location.pathname.startsWith('/products/') ? 'Товар'
          : 'Page Not Found');
    document.title = `${title} | FinTrack`;
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(100, window.scrollY / max * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const openAdd = useCallback(() => { setEditingTransaction(null); setIsModalOpen(true); }, []);
  const openEdit = useCallback((transaction) => { setEditingTransaction(transaction); setIsModalOpen(true); }, []);
  const closeModal = useCallback(() => { setIsModalOpen(false); }, []);
  const notify = useCallback((message) => setToast({ message }), []);
  const onSaved = useCallback((action, id) => {
    closeModal();
    setToast({ message: action === 'updated' ? 'Transaction updated successfully' : 'Transaction added successfully' });
    if (action === 'added') navigate('/transactions');
    else if (location.pathname.startsWith('/transactions/')) navigate(`/transactions/${id}`);
  }, [closeModal, location.pathname, navigate]);
  const deleteTransaction = useCallback((id) => {
    removeTransaction(id);
    setToast({ message: 'Transaction deleted successfully' });
    if (location.pathname.startsWith('/transactions/')) navigate('/transactions');
  }, [location.pathname, navigate, removeTransaction]);

  const outletContext = useMemo(
    () => ({ openAdd, openEdit, deleteTransaction, notify }),
    [openAdd, openEdit, deleteTransaction, notify]
  );

  return (
    <div className={`app${theme === 'dark' ? ' dark' : ''}${isMobile ? ' is-mobile' : ''}`}>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <Header navItems={navItems} onAddTransaction={openAdd} isMobile={isMobile} />
      <main id="main-content" className="route-main"><Container maxWidth="1240px"><Outlet context={outletContext} /></Container></main>
      <Footer copyrightText="© 2026 FinTrack. All rights reserved." socialLinks={socialLinks} />
      <Modal isOpen={isModalOpen} title={editingTransaction ? 'Edit transaction' : 'Add transaction'} onClose={closeModal} onSaved={onSaved} transaction={editingTransaction} />
      {toast && <div className="toast" role="status"><span aria-hidden="true">✓</span> {toast.message}</div>}
    </div>
  );
}
