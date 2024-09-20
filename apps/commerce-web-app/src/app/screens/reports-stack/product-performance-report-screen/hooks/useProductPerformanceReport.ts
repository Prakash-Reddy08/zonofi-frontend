import {
  SortDirection,
  getConfigByTableKey,
  getWorkspaceId,
  useAppSelector,
  useTopProductsByQuantitySoldMutation,
} from '@zonofi/seller-rtk-store';
import { useReportCore } from 'commerce/reports-stack';
import moment from 'moment';
import { useEffect } from 'react';

export const useProductPerformanceReport = () => {
  const {
    dateSelectionRange,
    setDateSelectionRange,
    isSearchShow,
    pageNo,
    pageSize,
    onSelectPage,
    setPageNo,
    handleKeyEnter,
    showSearchCard,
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
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('productPerformanceReport')
  );

  const [productPerformanceReportAPI, productPerformanceReportAPIResponse] =
    useTopProductsByQuantitySoldMutation();
  const [
    productPerformanceReportSearchAPI,
    productPerformanceReportSearchAPIResponse,
  ] = useTopProductsByQuantitySoldMutation();
  const [
    productPerformanceReportEnterAPI,
    productPerformanceReportEnterAPIResponse,
  ] = useTopProductsByQuantitySoldMutation();

  const reportData = {
    reportSearchData: productPerformanceReportSearchAPIResponse?.data?.data,
    reportEnterData: productPerformanceReportEnterAPIResponse?.data?.data,
    reportsData: productPerformanceReportAPIResponse?.data?.data,
  };

  const tableData = isSearchShow
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  const summaryData = [];
  const lastUpdatedAt = productPerformanceReportAPIResponse?.data?.updatedAt;

  const reportId = '';

  const onEnterPagination = {
    startRecord:
      productPerformanceReportEnterAPIResponse?.data?.startRecord ?? 0,
    endRecord: productPerformanceReportEnterAPIResponse?.data?.endRecord ?? 20,
    totalRecords:
      productPerformanceReportEnterAPIResponse?.data?.totalRecords ?? 0,
  };

  const pagination = {
    startRecord: productPerformanceReportAPIResponse?.data?.startRecord ?? 0,
    endRecord: productPerformanceReportAPIResponse?.data?.endRecord ?? 20,
    totalRecords: productPerformanceReportAPIResponse?.data?.totalRecords ?? 0,
  };

  const isReportFetching = {
    isSearchLoading: productPerformanceReportSearchAPIResponse?.isLoading,
    isEnterLoading: productPerformanceReportEnterAPIResponse?.isLoading,
    isDataLoading: productPerformanceReportAPIResponse?.isLoading,
  };

  const renderSearchCard = () => {
    return null;
  };

  const fetchReport = () => {
    productPerformanceReportAPI({
      sellerWorkspaceId: workspaceId,
      sortDirection: SortDirection.DESCENDING,
      pageNo: pageNo,
      pageSize: pageSize,
      startDate: moment(dateSelectionRange?.startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(dateSelectionRange?.endDate)
        .format('YYYY-MM-DD')
        .toString(),
    });
  };

  useEffect(() => {
    fetchReport();
  }, []);

  return {
    dateSelectionRange,
    lastUpdatedAt,
    setDateSelectionRange,
    isSearchShow,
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
