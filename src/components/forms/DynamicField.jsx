import { useFormBuilder } from '../../context/FormContext.jsx';
import Input from '../common/Input.jsx';
import Select from '../common/Select.jsx';

export default function DynamicField({ field }) {
  const { values, errors, updateValue } = useFormBuilder();
  const label = `${field.label.trim() || 'Без названия'}${field.required ? ' *' : ''}`;
  const props = { label, value: values[field.id] ?? '', onChange: (value) => updateValue(field.id, value), error: errors[field.id], required: field.required, name: field.id };
  if (field.type === 'select') return <Select {...props}><option value="">Выберите вариант</option>{field.options.filter(Boolean).map((option) => <option key={option}>{option}</option>)}</Select>;
  // Text + inputMode lets the reducer validate incomplete or invalid numbers explicitly.
  return <Input {...props} type={field.type === 'number' ? 'text' : field.type} inputMode={field.type === 'number' ? 'decimal' : undefined} />;
}
