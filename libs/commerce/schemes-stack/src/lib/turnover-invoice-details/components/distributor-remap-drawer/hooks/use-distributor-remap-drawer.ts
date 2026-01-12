import {
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';

export const useDistributorRemapDrawer = ({ open }: { open: boolean }) => {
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
  const [getAllLocationsReq, getAllLocationsRes] =
    useLazyGetAllLocationsQuery();

  const onSearchCfaLocations = () => {
    getAllLocationsReq({
      workspaceId: workspaceId,
      searchKey: searchKey,
    });
  };

  useEffect(() => {
    if (open) {
      getAllLocationsReq({
        workspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: pageSize,
      });
    }
  }, [open, pageNo, pageSize, workspaceId]);

  useEffect(() => {
    if (getAllLocationsRes?.isSuccess) {
      const data = getAllLocationsRes?.data;

      setPagination({
        startRecord: data?.startRecord || 0,
        endRecord: data?.endRecord || 0,
        totalRecords: data?.totalCount || 0,
      });
    }
  }, [getAllLocationsRes]);

  return {
    cfas: getAllLocationsRes?.data?.cfas || [],
    isLoading: getAllLocationsRes?.isFetching || getAllLocationsRes?.isLoading,
    onSearchCfaLocations,
    pageNo,
    pageSize,
    pagination,
    searchKey,
    setPageNo,
    setPageSize,
    setPagination,
  };
};
