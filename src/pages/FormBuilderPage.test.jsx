import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import FormBuilderPage from './FormBuilderPage.jsx';
import Input from '../components/common/Input.jsx';
import { FormProvider } from '../context/FormContext.jsx';
import FormBuilder from '../components/forms/FormBuilder.jsx';
import { limitedFormReducer } from './FormBuilderPage.jsx';

const addField = (user) => user.click(screen.getByRole('button', { name: 'Добавить поле' }));
const preview = (user) => user.click(screen.getByRole('button', { name: 'Просмотр (Preview)' }));
async function rename(user, index, name) {
  const input = screen.getByRole('textbox', { name: `Название поля ${index}` });
  await user.clear(input); await user.type(input, name);
}

describe('Advanced Form Builder', () => {
  it('Input supports uncontrolled defaultValue', async () => {
    const user = userEvent.setup(); render(<Input label="Имя" defaultValue="John" />);
    expect(screen.getByRole('textbox')).toHaveValue('John');
    await user.clear(screen.getByRole('textbox')); await user.type(screen.getByRole('textbox'), 'Jane');
    expect(screen.getByRole('textbox')).toHaveValue('Jane');
  });
  it('supports controlled input and shows the React value', async () => {
    const user = userEvent.setup(); render(<FormBuilderPage />);
    const input = screen.getByRole('textbox', { name: 'Controlled: имя' });
    await user.clear(input); await user.type(input, 'Айдар'); expect(screen.getByText('Состояние React: Айдар')).toBeVisible();
  });
  it('forwards a ref to the real search input', async () => {
    const user = userEvent.setup(); render(<FormBuilderPage />);
    await user.click(screen.getByRole('button', { name: 'Фокус поиска (Focus search)' }));
    expect(screen.getByRole('searchbox')).toHaveFocus();
  });
  it('exposes focus, clear and getValue through an imperative handle', async () => {
    const user = userEvent.setup(); render(<FormBuilderPage />);
    const input = screen.getByRole('textbox', { name: 'Поле с собственным API' });
    await user.click(screen.getByRole('button', { name: 'Фокус (Focus)' })); expect(input).toHaveFocus();
    await user.clear(input); await user.type(input, 'Проверка ref');
    await user.click(screen.getByRole('button', { name: 'Получить значение (Get value)' })); expect(screen.getByText('Текущее значение: Проверка ref')).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Очистить (Clear)' })); expect(input).toHaveValue('');
    await user.click(screen.getByRole('button', { name: 'Получить значение (Get value)' })); expect(screen.getByText('Текущее значение: пусто')).toBeVisible();
  });
  it('adds a field and updates the live preview label', async () => {
    const user = userEvent.setup(); render(<FormBuilderPage />);
    expect(screen.getByText('В форме пока нет полей')).toBeVisible();
    await addField(user); await rename(user, 1, 'Имя покупателя');
    expect(screen.getByRole('textbox', { name: 'Имя покупателя' })).toBeVisible();
  });
  it('changes field types and offers select choices', async () => {
    const user = userEvent.setup(); render(<FormBuilderPage />);
    await addField(user);
    await user.selectOptions(screen.getByRole('combobox', { name: 'Тип поля 1' }), 'email');
    expect(screen.getByLabelText('Поле 1')).toHaveAttribute('type', 'email');
    await user.selectOptions(screen.getByRole('combobox', { name: 'Тип поля 1' }), 'select');
    await preview(user);
    await user.selectOptions(screen.getByRole('combobox', { name: 'Поле 1' }), 'Вариант 2');
    await user.click(screen.getByRole('button', { name: 'Отправить (Submit)' }));
    expect(screen.getByRole('region', { name: 'Результат отправки' })).toHaveTextContent('Вариант 2');
  });
  it('validates required fields and recovers after entry', async () => {
    const user = userEvent.setup(); render(<FormBuilderPage />);
    await addField(user); await user.click(screen.getByRole('checkbox', { name: 'Обязательное поле 1' }));
    await preview(user); await user.click(screen.getByRole('button', { name: 'Отправить (Submit)' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Обязательное поле.');
    await user.type(screen.getByRole('textbox', { name: 'Поле 1 *' }), 'Значение');
    await user.click(screen.getByRole('button', { name: 'Отправить (Submit)' }));
    expect(screen.getByRole('region', { name: 'Результат отправки' })).toHaveTextContent('Значение');
  });
  it('rejects invalid email before allowing submission', async () => {
    const user = userEvent.setup(); render(<FormBuilderPage />);
    await addField(user); await user.selectOptions(screen.getByRole('combobox', { name: 'Тип поля 1' }), 'email');
    await preview(user); await user.type(screen.getByLabelText('Поле 1'), 'wrong');
    await user.click(screen.getByRole('button', { name: 'Отправить (Submit)' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Введите корректный email.');
    await user.clear(screen.getByLabelText('Поле 1')); await user.type(screen.getByLabelText('Поле 1'), 'aidar@example.com');
    await user.click(screen.getByRole('button', { name: 'Отправить (Submit)' })); expect(screen.getByText('Форма успешно отправлена')).toBeVisible();
  });
  it('validates a number and submits it as a JSON number', async () => {
    const user = userEvent.setup(); render(<FormBuilderPage />);
    await addField(user); await user.selectOptions(screen.getByRole('combobox', { name: 'Тип поля 1' }), 'number');
    await preview(user); await user.type(screen.getByLabelText('Поле 1'), 'abc');
    await user.click(screen.getByRole('button', { name: 'Отправить (Submit)' })); expect(screen.getByRole('alert')).toHaveTextContent('Введите число.');
    await user.clear(screen.getByLabelText('Поле 1')); await user.type(screen.getByLabelText('Поле 1'), '42');
    await user.click(screen.getByRole('button', { name: 'Отправить (Submit)' }));
    expect(screen.getByRole('region', { name: 'Результат отправки' })).toHaveTextContent(': 42');
  });
  it('resets values without removing the form structure', async () => {
    const user = userEvent.setup(); render(<FormBuilderPage />);
    await addField(user); await preview(user); await user.type(screen.getByRole('textbox', { name: 'Поле 1' }), 'Данные');
    await user.click(screen.getByRole('button', { name: 'Отправить (Submit)' }));
    await user.click(screen.getByRole('button', { name: 'Сбросить значения' }));
    expect(screen.getByRole('textbox', { name: 'Поле 1' })).toHaveValue('');
    expect(screen.queryByRole('region', { name: 'Результат отправки' })).not.toBeInTheDocument();
  });
  it('deletes a field together with its entered value', async () => {
    const user = userEvent.setup(); render(<FormBuilderPage />);
    await addField(user); await addField(user);
    await user.type(screen.getByRole('textbox', { name: 'Поле 1' }), 'Удалённое значение');
    await user.click(screen.getByRole('button', { name: 'Удалить поле 1' }));
    await preview(user); await user.click(screen.getByRole('button', { name: 'Отправить (Submit)' }));
    expect(screen.getByRole('region', { name: 'Результат отправки' })).not.toHaveTextContent('Удалённое значение');
    expect(within(screen.getByRole('form', { name: 'Созданная форма' })).getAllByRole('textbox')).toHaveLength(1);
  });
  it('undoes and redoes add, change and delete', async () => {
    const user = userEvent.setup(); render(<FormBuilderPage />);
    await addField(user); await user.selectOptions(screen.getByRole('combobox', { name: 'Тип поля 1' }), 'email');
    await user.click(screen.getByRole('button', { name: 'Удалить поле 1' }));
    await user.click(screen.getByRole('button', { name: 'Отменить (Undo)' })); expect(screen.getByLabelText('Поле 1')).toHaveAttribute('type', 'email');
    await user.click(screen.getByRole('button', { name: 'Отменить (Undo)' })); expect(screen.getByLabelText('Поле 1')).toHaveAttribute('type', 'text');
    await user.click(screen.getByRole('button', { name: 'Повторить (Redo)' })); expect(screen.getByLabelText('Поле 1')).toHaveAttribute('type', 'email');
    await user.click(screen.getByRole('button', { name: 'Повторить (Redo)' })); expect(screen.getByText('В форме пока нет полей')).toBeVisible();
  });
  it('discards the redo branch after a new edit', async () => {
    const user = userEvent.setup(); render(<FormBuilderPage />);
    await addField(user); await addField(user); await user.click(screen.getByRole('button', { name: 'Отменить (Undo)' }));
    await user.click(screen.getByRole('checkbox', { name: 'Обязательное поле 1' })); expect(screen.getByRole('button', { name: 'Повторить (Redo)' })).toBeDisabled();
  });
  it('an external reducer can prevent more than five fields even without a UI limit', async () => {
    const user = userEvent.setup(); render(<FormProvider reducer={limitedFormReducer}><FormBuilder /></FormProvider>);
    for (let index = 0; index < 6; index++) await addField(user);
    expect(screen.getAllByRole('button', { name: /Удалить поле/ })).toHaveLength(5);
  });
});
