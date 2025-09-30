import { useEffect, useRef, useState, useMemo } from 'react';
import { getWorkspaceId, useAppSelector } from '@zonofi/seller-rtk-store';

interface UseTokenizedPaginatedListProps<T> {
  fetchDataApiCall: (params: {
    nextToken?: string;
    startKey?: string;
    pageSize: number;
  }) => void;
  apiResponseData: T[];
  nextToken?: string;
  startKey?: string;
  isLoading: boolean;
  isError?: boolean;
  uniqueKey: keyof T;
  dependencies?: any[];
  pageSize?: number;
}

const DEFAULT_PAGE_SIZE = 20;

export const useTokenizedPaginatedList = <T>({
  fetchDataApiCall,
  apiResponseData = [],
  nextToken = undefined,
  startKey = undefined,
  isLoading = false,
  isError = false,
  uniqueKey,
  dependencies = [],
  pageSize = DEFAULT_PAGE_SIZE,
}: UseTokenizedPaginatedListProps<T>) => {
  const [data, setData] = useState<T[]>([]);
  const [currentToken, setCurrentToken] = useState<string>();
  const [isPageLoading, setIsPageLoading] = useState(false);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const lastItemRef = useRef<HTMLDivElement | null>(null);
  const fetchedTokensRef = useRef<Set<string>>(new Set());
  const scrollTimeout = useRef<NodeJS.Timeout | number | null>(null);
  const hasMoreDataRef = useRef(true);
  const paginationLock = useRef(false);
  const isInitialLoad = useRef(true);

  const combinedDeps = useMemo(
    () => [sellerWorkspaceId, ...dependencies],
    [sellerWorkspaceId, ...dependencies]
  );

  const onScroll = () => {
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    scrollTimeout.current = setTimeout(() => {
      const node = lastItemRef.current;
      const justReset = isInitialLoad.current && data.length === 0;

      if (
        node &&
        !isLoading &&
        !isPageLoading &&
        !justReset &&
        !paginationLock.current &&
        hasMoreDataRef.current &&
        nextToken &&
        nextToken !== 'stop' &&
        !fetchedTokensRef.current.has(nextToken)
      ) {
        const rect = node.getBoundingClientRect();
        const reachedBottom = rect.bottom - 50 <= window.innerHeight;
        if (reachedBottom) {
          paginationLock.current = true;
          setIsPageLoading(true);
          setCurrentToken(nextToken);
        }
      }
    }, 200);
  };

  // Reset and fetch initial data when dependencies change
  useEffect(() => {
    resetAll();
    fetchDataApiCall({ pageSize });
  }, [...combinedDeps]);

  // Fetch data when token changes (for subsequent pages)
  useEffect(() => {
    if (
      currentToken &&
      currentToken !== 'stop' &&
      !fetchedTokensRef.current.has(currentToken) &&
      hasMoreDataRef.current &&
      !isError &&
      !isLoading
    ) {
      fetchDataApiCall({ nextToken: currentToken, startKey, pageSize });
    }
  }, [currentToken, ...combinedDeps]);

  // Check if more data should be loaded automatically (when content doesn't fill viewport)
  const checkAndLoadMoreData = () => {
    const node = lastItemRef.current;
    if (
      node &&
      !isLoading &&
      !isPageLoading &&
      !paginationLock.current &&
      hasMoreDataRef.current &&
      nextToken &&
      nextToken !== 'stop' &&
      !fetchedTokensRef.current.has(nextToken)
    ) {
      const rect = node.getBoundingClientRect();
      const isContentBelowViewport = rect.bottom > window.innerHeight;

      // If content doesn't extend below viewport, load more data
      if (!isContentBelowViewport) {
        paginationLock.current = true;
        setIsPageLoading(true);
        setCurrentToken(nextToken);
      }
    }
  };

  // Process API response data
  useEffect(() => {
    if (!isLoading && !isError && apiResponseData) {
      setData((prevData) => {
        const merged =
          currentToken === undefined
            ? apiResponseData
            : [...prevData, ...apiResponseData];
        const map = new Map<string, T>();
        for (const item of merged) {
          map.set(String(item[uniqueKey]), item);
        }
        return Array.from(map.values());
      });

      // Track fetched tokens
      if (currentToken) {
        fetchedTokensRef.current.add(currentToken);
      }

      // Determine if there's more data
      hasMoreDataRef.current =
        !!nextToken &&
        nextToken !== 'stop' &&
        apiResponseData.length >= pageSize;

      setIsPageLoading(false);
      paginationLock.current = false;
      isInitialLoad.current = false;

      // Check if we need to load more data to fill the viewport
      setTimeout(() => {
        checkAndLoadMoreData();
      }, 100);
    } else if (isError) {
      setIsPageLoading(false);
      paginationLock.current = false;
      isInitialLoad.current = false;
    }
  }, [apiResponseData, isLoading, isError, nextToken]);

  const resetAll = () => {
    setCurrentToken(undefined);
    setIsPageLoading(false);
    fetchedTokensRef.current.clear();
    hasMoreDataRef.current = true;
    paginationLock.current = false;
    isInitialLoad.current = true;
  };

  const loadMoreData = () => {
    setCurrentToken(nextToken);
  };

  const hasMoreData = hasMoreDataRef.current;

  return {
    data,
    currentToken,
    nextToken,
    lastItemRef,
    onScroll,
    resetAll,
    isPageLoading,
    hasMoreData,
    loadMoreData,
  };
};
