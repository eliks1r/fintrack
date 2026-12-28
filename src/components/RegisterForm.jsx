import { useState } from 'react';
import Button from './Button.jsx';

const initialValues = {
  name: '', email: '', password: '', age: '', country: '', gender: '', skills: [], about: '',
};
const countries = ['Казахстан', 'Россия', 'Кыргызстан', 'Узбекистан', 'Другая страна'];
const genders = ['Мужской', 'Женский', 'Другой'];
const skills = ['HTML', 'CSS', 'JavaScript', 'React'];


function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Введите имя.';
  if (!values.email.trim()) errors.email = 'Введите email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Введите корректный email.';
  if (values.password.length < 6) errors.password = 'Пароль должен содержать минимум 6 символов.';
  if (!values.age || !Number.isInteger(Number(values.age)) || Number(values.age) < 18) {
    errors.age = 'Укажите целый возраст от 18 лет.';
  }
  if (!values.country) errors.country = 'Выберите страну.';
  if (!values.gender) errors.gender = 'Выберите пол.';
  if (values.skills.length === 0) errors.skills = 'Выберите хотя бы один навык.';
  return errors;
}

export default function RegisterForm({ onRegistered }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  function updateField(name, value) {
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    setSubmittedData(null);
   
    if (errors[name]) {
      const message = validate(nextValues)[name];
      setErrors((previous) => {
        const nextErrors = { ...previous };
        if (message) nextErrors[name] = message;
        else delete nextErrors[name];
        return nextErrors;
      });
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    updateField(name, value);
  }

  function handleSkillsChange(event) {
    const { value, checked } = event.target;
    const nextSkills = checked
      ? [...values.skills, value]
      : values.skills.filter((skill) => skill !== value);
    updateField('skills', nextSkills);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmittedData(null);
      return;
    }
    
    const { password, ...userData } = values;
    const profile = { ...userData, name: values.name.trim(), email: values.email.trim() };
    setSubmittedData(profile);
    onRegistered?.(profile);
  }

  function handleReset() {
    setValues(initialValues);
    setErrors({});
    setSubmittedData(null);
  }

  function errorFor(name) {
    return errors[name] && <span className="lab-field-error" id={`register-${name}-error`} role="alert">{errors[name]}</span>;
  }

  function fieldProps(name) {
    return {
      id: `register-${name}`,
      name,
      value: values[name],
      onChange: handleChange,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `register-${name}-error` : undefined,
    };
  }

  return <div className="lab-register-layout">
    <section className="info-card lab-panel">
      <h2>Создать профиль</h2>
      <p>Все поля, кроме «О себе», обязательны.</p>
      <form className="lab-form" onSubmit={handleSubmit} onReset={handleReset} noValidate>
        <div className="lab-form-grid">
          <div className="lab-field">
            <label htmlFor="register-name">Имя</label>
            <input {...fieldProps('name')} type="text" autoComplete="name" placeholder="Ваше имя" required />
            {errorFor('name')}
          </div>
          <div className="lab-field">
            <label htmlFor="register-email">Email</label>
            <input {...fieldProps('email')} type="email" autoComplete="email" placeholder="name@example.com" required />
            {errorFor('email')}
          </div>
          <div className="lab-field">
            <label htmlFor="register-password">Пароль</label>
            <input {...fieldProps('password')} type="password" autoComplete="new-password" minLength={6} placeholder="Минимум 6 символов" required />
            {errorFor('password')}
          </div>
          <div className="lab-field">
            <label htmlFor="register-age">Возраст</label>
            <input {...fieldProps('age')} type="number" min={18} step={1} placeholder="От 18 лет" required />
            {errorFor('age')}
          </div>
        </div>
        <div className="lab-field">
          <label htmlFor="register-country">Страна</label>
          <select {...fieldProps('country')} required>
            <option value="">Выберите страну</option>
            {countries.map((country) => <option key={country} value={country}>{country}</option>)}
          </select>
          {errorFor('country')}
        </div>
        <fieldset className="lab-field" aria-describedby={errors.gender ? 'register-gender-error' : undefined} aria-invalid={Boolean(errors.gender)}>
          <legend>Пол</legend>
          <div className="lab-options">
            {genders.map((gender) => <label key={gender}>
              <input type="radio" name="gender" value={gender} checked={values.gender === gender} onChange={handleChange} required />
              {gender}
            </label>)}
          </div>
          {errorFor('gender')}
        </fieldset>
        <fieldset className="lab-field" aria-describedby={errors.skills ? 'register-skills-error' : undefined} aria-invalid={Boolean(errors.skills)}>
          <legend>Навыки</legend>
          <div className="lab-options">
            {skills.map((skill) => <label key={skill}>
              <input type="checkbox" name="skills" value={skill} checked={values.skills.includes(skill)} onChange={handleSkillsChange} />
              {skill}
            </label>)}
          </div>
          {errorFor('skills')}
        </fieldset>
        <div className="lab-field">
          <label htmlFor="register-about">О себе <span className="lab-muted">(необязательно)</span></label>
          <textarea {...fieldProps('about')} rows={4} placeholder="Расскажите о себе и своих интересах" />
        </div>
        <div className="detail-actions">
          <button className="button button--primary" type="submit">Зарегистрироваться</button>
          <button className="button button--outline" type="reset">Сбросить</button>
        </div>
      </form>
    </section>
    <aside className="info-card lab-panel lab-result" aria-live="polite">
      {submittedData ? <>
        <p className="lab-success" role="status">Форма успешно отправлена</p>
        <h2>Данные пользователя</h2>
        <dl className="lab-user-data">
          <div><dt>Имя</dt><dd>{submittedData.name}</dd></div>
          <div><dt>Email</dt><dd>{submittedData.email}</dd></div>
          <div><dt>Пароль</dt><dd>•••••• (скрыт)</dd></div>
          <div><dt>Возраст</dt><dd>{submittedData.age}</dd></div>
          <div><dt>Страна</dt><dd>{submittedData.country}</dd></div>
          <div><dt>Пол</dt><dd>{submittedData.gender}</dd></div>
          <div><dt>Навыки</dt><dd>{submittedData.skills.join(', ')}</dd></div>
          <div><dt>О себе</dt><dd>{submittedData.about.trim() || 'Не указано'}</dd></div>
        </dl>
        <Button text="Очистить форму" variant="outline" onClick={handleReset} />
      </> : <>
        <span className="eyebrow">РЕЗУЛЬТАТ РЕГИСТРАЦИИ</span>
        <h2>Ваши данные</h2>
        <p>После успешной отправки здесь появятся данные пользователя.</p>
      </>}
    </aside>
  </div>;
}
