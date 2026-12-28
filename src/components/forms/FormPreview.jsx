import { useFormBuilder } from '../../context/FormContext.jsx';
import Button from '../common/Button.jsx';
import EmptyState from '../common/EmptyState.jsx';
import DynamicField from './DynamicField.jsx';

export default function FormPreview({ interactive = false }) {
  const { fields, errors, submitted, submit, resetForm } = useFormBuilder();
  if (!fields.length) return <EmptyState message="В форме пока нет полей" description="Добавьте поле в режиме редактирования." />;
  return <div><form className="ui-form" noValidate onSubmit={(event) => { event.preventDefault(); if (interactive) submit(); }} aria-label={interactive ? 'Созданная форма' : 'Предпросмотр формы'}>
    {fields.map((field) => <DynamicField key={field.id} field={field} />)}
    {interactive && <div className="ui-actions"><Button type="submit">Отправить (Submit)</Button><Button variant="secondary" onClick={resetForm}>Сбросить значения</Button></div>}
    {Object.values(errors).some(Boolean) && <p className="ui-field-error">Исправьте ошибки в полях формы.</p>}
  </form>
    {interactive && submitted !== null && <section className="form-submit-result" aria-label="Результат отправки"><p role="status">Форма успешно отправлена</p><h3>Значения по ID полей</h3><pre>{JSON.stringify(submitted, null, 2)}</pre></section>}
  </div>;
}
