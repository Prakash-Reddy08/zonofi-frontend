import { useEffect, useState } from 'react';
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
  searchText = '',
  searchPaths,
  filters = [],
}: UseLoadAllApiDataProps<T>) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [data, setData] = useState<T[]>([] as T[]);
  const [pageNo, setPageNo] = useState(1);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [versionNo, setVersionNo] = useState<string | undefined>(uuidv4());
  const [completed, setCompleted] = useState<boolean>(false);
  const [debouncedSearch, setDebouncedSearch] = useState(searchText);
  const { getSearchResults } = useDebouncedOfflineSearch<T>({
    searchPaths: searchPaths ?? [],
  });
  const { getFilteredResults } = useOfflineFilter<T>();

  const combinedDeps = [sellerWorkspaceId, ...dependencies];

  useEffect(() => {
    resetAll();
  }, [...combinedDeps]);

  useEffect(() => {
    setIsPageLoading(true);
    fetchDataApiCall({ pageNo, maxPageSize });
  }, [pageNo, versionNo]);

  useEffect(() => {
    if (!isLoading && !isError && apiResponseData) {
      setData((prevData) => {
        const merged =
          pageNo === 1 ? apiResponseData : [...prevData, ...apiResponseData];

        if (
          paginationMeta &&
          paginationMeta.totalCount &&
          (merged.length === paginationMeta.totalCount ||
            paginationMeta.endRecord === paginationMeta.totalCount)
        ) {
          setCompleted(true);
        }

        return uniqBy(merged, uniqueKey as string);
      });

      if (
        paginationMeta &&
        paginationMeta?.endRecord < paginationMeta.totalCount
      ) {
        setPageNo((prev) => prev + 1);
      }

      setIsPageLoading(false);
    } else if (isError) {
      setIsPageLoading(false);
    }
  }, [apiResponseData, isLoading, isError, versionNo]);

  const resetAll = () => {
    setVersionNo(uuidv4());
    setPageNo(1);
    setData([]);
    setCompleted(false);
    setIsPageLoading(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchText, 300]);

  const [results, setResults] = useState<T[]>([]);

  const onSearchAndFilter = () => {
    let results = getSearchResults(data, debouncedSearch);
    results = getFilteredResults(results, filters);
    setResults(results);
  };

  useEffect(() => {
    onSearchAndFilter();
  }, [debouncedSearch, data, filters]);

  return {
    data: results,
    raw: data,
    isPageLoading,
    resetAll,
    completed,
  };
};
