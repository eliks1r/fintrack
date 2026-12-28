import useAsyncData from '../../hooks/useAsyncData.js';
export default function DataLoader({ loadData, children }) {
  const { data, loading, error, refetch } = useAsyncData(loadData);
  return children(data, loading, error, refetch);
}
