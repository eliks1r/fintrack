export default function Loader({ message = 'Загрузка...', skeleton = false }) {
  return (
    <div>
      <div className="ui-loader" role="status">
        <span className="api-spinner" aria-hidden="true" />
        <span>{message}</span>
      </div>
      {skeleton && (
        <div className="skeleton-grid" aria-hidden="true">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div className="skeleton-card" key={item}>
              <div className="skeleton-box" style={{ height: 190, borderRadius: 12 }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <div className="skeleton-box" style={{ width: '36%', height: 22, borderRadius: 999 }} />
                <div className="skeleton-box" style={{ width: '20%', height: 22, borderRadius: 999 }} />
              </div>
              <div className="skeleton-box" style={{ width: '84%', height: 18 }} />
              <div className="skeleton-box" style={{ width: '48%', height: 12 }} />
              <div className="skeleton-box" style={{ width: '38%', height: 28, marginTop: 4 }} />
              <div className="skeleton-box" style={{ width: '100%', height: 42, borderRadius: 10 }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
