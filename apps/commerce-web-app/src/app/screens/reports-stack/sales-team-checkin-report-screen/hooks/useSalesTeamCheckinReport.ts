import { getFormattedAmount, convertUTCToIST } from '@zonofi/common';
import {
  EpochScreenType,
  SiftScreenEnum,
  getAppliedFiltersByScreen,
  getConfigByTableKey,
  getEpochRangeWithScreen,
  getWorkspaceId,
  useAppSelector,
  useSalesTeamCheckinReportFilterMutation,
  useSalesTeamCheckinReportMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors, renderFooterContentItem } from '@zonofi/shared';
import {
  reportSummaryCurrencyValue,
  useReportCore,
} from '@zonofi/commerce-reports-stack';
import moment from 'moment';
import React, { useContext, useEffect } from 'react';

export const useSalesTeamCheckinReport = () => {
  const { theme } = useContext(ThemeContext);
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.REPORT)
  );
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
  const [salesTeamCheckinReportFilterApi] =
    useSalesTeamCheckinReportFilterMutation();

  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.SALES_TEAM_CHECKINS_REPORT)
  );
  const [isCustomerDetailsDrawerOpen, setIsCustomerDetailsDrawerOpen] =
    React.useState(false);
  const [selectedId, setSelectedId] = React.useState('');

  const fetchReport = (type?: string) => {
    const customer = appliedSiftFilters?.customers;
    const teamMemberIds = appliedSiftFilters?.salesTeamMembers;
    const payload = {
      startDate: moment(startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(endDate).format('YYYY-MM-DD').toString(),
      sellerWorkspaceId: workspaceId,
      pageSize: pageSize,
      pageNo: pageNo,
      filters: {
        customerIds: customer,
        teamMemberIds: teamMemberIds,
      },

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

  useEffect(() => {
    salesTeamCheckinReportFilterApi({
      body: {
        startDate: moment(startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(endDate).format('YYYY-MM-DD').toString(),
        sellerWorkspaceId: workspaceId,
        filters: [],
      },
      filterScreen: SiftScreenEnum.SALES_TEAM_CHECKINS_REPORT,
    });
  }, [startDate, endDate]);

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
    searchText,
  } = useReportCore({
    fetchReport,
    initialSortValue: 'visitedDate',
    SiftScreenType: SiftScreenEnum.SALES_TEAM_CHECKINS_REPORT,
  });

  const reportData = {
    reportSearchData: salesTeamCheckinReportSearchResponse?.data?.data,
    reportEnterData: salesTeamCheckinReportEnterResponse?.data?.data,
    reportsData: salesTeamCheckinReportResponse?.data?.data,
  };

  const reportsData = showSearchedResults
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  const summaryData = [
    {
      title: 'Total Check-ins',
      value: salesTeamCheckinReportResponse?.data?.totalCheckIns ?? 0,
    },
    {
      title: 'Total orders',
      value: salesTeamCheckinReportResponse?.data?.totalOrders ?? 0,
    },
    {
      title: 'Total Payments Collected',
      value: salesTeamCheckinReportResponse?.data?.totalPaymentCollected ?? 0,
    },
    {
      title: 'Total Payment Collected value',
      value: reportSummaryCurrencyValue(
        salesTeamCheckinReportResponse?.data?.totalPaymentCollectedValue
          ? Number(
              salesTeamCheckinReportResponse?.data?.totalPaymentCollectedValue
            )
          : 0,
        'Total Payment collected value',
        true
      ),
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

  const lastUpdatedAt = salesTeamCheckinReportResponse?.data?.updatedAt
    ? convertUTCToIST(salesTeamCheckinReportResponse?.data?.updatedAt)
    : '';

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
    isApiUnintialised: salesTeamCheckinReportResponse?.isUninitialized,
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
    paymentCollected: renderFooterContentItem(
      {
        title: 'Total Payments Collected Value',
        value:
          getFormattedAmount(
            salesTeamCheckinReportResponse?.data?.totalPaymentCollectedValue
              ? Number(
                  salesTeamCheckinReportResponse?.data
                    ?.totalPaymentCollectedValue
                )
              : 0,
            true
          ) ?? 0,
      },
      theme,
      false,
      -30
    ),
    payments: renderFooterContentItem(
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
          getFormattedAmount(
            Number(
              salesTeamCheckinReportResponse?.data?.totalPaymentCollectedByUpi
            ) ?? 0,
            true
          ) ?? 0,
      },
      theme,
      false,
      -30
    ),
    paymentCollectedByCash: renderFooterContentItem(
      {
        title: 'Total Payment collected by Cash',
        value:
          getFormattedAmount(
            Number(
              salesTeamCheckinReportResponse?.data?.totalPaymentCollectedByCash
            ) ?? 0,
            true
          ) ?? 0,
      },
      theme,
      false,
      -30
    ),
    paymentCollectedByCheque: renderFooterContentItem(
      {
        title: 'Total Payment collected by Cheque',
        value:
          getFormattedAmount(
            Number(
              salesTeamCheckinReportResponse?.data
                ?.totalPaymentCollectedByCheque
            ) ?? 0,
            true
          ) ?? 0,
      },
      theme,
      false,
      -30
    ),
  };

  const tableData = reportsData?.length > 0 ? [...reportsData, footerData] : [];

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
    isSearchShow,
    setIsCustomerDetailsDrawerOpen,
    isCustomerDetailsDrawerOpen,
    selectedId,
    setSelectedId,
  };
};
