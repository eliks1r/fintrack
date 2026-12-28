export default function TaskItem({ task, onToggle, onDelete }) {
  return <li className={`task-item${task.completed ? ' task-item--completed' : ''}`}>
    <label className="task-check"><input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} /><span>{task.title}</span></label>
    <button className="button button--outline task-delete" type="button" aria-label={`Удалить задачу: ${task.title}`} onClick={() => onDelete(task.id)}>Удалить</button>
  </li>;
}
