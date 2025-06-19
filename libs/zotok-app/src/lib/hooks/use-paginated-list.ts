import { useEffect, useRef, useState } from 'react';
import { uniqBy } from 'lodash';

interface UsePaginatedListProps<T> {
  fetchData: (params: { pageNo: number; pageSize: number }) => void;
  data: T[];
  isLoading: boolean;
  uniqueKey: string;
  dependencies?: any[];
  pageSize?: number;
}

const DEFAULT_PAGE_SIZE = 20;

export const usePaginatedList = <T>({
  fetchData,
  data = [],
  isLoading = false,
  uniqueKey = '',
  dependencies = [],
  pageSize = DEFAULT_PAGE_SIZE,
}: UsePaginatedListProps<T>) => {
  const [list, setList] = useState<T[]>([]);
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
      if (node && !isLoading && !isPageLoading && hasMoreDataRef.current) {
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
    if (!fetchedPagesRef.current.has(pageNo) && hasMoreDataRef.current) {
      fetchedPagesRef.current.add(pageNo);
      fetchData({ pageNo, pageSize });
    }
  }, [pageNo, ...dependencies]);

  useEffect(() => {
    if (!isLoading && data) {
      setList((prevData) => {
        const merged = pageNo === 1 ? data : [...prevData, ...data];
        return uniqBy(merged, uniqueKey as string);
      });

      if (data.length < pageSize) {
        hasMoreDataRef.current = false;
      }

      setIsPageLoading(false);
    }
  }, [data, isLoading]);

  const resetList = () => {
    setPageNo(1);
    setList([]);
    fetchedPagesRef.current.clear();
    hasMoreDataRef.current = true;
  };

  return {
    list,
    pageNo,
    lastItemRef,
    onScroll,
    resetList,
    isPageLoading,
  };
};
