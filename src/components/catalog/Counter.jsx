import Button from '../Button.jsx';

// Состояние находится у родителя специально: + / − вызывают его рендер.
export default function Counter({ count, setCount }) {
  return <div className="lab-counter">
    <span>Независимый счётчик</span>
    <div className="detail-actions">
      <Button text="−" variant="outline" onClick={() => setCount((previous) => previous - 1)} />
      <output aria-label="Значение счётчика" aria-live="polite">{count}</output>
      <Button text="+" variant="outline" onClick={() => setCount((previous) => previous + 1)} />
    </div>
  </div>;
}
