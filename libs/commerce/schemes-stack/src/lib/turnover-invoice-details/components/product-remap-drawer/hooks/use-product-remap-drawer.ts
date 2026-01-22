import {
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';

export const useProductRemapDrawer = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState<number>(20);
  const [pageNo, setPageNo] = useState<number>(1);
  const [pagination, setPagination] = useState<{
    startRecord: number;
    endRecord: number;
    totalRecords: number;
  }>({
    startRecord: 0,
    endRecord: 0,
    totalRecords: 0,
  });

  const [getProductsReq, getProductsRes] = useGetProductsListMutation();

  const onSearchEnter = useCallback(() => {
    getProductsReq({
      workspaceId: workspaceId,
      params: { sellerWorkspaceId: workspaceId },
      body: {
        searchKey: searchKey,
      },
    });
  }, [searchKey]);

  useEffect(() => {
    if (searchKey !== '') return;
    getProductsReq({
      workspaceId: workspaceId,
      params: { pageNo: pageNo, pageSize: pageSize },
      body: { includeAllProducts: true },
    });
  }, [pageNo, pageSize, searchKey, workspaceId]);

  useEffect(() => {
    if (getProductsRes?.isSuccess) {
      const data = getProductsRes?.data;
      setPagination({
        startRecord: data?.startRecord ?? 0,
        endRecord: data?.endRecord ?? 0,
        totalRecords: data?.total ?? 0,
      });
    }
  }, [getProductsRes]);

  return {
    data: getProductsRes?.data?.products ?? [],
    isLoading: getProductsRes?.isLoading,
    onSearchEnter,
    pageNo,
    pageSize,
    pagination,
    setPageNo,
    setPageSize,
  };
};
