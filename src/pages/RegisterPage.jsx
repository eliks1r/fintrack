import RegisterForm from '../components/RegisterForm.jsx';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function RegisterPage() {
  const { login, isAuthenticated } = useAuth();
  return <div className="route-page lab-page">
    <div className="page-intro lab-intro">
      <div>
        <h1>Регистрация пользователя</h1>
        <p>Создайте учебный профиль FinTrack. Пароль проверяется по формату, не сохраняется и не передаётся на сервер.</p>
      </div>
    </div>
    <RegisterForm onRegistered={(profile) => login({ ...profile, id: `demo:${profile.email.toLowerCase()}`, role: 'Покупатель' })} />
    <p className="workspace-ui ui-muted">{isAuthenticated ? <Link to="/profile">Профиль создан — перейти в личный кабинет →</Link> : <Link to="/login">Уже есть профиль? Войти →</Link>}</p>
  </div>;
}
