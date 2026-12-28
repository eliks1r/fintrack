import { forwardRef, useId } from 'react';
const Input = forwardRef(function Input({ label, id: suppliedId, value, defaultValue, onChange, error, hint, className = '', ...props }, ref) {
  const generatedId = useId();
  const id = suppliedId ?? generatedId;
  const describedBy = [props['aria-describedby'], error ? `${id}-error` : hint ? `${id}-hint` : null].filter(Boolean).join(' ') || undefined;
  const valueProps = value !== undefined ? { value } : { defaultValue };
  return <div className={`ui-field ${className}`}>
    {label && <label htmlFor={id}>{label}</label>}
    <input {...props} {...valueProps} id={id} ref={ref} onChange={(event) => onChange?.(event.target.value, event)} aria-invalid={Boolean(error)} aria-describedby={describedBy} />
    {error ? <span id={`${id}-error`} role="alert" className="ui-field-error">{error}</span> : hint && <small id={`${id}-hint`}>{hint}</small>}
  </div>;
});
export default Input;
