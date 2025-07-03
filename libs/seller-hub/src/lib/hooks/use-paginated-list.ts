import { useCallback, useEffect, useRef, useState } from 'react';
import { uniqBy } from 'lodash';

interface UsePaginatedListProps<T> {
  fetchDataApiCall: (params: {
    pageNo: number;
    pageSize: number;
  }) => Promise<any> | void;
  apiResponseData: T[];
  isLoading: boolean;
  isError?: boolean;
  uniqueKey: keyof T;
  dependencies?: any[];
  pageSize?: number;
}

export const usePaginatedList = <T>({
  fetchDataApiCall,
  apiResponseData,
  isLoading,
  isError,
  uniqueKey,
  dependencies = [],
  pageSize = 20,
}: UsePaginatedListProps<T>) => {
  const [data, setData] = useState<T[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const [isPageLoading, setIsPageLoading] = useState(false);

  const hasMoreDataRef = useRef(true);
  const lastItemRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const pagesFetched = useRef<Set<number>>(new Set()); // Track fetched pages

  const resetAll = () => {
    setPageNo(1);
    setData([]);
    hasMoreDataRef.current = true;
    pagesFetched.current.clear(); // Reset fetched tracker
  };

  const fetchPage = useCallback(
    (page: number) => {
      if (
        !hasMoreDataRef.current ||
        isPageLoading ||
        pagesFetched.current.has(page) // Prevent duplicate fetch
      )
        return;

      setIsPageLoading(true);
      pagesFetched.current.add(page); // Mark as fetching
      const result = fetchDataApiCall({ pageNo: page, pageSize });

      if (result instanceof Promise) {
        result.finally(() => setIsPageLoading(false));
      } else {
        setTimeout(() => setIsPageLoading(false), 300);
      }
    },
    [fetchDataApiCall, pageSize, isPageLoading]
  );

  useEffect(() => {
    if (isError || isLoading) return;

    setData((prevData) => {
      const merged = uniqBy([...prevData, ...apiResponseData], uniqueKey);
      if (apiResponseData.length < pageSize) hasMoreDataRef.current = false;
      return merged;
    });
  }, [apiResponseData, isError, isLoading, uniqueKey, pageSize]);

  useEffect(() => {
    resetAll();
    fetchPage(1);
  }, dependencies);

  useEffect(() => {
    if (!lastItemRef.current) return;

    observerRef.current?.disconnect();
    observerRef.current = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isPageLoading && hasMoreDataRef.current) {
        const nextPage = pageNo + 1;
        setPageNo(nextPage);
        fetchPage(nextPage);
      }
    });

    observerRef.current.observe(lastItemRef.current);

    return () => observerRef.current?.disconnect();
  }, [lastItemRef.current, isPageLoading, pageNo, fetchPage]);

  return {
    data,
    pageNo,
    lastItemRef,
    resetAll,
    isPageLoading,
  };
};
