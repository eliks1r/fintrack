import { NavLink } from 'react-router-dom';

function Navigation({ navItems, id, onNavigate }) {
  return (
    <nav className="navigation" id={id} aria-label="Main navigation">
      {/* Render navigation items using map() */}
      {navItems.map((item) => (
        <NavLink key={item.id} to={item.link} end={item.link === '/'} className={({ isActive }) => isActive ? 'navigation__active' : ''} onClick={onNavigate}>{item.label}</NavLink>
      ))}
    </nav>
  );
}

export default Navigation;
