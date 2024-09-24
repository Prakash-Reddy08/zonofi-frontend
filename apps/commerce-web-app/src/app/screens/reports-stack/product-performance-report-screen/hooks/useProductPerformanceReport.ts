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
import React, { useContext, useEffect } from 'react';
import { getFormattedAmount } from '@zonofi/common';
import { ThemeContext, renderFooterContentItem } from '@zonofi/shared';

export const useProductPerformanceReport = () => {
  const { theme } = useContext(ThemeContext);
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

  const fetchReport = (type?: string) => {
    const fetchApi =
      type === 'search'
        ? productPerformanceReportSearchAPI
        : type === 'enter'
        ? productPerformanceReportEnterAPI
        : productPerformanceReportAPI;
    const payload = {
      sellerWorkspaceId: workspaceId,
      sortDirection: sortDirection,
      ...(type === 'search' || type === 'enter'
        ? { searchKey: searchText }
        : {}),
      pageNo: pageNo,
      pageSize: pageSize,
      startDate: moment(dateSelectionRange?.startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(dateSelectionRange?.endDate)
        .format('YYYY-MM-DD')
        .toString(),
    };
    fetchApi(payload);
  };

  const {
    dateSelectionRange,
    setDateSelectionRange,
    showSearchedResults,
    showSearchCard,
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
    isSearchShow,
    handleKeyEnter,
  } = useReportCore({ fetchReport, initialSortValue: 'orderdate' });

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

  const footerData = {
    isFooter: true,
    sku: renderFooterContentItem(
      {
        title: 'Total SKUs',
        value: productPerformanceReportAPIResponse?.data?.totalSKUs ?? 0,
      },
      theme,
      true,
      -30
    ),
    productname: '',
    maximumprice: '',
    minimumprice: '',
    Category: renderFooterContentItem(
      {
        title: 'Total Categories',
        value: productPerformanceReportAPIResponse?.data?.totalCategories ?? 0,
      },
      theme,
      false,
      -30
    ),
    Division: renderFooterContentItem(
      {
        title: 'Total Divisions',
        value: productPerformanceReportAPIResponse?.data?.totalDivisions ?? 0,
      },
      theme,
      false,
      -30
    ),
    quantity: '',
    asp: renderFooterContentItem(
      {
        title: 'Total Value',
        value: getFormattedAmount(
          productPerformanceReportAPIResponse?.data?.averageSellingPrice
            ? Number(
                productPerformanceReportAPIResponse?.data?.averageSellingPrice
              ) / 100
            : 0
        ),
      },
      theme,
      false,
      -30
    ),
    totalOrders:  renderFooterContentItem(
      {
        title: 'Total Orders',
        value: productPerformanceReportAPIResponse?.data?.totalOrders ?? 0,
      },
      theme,
      true,
      -60
    ),
    totalValue: renderFooterContentItem(
      {
        title: 'Total Value',
        value: getFormattedAmount(
          productPerformanceReportAPIResponse?.data?.totalSalesValue
            ? Number(
                productPerformanceReportAPIResponse?.data?.totalSalesValue
              ) / 100
            : 0
        ),
      },
      theme,
      false,
      -35
    ),
  }

  const tableData_ = tableData?.length > 0 ? [...tableData, footerData] : []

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
    tableData: tableData_,
    summaryData,
    isSearchShow,
  };
};
