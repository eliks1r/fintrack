import { Link, useOutletContext } from 'react-router-dom';
import FeedbackSection from './components/FeedbackSection.jsx';
import HeroSection from './components/HeroSection.jsx';
import PlansSection from './components/PlansSection.jsx';
import StatisticsSection from './components/StatisticsSection.jsx';
import TransactionHistory from './components/TransactionHistory.jsx';
import { useAuth } from './context/AuthContext.jsx';

// The existing dashboard remains the home route; its shared sections also serve focused routes.
export default function App() {
  const { user } = useAuth();
  const { openAdd } = useOutletContext();

  return <>
    <div className="page-intro">
      <div>
        <span className="eyebrow">YOUR FINANCIAL OVERVIEW</span>
        <h2>Good morning, {user?.name || 'Guest'} <span aria-hidden="true">✳</span></h2>
        <p>Here is what is happening with your money today.</p>
      </div>
      <span className="page-intro__label"><span /> Your finances at a glance</span>
    </div>
    <HeroSection heading="Take control of your money" subheading="Track your income, expenses and savings in one simple dashboard." buttonText="Add transaction" onButtonClick={openAdd} />
    <StatisticsSection />
    <TransactionHistory />
    <div className="section-link-row"><Link to="/transactions">View all transactions →</Link></div>
    <PlansSection />
    <FeedbackSection />
  </>;
}
