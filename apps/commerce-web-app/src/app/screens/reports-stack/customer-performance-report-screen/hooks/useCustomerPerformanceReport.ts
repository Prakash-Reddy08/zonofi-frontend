import {
  getConfigByTableKey,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useTopCustomersByOrderValueMutation,
  useTopProductsByQuantitySoldMutation,
} from '@zonofi/seller-rtk-store';
import {
  reportSummaryCurrencyValue,
  useReportCore,
} from 'commerce/reports-stack';
import moment from 'moment';
import { useEffect } from 'react';

export const useCustomerPerformanceReport = () => {
  const {
    dateSelectionRange,
    setDateSelectionRange,
    showSearchedResults,
    setShowSearchedResults,
    showSearchCard,
    setShowSearchCard,
    renderSearchCard,
    pageNo,
    pageSize,
    onSelectPage,
    setPageNo,
    openCalender,
    setOpenCalender,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    setDrawerOpen,
    drawerOpen,
    setViewSchedulersDrawerOpen,
    viewSchedulersDrawerOpen,
    setSelectedSchedule,
    selectedSchedule,
    setSuccessModal,
    successModal,
    setToastMsg,
    toastMsg,
  } = useReportCore();

  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('customerPerformanceReport')
  );

  const [customerPerformanceReportAPI, customerPerformanceReportAPIResponse] =
    useTopCustomersByOrderValueMutation();
  const [
    customerPerformanceReportSearchAPI,
    customerPerformanceReportSearchAPIResponse,
  ] = useTopCustomersByOrderValueMutation();
  const [
    customerPerformanceReportEnterAPI,
    customerPerformanceReportEnterAPIResponse,
  ] = useTopCustomersByOrderValueMutation();

  const reportData = {
    reportSearchData: customerPerformanceReportSearchAPIResponse?.data?.data,
    reportEnterData: customerPerformanceReportEnterAPIResponse?.data?.data,
    reportsData: customerPerformanceReportAPIResponse?.data?.data,
  };

  const tableData = showSearchedResults
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  const convertToNumber = (val: string | undefined) => {
    if (Number(val)) {
      return Number(val);
    }
    return 0;
  };

  const summaryData = [
    {
      title: 'Total Orders',
      value:
        convertToNumber(
          customerPerformanceReportAPIResponse?.data?.totalNumberOfOrders
        ) ?? 0,
      percentage: 0,
    },
    {
      title: 'Total Order Value',
      value: reportSummaryCurrencyValue(
        customerPerformanceReportAPIResponse?.data?.totalOrderValue
          ? Number(
              customerPerformanceReportAPIResponse?.data?.totalOrderValue
            ) / 100
          : 0,
        'Total Order Amount'
      ),
      percentage: 0,
    },
    {
      title: 'Total Invoices',
      value:
        convertToNumber(
          customerPerformanceReportAPIResponse?.data?.totalNumberOfInvoices
        ) ?? 0,
      percentage: 0,
    },
    {
      title: 'Total Invoices Value',
      value: reportSummaryCurrencyValue(
        customerPerformanceReportAPIResponse?.data?.totalInvoiceValue
          ? Number(
              customerPerformanceReportAPIResponse?.data?.totalInvoiceValue
            ) / 100
          : 0,
        'Total Invoices Value'
      ),
      percentage: 0,
    },
    {
      title: 'Total Outstanding',
      value: reportSummaryCurrencyValue(
        customerPerformanceReportAPIResponse?.data?.totalOutStanding
          ? Number(
              customerPerformanceReportAPIResponse?.data?.totalOutStanding
            ) / 100
          : 0,
        'Total Outstanding'
      ),
      percentage: 0,
    },
  ];

  const lastUpdatedAt = customerPerformanceReportAPIResponse?.data?.updatedAt;

  const reportId = '';

  const onEnterPagination = {
    startRecord:
      customerPerformanceReportEnterAPIResponse?.data?.startRecord ?? 0,
    endRecord: customerPerformanceReportEnterAPIResponse?.data?.endRecord ?? 20,
    totalRecords:
      customerPerformanceReportEnterAPIResponse?.data?.totalRecords ?? 0,
  };

  const pagination = {
    startRecord: customerPerformanceReportAPIResponse?.data?.startRecord ?? 0,
    endRecord: customerPerformanceReportAPIResponse?.data?.endRecord ?? 20,
    totalRecords: customerPerformanceReportAPIResponse?.data?.totalRecords ?? 0,
  };

  const isReportFetching = {
    isSearchLoading: customerPerformanceReportSearchAPIResponse?.isLoading,
    isEnterLoading: customerPerformanceReportEnterAPIResponse?.isLoading,
    isDataLoading: customerPerformanceReportAPIResponse?.isLoading,
  };

  const fetchReport = (type?: string) => {
    if (type === 'search') {
      customerPerformanceReportSearchAPI({
        sellerWorkspaceId: workspaceId,
        sortDirection: sortDirection,
        searchKey: searchText,
        pageNo: pageNo,
        pageSize: pageSize,
        startDate: moment(dateSelectionRange?.startDate)
          .format('YYYY-MM-DD')
          .toString(),
        endDate: moment(dateSelectionRange?.endDate)
          .format('YYYY-MM-DD')
          .toString(),
      });
    } else {
      customerPerformanceReportAPI({
        sellerWorkspaceId: workspaceId,
        sortDirection: sortDirection,
        pageNo: pageNo,
        pageSize: pageSize,
        startDate: moment(dateSelectionRange?.startDate)
          .format('YYYY-MM-DD')
          .toString(),
        endDate: moment(dateSelectionRange?.endDate)
          .format('YYYY-MM-DD')
          .toString(),
      });
    }
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    setShowSearchedResults(true);
  };

  useEffect(() => {
    if (searchText && searchText?.length > 2) {
      setShowSearchCard(true);
      fetchReport('search');
    }
    if (searchText?.length === 0) {
      setShowSearchedResults(false);
    }
  }, [searchText]);

  useEffect(() => {
    if (showSearchedResults) {
      fetchReport('enter');
    }
  }, [searchText]);

  useEffect(() => {
    fetchReport();
  }, [pageNo, pageSize, sortDirection, JSON.stringify(dateSelectionRange)]);

  return {
    dateSelectionRange,
    lastUpdatedAt,
    setDateSelectionRange,
    showSearchedResults,
    onEnterPagination,
    pagination,
    pageNo,
    pageSize,
    onSelectPage,
    setPageNo,
    handleKeyEnter,
    showSearchCard,
    isReportFetching,
    openCalender,
    setOpenCalender,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    setDrawerOpen,
    drawerOpen,
    setViewSchedulersDrawerOpen,
    viewSchedulersDrawerOpen,
    setSelectedSchedule,
    selectedSchedule,
    setSuccessModal,
    successModal,
    setToastMsg,
    toastMsg,
    reportColumnConfig,
    renderSearchCard,
    reportId,
    reportData,
    tableData,
    summaryData,
  };
};
