import { useId } from 'react';
export default function Select({ label, id: suppliedId, value, onChange, children, error, ...props }) {
  const generatedId = useId();
  const id = suppliedId ?? generatedId;
  return <div className="ui-field"><label htmlFor={id}>{label}</label>
    <select {...props} id={id} value={value} onChange={(event) => onChange?.(event.target.value, event)} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined}>{children}</select>
    {error && <span id={`${id}-error`} className="ui-field-error" role="alert">{error}</span>}
  </div>;
}
