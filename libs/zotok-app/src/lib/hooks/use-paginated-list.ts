import { uniqBy } from 'lodash';
import { useEffect, useRef, useState } from 'react';

interface UsePaginatedListProps<T> {
  fetchData: (params: { pageNo: number; pageSize: number }) => void;
  data: T[];
  isLoading: boolean;
  uniqueKey: string;
  dependencies?: any[];
}

const PAGE_SIZE = 20;

export const usePaginatedList = <T>({
  fetchData,
  data = [],
  isLoading = false,
  uniqueKey = '',
  dependencies = [],
}: UsePaginatedListProps<T>) => {
  const [list, setList] = useState<T[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const lastItemRef = useRef<HTMLDivElement | null>(null);

  const elementInViewport = (element: HTMLDivElement) => {
    const rect = element.getBoundingClientRect();
    return rect.bottom - 10 <= window.innerHeight;
  };

  const onScroll = () => {
    if (
      lastItemRef.current &&
      elementInViewport(lastItemRef.current) &&
      !isLoading &&
      !isPageLoading
    ) {
      setPageNo((prev) => prev + 1);
      setIsPageLoading(true);
    }
  };

  useEffect(() => {
    fetchData({ pageNo, pageSize: PAGE_SIZE });
  }, [pageNo, ...dependencies]);

  useEffect(() => {
    if (!isLoading && data) {
      setList((prevData) => {
        const mergedOrders = pageNo === 1 ? data : [...prevData, ...list];
        return uniqBy(mergedOrders, uniqueKey);
      });
      setIsPageLoading(false);
    }
  }, [data, isLoading]);

  const resetList = () => {
    setPageNo(1);
    setList([]);
  };

  return {
    list,
    pageNo,
    lastItemRef,
    onScroll,
    resetList,
  };
};
