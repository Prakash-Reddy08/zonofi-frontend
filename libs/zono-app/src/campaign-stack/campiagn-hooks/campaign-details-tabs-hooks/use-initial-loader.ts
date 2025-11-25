import { useEffect, useState } from 'react';

export const useInitialLoader = (isLoading: boolean, delay: number = 100) => {
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    if (!isLoading) {
      const timeout = setTimeout(() => setInitialLoad(false), delay);
      return () => clearTimeout(timeout);
    }
  }, [isLoading, delay]);

  const showLoading = isLoading || initialLoad;
  return { showLoading };
};
