import {
  getSelectedErpType,
  ListErpUploadsStatus,
  getWorkspaceId,
  useAppSelector,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';
import React, { useEffect, useMemo } from 'react';
import moment from 'moment';

export const useSyncHistory = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [listErpHistoryAPI, listErpHistoryAPIResponse] =
    useListErpUploadsMutation();

  const isPageLoading = useMemo(() => {
    return listErpHistoryAPIResponse?.isLoading;
  }, [listErpHistoryAPIResponse]);
  const selectedOption = useAppSelector(getSelectedErpType);
  const erpSystemCode = selectedOption;

  const getStatusTag = (status: ListErpUploadsStatus) => {
    switch (status) {
      case ListErpUploadsStatus.COLUMN_MAPPING_NOT_FOUND:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            COLUMN MAPPING NOT FOUND
          </span>
        );
      case ListErpUploadsStatus.COLUMN_MAPPING_FOUND:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            COLUMN MAPPING FOUND
          </span>
        );
      case ListErpUploadsStatus.PREPARING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            PREPARING
          </span>
        );
      case ListErpUploadsStatus.CONFIRMED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            CONFIRMED
          </span>
        );
      case ListErpUploadsStatus.PROCESSING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            PROCESSING
          </span>
        );
      case ListErpUploadsStatus.READY_TO_PROCESS:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            READY TO PROCESS
          </span>
        );
      case ListErpUploadsStatus.COMPLETED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            COMPLETED
          </span>
        );
      case ListErpUploadsStatus.FAILED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#c936311a',
              borderRadius: 4,
              color: '#c93631',
              fontSize: 10,
            }}
          >
            FAILED
          </span>
        );
      default:
        return <>-</>;
    }
  };

  const columns = {
    headerLabels: [
      'Date',
      'Company',
      'No. of records',
      'Processed',
      'Not Processed',
      'Failed',
      'Products',
      'Customers',
      'Vouchers',
      'Status',
    ],
  };

  const tableData = useMemo(() => {
    if (listErpHistoryAPIResponse?.isSuccess) {
      return listErpHistoryAPIResponse?.data?.records?.map((item) => {
        return {
          date: moment(item?.createdAt).format('DD/MM/YYYY,  hh:mm a'),
          company: item?.fileName,
          noOfRecords: '-',
          processed: '-',
          notProcessed: '-',
          failed: '-',
          products: '-',
          customers: '-',
          vouchers: '-',
          status: item?.status ? getStatusTag(item?.status) : '-',
        };
      });
    }
    return [];
  }, [listErpHistoryAPIResponse]);

  useEffect(() => {
    listErpHistoryAPI({
      workspaceId,
      params: {
        pageNo: 1,
        pageSize: 40,
        ...(erpSystemCode && { erpSystemCode }),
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
    columns,
    tableData,
  };
};
