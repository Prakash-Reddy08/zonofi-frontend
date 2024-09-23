import {
  FilterScreenEnum,
  getConfigByTableKey,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useProductPerformanceReportFilterMutation,
  useTopProductsByQuantitySoldMutation,
} from '@zonofi/seller-rtk-store';
import {
  reportSummaryCurrencyValue,
  useReportCore,
} from '@zonofi/commerce-reports-stack';
import moment from 'moment';
import { useEffect } from 'react';

export const useProductPerformanceReport = () => {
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
  const [
    productPerformanceReportFilterAPI,
    productPerformanceReportFilterAPIResponse,
  ] = useProductPerformanceReportFilterMutation();

  const reportData = {
    reportSearchData: productPerformanceReportSearchAPIResponse?.data?.data,
    reportEnterData: productPerformanceReportEnterAPIResponse?.data?.data,
    reportsData: productPerformanceReportAPIResponse?.data?.data,
  };

  const tableData = showSearchedResults
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  const summaryData = [
    {
      title: 'Total SKUs',
      value: productPerformanceReportAPIResponse?.data?.totalSKUs ?? 0,
      percentage: 0,
    },
    {
      title: 'Total Orders',
      value: productPerformanceReportAPIResponse?.data?.totalOrders ?? 0,
      percentage: 0,
    },
    {
      title: 'Total Quantity Sold',
      value: productPerformanceReportAPIResponse?.data?.totalQuantitySold ?? 0,
      percentage: 0,
    },
    {
      title: 'Total Sales Value',
      value: reportSummaryCurrencyValue(
        productPerformanceReportAPIResponse?.data?.totalSalesValue
          ? Number(productPerformanceReportAPIResponse?.data?.totalSalesValue) /
              100
          : 0,
        'Total Sales Value'
      ),
      percentage: 0,
    },
    {
      title: 'Avg Selling Price (ASP)',
      value: reportSummaryCurrencyValue(
        productPerformanceReportAPIResponse?.data?.averageSellingPrice
          ? Number(
              productPerformanceReportAPIResponse?.data?.averageSellingPrice
            ) / 100
          : 0,
        'Avg Selling Price (ASP)'
      ),
      percentage: 0,
    },
  ];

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

  const fetchReport = (type?: string) => {
    if (type === 'search') {
      productPerformanceReportSearchAPI({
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
      productPerformanceReportAPI({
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

  useEffect(() => {
    productPerformanceReportFilterAPI({
      body: {
        startDate: moment(dateSelectionRange?.startDate)
          .format('YYYY-MM-DD')
          .toString(),
        endDate: moment(dateSelectionRange?.endDate)
          .format('YYYY-MM-DD')
          .toString(),
        sellerWorkspaceId: workspaceId,
      },
      filterScreen: FilterScreenEnum.PRODUCT_PERFORMANCE_REPORTS,
    });
  }, []);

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
