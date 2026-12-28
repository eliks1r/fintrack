import { useOutletContext } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { useTransactions } from '../context/TransactionsContext.jsx';

export default function ProfileSettingsPage() {
  const { theme, setTheme } = useTheme();
  const { totalCount, clearTransactions } = useTransactions();
  const { notify } = useOutletContext();
  function clearHistory() {
    if (window.confirm(`Delete all ${totalCount} saved transactions? This cannot be undone.`)) {
      clearTransactions();
      notify('Transaction history cleared');
    }
  }
  return <div className="profile-content settings-content settings-card-grid">
    <div className="settings-block">
      <h2>Appearance</h2>
      <p style={{ marginBottom: 14 }}>Choose your preferred color theme. Saved automatically in localStorage.</p>
      <label>Theme
        <select value={theme} onChange={(event) => setTheme(event.target.value)}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>
    </div>
    <div className="settings-block settings-block--danger">
      <h2>Transaction history</h2>
      <p style={{ marginBottom: 16 }}>{totalCount} transactions are saved in this browser. Logging out keeps them.</p>
      <button type="button" className="ui-button ui-button--danger" disabled={totalCount === 0} onClick={clearHistory}>
        Clear transaction history
      </button>
    </div>
  </div>;
}
