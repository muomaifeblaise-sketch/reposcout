// Gives a component the data, loading and error state for one endpoint
import { useEffect, useState } from 'react';
import { getJson } from './api.js';

export default function useApi(path) {
  const [state, setState] = useState({});
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setState({});
    getJson(path).then(
      (data) => active && setState({ path, data }),
      (error) => active && setState({ path, error: error.message }),
    );
    return () => {
      active = false; // ignore late answers from an old page
    };
  }, [path, attempt]);

  const current = state.path === path ? state : {};
  return { ...current, loading: state.path !== path, retry: () => setAttempt((n) => n + 1) };
}
