import { Link, useOutletContext, useParams } from 'react-router-dom';
import { amountValue, useTransactions } from '../context/TransactionsContext.jsx';

export default function TransactionDetailsPage() {
  const { id } = useParams();
  const { transactions, isLoading } = useTransactions();
  const { openEdit, deleteTransaction } = useOutletContext();
  const transaction = transactions.find((item) => String(item.id) === id);

  if (isLoading) return <div className="route-page"><div className="ui-loader" role="status"><span className="api-spinner" aria-hidden="true" />Loading transaction…</div></div>;
  if (!transaction) return <div className="route-page"><section className="info-card info-card--center">
    <div className="ui-empty__icon" aria-hidden="true">?</div>
    <h1>Transaction not found</h1><p>This transaction may have been deleted or moved.</p>
    <Link className="button button--primary" to="/transactions">Back to Transactions</Link>
  </section></div>;

  const isIncome = transaction.category === 'Income' || String(transaction.amount).startsWith('+');

  return <div className="route-page">
    <Link className="text-link" to="/transactions">← Back to Transactions</Link>
    <section className="info-card transaction-detail">
      <div className="transaction-detail-hero">
        <div>
          <span className="eyebrow">TRANSACTION RECEIPT</span>
          <h1>{transaction.name}</h1>
          <span className={`badge ${isIncome ? 'badge--green' : 'badge--yellow'}`}>{isIncome ? 'Income' : 'Expense'} · {transaction.category}</span>
        </div>
        <div className={`transaction-detail-amount ${isIncome ? 'transaction-detail-amount--positive' : ''}`}>{transaction.amount}</div>
      </div>
      <dl>
        <div><dt>Type</dt><dd>{isIncome ? 'Income' : 'Expense'}</dd></div>
        <div><dt>Category</dt><dd>{transaction.category}</dd></div>
        <div><dt>Date</dt><dd>{transaction.date}</dd></div>
        <div><dt>Numeric value</dt><dd>{amountValue(transaction).toLocaleString('en-US')} KZT</dd></div>
        <div><dt>Reference ID</dt><dd>{String(transaction.id).slice(0, 12)}</dd></div>
      </dl>
      <div className="detail-actions">
        <button className="button button--primary" type="button" onClick={() => openEdit(transaction)}>Edit transaction</button>
        <button className="button button--outline" type="button" onClick={() => deleteTransaction(transaction.id)}>Delete transaction</button>
      </div>
    </section>
  </div>;
}
