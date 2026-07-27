import { useEffect, useState, useCallback } from "react";

export default function useResource(fetcher, mockData, deps = []) {
  const [data, setData] = useState(mockData);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(() => {
    let mounted = true;
    setLoading(true);
    fetcher()
      .then((res) => {
        if (!mounted) return;
        const list = Array.isArray(res) ? res : res?.results || res?.data || [];
        setData(list.length ? list : mockData);
      })
      .catch(() => mounted && setData(mockData))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    const cleanup = reload();
    return cleanup;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, setData, loading, reload };
}
