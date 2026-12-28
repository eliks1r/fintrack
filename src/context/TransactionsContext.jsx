import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const TransactionsContext = createContext(null);
const STORAGE_KEY = 'fintrack-transactions';

const sampleTransactions = [
  { id: 1, name: 'Grocery shopping', category: 'Food & drinks', date: '28 Sep 2026', amount: '-12,450 ₸', icon: '🛒', tone: 'orange' },
  { id: 2, name: 'Part-time salary', category: 'Income', date: '26 Sep 2026', amount: '+85,000 ₸', icon: '↙', tone: 'green' },
  { id: 3, name: 'Monthly bus pass', category: 'Transport', date: '24 Sep 2026', amount: '-9,000 ₸', icon: '↗', tone: 'blue' },
  { id: 4, name: 'Streaming subscription', category: 'Subscriptions', date: '22 Sep 2026', amount: '-4,990 ₸', icon: '▶', tone: 'purple' },
  { id: 5, name: 'New backpack', category: 'Shopping', date: '20 Sep 2026', amount: '-18,700 ₸', icon: '◈', tone: 'orange' },
  { id: 6, name: 'Weekend cafe', category: 'Food & drinks', date: '18 Sep 2026', amount: '-6,400 ₸', icon: '☕', tone: 'orange' },
  { id: 7, name: 'Freelance payment', category: 'Income', date: '15 Sep 2026', amount: '+42,000 ₸', icon: '↙', tone: 'green' },
  { id: 8, name: 'Taxi ride', category: 'Transport', date: '12 Sep 2026', amount: '-2,800 ₸', icon: '↗', tone: 'blue' },
  { id: 9, name: 'Notebook', category: 'Other', date: '10 Sep 2026', amount: '-1,500 ₸', icon: '◈', tone: 'purple' },
];

export function amountValue(transaction) {
  return Number(String(transaction.amount).replace(/[^\d]/g, '')) || 0;
}

export function formatMoney(value) {
  return `${value.toLocaleString('en-US')} ₸`;
}

export function TransactionsProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // The same asynchronous initial load and storage key used by Lab 4.
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      if (controller.signal.aborted) return;
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        setTransactions(Array.isArray(saved) ? saved : sampleTransactions);
      } catch {
        setTransactions(sampleTransactions);
      }
      setIsLoading(false);
    }, 300);
    return () => { controller.abort(); clearTimeout(timer); };
  }, []);

  useEffect(() => {
    if (!isLoading) localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions, isLoading]);

  const addTransaction = useCallback((transaction) => setTransactions((previous) => [transaction, ...previous]), []);
  const removeTransaction = useCallback((id) => setTransactions((previous) => previous.filter((item) => String(item.id) !== String(id))), []);
  const updateTransaction = useCallback((id, data) => setTransactions((previous) => previous.map((item) => String(item.id) === String(id) ? { ...item, ...data } : item)), []);
  const clearTransactions = useCallback(() => setTransactions([]), []);

  const totals = useMemo(() => {
    let totalIncome = 0;
    let totalExpenses = 0;
    for (const transaction of transactions) {
      if (transaction.category === 'Income' || String(transaction.amount).startsWith('+')) totalIncome += amountValue(transaction);
      else totalExpenses += amountValue(transaction);
    }
    return { totalCount: transactions.length, totalIncome, totalExpenses, balance: totalIncome - totalExpenses };
  }, [transactions]);

  const value = useMemo(() => ({ transactions, isLoading, addTransaction, removeTransaction, updateTransaction, clearTransactions, ...totals }),
    [transactions, isLoading, addTransaction, removeTransaction, updateTransaction, clearTransactions, totals]);
  return <TransactionsContext.Provider value={value}>{children}</TransactionsContext.Provider>;
}

export function useTransactions() {
  const context = useContext(TransactionsContext);
  if (!context) throw new Error('useTransactions must be used inside TransactionsProvider');
  return context;
}
