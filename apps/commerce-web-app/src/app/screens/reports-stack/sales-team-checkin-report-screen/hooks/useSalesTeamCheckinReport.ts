import { getFormattedAmount } from '@zonofi/common';
import {
  getConfigByTableKey,
  getWorkspaceId,
  useAppSelector,
  useSalesTeamCheckinReportMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors, renderFooterContentItem } from '@zonofi/shared';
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
  } = useReportCore({ fetchReport, initialSortValue: 'visiteddate' });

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
      value: salesTeamCheckinReportResponse?.data?.totalOrders ?? 0,
    },
    {
      title: 'Total Number of Payments',
      value: salesTeamCheckinReportResponse?.data?.totalPayments ?? 0,
    },
    {
      title: 'Total Payments Collected',
      value: salesTeamCheckinReportResponse?.data?.totalPaymentCollected ?? 0,
    },
    {
      title: 'By UPI',
      value:
        salesTeamCheckinReportResponse?.data?.totalPaymentCollectedByUpi ?? 0,
      color: colors.middleGreen.color,
    },
    {
      title: 'By Cash',
      value:
        salesTeamCheckinReportResponse?.data?.totalPaymentCollectedByCash ?? 0,
    },
    {
      title: 'By Cheque',
      value:
        salesTeamCheckinReportResponse?.data?.totalPaymentCollectedByCheque ??
        0,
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

  const footerData = {
    isFooter: true,
    updatedAt: '',
    checkInDate: '',
    salesTeamMemberId: '',
    salesPersonsName: '',
    customerName: renderFooterContentItem(
      {
        title: 'Total Customers',
        value: salesTeamCheckinReportResponse?.data?.totalCustomers ?? 0,
      },
      theme,
      false,
      -30
    ),
    checkins: '',
    noOfOrders: renderFooterContentItem(
      {
        title: 'Total Orders',
        value: salesTeamCheckinReportResponse?.data?.totalOrders ?? 0,
      },
      theme,
      false,
      -30
    ),
    paymentCollectedValue: renderFooterContentItem(
      {
        title: 'Total Payments Collected Value',
        value:
          getFormattedAmount(
            salesTeamCheckinReportResponse?.data?.totalPaymentCollectedValue
              ? Number(
                  salesTeamCheckinReportResponse?.data
                    ?.totalPaymentCollectedValue
                ) / 100
              : 0
          ) ?? 0,
      },
      theme,
      false,
      -30
    ),
    paymentCollected: renderFooterContentItem(
      {
        title: 'Total Payments Collected',
        value: salesTeamCheckinReportResponse?.data?.totalPaymentCollected ?? 0,
      },
      theme,
      false,
      -30
    ),
    paymentCollectedByUpi: renderFooterContentItem(
      {
        title: 'Total Payment collected by UPI',
        value:
          salesTeamCheckinReportResponse?.data?.totalPaymentCollectedByUpi ?? 0,
      },
      theme,
      false,
      -30
    ),
    paymentCollectedByCash: renderFooterContentItem(
      {
        title: 'Total Payment collected by Cash',
        value:
          salesTeamCheckinReportResponse?.data?.totalPaymentCollectedByCash ??
          0,
      },
      theme,
      false,
      -30
    ),
    paymentCollectedByCheque: renderFooterContentItem(
      {
        title: 'Total Payment collected by Cheque',
        value:
          salesTeamCheckinReportResponse?.data?.totalPaymentCollectedByCheque ??
          0,
      },
      theme,
      false,
      -30
    ),
  };

  const tableData_ = tableData?.length > 0 ? [...tableData, footerData] : [];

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
    tableData: tableData_,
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
