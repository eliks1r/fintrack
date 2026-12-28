import { useRef, useState } from 'react';
import { FormProvider } from '../context/FormContext.jsx';
import FormBuilder from '../components/forms/FormBuilder.jsx';
import SearchInput from '../components/forms/SearchInput.jsx';
import CustomInput from '../components/forms/CustomInput.jsx';
import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import Accordion from '../components/patterns/Accordion.jsx';

export function limitedFormReducer(state, action, defaultReducer) {
  if (action.type === 'ADD_FIELD' && state.fields.length >= 5) return state;
  return defaultReducer(state, action);
}

export default function FormBuilderPage() {
  const [limited, setLimited] = useState(false);
  const [name, setName] = useState('Алексей');
  const [value, setValue] = useState(null);
  const searchRef = useRef(null);
  const customRef = useRef(null);
  return <div className="route-page workspace-ui" lang="ru">
    <div className="workspace-intro"><span className="eyebrow">Инструменты FinTrack</span><h1>Конструктор форм</h1><p>Создайте анкету, настройте поля и проверьте её до публикации.</p></div>
    <label className="ui-check builder-policy"><input type="checkbox" checked={limited} onChange={(event) => setLimited(event.target.checked)} />Ограничить форму пятью полями через внешний reducer</label>
    <FormProvider reducer={limited ? limitedFormReducer : undefined}><FormBuilder limited={limited} /></FormProvider>
    <Card title="Управление полями ввода" className="input-tools">
      <p>Компоненты поддерживают управляемый ввод, начальное значение и управление через ref.</p>
      <div className="ui-form-grid"><div><Input label="Controlled: имя" value={name} onChange={setName} /><p className="ui-muted">Состояние React: {name || 'пусто'}</p></div>
        <Input label="Uncontrolled: имя" defaultValue="John" />
        <div><SearchInput ref={searchRef} label="Поисковое поле с forwardRef" placeholder="Введите поисковый запрос" /><Button variant="secondary" onClick={() => searchRef.current?.focus()}>Фокус поиска (Focus search)</Button></div>
        <div><CustomInput ref={customRef} label="Поле с собственным API" defaultValue="FinTrack" /><div className="ui-actions">
          <Button variant="secondary" onClick={() => customRef.current?.focus()}>Фокус (Focus)</Button>
          <Button variant="secondary" onClick={() => { customRef.current?.clear(); setValue(''); }}>Очистить (Clear)</Button>
          <Button variant="secondary" onClick={() => setValue(customRef.current?.getValue())}>Получить значение (Get value)</Button></div>
          {value !== null && <p role="status">Текущее значение: {value || 'пусто'}</p>}</div></div>
    </Card>
    <Accordion><Accordion.Item><Accordion.Title>Как работают сохранение и история?</Accordion.Title><Accordion.Content><p>Изменения хранятся в памяти страницы. Undo возвращает предыдущее изменение, Redo повторяет отменённое. Новый ввод после Undo начинает новую ветку истории. Отправка выводит JSON локально и не передаёт данные на сервер.</p></Accordion.Content></Accordion.Item></Accordion>
  </div>;
}
