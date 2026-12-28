import { useState } from 'react';
import { ApiError, ApiLoading } from '../components/ApiFeedback.jsx';
import UserList from '../components/UserList.jsx';
import useDebounce from '../hooks/useDebounce.js';
import useFetch from '../hooks/useFetch.js';

export default function UsersPage() {
  const { data, loading, error, refetch } = useFetch('https://jsonplaceholder.typicode.com/users');
  const [search, setSearch] = useState('');
  const [company, setCompany] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  const users = data ?? [];
  const companies = [...new Set(users.map((user) => user.company?.name).filter(Boolean))].sort();
  
  const query = (search.trim() ? debouncedSearch : '').trim().toLocaleLowerCase();
  const filteredUsers = users.filter((user) => user.name.toLocaleLowerCase().includes(query)
    && (!company || user.company?.name === company));

  function clearSearch() {
    setSearch('');
    setCompany('');
  }

  return <div className="route-page lab-page modern-lab" lang="ru">
    <div className="page-intro lab-intro">
      <div><span className="eyebrow">Сообщество FinTrack</span>
        <h1>Каталог пользователей</h1><p>Найдите человека, его компанию и публикации.</p></div>
      <span className="badge badge--green lab-cart">JSONPlaceholder</span>
    </div>
    <section className="info-card lab-panel users-toolbar" aria-label="Поиск и фильтрация">
      <div className="lab-field"><label htmlFor="users-search">Поиск по имени</label>
        <input id="users-search" type="search" placeholder="Введите имя пользователя" value={search} onChange={(event) => setSearch(event.target.value)} aria-describedby="users-search-hint" />
        <small id="users-search-hint" className="lab-muted">Поиск через 500 мс после ввода</small>
      </div>
      <div className="lab-field"><label htmlFor="users-company">Компания</label>
        <select id="users-company" value={company} onChange={(event) => setCompany(event.target.value)}>
          <option value="">Все компании</option>{companies.map((name) => <option key={name} value={name}>{name}</option>)}
        </select>
      </div>
      <button className="button button--outline" type="button" onClick={clearSearch}>Очистить поиск</button>
    </section>
    {loading ? <ApiLoading /> : error ? <ApiError error={error} onRetry={refetch} /> : <>
      <div className="lab-results-bar"><p role="status">Найдено: <strong>{filteredUsers.length}</strong> из {users.length}</p>
        <button type="button" className="button button--outline" onClick={refetch}>Повторить запрос</button></div>
      <UserList users={filteredUsers} />
    </>}
  </div>;
}
