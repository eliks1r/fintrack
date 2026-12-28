import { useState } from 'react';
import { useFormBuilder } from '../../context/FormContext.jsx';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';
import FieldEditor from './FieldEditor.jsx';
import FormPreview from './FormPreview.jsx';

export default function FormBuilder({ limited = false }) {
  const { fields, addField, undo, redo, canUndo, canRedo } = useFormBuilder();
  const [mode, setMode] = useState('edit');
  return <Card size="large" className="form-builder">
    <div className="builder-toolbar"><div className="ui-actions" role="group" aria-label="Режим конструктора">
      <Button variant={mode === 'edit' ? 'primary' : 'secondary'} aria-pressed={mode === 'edit'} onClick={() => setMode('edit')}>Редактирование (Edit)</Button>
      <Button variant={mode === 'preview' ? 'primary' : 'secondary'} aria-pressed={mode === 'preview'} onClick={() => setMode('preview')}>Просмотр (Preview)</Button></div>
      <div className="ui-actions"><Button variant="secondary" disabled={!canUndo} onClick={undo}>Отменить (Undo)</Button><Button variant="secondary" disabled={!canRedo} onClick={redo}>Повторить (Redo)</Button></div></div>
    {mode === 'edit' ? <div className="builder-columns"><section aria-labelledby="field-editor-title"><div className="field-editor-heading"><h2 id="field-editor-title">Поля формы</h2><Button onClick={addField} disabled={limited && fields.length >= 5}>Добавить поле</Button></div>
      <p className="ui-muted">Полей: {fields.length}{limited ? ' / 5 · внешний reducer ограничивает добавление' : ''}</p>
      {!fields.length && <p>Начните с первого поля. Результат будет сразу виден справа.</p>}
      <ol className="field-editors">{fields.map((field, index) => <FieldEditor field={field} index={index} key={field.id} />)}</ol>
    </section><section className="builder-live-preview" aria-labelledby="live-preview-title"><h2 id="live-preview-title">Предпросмотр в реальном времени</h2><FormPreview /></section></div>
      : <section className="builder-preview" aria-labelledby="preview-title"><h2 id="preview-title">Ваша форма</h2><p className="ui-muted">Поля со звёздочкой обязательны.</p><FormPreview interactive /></section>}
  </Card>;
}
