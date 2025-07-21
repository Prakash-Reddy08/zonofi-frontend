import { useEffect, useRef, useState } from 'react';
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
        !justReset &&
        !fetchedPagesRef.current.has(pageNo + 1)
      ) {
        const rect = node.getBoundingClientRect();
        const reachedBottom = rect.bottom - 50 <= window.innerHeight;
        if (reachedBottom) {
          setIsPageLoading(true);
          setPageNo((prev) => prev + 1);
        }
      }
    }, 100);
  };

  useEffect(() => {
    fetchedPagesRef.current.clear();
    hasMoreDataRef.current = true;
    setPageNo(1);
    fetchDataApiCall({ pageNo: 1, pageSize });
  }, dependencies);

  useEffect(() => {
    if (
      !fetchedPagesRef.current.has(pageNo) &&
      hasMoreDataRef.current &&
      !isError
    ) {
      fetchDataApiCall({ pageNo, pageSize });
    }
  }, [pageNo, ...dependencies]);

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
  }, [apiResponseData, isLoading, isError, pageNo]);

  const resetAll = () => {
    setPageNo(1);
    setIsPageLoading(false);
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
