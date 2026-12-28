import { useState } from 'react';
import TaskFilter from '../components/TaskFilter.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskList from '../components/TaskList.jsx';

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const completed = tasks.filter((task) => task.completed).length;
  const visibleTasks = tasks.filter((task) => filter === 'all' || (filter === 'completed' ? task.completed : !task.completed));

  function addTask(title) {
    const task = { id: crypto.randomUUID(), title, completed: false };
    setTasks((previous) => [...previous, task]);
    // A newly added task should always be visible, including from Completed.
    setFilter('all');
  }

  function toggleTask(id) {
    setTasks((previous) => previous.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
  }

  function deleteTask(id) {
    setTasks((previous) => previous.filter((task) => task.id !== id));
  }

  return <div className="route-page lab-page modern-lab" lang="ru">
    <div className="page-intro lab-intro"><div><span className="eyebrow">Планирование с FinTrack</span>
      <h1>Менеджер задач</h1><p>Планируйте дела и отмечайте свой прогресс.</p></div>
      <span className="badge badge--green lab-cart">Выполнено: {completed} / {tasks.length}</span></div>
    <section className="info-card lab-panel task-manager" aria-label="Менеджер задач">
      <h2>С чего начнём?</h2><TaskForm onAdd={addTask} />
      <div className="task-summary" role="status">Всего: {tasks.length} · Активных: {tasks.length - completed} · Выполненных: {completed}</div>
      <TaskFilter filter={filter} onChange={setFilter} />
      <TaskList tasks={visibleTasks} onToggle={toggleTask} onDelete={deleteTask} filter={filter} total={tasks.length} />
    </section>
    <p className="lab-session-note">Задачи хранятся в текущем сеансе страницы. Добавьте несколько дел, чтобы попробовать все фильтры.</p>
  </div>;
}
