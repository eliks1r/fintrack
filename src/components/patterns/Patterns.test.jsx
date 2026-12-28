import { useState } from 'react';
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Card from '../common/Card.jsx';
import Button from '../common/Button.jsx';
import Modal from '../common/Modal.jsx';
import Tabs from './Tabs.jsx';
import Toggle from './Toggle.jsx';
import Accordion from './Accordion.jsx';
import Layout from './Layout.jsx';
import DataLoader from './DataLoader.jsx';
import withLoading from './withLoading.jsx';
import { deferred } from '../../test/apiFixtures.js';

describe('Reusable component APIs', () => {
  it('Card accepts arbitrary children, title, size and DOM props', () => {
    render(<Card title="Универсальная карточка" size="large" aria-label="Карточка"><p>Любое содержимое</p><a href="/products">Каталог</a></Card>);
    expect(screen.getByRole('heading', { name: 'Универсальная карточка' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Каталог' })).toHaveAttribute('href', '/products');
    expect(screen.getByText('Любое содержимое')).toBeVisible();
  });
  it('Button receives children, variant, onClick and disabled', async () => {
    const user = userEvent.setup(); const onClick = vi.fn();
    render(<><Button onClick={onClick}>Действие</Button><Button variant="danger" disabled onClick={onClick}>Недоступно</Button></>);
    await user.click(screen.getByRole('button', { name: 'Действие' }));
    await user.click(screen.getByRole('button', { name: 'Недоступно' }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Недоступно' })).toBeDisabled();
  });
  it('Layout composes all four slots', () => {
    render(<Layout header={<h2>Шапка</h2>} sidebar={<a href="/cart">Корзина</a>} footer={<p>Подвал</p>}><p>Основное содержимое</p></Layout>);
    expect(screen.getByRole('heading', { name: 'Шапка' })).toBeVisible();
    expect(screen.getByRole('complementary')).toHaveTextContent('Корзина');
    expect(screen.getByText('Основное содержимое')).toBeVisible(); expect(screen.getByText('Подвал')).toBeVisible();
  });
  it('Tabs switches matching panels with mouse and arrow keys', async () => {
    const user = userEvent.setup();
    render(<Tabs><Tabs.List><Tabs.Tab>Первая</Tabs.Tab><Tabs.Tab>Вторая</Tabs.Tab><Tabs.Tab disabled>Недоступная</Tabs.Tab></Tabs.List><Tabs.Panel>Один</Tabs.Panel><Tabs.Panel>Два</Tabs.Panel><Tabs.Panel>Три</Tabs.Panel></Tabs>);
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Один');
    await user.click(screen.getByRole('tab', { name: 'Вторая' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Два');
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Один');
    await user.keyboard('{End}');
    expect(screen.getByRole('tab', { name: 'Вторая' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Вторая' })).toHaveAttribute('aria-selected', 'true');
  });
  it('separate Tabs instances keep independent state', async () => {
    const user = userEvent.setup();
    function Example() { return <Tabs><Tabs.List><Tabs.Tab>А</Tabs.Tab><Tabs.Tab>Б</Tabs.Tab></Tabs.List><Tabs.Panel>Первый</Tabs.Panel><Tabs.Panel>Второй</Tabs.Panel></Tabs>; }
    render(<><Example /><Example /></>);
    await user.click(screen.getAllByRole('tab', { name: 'Б' })[0]);
    expect(screen.getAllByRole('tabpanel').map((panel) => panel.textContent)).toEqual(['Второй', 'Первый']);
  });
  it('Toggle shows and hides its content with aria-expanded', async () => {
    const user = userEvent.setup();
    render(<Toggle><Toggle.Button>Показать</Toggle.Button><Toggle.Content>Скрытые сведения</Toggle.Content></Toggle>);
    expect(screen.getByText('Скрытые сведения')).not.toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Показать' }));
    expect(screen.getByText('Скрытые сведения')).toBeVisible();
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true');
    await user.click(screen.getByRole('button')); expect(screen.getByText('Скрытые сведения')).not.toBeVisible();
  });
  it.each([false, true])('Accordion supports multiple=%s', async (multiple) => {
    const user = userEvent.setup();
    render(<Accordion multiple={multiple}><Accordion.Item><Accordion.Title>Первый вопрос</Accordion.Title><Accordion.Content>Первый ответ</Accordion.Content></Accordion.Item><Accordion.Item><Accordion.Title>Второй вопрос</Accordion.Title><Accordion.Content>Второй ответ</Accordion.Content></Accordion.Item></Accordion>);
    await user.click(screen.getByRole('button', { name: /Первый вопрос/ }));
    await user.click(screen.getByRole('button', { name: /Второй вопрос/ }));
    expect(screen.getByText('Второй ответ')).toBeVisible();
    if (multiple) expect(screen.getByText('Первый ответ')).toBeVisible(); else expect(screen.getByText('Первый ответ')).not.toBeVisible();
    await user.click(screen.getByRole('button', { name: /Второй вопрос/ })); expect(screen.getByText('Второй ответ')).not.toBeVisible();
  });
  it('Modal traps focus, closes with Escape and restores the opener', async () => {
    const user = userEvent.setup();
    function Example() { const [open, setOpen] = useState(false); return <><Button onClick={() => setOpen(true)}>Открыть</Button><Modal isOpen={open} onClose={() => setOpen(false)} title="Проверка"><p>Содержимое</p><Button>Последняя</Button></Modal></>; }
    render(<Example />);
    const opener = screen.getByRole('button', { name: 'Открыть' });
    await user.click(opener);
    const dialog = screen.getByRole('dialog', { name: 'Проверка' });
    expect(within(dialog).getByRole('button', { name: 'Закрыть диалог' })).toHaveFocus();
    await user.tab({ shift: true }); expect(within(dialog).getByRole('button', { name: 'Последняя' })).toHaveFocus();
    await user.tab(); expect(within(dialog).getByRole('button', { name: 'Закрыть диалог' })).toHaveFocus();
    await user.keyboard('{Escape}'); expect(screen.queryByRole('dialog')).not.toBeInTheDocument(); expect(opener).toHaveFocus();
  });
  it('DataLoader passes loading and loaded data to its render function', async () => {
    const request = deferred(); const loadData = vi.fn(() => request.promise);
    render(<DataLoader loadData={loadData}>{(data, loading) => <p>{loading ? 'Ожидаем' : data.name}</p>}</DataLoader>);
    expect(screen.getByText('Ожидаем')).toBeVisible();
    await act(async () => request.resolve({ name: 'Айдар' })); expect(screen.getByText('Айдар')).toBeVisible();
    expect(loadData).toHaveBeenCalledWith(expect.any(AbortSignal));
  });
  it('DataLoader exposes an error and supports retry', async () => {
    const user = userEvent.setup(); const loadData = vi.fn().mockRejectedValueOnce(new Error('Offline')).mockResolvedValueOnce('Готово');
    render(<DataLoader loadData={loadData}>{(data, loading, error, refetch) => error ? <button onClick={refetch}>Повторить загрузку</button> : <p>{loading ? 'Загрузка' : data}</p>}</DataLoader>);
    await user.click(await screen.findByRole('button', { name: 'Повторить загрузку' }));
    expect(await screen.findByText('Готово')).toBeVisible(); expect(loadData).toHaveBeenCalledTimes(2);
  });
  it('withLoading shows Loading and preserves component props', () => {
    const Wrapped = withLoading(({ title, count }) => <p>{title}: {count}</p>);
    const { rerender } = render(<Wrapped loading title="Товары" count={3} />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading...');
    rerender(<Wrapped loading={false} title="Товары" count={3} />); expect(screen.getByText('Товары: 3')).toBeVisible();
  });
});
