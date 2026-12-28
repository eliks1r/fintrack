import { useEffect, useMemo, useState } from 'react';
import SectionHeader from './SectionHeader.jsx';
import StatCard from './StatCard.jsx';
import { amountValue, formatMoney, useTransactions } from '../context/TransactionsContext.jsx';

const colors = ['green', 'gold', 'blue', 'purple'];
const SAVINGS_GOAL = 200000;

// Isolated timer component so ticking seconds do NOT rerender stats or charts.
function SavingsTimer() {
  const [secondsRemaining, setSecondsRemaining] = useState(60);

  useEffect(() => {
    if (secondsRemaining === 0) return undefined;
    const timer = setInterval(() => setSecondsRemaining((previous) => Math.max(0, previous - 1)), 1000);
    return () => clearInterval(timer);
  }, [secondsRemaining]);

  return <p className="goal-card__timer" role="timer">⏱ Next savings check-in in {secondsRemaining}s</p>;
}

export default function StatisticsSection() {
  const { transactions, totalCount, totalIncome, totalExpenses, balance } = useTransactions();

  const spendingCategories = useMemo(() => {
    const byCategory = new Map();
    for (const item of transactions) {
      if (item.category === 'Income') continue;
      byCategory.set(item.category, (byCategory.get(item.category) || 0) + amountValue(item));
    }
    const entries = [...byCategory].sort((a, b) => b[1] - a[1]).slice(0, 4);
    const total = entries.reduce((sum, [, amount]) => sum + amount, 0) || 1;
    const largest = entries[0]?.[1] || 1;
    return entries.map(([name, amount], index) => ({
      name,
      amount,
      share: Math.round((amount / total) * 100),
      width: `${Math.round((amount / largest) * 100)}%`,
      color: colors[index % colors.length],
    }));
  }, [transactions]);

  const savedAmount = Math.max(0, balance);
  const goalPercent = Math.min(100, Math.round((savedAmount / SAVINGS_GOAL) * 100));
  const goalRemaining = Math.max(0, SAVINGS_GOAL - savedAmount);

  const stats = useMemo(() => [
    { id: 1, title: 'Total Balance', value: formatMoney(balance), change: `${totalCount} entries`, isPositive: balance >= 0 },
    { id: 2, title: 'Total Income', value: formatMoney(totalIncome), change: 'Income', isPositive: true },
    { id: 3, title: 'Total Expenses', value: formatMoney(totalExpenses), change: 'Expenses', isPositive: false },
    { id: 4, title: 'Savings Goal', value: formatMoney(savedAmount), change: `${goalPercent}% complete`, isPositive: goalPercent >= 40 },
  ], [balance, totalCount, totalIncome, totalExpenses, savedAmount, goalPercent]);

  return <>
    <section className="overview section" aria-label="Financial overview">
      <SectionHeader title="Financial overview" subtitle="Live financial summary calculated from your saved transactions" align="left" />
      <div className="stats-grid">
        {stats.map((stat) => (
          <StatCard
            key={stat.id}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            isPositive={stat.isPositive}
            contextLabel={stat.id === 4 ? `of ${formatMoney(SAVINGS_GOAL)}` : 'in your history'}
          />
        ))}
      </div>
    </section>
    <section className="insights section" id="analytics" aria-label="Spending analytics">
      <div className="insights__main">
        <div className="insights__heading">
          <div><span className="eyebrow">SPENDING INSIGHTS</span><h2>Where your money goes</h2></div>
          <span className="period-pill">All transactions</span>
        </div>
        <div className="insights__total">
          <span>Total spent</span>
          <strong>{formatMoney(totalExpenses)}</strong>
          <span>Across {spendingCategories.length} categories</span>
        </div>
        <div className="spending-list">
          {spendingCategories.map((category) => (
            <div className="spending-row" key={category.name}>
              <div>
                <strong>{category.name}</strong>
                <span>{formatMoney(category.amount)} · {category.share}%</span>
              </div>
              <div className="spending-row__track">
                <span className={`spending-row__fill spending-row__fill--${category.color}`} style={{ width: category.width }} />
              </div>
            </div>
          ))}
          {spendingCategories.length === 0 && <p className="ui-muted">No expenses yet — add a transaction to see spending insights.</p>}
        </div>
      </div>
      <div className="goal-card">
        <div>
          <span className="goal-card__icon" aria-hidden="true">✦</span>
          <span className="eyebrow">SAVINGS GOAL</span>
          <h2>{goalPercent >= 100 ? 'Goal reached!' : 'Little steps add up.'}</h2>
          <p>
            You have <strong>{formatMoney(savedAmount)}</strong> toward your {formatMoney(SAVINGS_GOAL)} goal.
            {goalRemaining > 0 ? ' Keep it going!' : ' Great discipline!'}
          </p>
          <div className="goal-card__progress" role="progressbar" aria-valuenow={goalPercent} aria-valuemin={0} aria-valuemax={100} aria-label="Savings goal progress">
            <span style={{ width: `${goalPercent}%` }} />
          </div>
          <div className="goal-card__progress-text">
            <strong>{goalPercent}% complete</strong>
            <span>{goalRemaining > 0 ? `${formatMoney(goalRemaining)} to go` : 'Completed'}</span>
          </div>
        </div>
        <SavingsTimer />
      </div>
    </section>
  </>;
}
