import { forwardRef } from 'react';
const Button = forwardRef(function Button({ children, variant = 'primary', disabled = false, type = 'button', className = '', ...props }, ref) {
  return <button ref={ref} type={type} disabled={disabled} className={`ui-button ui-button--${variant} ${className}`} {...props}>{children}</button>;
});
export default Button;
