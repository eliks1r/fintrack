import { useId, useState } from 'react';

export default function TaskForm({ onAdd }) {
  const inputId = useId();
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Введите название задачи.');
      return;
    }
    onAdd(trimmed);
    setTitle('');
    setError('');
  }

  return <form className="task-form" onSubmit={handleSubmit} noValidate aria-label="Новая задача">
    <div className="lab-field"><label htmlFor={inputId}>Название задачи</label>
      <input id={inputId} placeholder="Что нужно сделать?" value={title} onChange={(event) => { setTitle(event.target.value); setError(''); }} aria-invalid={Boolean(error)} aria-describedby={error ? `${inputId}-error` : undefined} />
      {error && <span id={`${inputId}-error`} className="lab-field-error" role="alert">{error}</span>}
    </div>
    <button className="button button--primary" type="submit">Добавить</button>
  </form>;
}
