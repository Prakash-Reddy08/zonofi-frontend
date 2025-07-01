import { useEffect, useRef, useState, useMemo } from 'react';
import { uniqBy } from 'lodash';

interface UsePaginatedListProps<T> {
  fetchDataApiCall: (params: { pageNo: number; pageSize: number }) => void;
  apiResponseData: T[];
  isLoading: boolean;
  isError?: boolean;
  uniqueKey: string;
  dependencies?: any[];
  pageSize?: number;
}

const DEFAULT_PAGE_SIZE = 20;

export const usePaginatedList = <T>({
  fetchDataApiCall,
  apiResponseData = [],
  isLoading = false,
  isError = false,
  uniqueKey = '',
  dependencies = [],
  pageSize = DEFAULT_PAGE_SIZE,
}: UsePaginatedListProps<T>) => {
  const [data, setData] = useState<T[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const [isPageLoading, setIsPageLoading] = useState(false);

  const lastItemRef = useRef<HTMLDivElement | null>(null);
  const fetchedPagesRef = useRef<Set<number>>(new Set());
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const hasMoreDataRef = useRef(true);

  const dependenciesKey = useMemo(
    () => JSON.stringify(dependencies),
    [dependencies]
  );

  const onScroll = () => {
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    scrollTimeout.current = setTimeout(() => {
      const node = lastItemRef.current;
      const justReset = pageNo === 1 && data.length === 0;

      if (
        node &&
        !isLoading &&
        !isPageLoading &&
        hasMoreDataRef.current &&
        !justReset
      ) {
        const rect = node.getBoundingClientRect();
        const reachedBottom = rect.bottom - 10 <= window.innerHeight;
        if (reachedBottom) {
          setPageNo((prev) => prev + 1);
          setIsPageLoading(true);
        }
      }
    }, 100);
  };

  useEffect(() => {
    setPageNo(1);
    setData([]);
    fetchedPagesRef.current.clear();
    hasMoreDataRef.current = true;
  }, [dependenciesKey]);

  useEffect(() => {
    if (
      !fetchedPagesRef.current.has(pageNo) &&
      hasMoreDataRef.current &&
      !isError
    ) {
      fetchDataApiCall({ pageNo, pageSize });
    }
  }, [pageNo, dependenciesKey]);

  useEffect(() => {
    if (!isLoading && !isError && apiResponseData) {
      setData((prevData) => {
        const merged =
          pageNo === 1 ? apiResponseData : [...prevData, ...apiResponseData];
        return uniqBy(merged, uniqueKey as string);
      });

      fetchedPagesRef.current.add(pageNo);

      if (apiResponseData.length < pageSize) {
        hasMoreDataRef.current = false;
      } else {
        hasMoreDataRef.current = true;
      }

      setIsPageLoading(false);
    } else if (isError) {
      setIsPageLoading(false);
    }
  }, [apiResponseData, isLoading, isError]);

  const resetAll = () => {
    setPageNo(1);
    setData([]);
    fetchedPagesRef.current.clear();
    hasMoreDataRef.current = true;
  };

  return {
    data,
    pageNo,
    lastItemRef,
    onScroll,
    resetAll,
    isPageLoading,
  };
};
