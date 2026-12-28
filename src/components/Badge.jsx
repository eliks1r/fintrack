function Badge({ label, colorScheme }) {
  return <span className={`badge badge--${colorScheme}`}>{label}</span>;
}

export default Badge;
