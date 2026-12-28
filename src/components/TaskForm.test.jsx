import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import TaskForm from './TaskForm.jsx';
import TaskList from './TaskList.jsx';

function FormExample() {
  const [tasks, setTasks] = useState([]);
  return <><TaskForm onAdd={(title) => setTasks((previous) => [...previous, { id: previous.length + 1, title, completed: false }])} /><TaskList tasks={tasks} /></>;
}

describe('TaskForm', () => {
  it('renders a labelled input and placeholder', () => {
    render(<FormExample />);
    expect(screen.getByRole('textbox', { name: 'Название задачи' })).toBeVisible();
    expect(screen.getByPlaceholderText('Что нужно сделать?')).toBeVisible();
  });

  it('renders the Add button', () => {
    render(<FormExample />);
    expect(screen.getByRole('button', { name: 'Добавить' })).toBeVisible();
  });

  it('adds the typed task to the visible list', async () => {
    const user = userEvent.setup();
    render(<FormExample />);
    await user.type(screen.getByRole('textbox'), 'Изучить React');
    await user.click(screen.getByRole('button', { name: 'Добавить' }));
    expect(screen.getByRole('checkbox', { name: 'Изучить React' })).not.toBeChecked();
  });

  it('rejects a blank task and explains the error', async () => {
    const user = userEvent.setup();
    render(<FormExample />);
    await user.click(screen.getByRole('button', { name: 'Добавить' }));
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Введите название задачи.');
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('rejects whitespace-only input', async () => {
    const user = userEvent.setup();
    render(<FormExample />);
    await user.type(screen.getByRole('textbox'), '    ');
    await user.click(screen.getByRole('button', { name: 'Добавить' }));
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
    expect(screen.getByText('Задач пока нет.')).toBeVisible();
  });

  it('clears the input after adding', async () => {
    const user = userEvent.setup();
    render(<FormExample />);
    await user.type(screen.getByRole('textbox'), 'Написать тест');
    await user.click(screen.getByRole('button', { name: 'Добавить' }));
    expect(screen.getByRole('textbox')).toHaveValue('');
  });

  it('supports Enter submission and trims the title', async () => {
    const user = userEvent.setup();
    render(<FormExample />);
    await user.type(screen.getByRole('textbox'), '  Проверить сборку  {Enter}');
    expect(screen.getByRole('checkbox', { name: 'Проверить сборку' })).toBeVisible();
    expect(screen.getByText('Проверить сборку')).toHaveTextContent(/^Проверить сборку$/);
  });
});
