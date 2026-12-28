import { useEffect, useRef, useState } from 'react';
import Button from './Button.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useTransactions } from '../context/TransactionsContext.jsx';

const emptyForm = { name: '', amount: '', category: 'Food & drinks' };

function validate(formData) {
  const errors = {};
  if (!formData.name.trim()) errors.name = 'Please enter a transaction name.';
  const amount = Number(formData.amount);
  if (!formData.amount || !Number.isFinite(amount) || amount <= 0) {
    errors.amount = 'Enter a positive amount.';
  }
  return errors;
}

function Modal({ isOpen, title, onClose, onSaved, transaction }) {
  const { theme } = useTheme();
  const { addTransaction, updateTransaction } = useTransactions();
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const dialogRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setFormData(transaction ? {
        name: transaction.name,
        amount: transaction.amount.replace(/[^\d]/g, ''),
        category: transaction.category,
      } : emptyForm);
      setErrors({});
    }
  }, [isOpen, transaction]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function updateField(field, value) {
    setFormData((previous) => ({ ...previous, [field]: value }));
    if (errors[field]) setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const isIncome = formData.category === 'Income';
    const id = transaction?.id ?? crypto.randomUUID();
    const icons = { 'Food & drinks': '🛒', Income: '↙', Transport: '↗', Subscriptions: '▶', Shopping: '◈', Other: '✦' };
    const tones = { 'Food & drinks': 'orange', Income: 'green', Transport: 'blue', Subscriptions: 'purple', Shopping: 'orange', Other: 'purple' };
    const data = {
      id,
      name: formData.name.trim(),
      amount: `${isIncome ? '+' : '-'}${Number(formData.amount).toLocaleString('en-US')} ₸`,
      category: formData.category,
      date: transaction?.date ?? new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      icon: icons[formData.category] || '↗',
      tone: tones[formData.category] || 'blue',
    };
    if (transaction) updateTransaction(id, data);
    else addTransaction(data);
    onSaved(transaction ? 'updated' : 'added', id);
    setFormData(emptyForm);
    setErrors({});
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="modal" ref={dialogRef} data-theme={theme} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal__top">
          <div><span className="eyebrow">TRANSACTION</span><h2 id="modal-title">{title}</h2></div>
          <button className="modal__x" type="button" aria-label="Close modal" onClick={onClose}>×</button>
        </div>
        <p>{transaction ? 'Update this transaction in your history.' : 'Add a new income or expense to your history.'}</p>
        <form onSubmit={handleSubmit} noValidate>
          <div className="modal__fields">
            <label htmlFor="tx-name">
              Transaction name
              <input
                id="tx-name"
                type="text"
                placeholder="e.g. Groceries"
                value={formData.name}
                onChange={(event) => updateField('name', event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'tx-name-error' : undefined}
                required
                autoFocus
              />
              {errors.name && <span id="tx-name-error" className="modal__error" role="alert">{errors.name}</span>}
            </label>
            <label htmlFor="tx-amount">
              Amount (₸)
              <input
                id="tx-amount"
                type="number"
                min="1"
                placeholder="e.g. 12500"
                value={formData.amount}
                onChange={(event) => updateField('amount', event.target.value)}
                aria-invalid={Boolean(errors.amount)}
                aria-describedby={errors.amount ? 'tx-amount-error' : undefined}
                required
              />
              {errors.amount && <span id="tx-amount-error" className="modal__error" role="alert">{errors.amount}</span>}
            </label>
            <label htmlFor="tx-category">
              Category
              <select
                id="tx-category"
                value={formData.category}
                onChange={(event) => updateField('category', event.target.value)}
              >
                <option>Food & drinks</option>
                <option>Income</option>
                <option>Transport</option>
                <option>Subscriptions</option>
                <option>Shopping</option>
                <option>Other</option>
              </select>
            </label>
          </div>
          <div className="modal__actions">
            <Button text="Cancel" variant="outline" onClick={onClose} />
            <button className="button button--primary" type="submit">{transaction ? 'Save changes' : 'Add transaction'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Modal;
