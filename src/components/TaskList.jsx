import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, onToggle, onDelete, filter = 'all', total = tasks.length }) {
  if (!tasks.length) return <div className="lab-empty" role="status">
    <h2>{total === 0 ? 'Задач пока нет.' : filter === 'completed' ? 'Выполненных задач пока нет.' : 'Активных задач пока нет.'}</h2>
    <p>{total === 0 ? 'Добавьте первую задачу с помощью формы выше.' : 'Выберите другой фильтр, чтобы увидеть остальные задачи.'}</p>
  </div>;
  return <ul className="task-list" aria-label="Задачи">{tasks.map((task) => <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />)}</ul>;
}
