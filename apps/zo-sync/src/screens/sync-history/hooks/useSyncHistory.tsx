import {
  getSelectedErpType,
  ListErpUploadsStatus,
  getWorkspaceId,
  useAppSelector,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';
import React, { useEffect, useMemo, useState } from 'react';
import moment from 'moment';

export const useSyncHistory = ({ state, setState }) => {
  console.log('state', state);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [refreshing, setRefreshing] = useState(false);
  const [listErpHistoryAPI, listErpHistoryAPIResponse] =
    useListErpUploadsMutation();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<{
    startDate: string;
    endDate: string;
  } | null>(null);

  const isPageLoading = useMemo(() => {
    return listErpHistoryAPIResponse?.isLoading;
  }, [listErpHistoryAPIResponse]);

  const erpSystemCode = useAppSelector(getSelectedErpType);

  const getStatusTag = (status: ListErpUploadsStatus) => {
    switch (status) {
      case ListErpUploadsStatus.COLUMN_MAPPING_NOT_FOUND:
      case ListErpUploadsStatus.COLUMN_MAPPING_FOUND:
      case ListErpUploadsStatus.CONFIRMED:
      case ListErpUploadsStatus.PROCESSING:
      case ListErpUploadsStatus.READY_TO_PROCESS:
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
            PROCESSING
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
      'File Name',
      // 'No. of records',
      // 'Processed',
      // 'Not Processed',
      // 'Failed',
      'Products',
      'Customers',
      'Ledgers',
      'Invoices',
      'Failed',
      'Not Processed',
      'Status',
    ],
  };

  const handleIconClick = () => {
    setIsCalendarOpen((prev) => !prev);
  };

  const handleClear = () => {
    setAppliedFilters(null);
    console.log('Clear button clicked. Fetching data without body.');

    listErpHistoryAPI({
      workspaceId,
      params: {
        pageNo: 1,
        pageSize: 40,
        ...(erpSystemCode && { erpSystemCode }),
      },
    });
    setState([
      {
        startDate: new Date(),
        endDate: new Date(),
        key: 'selection',
      },
    ]);

    setIsCalendarOpen(false);
  };

  const handleDone = () => {
    const { startDate, endDate } = state[0];

    const formattedStartDate = startDate.toISOString().split('T')[0];
    const formattedEndDate = endDate.toISOString().split('T')[0];
    setAppliedFilters({
      startDate: formattedStartDate,
      endDate: formattedEndDate,
    });

    console.log('Formatted Dates: ', formattedStartDate, formattedEndDate);

    // Call the API to fetch the ERP history data
    listErpHistoryAPI({
      workspaceId,
      params: {
        pageNo: 1,
        pageSize: 40,
        ...(erpSystemCode && { erpSystemCode }),
      },
      body: {
        date: {
          createdAt: {
            startDate: formattedStartDate,
            endDate: formattedEndDate,
          },
        },
      },
    });
    setIsCalendarOpen(false);
  };

  const tableData = useMemo(() => {
    if (listErpHistoryAPIResponse?.isSuccess) {
      const sortedData = listErpHistoryAPIResponse?.data?.records
        ?.filter((item) => item?.sync_type === 'Automatic')
        ?.sort((a, b) => moment(b?.createdAt).diff(moment(a?.createdAt)));

      return sortedData?.map((item, index) => {
        const customerStats = item?.entityTypeStats?.CUSTOMER_MASTER;
        const productStats = item?.entityTypeStats?.PRODUCT_MASTER;
        const ledgerStats = item?.entityTypeStats?.LEDGER_DETAILS;
        const invoiceStats = item?.entityTypeStats?.INVOICE_INBOUND;
        const failed = item?.failedRecords ?? '-';
        const isNew = index === 0;

        return {
          date: moment(item?.createdAt).format('DD/MM/YYYY,  hh:mm a'),
          fileName: (
            <span>
              {item?.fileName}
              {isNew && (
                <span
                  style={{
                    padding: '2px 6px',
                    backgroundColor: '#FF00001A',
                    borderRadius: 4,
                    color: '#FF0000',
                    fontSize: 10,
                    marginLeft: '20px',
                  }}
                >
                  NEW
                </span>
              )}
            </span>
          ),
          products: productStats
            ? `${productStats.processedRecords}/${productStats.totalRecords}`
            : '-',
          customers: customerStats
            ? `${customerStats.processedRecords}/${customerStats.totalRecords}`
            : '-',
          ledgers: ledgerStats
            ? `${ledgerStats.processedRecords}/${ledgerStats.totalRecords}`
            : '-',
          invoices: invoiceStats
            ? `${invoiceStats.processedRecords}/${invoiceStats.totalRecords}`
            : '-',
          failed,
          notProcessed:
            item?.notProcessedRecords && item?.totalRecords
              ? `${item.notProcessedRecords}/${item.totalRecords}`
              : '-',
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
  }, [workspaceId]);

  useEffect(() => {
    if (listErpHistoryAPIResponse?.isSuccess) {
      console.log(listErpHistoryAPIResponse?.data);
    } else if (listErpHistoryAPIResponse?.isError) {
      console.log(listErpHistoryAPIResponse?.error);
    }
    setRefreshing(false);
  }, [listErpHistoryAPIResponse]);

  const fetchData = () => {
    setRefreshing(true);
    listErpHistoryAPI({
      workspaceId,
      params: {
        pageNo: 1,
        pageSize: 40,
        ...(erpSystemCode && { erpSystemCode }),
      },
    });
  };

  return {
    isPageLoading,
    listErpHistoryAPIResponse,
    columns,
    tableData,
    fetchData,
    refreshing,
    erpSystemCode,
    handleClear,
    handleDone,
    isCalendarOpen,
    handleIconClick,
    appliedFilters,
  };
};
