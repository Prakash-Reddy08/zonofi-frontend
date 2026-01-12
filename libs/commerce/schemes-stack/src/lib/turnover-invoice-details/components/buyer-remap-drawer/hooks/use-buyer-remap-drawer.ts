import {
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';

export const useBuyerRemapDrawer = ({ open }: { open: boolean }) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const [pageNo, setPageNo] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const [pagination, setPagination] = useState<{
    startRecord: number;
    endRecord: number;
    totalRecords: number;
  }>({
    startRecord: 0,
    endRecord: 0,
    totalRecords: 0,
  });
  const [getCustomersReq, getCustomersRes] =
    useLazyGetCustomerListSearchQuery();

  const onSearchBuyer = () => {
    getCustomersReq({
      workspaceId: workspaceId,
      searchKey: searchKey,
    });
  };

  useEffect(() => {
    if (open) {
      getCustomersReq({
        workspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: pageSize,
      });
    }
  }, [open, pageNo, pageSize, workspaceId]);

  useEffect(() => {
    if (getCustomersRes?.isSuccess) {
      const data = getCustomersRes?.data;

      setPagination({
        startRecord: data?.startRecord || 0,
        endRecord: data?.endRecord || 0,
        totalRecords: data?.totalCount || 0,
      });
    }
  }, [getCustomersRes]);

  return {
    customers: getCustomersRes?.data?.customers || [],
    isLoading: getCustomersRes?.isFetching || getCustomersRes?.isLoading,
    onSearchBuyer,
    pageNo,
    pageSize,
    pagination,
    searchKey,
    setPageNo,
    setPageSize,
    setPagination,
  };
};
