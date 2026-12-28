import { Link } from 'react-router-dom';

export default function UserCard({ user }) {
  const initials = user.name.split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]).join('');
  return <article className="info-card lab-panel user-card" aria-labelledby={`user-${user.id}`}>
    <div className="user-card-heading">
      <span className="user-avatar" aria-hidden="true">{initials}</span>
      <div><h2 id={`user-${user.id}`}>{user.name}</h2><p>@{user.username}</p></div>
    </div>
    <dl className="lab-user-data">
      <div><dt>Электронная почта</dt><dd><a href={`mailto:${user.email}`}>{user.email}</a></dd></div>
      <div><dt>Телефон</dt><dd><a href={`tel:${user.phone}`}>{user.phone}</a></dd></div>
      <div><dt>Компания</dt><dd>{user.company?.name || 'Не указана'}</dd></div>
    </dl>
    <Link className="button button--outline" to={`/users/${user.id}`} aria-label={`Подробнее: ${user.name}`}>Подробнее <span aria-hidden="true">↗</span></Link>
  </article>;
}
