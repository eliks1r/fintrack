import UserCard from './UserCard.jsx';

export default function UserList({ users }) {
  if (!users.length) return <div className="lab-empty" role="status">
    <h2>Пользователи не найдены</h2><p>Измените фильтры или очистите поиск.</p>
  </div>;
  return <ul className="users-grid" aria-label="Пользователи">
    {users.map((user) => <li key={user.id}><UserCard user={user} /></li>)}
  </ul>;
}
