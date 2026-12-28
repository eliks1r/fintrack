import Loader from './common/Loader.jsx';
import ErrorMessage from './common/ErrorMessage.jsx';
export function ApiLoading({ label = 'Загрузка...' }) { return <Loader message={label} />; }
export function ApiError({ error, onRetry }) { return <ErrorMessage message={error} onRetry={onRetry} />; }
