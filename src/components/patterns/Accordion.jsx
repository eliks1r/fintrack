import { createContext, useContext, useId, useState } from 'react';
const AccordionContext = createContext(null);
const ItemContext = createContext(null);
function Accordion({ children, multiple = false }) {
  const [openItems, setOpenItems] = useState([]);
  function toggle(id) {
    setOpenItems((previous) => previous.includes(id) ? previous.filter((item) => item !== id) : multiple ? [...previous, id] : [id]);
  }
  return <AccordionContext.Provider value={{ openItems: multiple ? openItems : openItems.slice(-1), toggle }}><div className="ui-accordion">{children}</div></AccordionContext.Provider>;
}
Accordion.Item = function AccordionItem({ children }) {
  const id = useId();
  return <ItemContext.Provider value={id}><div className="ui-accordion-item">{children}</div></ItemContext.Provider>;
};
Accordion.Title = function AccordionTitle({ children }) {
  const { openItems, toggle } = useContext(AccordionContext);
  const id = useContext(ItemContext);
  return <h3><button type="button" id={`${id}-title`} aria-expanded={openItems.includes(id)} aria-controls={`${id}-content`} onClick={() => toggle(id)}>{children}<span aria-hidden="true">{openItems.includes(id) ? '−' : '+'}</span></button></h3>;
};
Accordion.Content = function AccordionContent({ children }) {
  const { openItems } = useContext(AccordionContext);
  const id = useContext(ItemContext);
  return <div role="region" aria-labelledby={`${id}-title`} id={`${id}-content`} hidden={!openItems.includes(id)}>{children}</div>;
};
export default Accordion;
