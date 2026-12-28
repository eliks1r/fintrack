import { useCallback, useEffect, useState } from 'react';
import { Link, useOutletContext, useSearchParams } from 'react-router-dom';
import Badge from './Badge.jsx';
import CategoryFilter from './CategoryFilter.jsx';
import SearchBar from './SearchBar.jsx';
import SectionHeader from './SectionHeader.jsx';
import { amountValue, useTransactions } from '../context/TransactionsContext.jsx';

const categories = ['All', 'Income', 'Expenses', 'Food & drinks', 'Transport', 'Subscriptions', 'Shopping', 'Other'];

export default function TransactionHistory({ heading = 'Transaction history' }) {
  const { transactions, isLoading: dataLoading } = useTransactions();
  const { openEdit, deleteTransaction } = useOutletContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'All';
  const search = searchParams.get('search') || '';
  const sortBy = searchParams.get('sort') || 'amount-desc';
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const [searchInput, setSearchInput] = useState(search);
  const [quantity, setQuantity] = useState(4);
  const [visibleTransactions, setVisibleTransactions] = useState([]);
  const [resultCount, setResultCount] = useState(0);
  const [isFiltering, setIsFiltering] = useState(true);

  useEffect(() => { setSearchInput(search); }, [search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchParams((previous) => {
        if ((previous.get('search') || '') === searchInput) return previous;
        const next = new URLSearchParams(previous);
        if (searchInput.trim()) next.set('search', searchInput.trim());
        else next.delete('search');
        next.delete('page');
        return next;
      }, { replace: true });
    }, 500);
    return () => clearTimeout(timer);
  }, [searchInput, setSearchParams]);

  useEffect(() => {
    if (dataLoading) return undefined;
    const controller = new AbortController();
    setIsFiltering(true);
    const timer = setTimeout(() => {
      if (controller.signal.aborted) return;
      const matches = transactions.filter((transaction) => {
        const categoryMatches = category === 'All' || (category === 'Expenses'
          ? transaction.category !== 'Income' : transaction.category === category);
        return categoryMatches && `${transaction.name} ${transaction.category}`.toLowerCase().includes(search.toLowerCase());
      });
      const sorted = [...matches].sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        const difference = amountValue(a) - amountValue(b);
        return sortBy === 'amount-asc' ? difference : -difference;
      });
      const safePage = Math.min(page, Math.max(1, Math.ceil(sorted.length / quantity)));
      setResultCount(sorted.length);
      setVisibleTransactions(sorted.slice((safePage - 1) * quantity, safePage * quantity));
      setIsFiltering(false);
    }, 150);
    return () => { controller.abort(); clearTimeout(timer); };
  }, [transactions, dataLoading, category, search, sortBy, page, quantity]);

  const updateParams = useCallback((updates) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === '' || value === 'All' || (key === 'page' && value === 1)) next.delete(key);
        else next.set(key, String(value));
      }
      return next;
    });
  }, [setSearchParams]);

  const clearFilters = useCallback(() => {
    setSearchInput('');
    setSearchParams({});
  }, [setSearchParams]);

  const totalPages = Math.max(1, Math.ceil(resultCount / quantity));
  const safePage = Math.min(page, totalPages);
  const loading = dataLoading || isFiltering;
  const hasFilters = Boolean(search || category !== 'All');

  return (
    <section className="section transactions" id="transactions" aria-label="Recent transactions">
      <div className="section-heading-row">
        <SectionHeader title={heading} subtitle="Search, filter and sort your activity" align="left" />
        <Badge label={`${resultCount} results`} colorScheme="green" />
      </div>
      <div className="transactions__toolbar">
        <SearchBar value={searchInput} onChange={(event) => setSearchInput(event.target.value)} />
        <label className="sort-control">Sort by
          <select value={sortBy} onChange={(event) => updateParams({ sort: event.target.value })}>
            <option value="amount-desc">Highest amount</option>
            <option value="amount-asc">Lowest amount</option>
            <option value="name">Name A-Z</option>
          </select>
        </label>
      </div>
      <CategoryFilter categories={categories} activeCategory={category} onCategoryChange={(value) => updateParams({ category: value, page: 1 })} />
      <div className="transactions__list">
        {loading && (
          <div className="skeleton-rows" role="status" aria-label="Loading transactions">
            <span className="sr-only">Loading transactions…</span>
            {[1, 2, 3].map((row) => (
              <div className="skeleton-row" key={row} aria-hidden="true">
                <div className="skeleton-box" style={{ width: 42, height: 42, borderRadius: 12, flexShrink: 0 }} />
                <div style={{ flex: 1, display: 'grid', gap: 8 }}>
                  <div className="skeleton-box" style={{ width: '42%', height: 14 }} />
                  <div className="skeleton-box" style={{ width: '24%', height: 10 }} />
                </div>
                <div className="skeleton-box" style={{ width: 88, height: 16 }} />
              </div>
            ))}
          </div>
        )}
        {!loading && visibleTransactions.map((transaction) => (
          <div className="transaction" key={transaction.id}>
            <span className={`transaction__icon transaction__icon--${transaction.tone}`} aria-hidden="true">{transaction.icon}</span>
            <div className="transaction__name">
              <Link to={`/transactions/${transaction.id}`}><strong>{transaction.name}</strong></Link>
              <span>{transaction.category}</span>
            </div>
            <span className="transaction__date">{transaction.date}</span>
            <strong className={String(transaction.amount).startsWith('+') ? 'transaction__amount transaction__amount--positive' : 'transaction__amount'}>{transaction.amount}</strong>
            <div className="transaction__actions">
              <button type="button" onClick={() => openEdit(transaction)} aria-label={`Edit ${transaction.name}`}>Edit</button>
              <button type="button" className="transaction__delete" onClick={() => deleteTransaction(transaction.id)} aria-label={`Delete ${transaction.name}`}>Delete</button>
            </div>
          </div>
        ))}
        {!loading && visibleTransactions.length === 0 && (
          <div className="transactions__empty" role="status" style={{ padding: '40px 16px' }}>
            <div className="ui-empty__icon" aria-hidden="true" style={{ width: 44, height: 44, fontSize: 20, marginBottom: 10 }}>⌕</div>
            <p style={{ fontWeight: 700, color: 'var(--ink-primary)', margin: '0 0 6px' }}>No transactions match your search.</p>
            <p style={{ margin: '0 0 14px', fontSize: 13 }}>Try adjusting your search query or category filter.</p>
            {hasFilters && <button type="button" className="button button--outline" onClick={clearFilters}>Clear filters</button>}
          </div>
        )}
      </div>
      <div className="transactions__bottom">
        <div className="quantity-control">
          <span>Transactions per page</span>
          <button type="button" onClick={() => { setQuantity(Math.max(1, quantity - 1)); updateParams({ page: 1 }); }} disabled={quantity === 1} aria-label="Show fewer transactions">−</button>
          <strong>{quantity}</strong>
          <button type="button" onClick={() => { setQuantity(quantity + 1); updateParams({ page: 1 }); }} aria-label="Show more transactions">+</button>
        </div>
        <div className="pagination" aria-label="Transaction pages">
          <button type="button" disabled={safePage === 1} onClick={() => updateParams({ page: safePage - 1 })}>Previous</button>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
            <button type="button" key={number} className={number === safePage ? 'pagination__active' : ''} aria-current={number === safePage ? 'page' : undefined} onClick={() => updateParams({ page: number })}>{number}</button>
          ))}
          <button type="button" disabled={safePage === totalPages} onClick={() => updateParams({ page: safePage + 1 })}>Next</button>
        </div>
      </div>
    </section>
  );
}
