import { getFormattedAmount } from '@zonofi/common';
import {
  getConfigByTableKey,
  getWorkspaceId,
  useAppSelector,
  useSalesTeamCheckinReportMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors } from '@zonofi/shared';
import {
  reportSummaryCurrencyValue,
  useReportCore,
} from '@zonofi/commerce-reports-stack';
import moment from 'moment';
import React, { useContext } from 'react';
import _ from 'lodash';

export const useSalesTeamCheckinReport = () => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('salesTeamCheckInReport')
  );

  const [salesTeamCheckinReportReq, salesTeamCheckinReportResponse] =
    useSalesTeamCheckinReportMutation();
  const [
    salesTeamCheckinReportSearchReq,
    salesTeamCheckinReportSearchResponse,
  ] = useSalesTeamCheckinReportMutation();
  const [salesTeamCheckinReportEnterReq, salesTeamCheckinReportEnterResponse] =
    useSalesTeamCheckinReportMutation();

  const fetchReport = (type?: string) => {
    const payload = {
      startDate: moment(dateSelectionRange?.startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(dateSelectionRange?.endDate)
        .format('YYYY-MM-DD')
        .toString(),
      sellerWorkspaceId: workspaceId,
      pageSize: pageSize,
      pageNo: pageNo,
      filters: [],
      ...(type === 'search' || type === 'enter'
        ? { searchKey: searchText }
        : {}),
      orderBy: [
        {
          column: sortBy,
          order: sortDirection,
        },
      ],
    };
    const apiRequest =
      type === 'search'
        ? salesTeamCheckinReportSearchReq
        : type === 'enter'
        ? salesTeamCheckinReportEnterReq
        : salesTeamCheckinReportReq;
    apiRequest && apiRequest(payload);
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
    searchText,
  } = useReportCore({ fetchReport, sortBy_: 'visiteddate' });

  const reportData = {
    reportSearchData: salesTeamCheckinReportSearchResponse?.data?.data,
    reportEnterData: salesTeamCheckinReportEnterResponse?.data?.data,
    reportsData: salesTeamCheckinReportResponse?.data?.data,
  };

  const tableData = showSearchedResults
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  const summaryData = [
    {
      title: 'Total Check-ins',
      value: Number(salesTeamCheckinReportResponse?.data?.totalCheckIns) ?? 0,
    },
    {
      title: 'Total orders',
      value: Number(salesTeamCheckinReportResponse?.data?.totalOrders) ?? 0,
    },
    {
      title: 'Total payments Collected',
      value:
        Number(salesTeamCheckinReportResponse?.data?.totalPaymentCollected) ??
        0,
    },
    {
      title: 'Total Payment collected value',
      value: reportSummaryCurrencyValue(
        salesTeamCheckinReportResponse?.data?.totalPaymentCollectedValue
          ? Number(
              salesTeamCheckinReportResponse?.data?.totalPaymentCollectedValue
            ) / 100
          : 0,
        'Total Payment collected value'
      ),
    },
    {
      title: 'Total Payments Collected',
      value:
        Number(salesTeamCheckinReportResponse?.data?.totalPaymentCollected) ??
        0,
    },
  ];

  const summaryFooterData = [
    {
      title: 'Total Number of Orders',
      value: Number(salesTeamCheckinReportResponse?.data?.totalOrders) ?? 0,
    },
    {
      title: 'Total Number of Payments',
      value: Number(salesTeamCheckinReportResponse?.data?.totalPayments) ?? 0,
    },
    {
      title: 'Total Payments Collected',
      value:
        Number(salesTeamCheckinReportResponse?.data?.totalPaymentCollected) ??
        0,
    },
    {
      title: 'By UPI',
      value:
        Number(
          salesTeamCheckinReportResponse?.data?.totalPaymentCollectedByUpi
        ) ?? 0,
      color: colors.middleGreen.color,
    },
    {
      title: 'By Cash',
      value:
        Number(
          salesTeamCheckinReportResponse?.data?.totalPaymentCollectedByCash
        ) ?? 0,
    },
    {
      title: 'By Cheque',
      value:
        Number(
          salesTeamCheckinReportResponse?.data?.totalPaymentCollectedByCheque
        ) ?? 0,
    },
  ];

  const lastUpdatedAt = salesTeamCheckinReportResponse?.data?.updatedAt;

  const reportId = '';

  const onEnterPagination = {
    startRecord: salesTeamCheckinReportEnterResponse?.data?.startRecord ?? 0,
    endRecord: salesTeamCheckinReportEnterResponse?.data?.endRecord ?? 20,
    totalRecords: salesTeamCheckinReportEnterResponse?.data?.totalRecords ?? 0,
  };

  const pagination = {
    startRecord: salesTeamCheckinReportResponse?.data?.startRecord ?? 0,
    endRecord: salesTeamCheckinReportResponse?.data?.endRecord ?? 20,
    totalRecords: salesTeamCheckinReportResponse?.data?.totalRecords ?? 0,
  };

  const isReportFetching = {
    isSearchLoading: salesTeamCheckinReportSearchResponse?.isLoading,
    isEnterLoading: salesTeamCheckinReportEnterResponse?.isLoading,
    isDataLoading: salesTeamCheckinReportResponse?.isLoading,
  };

  return {
    dateSelectionRange,
    lastUpdatedAt,
    summaryData,
    setDateSelectionRange,
    showSearchedResults,
    onEnterPagination,
    pagination,
    pageNo,
    pageSize,
    onSelectPage,
    setPageNo,
    renderSearchCard,
    handleKeyEnter,
    showSearchCard,
    reportData,
    isReportFetching,
    openCalender,
    setOpenCalender,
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
    isSearchShow,
  };
};
