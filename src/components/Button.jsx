import CommonButton from './common/Button.jsx';

// Keep the early labs' text/isDisabled API while sharing the common implementation.
export default function Button({ text, children, variant = 'primary', isDisabled = false, disabled, className = '', ...props }) {
  return <CommonButton {...props} variant={variant === 'outline' ? 'secondary' : variant} disabled={disabled ?? isDisabled} className={`button button--${variant} ${className}`}>{children ?? text}</CommonButton>;
}
