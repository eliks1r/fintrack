export default function Card({ children, title, size = 'medium', as: Element = 'section', className = '', ...props }) {
  return <Element className={`ui-card ui-card--${size} ${className}`} {...props}>
    {title && <h2 className="ui-card-title">{title}</h2>}{children}
  </Element>;
}
