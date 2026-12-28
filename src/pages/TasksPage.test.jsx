import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import TasksPage from './TasksPage.jsx';

async function addTask(user, title) {
  await user.type(screen.getByRole('textbox', { name: 'Название задачи' }), title);
  await user.click(screen.getByRole('button', { name: 'Добавить' }));
}

describe('Task Manager integration', () => {
  it('shows the exact empty state', () => {
    render(<TasksPage />);
    expect(screen.getByText('Задач пока нет.', { exact: true })).toBeVisible();
  });

  it('handles three tasks, one completed, and every filter', async () => {
    const user = userEvent.setup();
    render(<TasksPage />);
    for (const title of ['Первая задача', 'Вторая задача', 'Третья задача']) await addTask(user, title);
    await user.click(screen.getByRole('checkbox', { name: 'Вторая задача' }));
    expect(screen.getAllByRole('checkbox')).toHaveLength(3);
    expect(screen.getByRole('checkbox', { name: 'Вторая задача' })).toBeChecked();
    await user.click(screen.getByRole('button', { name: 'Активные (Active)' }));
    expect(screen.getAllByRole('checkbox')).toHaveLength(2);
    expect(screen.queryByText('Вторая задача')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Выполненные (Completed)' }));
    expect(screen.getAllByRole('checkbox')).toHaveLength(1);
    expect(screen.getByRole('checkbox', { name: 'Вторая задача' })).toBeChecked();
    await user.click(screen.getByRole('button', { name: 'Все (All)' }));
    expect(screen.getAllByRole('checkbox')).toHaveLength(3);
  });

  it('runs the full Learn React Testing flow', async () => {
    const user = userEvent.setup();
    render(<TasksPage />);
    await addTask(user, 'Learn React Testing');
    await user.click(screen.getByRole('checkbox', { name: 'Learn React Testing' }));
    await user.click(screen.getByRole('button', { name: 'Выполненные (Completed)' }));
    expect(screen.getByRole('checkbox', { name: 'Learn React Testing' })).toBeChecked();
    await user.click(screen.getByRole('button', { name: 'Удалить задачу: Learn React Testing' }));
    expect(screen.queryByText('Learn React Testing')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Все (All)' }));
    expect(screen.getByText('Задач пока нет.')).toBeVisible();
  });

  it('keeps hidden tasks consistent when deleting from a filtered list', async () => {
    const user = userEvent.setup();
    render(<TasksPage />);
    await addTask(user, 'Сохранить');
    await addTask(user, 'Удалить');
    await user.click(screen.getByRole('checkbox', { name: 'Удалить' }));
    await user.click(screen.getByRole('button', { name: 'Выполненные (Completed)' }));
    await user.click(screen.getByRole('button', { name: 'Удалить задачу: Удалить' }));
    expect(screen.getByText('Выполненных задач пока нет.')).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Все (All)' }));
    expect(screen.getByRole('checkbox', { name: 'Сохранить' })).not.toBeChecked();
    expect(screen.getAllByRole('checkbox')).toHaveLength(1);
    expect(screen.getByText('Всего: 1 · Активных: 1 · Выполненных: 0')).toBeVisible();
  });

  it('removes a completed task from Completed when it becomes active', async () => {
    const user = userEvent.setup();
    render(<TasksPage />);
    await addTask(user, 'Продолжить');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Выполненные (Completed)' }));
    await user.click(screen.getByRole('checkbox'));
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Активные (Active)' }));
    expect(screen.getByRole('checkbox', { name: 'Продолжить' })).not.toBeChecked();
  });

  it('allows identical titles without sharing task identity', async () => {
    const user = userEvent.setup();
    render(<TasksPage />);
    await addTask(user, 'Повтор');
    await addTask(user, 'Повтор');
    await user.click(screen.getAllByRole('checkbox')[0]);
    await user.click(screen.getAllByRole('button', { name: 'Удалить задачу: Повтор' })[0]);
    expect(screen.getAllByRole('checkbox')).toHaveLength(1);
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });

  it('makes a new task visible when added from Completed', async () => {
    const user = userEvent.setup();
    render(<TasksPage />);
    await user.click(screen.getByRole('button', { name: 'Выполненные (Completed)' }));
    await addTask(user, 'Новая задача');
    expect(screen.getByRole('checkbox', { name: 'Новая задача' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Все (All)' })).toHaveAttribute('aria-pressed', 'true');
  });
});
