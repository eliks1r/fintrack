import Button from './Button.jsx';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="ui-error" role="alert">
      <div className="ui-error__icon" aria-hidden="true">!</div>
      <h2>Не удалось получить данные</h2>
      <p>{message}</p>
      {onRetry && <Button variant="secondary" onClick={onRetry}>Повторить запрос</Button>}
    </div>
  );
}
