import { Link } from 'react-router-dom';
import Button from './Button.jsx';
import { formatMoney, useTransactions } from '../context/TransactionsContext.jsx';

function HeroSection({ heading, subheading, buttonText, onButtonClick }) {
  const { balance, totalIncome, totalExpenses, isLoading } = useTransactions();
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <span className="hero__eyebrow"><span className="hero__dot" /> YOUR MONEY, MADE SIMPLE</span>
        <h1 id="hero-title">{heading}</h1>
        <p>{subheading}</p>
        <div className="hero__actions">
          <Button text={buttonText} variant="secondary" onClick={onButtonClick} isDisabled={isLoading} />
          <Link to="/statistics" className="hero__ghost-link">Explore analytics →</Link>
        </div>
      </div>
      <div className="hero__visual" aria-hidden="true">
        <div className="hero__orb hero__orb--one" />
        <div className="hero__orb hero__orb--two" />
        <div className="hero__mini-card">
          <div className="hero__mini-top">
            <span className="hero__mini-label">CURRENT BALANCE</span>
            <span className="hero__mini-chip" />
          </div>
          <strong>{isLoading ? 'Loading…' : formatMoney(balance)}</strong>
          <div className="hero__mini-bottom">
            <div className="hero__mini-stat hero__mini-stat--in">
              <span>Income</span>
              <b>{isLoading ? '—' : `+${formatMoney(totalIncome)}`}</b>
            </div>
            <div className="hero__mini-stat hero__mini-stat--out">
              <span>Expenses</span>
              <b>{isLoading ? '—' : `-${formatMoney(totalExpenses)}`}</b>
            </div>
          </div>
        </div>
        <div className="hero__floating-note">↗ &nbsp; Growing steadily</div>
      </div>
    </section>
  );
}

export default HeroSection;
