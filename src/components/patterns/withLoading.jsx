import Loader from '../common/Loader.jsx';
export default function withLoading(Component) {
  function WithLoading({ loading, ...props }) {
    return loading ? <Loader message="Loading..." /> : <Component {...props} />;
  }
  WithLoading.displayName = `withLoading(${Component.displayName || Component.name || 'Component'})`;
  return WithLoading;
}
