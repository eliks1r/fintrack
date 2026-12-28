import { Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import ProtectedRoute from '../components/ProtectedRoute.jsx';
import HomePage from '../pages/Home/HomePage.jsx';
import ProductsPage from '../pages/Products/ProductsPage.jsx';
import ProductDetailsPage from '../pages/ProductDetails/ProductDetailsPage.jsx';
import FavoritesPage from '../pages/Favorites/FavoritesPage.jsx';
import CartPage from '../pages/Cart/CartPage.jsx';
import OrdersPage from '../pages/Profile/OrdersPage.jsx';
import AboutPage from '../pages/AboutPage.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import RegisterPage from '../pages/RegisterPage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';
import PlansPage from '../pages/PlansPage.jsx';
import ProfileOverviewPage from '../pages/ProfileOverviewPage.jsx';
import ProfilePage from '../pages/ProfilePage.jsx';
import ProfileSettingsPage from '../pages/ProfileSettingsPage.jsx';
import StatisticsPage from '../pages/StatisticsPage.jsx';
import TransactionDetailsPage from '../pages/TransactionDetailsPage.jsx';
import TransactionsPage from '../pages/TransactionsPage.jsx';

export default function AppRoutes() {
  return <Routes><Route path="/" element={<MainLayout />}>
    <Route index element={<HomePage />} />
    <Route path="products" element={<ProductsPage />} />
    <Route path="products/:id" element={<ProductDetailsPage />} />
    <Route path="favorites" element={<FavoritesPage />} />
    <Route path="cart" element={<CartPage />} />
    <Route path="transactions" element={<TransactionsPage />} />
    <Route path="transactions/:id" element={<TransactionDetailsPage />} />
    <Route path="statistics" element={<StatisticsPage />} />
    <Route path="plans" element={<PlansPage />} />
    <Route path="about" element={<AboutPage />} />
    <Route path="login" element={<LoginPage />} />
    <Route path="register" element={<RegisterPage />} />
    <Route element={<ProtectedRoute />}><Route path="profile" element={<ProfilePage />}>
      <Route index element={<ProfileOverviewPage />} />
      <Route path="orders" element={<OrdersPage />} />
      <Route path="settings" element={<ProfileSettingsPage />} />
    </Route></Route>
    <Route path="404" element={<NotFoundPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route></Routes>;
}
