import { createContext, useContext, useId, useState } from 'react';
import Button from '../common/Button.jsx';
const ToggleContext = createContext(null);
function useToggle() {
  const context = useContext(ToggleContext);
  if (!context) throw new Error('Toggle parts must be inside Toggle');
  return context;
}
function Toggle({ children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return <ToggleContext.Provider value={{ open, setOpen, id }}>{children}</ToggleContext.Provider>;
}
Toggle.Button = function ToggleButton({ children = 'Дополнительная информация' }) {
  const { open, setOpen, id } = useToggle();
  return <Button variant="secondary" aria-expanded={open} aria-controls={id} onClick={() => setOpen((previous) => !previous)}>{children}</Button>;
};
Toggle.Content = function ToggleContent({ children }) {
  const { open, id } = useToggle();
  return <div className="ui-toggle-content" id={id} hidden={!open}>{children}</div>;
};
export default Toggle;
