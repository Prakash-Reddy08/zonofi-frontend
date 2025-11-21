/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useState } from 'react';
import { PaginationMeta } from '../types';
import { uniqBy } from 'lodash';
import { getWorkspaceId, useAppSelector } from '@zonofi/zono-money-store';

interface UseLoadAllApiDataProps<T> {
  fetchDataApiCall: (params: { pageNo: number; maxPageSize: number }) => void;
  apiResponseData: T[];
  isLoading: boolean;
  isError?: boolean;
  uniqueKey: keyof T;
  maxPageSize: number;
  dependencies?: any[];
  paginationMeta?: PaginationMeta;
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
}: UseLoadAllApiDataProps<T>) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [data, setData] = useState<T[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const [isPageLoading, setIsPageLoading] = useState(false);

  const combinedDeps = [sellerWorkspaceId, ...dependencies];

  useEffect(() => {
    resetAll();
  }, [...combinedDeps]);

  useEffect(() => {
    setIsPageLoading(true);
    fetchDataApiCall({ pageNo, maxPageSize });
  }, [pageNo]);

  useEffect(() => {
    if (!isLoading && !isError && apiResponseData) {
      setData((prevData) => {
        const merged =
          pageNo === 1 ? apiResponseData : [...prevData, ...apiResponseData];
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
  }, [apiResponseData, isLoading, isError]);

  const resetAll = () => {
    setPageNo(1);
    setIsPageLoading(false);
  };

  return {
    data,
    isPageLoading,
    resetAll,
  };
};
