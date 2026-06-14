import { useEffect, useState } from 'react';
import { getProjects } from '../services/api';

export function useProjects(params = {}) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getProjects(params)
      .then((res) => {
        if (!cancelled) setProjects(res.data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [JSON.stringify(params)]);

  return { projects, loading, error };
}
