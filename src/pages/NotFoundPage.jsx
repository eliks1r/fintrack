import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return <div className="route-page">
    <section className="info-card not-found-card">
      <div className="not-found-code" aria-hidden="true">404</div>
      <span className="eyebrow">ROUTE NOT FOUND</span>
      <h1>Page Not Found</h1>
      <p>The page you requested does not exist in FinTrack or may have been moved.</p>
      <div className="ui-actions" style={{ justifyContent: 'center', marginTop: 24 }}>
        <Link className="button button--primary" to="/">Back to Dashboard</Link>
        <Link className="button button--outline" to="/products">Open Market</Link>
      </div>
    </section>
  </div>;
}
