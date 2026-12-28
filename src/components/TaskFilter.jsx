const filters = [
  { value: 'all', label: 'Все (All)' },
  { value: 'active', label: 'Активные (Active)' },
  { value: 'completed', label: 'Выполненные (Completed)' },
];

export default function TaskFilter({ filter, onChange }) {
  return <div className="task-filters" role="group" aria-label="Фильтры задач">{filters.map(({ value, label }) =>
    <button key={value} className={`button button--${filter === value ? 'primary' : 'outline'}`} type="button" aria-pressed={filter === value} onClick={() => onChange(value)}>{label}</button>)}</div>;
}
