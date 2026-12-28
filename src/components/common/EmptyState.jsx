export default function EmptyState({ message, description, icon = '✦', children }) {
  return (
    <div className="ui-empty" role="status">
      <div className="ui-empty__icon" aria-hidden="true">{icon}</div>
      <h2>{message}</h2>
      {description && <p>{description}</p>}
      {children}
    </div>
  );
}
