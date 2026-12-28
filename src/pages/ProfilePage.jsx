import { NavLink, Outlet, useOutletContext } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProfilePage() {
  const { user } = useAuth();
  const layoutActions = useOutletContext();
  return <div className="route-page">
    <section className="info-card profile-shell">
      <div className="profile-header">
        <img src={user?.avatarUrl || '/avatar-aidar.svg'} alt="" width="68" height="68" />
        <div>
          <span className="eyebrow">PERSONAL AREA</span>
          <h1 style={{ margin: '6px 0 4px' }}>Your profile</h1>
          <p style={{ margin: 0 }}>{user?.name} · {user?.role}{user?.email ? ` · ${user.email}` : ''}</p>
        </div>
      </div>
      <nav className="profile-tabs" aria-label="Profile navigation">
        <NavLink to="/profile" end className={({ isActive }) => isActive ? 'profile-tabs__active' : ''}>Overview</NavLink>
        <NavLink to="/profile/settings" className={({ isActive }) => isActive ? 'profile-tabs__active' : ''}>Settings</NavLink>
        <NavLink to="/profile/orders" className={({ isActive }) => isActive ? 'profile-tabs__active' : ''}>Мои заказы</NavLink>
      </nav>
      <Outlet context={layoutActions} />
    </section>
  </div>;
}
