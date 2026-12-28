import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Input from '../components/common/Input.jsx';
import Select from '../components/common/Select.jsx';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: '', email: '', password: '', country: '', consent: false });
  const [errors, setErrors] = useState({});
  const requested = location.state?.from;
  const destination = typeof requested === 'string' && requested.startsWith('/') && !requested.startsWith('//') && !['/login', '/register'].includes(requested.split('?')[0]) ? requested : '/profile';
  if (isAuthenticated) return <Navigate to={destination} replace />;

  function submit(event) {
    event.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = 'Введите имя.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = 'Введите корректный email.';
    if (values.password.length < 6) next.password = 'Минимум 6 символов.';
    if (!values.country) next.country = 'Выберите страну.';
    if (!values.consent) next.consent = 'Подтвердите учебный режим.';
    setErrors(next);
    if (Object.keys(next).length) return;
    if (login({ name: values.name, email: values.email, country: values.country, id: `demo:${values.email.trim().toLowerCase()}`, role: 'Покупатель' })) navigate(destination, { replace: true });
  }
  function update(key, value) { setValues((previous) => ({ ...previous, [key]: value })); setErrors((previous) => ({ ...previous, [key]: undefined })); }

  return <div className="route-page workspace-ui" lang="ru">
    <Card className="store-auth">
      <span className="eyebrow">Личный кабинет FinTrack</span>
      <h1>Вход в профиль</h1>
      <div className="auth-notice">
        Учебный вход: проверяется формат данных. Пароль не проверяется сервером, не сохраняется и не передаётся.
      </div>
      <form onSubmit={submit} className="ui-form" noValidate>
        <Input label="Имя" autoComplete="name" placeholder="Например, Айдар" value={values.name} onChange={(value) => update('name', value)} error={errors.name} required />
        <Input label="Email" type="email" autoComplete="email" placeholder="name@example.com" value={values.email} onChange={(value) => update('email', value)} error={errors.email} required />
        <Input label="Пароль" type="password" autoComplete="current-password" placeholder="Минимум 6 символов" value={values.password} onChange={(value) => update('password', value)} error={errors.password} required />
        <Select label="Страна" value={values.country} onChange={(value) => update('country', value)} error={errors.country} required>
          <option value="">Выберите страну</option>
          <option>Казахстан</option>
          <option>Россия</option>
          <option>Кыргызстан</option>
          <option>Другая страна</option>
        </Select>
        <label className="ui-check" style={{ marginBlock: 4 }}>
          <input type="checkbox" checked={values.consent} onChange={(event) => update('consent', event.target.checked)} aria-describedby={errors.consent ? 'login-consent-error' : undefined} />
          Понимаю, что это учебный вход
        </label>
        {errors.consent && <span id="login-consent-error" role="alert" className="ui-field-error">{errors.consent}</span>}
        <div className="ui-actions">
          <Button type="submit">Войти</Button>
          <Button type="reset" variant="secondary" onClick={() => { setValues({ name: '', email: '', password: '', country: '', consent: false }); setErrors({}); }}>Сбросить</Button>
        </div>
      </form>
      <p style={{ marginTop: 22, marginBottom: 0 }}>Нет аккаунта? <Link className="text-link" to="/register">Создать профиль →</Link></p>
    </Card>
  </div>;
}
