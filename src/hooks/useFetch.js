import { useCallback } from 'react';
import { requestJson } from '../services/api.js';
import useAsyncData from './useAsyncData.js';


export default function useFetch(url) {
  const loadData = useCallback((signal) => requestJson(url, { signal }), [url]);
  return useAsyncData(loadData, Boolean(url));
}
