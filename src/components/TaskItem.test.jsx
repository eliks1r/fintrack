import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import TaskItem from './TaskItem.jsx';

function ItemExample() {
  const [task, setTask] = useState({ id: 'one', title: 'Проверить задание', completed: false });
  return <ul>{task && <TaskItem task={task} onToggle={() => setTask((previous) => ({ ...previous, completed: !previous.completed }))} onDelete={() => setTask(null)} />}</ul>;
}

describe('TaskItem', () => {
  it('displays its task title', () => {
    render(<ItemExample />);
    expect(screen.getByText('Проверить задание')).toBeVisible();
  });

  it('deletes a task', async () => {
    const user = userEvent.setup();
    render(<ItemExample />);
    await user.click(screen.getByRole('button', { name: 'Удалить задачу: Проверить задание' }));
    expect(screen.queryByText('Проверить задание')).not.toBeInTheDocument();
  });

  it('completes a task through its checkbox', async () => {
    const user = userEvent.setup();
    render(<ItemExample />);
    await user.click(screen.getByRole('checkbox', { name: 'Проверить задание' }));
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('can revert a completed task through the keyboard', async () => {
    const user = userEvent.setup();
    render(<ItemExample />);
    await user.click(screen.getByRole('checkbox'));
    expect(screen.getByRole('checkbox')).toBeChecked();
    await user.keyboard('[Space]');
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });
});
