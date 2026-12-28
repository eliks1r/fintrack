import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import TaskFilter from './TaskFilter.jsx';
import TaskList from './TaskList.jsx';

const tasks = [{ id: 1, title: 'Активная задача', completed: false }, { id: 2, title: 'Готовая задача', completed: true }];
function FilterExample() {
  const [filter, setFilter] = useState('all');
  const visible = tasks.filter((task) => filter === 'all' || (filter === 'completed' ? task.completed : !task.completed));
  return <><TaskFilter filter={filter} onChange={setFilter} /><TaskList tasks={visible} /></>;
}

describe('TaskFilter', () => {
  it('All shows every task after changing filters', async () => {
    const user = userEvent.setup();
    render(<FilterExample />);
    await user.click(screen.getByRole('button', { name: 'Активные (Active)' }));
    await user.click(screen.getByRole('button', { name: 'Все (All)' }));
    expect(screen.getAllByRole('checkbox')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Все (All)' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('Active shows only incomplete tasks', async () => {
    const user = userEvent.setup();
    render(<FilterExample />);
    await user.click(screen.getByRole('button', { name: 'Активные (Active)' }));
    expect(screen.getByRole('checkbox', { name: 'Активная задача' })).not.toBeChecked();
    expect(screen.queryByText('Готовая задача')).not.toBeInTheDocument();
  });

  it('Completed shows only completed tasks', async () => {
    const user = userEvent.setup();
    render(<FilterExample />);
    await user.click(screen.getByRole('button', { name: 'Выполненные (Completed)' }));
    expect(screen.getByRole('checkbox', { name: 'Готовая задача' })).toBeChecked();
    expect(screen.queryByText('Активная задача')).not.toBeInTheDocument();
  });
});
