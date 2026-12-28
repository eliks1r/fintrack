import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import Modal from '../components/common/Modal.jsx';
import Loader from '../components/common/Loader.jsx';
import ErrorMessage from '../components/common/ErrorMessage.jsx';
import Layout from '../components/patterns/Layout.jsx';
import Tabs from '../components/patterns/Tabs.jsx';
import Toggle from '../components/patterns/Toggle.jsx';
import Accordion from '../components/patterns/Accordion.jsx';
import DataLoader from '../components/patterns/DataLoader.jsx';
import withLoading from '../components/patterns/withLoading.jsx';
import { getUsers } from '../services/api.js';

function PartnerList({ users, heading }) {
  return <div><h3>{heading}</h3><ul className="partner-list">{users.slice(0, 3).map((user) => <li key={user.id}>{user.name}<small>{user.company?.name}</small></li>)}</ul></div>;
}
const PartnerListWithLoading = withLoading(PartnerList);

export default function PatternsPage() {
  const [open, setOpen] = useState(false);
  const [showHocLoading, setShowHocLoading] = useState(false);
  const [multiple, setMultiple] = useState(false);
  const [message, setMessage] = useState('');
  return <div className="route-page workspace-ui" lang="ru">
    <div className="workspace-intro"><span className="eyebrow">Дизайн-система FinTrack</span><h1>Библиотека компонентов</h1><p>Общие элементы магазина и примеры гибкого взаимодействия компонентов.</p></div>
    <Layout header={<strong>Компоненты, из которых собран интерфейс</strong>}
      sidebar={<nav aria-label="Разделы библиотеки"><a href="#basic-components">Основы</a><a href="#compound-components">Вкладки и раскрытие</a><a href="#data-components">Получение данных</a><Link to="/form-builder">Конструктор форм ↗</Link></nav>}
      footer={<span>Одна библиотека для каталога, корзины и форм FinTrack.</span>}>
      <div className="workspace-stack">
        <Card title="Карточки и кнопки" size="large" id="basic-components">
          <p>Содержимое этой карточки передано через children. Заголовок и размер задаются props.</p>
          <div className="ui-actions"><Button onClick={() => setMessage('Основное действие выполнено')}>Основная</Button>
            <Button variant="secondary" onClick={() => setMessage('Вторичное действие выполнено')}>Вторичная</Button>
            <Button variant="danger" onClick={() => setOpen(true)}>Открыть диалог</Button><Button disabled>Недоступна</Button></div>
          {message && <p role="status">{message}</p>}
        </Card>
        <Card title="Вкладки и раскрытие" id="compound-components">
          <Tabs label="Информация магазина"><Tabs.List><Tabs.Tab>Профиль</Tabs.Tab><Tabs.Tab>Настройки</Tabs.Tab><Tabs.Tab>Заказы</Tabs.Tab></Tabs.List>
            <Tabs.Panel><h3>Ваш профиль</h3><p>Вкладки разделяют контент и сохраняют выбранный раздел через Context.</p></Tabs.Panel>
            <Tabs.Panel><h3>Настройки интерфейса</h3><p>Светлая и тёмная темы доступны в шапке сайта.</p></Tabs.Panel>
            <Tabs.Panel><h3>История заказов</h3><Link to="/profile/orders">Открыть мои заказы</Link></Tabs.Panel></Tabs>
          <Toggle><Toggle.Button>Как пользоваться вкладками?</Toggle.Button><Toggle.Content><p>Нажимайте на вкладки мышью или используйте стрелки, Home и End на клавиатуре.</p></Toggle.Content></Toggle>
        </Card>
        <Card title="Вопросы о магазине">
          <label className="ui-check"><input type="checkbox" checked={multiple} onChange={(event) => setMultiple(event.target.checked)} />Разрешить несколько открытых ответов</label>
          <Accordion key={String(multiple)} multiple={multiple}>
            <Accordion.Item><Accordion.Title>Как добавить товар в корзину?</Accordion.Title><Accordion.Content><p>Откройте каталог, выберите товар и нажмите «В корзину».</p></Accordion.Content></Accordion.Item>
            <Accordion.Item><Accordion.Title>Где сохраняются избранные товары?</Accordion.Title><Accordion.Content><p>В этом браузере. Откройте раздел «Избранное», чтобы вернуться к ним.</p></Accordion.Content></Accordion.Item>
            <Accordion.Item><Accordion.Title>Как оформить заказ?</Accordion.Title><Accordion.Content><p>Войдите в профиль, откройте корзину и создайте учебный заказ без оплаты.</p></Accordion.Content></Accordion.Item>
          </Accordion>
        </Card>
        <Card title="Партнёры FinTrack" id="data-components">
          <p>Одна загрузка данных, два способа отображения: Render Props и Higher-Order Component.</p>
          <DataLoader loadData={getUsers}>{(data, loading, error, refetch) => <>
            {loading ? <Loader /> : error ? <ErrorMessage message={error} onRetry={refetch} /> : <PartnerList users={data ?? []} heading="Render Props: участники сообщества" />}
            <label className="ui-check"><input type="checkbox" checked={showHocLoading} onChange={(event) => setShowHocLoading(event.target.checked)} />Показать состояние загрузки HOC</label>
            {!error && <PartnerListWithLoading loading={loading || showHocLoading} users={data ?? []} heading="HOC: те же данные, props сохранены" />}
          </>}</DataLoader>
        </Card>
      </div>
    </Layout>
    <Modal isOpen={open} onClose={() => setOpen(false)} title="Универсальный диалог">
      <p>Содержимое передаётся через children. Диалог управляет фокусом, закрывается по Escape и возвращает фокус на кнопку открытия.</p>
      <Button onClick={() => { setOpen(false); setMessage('Действие в диалоге подтверждено'); }}>Подтвердить</Button>
    </Modal>
  </div>;
}
