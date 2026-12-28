export default function Layout({ header, sidebar, children, footer }) {
  return <div className="composition-layout">
    {header && <div className="composition-header">{header}</div>}
    <div className="composition-body">{sidebar && <aside className="composition-sidebar">{sidebar}</aside>}<div className="composition-content">{children}</div></div>
    {footer && <div className="composition-footer">{footer}</div>}
  </div>;
}
