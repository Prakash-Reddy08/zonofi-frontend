import {
  getWorkspaceId,
  useAppSelector,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';
import { useEffect, useMemo, useState } from 'react';

export const useSyncHistory = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [] = useState();
  const [listErpHistoryAPI, listErpHistoryAPIResponse] =
    useListErpUploadsMutation();

  const isPageLoading = useMemo(() => {
    return listErpHistoryAPIResponse?.isLoading;
  }, [listErpHistoryAPIResponse]);

  useEffect(() => {
    listErpHistoryAPI({
      workspaceId,
      params: {
        pageNo: 1,
        pageSize: 40,
      },
    });
  }, []);

  useEffect(() => {
    if (listErpHistoryAPIResponse?.isSuccess) {
      console.log(listErpHistoryAPIResponse?.data);
    } else if (listErpHistoryAPIResponse?.isError) {
      console.log(listErpHistoryAPIResponse?.error);
    }
  }, [listErpHistoryAPIResponse]);

  return {
    isPageLoading,
    listErpHistoryAPIResponse,
  };
};
