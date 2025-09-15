import { convertUTCToIST } from '@zonofi/common';
import {
  ListInputItemOptions,
  getConfigByTableKey,
  getSearchKey,
  getSelectedFilterIds,
  getWorkspaceId,
  useAppSelector,
  useCfaCustomerWiseProductReportFilterMutation,
  getAppliedFilters,
  getEpochRangeWithScreen,
  EpochScreenType,
  SiftScreenEnum,
  getAppliedFiltersByScreen,
  useCfaCustomerWiseProductReportMutation,
  useGetLoggedInUserType,
  ListInputItemOptionsWithSearch,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import {
  reportSummaryCurrencyValue,
  useReportCore,
} from '@zonofi/commerce-reports-stack';
import moment from 'moment';
import { useContext, useEffect } from 'react';
import _ from 'lodash';

export const useCFACustomerWiseProductReport = () => {
  const { theme } = useContext(ThemeContext);
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.REPORT)
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('cfaCustomerOrderReport')
  );
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key: string) =>
    getSelectedFilterIds(appliedFilters, key);
  const [reportReq, reportResponse] = useCfaCustomerWiseProductReportMutation();
  const [reportSearchReq, reportSearchResponse] =
    useCfaCustomerWiseProductReportMutation();
  const [reportEnterhReq, reportEnterResponse] =
    useCfaCustomerWiseProductReportMutation();
  const [cfaCustomerProductReportFilterApi] =
    useCfaCustomerWiseProductReportFilterMutation();

  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.ORDER_LINE_SCREEN)
  );
  const fetchReport = (type?: string) => {
    // const cfa = appliedFilters?.listInputItem?.[ListInputItemOptions.cfa]
    //   ?.filter((item) => item.selected)
    //   ?.map((item) => item.value);
    // const customers = appliedFilters?.listInputItemWithSearch?.[
    //   ListInputItemOptionsWithSearch.customers
    // ]
    //   ?.filter((item) => item.selected)
    //   ?.map((item) => item.value);
    const cfa = appliedSiftFilters?.cfa;
    const customers = appliedSiftFilters?.customers;
    const payload = {
      startDate: moment(startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(endDate).format('YYYY-MM-DD').toString(),
      sellerWorkspaceId: workspaceId,
      pageSize: pageSize,
      pageNumber: pageNo,
      dispatchFilters: true,
      type: 'CUSTOMER',
      ...(type === 'search' || type === 'enter'
        ? { searchKey: searchText }
        : {}),
      orderBy: [
        {
          column: sortBy?.toLowerCase(),
          order: sortDirection,
        },
      ],
      filters: {
        inviteIds: customers || [],
        cfaIds: cfa,
      },
    };

    const apiRequest =
      type === 'search'
        ? reportSearchReq
        : type === 'enter'
          ? reportEnterhReq
          : reportReq;
    apiRequest && apiRequest(payload);
  };

  const {
    showSearchedResults,
    showSearchCard,
    pageNo,
    pageSize,
    onSelectPage,
    setPageNo,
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
    sortBy,
    setSortBy,
    setToastMsg,
    toastMsg,
    isSearchShow,
    handleKeyEnter,
  } = useReportCore({
    fetchReport,
    initialSortValue: 'orderdate',
    SiftScreenType: SiftScreenEnum.ORDER_LINE_SCREEN,
  });

  useEffect(() => {
    cfaCustomerProductReportFilterApi({
      body: {
        startDate: moment(startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(endDate).format('YYYY-MM-DD').toString(),
        sellerWorkspaceId: workspaceId,
        type: 'CUSTOMER',
      },
      filterScreen: SiftScreenEnum.ORDER_LINE_SCREEN,
    });
  }, [startDate, endDate]);

  const reportData = {
    reportSearchData: reportSearchResponse?.data?.data,
    reportEnterData: reportEnterResponse?.data?.data,
    reportsData: reportResponse?.data?.data,
  };

  const tableData = showSearchedResults
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  const summaryData = [
    // {
    //   title: 'Total CFAs',
    //   value: reportResponse?.data?.totalCfas ?? 0,
    // },
    {
      title: 'Total SKUs',
      value: reportResponse?.data?.totalSku ?? 0,
    },
    {
      title: 'Total Customers',
      value: reportResponse?.data?.totalCustomers ?? 0,
    },
    {
      title: 'Total Order Count',
      value: reportResponse?.data?.totalOrderCount ?? 0,
    },
    {
      title: 'Total Order Quantity',
      value: reportResponse?.data?.totalQuantity ?? 0,
    },
    {
      title: 'Total Orders Amount',
      value: reportSummaryCurrencyValue(
        reportResponse?.data?.totalOrderValue
          ? Number(reportResponse?.data?.totalOrderValue) / 100
          : 0,
        'Total Orders Amount'
      ),
    },
  ];

  const summaryFooterData = [];

  const lastUpdatedAt = reportResponse?.data?.updatedAt
    ? convertUTCToIST(reportResponse?.data?.updatedAt)
    : '';

  const reportId = '';

  const onEnterPagination = {
    startRecord: reportEnterResponse?.data?.startRecord ?? 0,
    endRecord: reportEnterResponse?.data?.endRecord ?? 20,
    totalRecords: reportEnterResponse?.data?.totalRecords ?? 0,
  };

  const pagination = {
    startRecord: reportResponse?.data?.startRecord ?? 0,
    endRecord: reportResponse?.data?.endRecord ?? 20,
    totalRecords: reportResponse?.data?.totalRecords ?? 0,
  };

  const isReportFetching = {
    isSearchLoading: reportSearchResponse?.isLoading,
    isEnterLoading: reportEnterResponse?.isLoading,
    isDataLoading: reportResponse?.isLoading,
    isApiUninitialised: reportResponse?.isUninitialized,
  };

  const filters = [
    ListInputItemOptions.cfaReports,
    ListInputItemOptions.cfaCustomers,
  ];

  return {
    searchText,
    lastUpdatedAt,
    summaryData,
    showSearchedResults,
    onEnterPagination,
    pagination,
    pageNo,
    pageSize,
    onSelectPage,
    setPageNo,
    handleKeyEnter,
    showSearchCard,
    reportData,
    isReportFetching,

    tableData,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    setDrawerOpen,
    drawerOpen,
    reportId,
    setViewSchedulersDrawerOpen,
    viewSchedulersDrawerOpen,
    setSelectedSchedule,
    selectedSchedule,
    setSuccessModal,
    successModal,
    setToastMsg,
    toastMsg,
    reportColumnConfig,
    summaryFooterData,
    isSearchShow,
    theme,
    filters,
  };
};
