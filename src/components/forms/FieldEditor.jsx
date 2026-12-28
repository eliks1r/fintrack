import { useFormBuilder } from '../../context/FormContext.jsx';
import Button from '../common/Button.jsx';
import Input from '../common/Input.jsx';
import Select from '../common/Select.jsx';

export default function FieldEditor({ field, index }) {
  const { updateField, removeField } = useFormBuilder();
  return <li className="field-editor">
    <div className="field-editor-heading"><h3>Поле {index + 1}</h3><Button variant="danger" aria-label={`Удалить поле ${index + 1}`} onClick={() => removeField(field.id)}>Удалить</Button></div>
    <div className="ui-form-grid"><Input label={`Название поля ${index + 1}`} value={field.label} onChange={(label) => updateField(field.id, { label })} />
      <Select label={`Тип поля ${index + 1}`} value={field.type} onChange={(type) => updateField(field.id, { type })}>
        <option value="text">Текст (text)</option><option value="email">Email</option><option value="number">Число (number)</option><option value="select">Список (select)</option>
      </Select></div>
    <label className="ui-check"><input type="checkbox" checked={field.required} onChange={(event) => updateField(field.id, { required: event.target.checked })} />Обязательное поле {index + 1}</label>
    {field.type === 'select' && <Input label={`Варианты поля ${index + 1}`} hint="Разделяйте варианты точкой с запятой" value={field.options.join('; ')} onChange={(text) => updateField(field.id, { options: [...new Set(text.split(';').map((item) => item.trim()))] })} />}
  </li>;
}
