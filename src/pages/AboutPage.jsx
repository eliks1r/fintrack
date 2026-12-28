import { Link } from 'react-router-dom';
import FeedbackSection from '../components/FeedbackSection.jsx';

export default function AboutPage() {
  return <div className="route-page">
    <section className="info-card" style={{ maxWidth: 'none' }}>
      <span className="eyebrow">ABOUT FINTRACK</span>
      <h1>Simple tools for a clearer financial picture.</h1>
      <p>
        FinTrack brings your income, expenses, savings goals, and product discovery together into one cohesive workspace.
        Add transactions, analyze spending by category, toggle dark mode, and explore FinTrack Market with favorites, cart, and order history.
      </p>
      <div className="profile-kpi-grid" style={{ marginTop: 24, marginBottom: 24 }}>
        <div className="profile-kpi"><span>Stack</span><strong>React 19</strong></div>
        <div className="profile-kpi"><span>Routing</span><strong>Router 7</strong></div>
        <div className="profile-kpi"><span>State</span><strong>4 Contexts</strong></div>
        <div className="profile-kpi"><span>Build</span><strong>Vite 7</strong></div>
      </div>
      <div className="ui-actions">
        <Link className="button button--primary" to="/transactions">Explore transactions</Link>
        <Link className="button button--outline" to="/products">Open Market</Link>
      </div>
    </section>
    <FeedbackSection />
  </div>;
}
