import { useCallback, useEffect, useRef, useState } from 'react';
import { apiErrorMessage } from '../services/api.js';

// URL-based hooks and render-prop loaders share cancellation and race protection.
export default function useAsyncData(loadData, enabled = true) {
  const [state, setState] = useState({ data: null, loading: enabled, error: null });
  const [revision, setRevision] = useState(0);
  const [request, setRequest] = useState(null);
  const controllerRef = useRef(null);
  const refetch = useCallback(() => {
    controllerRef.current?.abort();
    setRevision((previous) => previous + 1);
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    controllerRef.current = controller;
    setRequest({ loadData, enabled, revision });
    setState({ data: null, loading: enabled, error: null });
    async function load() {
      try {
        const data = await loadData(controller.signal);
        if (!controller.signal.aborted) setState({ data, loading: false, error: null });
      } catch (cause) {
        if (!controller.signal.aborted) setState({ data: null, loading: false, error: apiErrorMessage(cause) });
      }
    }
    if (enabled) void load();
    return () => controller.abort();
  }, [loadData, enabled, revision]);
  const pending = request?.loadData !== loadData || request?.enabled !== enabled || request?.revision !== revision;
  return { data: pending ? null : state.data, loading: enabled && (pending || state.loading), error: pending ? null : state.error, refetch };
}
