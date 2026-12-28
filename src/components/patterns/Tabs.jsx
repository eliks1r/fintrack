import { Children, cloneElement, createContext, isValidElement, useContext, useId, useState } from 'react';
const TabsContext = createContext(null);
function useTabs() {
  const value = useContext(TabsContext);
  if (!value) throw new Error('Tabs parts must be inside Tabs');
  return value;
}
function Tabs({ children, defaultValue = 0, label = 'Вкладки' }) {
  const [active, setActive] = useState(defaultValue);
  const id = useId();
  let panelIndex = 0;
  return <TabsContext.Provider value={{ active, setActive, id, label }}><div className="ui-tabs">
    {Children.map(children, (child) => {
      if (!isValidElement(child) || child.type !== Tabs.Panel) return child;
      const index = panelIndex++;
      return cloneElement(child, { value: child.props.value ?? index });
    })}
  </div></TabsContext.Provider>;
}
Tabs.List = function TabsList({ children }) {
  const { label } = useTabs();
  function onKeyDown(event) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const tabs = [...event.currentTarget.querySelectorAll('[role="tab"]:not(:disabled)')];
    const index = tabs.indexOf(document.activeElement);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    event.preventDefault(); tabs[next]?.focus(); tabs[next]?.click();
  }
  return <div role="tablist" aria-label={label} className="ui-tabs-list" onKeyDown={onKeyDown}>
    {Children.toArray(children).map((child, index) => isValidElement(child) ? cloneElement(child, { value: child.props.value ?? index }) : child)}
  </div>;
};
Tabs.Tab = function Tab({ children, value, disabled = false }) {
  const { active, setActive, id } = useTabs();
  return <button type="button" role="tab" id={`${id}-tab-${value}`} aria-controls={`${id}-panel-${value}`} aria-selected={active === value} tabIndex={active === value ? 0 : -1} disabled={disabled} onClick={() => setActive(value)}>{children}</button>;
};
Tabs.Panel = function TabPanel({ children, value }) {
  const { active, id } = useTabs();
  return <div className="ui-tabs-panel" role="tabpanel" id={`${id}-panel-${value}`} aria-labelledby={`${id}-tab-${value}`} hidden={active !== value} tabIndex={0}>{children}</div>;
};
export default Tabs;
