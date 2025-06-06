import { convertUTCToIST } from '@zonofi/common';
import {
  ListInputItemOptions,
  getConfigByTableKey,
  getSearchKey,
  getSelectedFilterIds,
  getWorkspaceId,
  useAppSelector,
  useCustomerCfaReportMutation,
  getAppliedFilters,
  getEpochRangeWithScreen,
  EpochScreenType,
  CustomerCfaReport,
  SiftScreenEnum,
  useSupplyTrackerReportFilterMutation,
  getAppliedFiltersByScreen,
  ListInputItemOptionsWithSearch,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import {
  reportSummaryCurrencyValue,
  useReportCore,
  ReportSearchCard,
} from '@zonofi/commerce-reports-stack';
import moment from 'moment';
import { useContext, useEffect, useState } from 'react';
import _ from 'lodash';

export const useOrderByCfaReport = () => {
  const { theme } = useContext(ThemeContext);
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.REPORT)
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('cfaOrderReport')
  );
  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.SUPPLY_TRACKER)
  );
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key: string) =>
    getSelectedFilterIds(appliedFilters, key);
  const [reportReq, reportResponse] = useCustomerCfaReportMutation();
  const [reportSearchReq, reportSearchResponse] =
    useCustomerCfaReportMutation();
  const [reportEnterhReq, reportEnterResponse] = useCustomerCfaReportMutation();

  const [supplyTrackerFilterAPI] = useSupplyTrackerReportFilterMutation();

  const [isProductDetailsDrawerOpen, setIsProductDetailsDrawerOpen] =
    useState(false);
  const [selectedId, setSelectedId] = useState('');

  const fetchReport = (type?: string) => {
    // const cfaIds = appliedFilters?.listInputItem?.[
    //   ListInputItemOptions.fulfillments
    // ]
    //   ?.filter((item) => item.selected)
    //   ?.map((item) => item.value);
    // const tags = appliedFilters?.listInputItem?.[ListInputItemOptions.tags]
    //   ?.filter((item) => item.selected)
    //   ?.map((item) => item.value);
    // const customer = appliedFilters?.listInputItemWithSearch?.[
    //   ListInputItemOptionsWithSearch.customers
    // ]
    //   ?.filter((item) => item.selected)
    //     ?.map((item) => item.value);
    const cfaIds = appliedSiftFilters?.cfa;
    const tags = appliedSiftFilters?.tags;
    const customer = appliedSiftFilters?.customer;
    const apiRequest =
      type === 'search'
        ? reportSearchReq
        : type === 'enter'
        ? reportEnterhReq
        : reportReq;
    apiRequest &&
      apiRequest({
        startDate: moment(startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(endDate).format('YYYY-MM-DD').toString(),
        sellerWorkspaceId: workspaceId,
        isSeller: true,
        pageSize: pageSize,
        pageNumber: pageNo,
        orderBy: [
          {
            column: sortBy?.toLowerCase(),
            order: sortDirection,
          },
        ],
        ...(type === 'search' || type === 'enter'
          ? { searchKey: searchText }
          : {}),
        cfaIds: cfaIds,
        slot: tags,
        inviteIds: customer,
        // filters: {
        //   cfaIds: cfaIds,
        //   slot: '',
        // },
      });
  };

  const {
    showSearchedResults,
    showSearchCard,
    pageNo,
    pageSize,
    onSelectPage,
    setPageNo,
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
  } = useReportCore({
    fetchReport,
    initialSortValue: 'orderdate',
    SiftScreenType: SiftScreenEnum.SUPPLY_TRACKER,
  });

  const reportData = {
    reportSearchData: reportSearchResponse?.data?.data,
    reportEnterData: reportEnterResponse?.data?.data,
    reportsData: reportResponse?.data?.data,
  };

  const tableData = showSearchedResults
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  const summaryData = [
    {
      title: 'Total CFAs',
      value: reportResponse?.data?.totalCfas ?? 0,
      percentage: reportResponse?.data?.percentCfaIncrease ?? 0,
    },
    {
      title: 'Total SKUs',
      value: reportResponse?.data?.totalSku ?? 0,
      percentage: reportResponse?.data?.percentSkuIncrease ?? 0,
    },
    {
      title: 'Total Orders',
      value: reportResponse?.data?.totalOrderCount ?? 0,
      percentage: reportResponse?.data?.percentTotalOrderValueIncrease ?? 0,
    },
    {
      title: 'Total Order Quantity',
      value: reportResponse?.data?.totalQuantity ?? 0,
      percentage: reportResponse?.data?.percentTotalQuantityIncrease ?? 0,
    },
    {
      title: 'Total Orders Amount',
      value: reportSummaryCurrencyValue(
        reportResponse?.data?.totalOrderValue
          ? Number(reportResponse?.data?.totalOrderValue) / 100
          : 0,
        'Total Orders Amount'
      ),
      percentage: reportResponse?.data?.percentTotalOrderValueIncrease ?? 0,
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

  const filters = [ListInputItemOptions.tags, ListInputItemOptions.cfaReports];

  useEffect(() => {
    supplyTrackerFilterAPI({
      body: {
        startDate: moment(startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(endDate).format('YYYY-MM-DD').toString(),
        sellerWorkspaceId: workspaceId,
        isSeller: true,
      },
      filterScreen: SiftScreenEnum.SUPPLY_TRACKER,
    });
  }, [startDate, endDate]);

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
    theme,
    filters,
    isSearchShow,
    isProductDetailsDrawerOpen,
    selectedId,
    setSelectedId,
    setIsProductDetailsDrawerOpen,
  };
};
