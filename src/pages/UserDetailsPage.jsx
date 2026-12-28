import { Link, useParams } from 'react-router-dom';
import { ApiError, ApiLoading } from '../components/ApiFeedback.jsx';
import useFetch from '../hooks/useFetch.js';

export default function UserDetailsPage() {
  const { id } = useParams();
  const validId = /^\d+$/.test(id ?? '') && Number(id) > 0;
  const url = validId ? `https://jsonplaceholder.typicode.com/users/${id}` : null;
  const user = useFetch(url);
  const posts = useFetch(url ? `${url}/posts` : null);

  return <div className="route-page lab-page modern-lab" lang="ru">
    <Link className="button button--outline lab-back" to="/users">← Назад</Link>
    {!validId ? <div className="lab-empty" role="alert"><h1>Пользователь не найден</h1><p>Проверьте адрес страницы.</p></div>
      : user.loading ? <ApiLoading />
        : user.error ? <ApiError error={user.error} onRetry={user.refetch} />
          : user.data && <>
            <div className="page-intro lab-intro"><div><span className="eyebrow">Сообщество · Профиль пользователя</span><h1>{user.data.name}</h1><p>@{user.data.username}</p></div></div>
            <section className="info-card lab-panel" aria-label="Данные пользователя">
              <h2>Контактная информация</h2>
              <dl className="lab-user-data user-details-grid">
                <div><dt>Электронная почта</dt><dd><a href={`mailto:${user.data.email}`}>{user.data.email}</a></dd></div>
                <div><dt>Телефон</dt><dd><a href={`tel:${user.data.phone}`}>{user.data.phone}</a></dd></div>
                <div><dt>Компания</dt><dd>{user.data.company?.name || 'Не указана'}</dd></div>
                <div><dt>Сайт</dt><dd>{user.data.website || 'Не указан'}</dd></div>
                <div><dt>Адрес</dt><dd>{[user.data.address?.city, user.data.address?.street, user.data.address?.suite, user.data.address?.zipcode].filter(Boolean).join(', ') || 'Не указан'}</dd></div>
                <div><dt>О компании</dt><dd>{user.data.company?.catchPhrase || 'Нет описания'}</dd></div>
              </dl>
            </section>
            <section className="user-posts" aria-labelledby="posts-title"><h2 id="posts-title">Публикации пользователя</h2>
              {posts.loading ? <ApiLoading label="Загрузка публикаций..." />
                : posts.error ? <ApiError error={posts.error} onRetry={posts.refetch} />
                  : posts.data?.length ? <ul className="posts-list">{posts.data.map((post) => <li key={post.id}>
                    <article className="info-card lab-panel"><h3>{post.title}</h3><p>{post.body}</p></article>
                  </li>)}</ul> : <p className="lab-empty" role="status">Публикаций пока нет.</p>}
            </section>
          </>}
  </div>;
}
