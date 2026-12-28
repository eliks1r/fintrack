import { useTheme } from '../context/ThemeContext.jsx';

function StatCard({ title, value, change, isPositive, contextLabel = 'vs. last month' }) {
  const { theme } = useTheme();
  return (
    <article className="stat-card" data-theme={theme}>
      <div className="stat-card__top">
        <span>{title}</span>
        <span className={`stat-card__icon ${isPositive ? 'stat-card__icon--positive' : 'stat-card__icon--negative'}`} aria-hidden="true">
          {isPositive ? '↗' : '↘'}
        </span>
      </div>
      <strong>{value}</strong>
      <div className="stat-card__footer">
        <span className={isPositive ? 'change change--positive' : 'change change--negative'}>{change}</span>
        <span>{contextLabel}</span>
      </div>
    </article>
  );
}

export default StatCard;
