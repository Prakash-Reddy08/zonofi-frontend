/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useState } from 'react';
import { PaginationMeta } from '../types';
import { uniqBy } from 'lodash';
import { getWorkspaceId, useAppSelector } from '@zonofi/zono-money-store';
import { v4 as uuidv4 } from 'uuid';
import { useDebouncedOfflineSearch } from './use-debounced-offline-search';
import { FilterConfig, useOfflineFilter } from './use-offline-filter';

interface UseLoadAllApiDataProps<T> {
  fetchDataApiCall: (params: { pageNo: number; maxPageSize: number }) => void;
  apiResponseData: T[];
  isLoading: boolean;
  isError?: boolean;
  uniqueKey: keyof T;
  maxPageSize: number;
  dependencies?: any[];
  paginationMeta?: PaginationMeta;
  searchText?: string;
  searchPaths?: string[];
  filters?: FilterConfig<T>[];
}

export const useLoadAllApiData = <T>({
  fetchDataApiCall,
  apiResponseData = [],
  isLoading = false,
  isError = false,
  uniqueKey,
  maxPageSize,
  dependencies = [],
  paginationMeta,
  searchText,
  searchPaths,
  filters,
}: UseLoadAllApiDataProps<T>) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [data, setData] = useState<T[]>([] as T[]);
  const [pageNo, setPageNo] = useState(1);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [versionNo, setVersionNo] = useState<string | undefined>(uuidv4());
  const [completed, setCompleted] = useState<boolean>(false);

  const combinedDeps = useMemo(
    () => [sellerWorkspaceId, ...dependencies],
    [sellerWorkspaceId, ...dependencies]
  );

  useEffect(() => {
    resetAll();
  }, [...combinedDeps]);

  useEffect(() => {
    if (searchText && searchText.trim().length > 0) return;
    // setIsPageLoading(true);
    fetchDataApiCall({ pageNo, maxPageSize });
  }, [pageNo, versionNo, searchText]);

  useEffect(() => {
    if (isLoading || isError) {
      setIsPageLoading(false);
      return;
    }

    if (!apiResponseData || apiResponseData.length === 0) {
      setIsPageLoading(false);
      return;
    }

    setData((prevData) => {
      const merged =
        pageNo === 1 ? apiResponseData : [...prevData, ...apiResponseData];

      return uniqBy(merged, uniqueKey as string);
    });

    const isSearching = Boolean(searchText && searchText.trim().length > 0);

    // Only auto-paginate when NOT searching and more data exists
    if (
      !isSearching &&
      !completed &&
      paginationMeta &&
      paginationMeta.endRecord < paginationMeta.totalCount
    ) {
      setPageNo((prev) => prev + 1);
    } else {
      setCompleted(true);
    }

    setIsPageLoading(false);
  }, [
    apiResponseData,
    isLoading,
    isError,
    paginationMeta,
    searchText,
    completed,
  ]);

  const resetAll = () => {
    setVersionNo(uuidv4());
    setPageNo(1);
    setData([]);
    setCompleted(false);
    setIsPageLoading(false);
  };

  const searchedData = useDebouncedOfflineSearch<T>({
    data: data as T[],
    searchText: searchText ?? '',
    searchPaths: searchPaths ?? [],
  });

  const filteredData = useOfflineFilter<T>({
    data: searchedData,
    filters,
  });

  const memoizedFilteredData = useMemo(() => filteredData, [filteredData]);
  const memoizedRawData = useMemo(() => data, [data]);

  return {
    data: memoizedFilteredData,
    raw: memoizedRawData,
    isPageLoading,
    resetAll,
    completed,
  };
};
