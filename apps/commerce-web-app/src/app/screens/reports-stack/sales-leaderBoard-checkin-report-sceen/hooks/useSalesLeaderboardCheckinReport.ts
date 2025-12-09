import { getFormattedAmount, convertUTCToIST } from '@zonofi/common';
import {
  EpochScreenType,
  getAppliedFilters,
  getConfigByTableKey,
  getEpochRangeWithScreen,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  useSalesLeaderClockinsReportMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors, renderFooterContentItem } from '@zonofi/shared';
import {
  reportSummaryCurrencyValue,
  useReportCore,
} from '@zonofi/commerce-reports-stack';
import moment from 'moment';
import React, { useContext, useState } from 'react';
import _ from 'lodash';

export const useSalesLeaderboardCheckinReport = () => {
  const { theme } = useContext(ThemeContext);
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.REPORT)
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('salesLeaderboardReport')
  );
  const reportClockInColumnConfig = useAppSelector(
    getConfigByTableKey('salesTeamClockInReportConfig')
  );
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [inviteId, setInviteId] = useState('');
  const [salesLeaderboardReq, salesLeaderboardResponse] =
    useSalesLeaderClockinsReportMutation();
  const [salesLeaderboardSearchReq, salesLeaderboardSearchResponse] =
    useSalesLeaderClockinsReportMutation();
  const [salesLeaderboardEnterReq, salesLeaderboardEnterResponse] =
    useSalesLeaderClockinsReportMutation();
  const [fetchTeamMembers, teamMemberResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [openTeamDetailsDrawer, setOpenTeamDetailsDrawer] =
    useState<boolean>(false);
  const [selectedTab, setSelectedTab] = useState(0);

  const fetchReport = (type?: string) => {
    const payload = {
      startDate: moment(startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(endDate).format('YYYY-MM-DD').toString(),
      sellerWorkspaceId: workspaceId,
      pageSize: pageSize,
      pageNo: pageNo,
      ...(type === 'search' || type === 'enter'
        ? { searchKeyword: searchText }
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
        ? salesLeaderboardSearchReq
        : type === 'enter'
          ? salesLeaderboardEnterReq
          : salesLeaderboardReq;
    apiRequest && apiRequest(payload);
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
    searchText,
  } = useReportCore({ fetchReport, initialSortValue: 'date' });

  const fetchTeamMember = (inviteId: string) => {
    setInviteId(inviteId);
    fetchTeamMembers({
      workspaceId,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: true,
    });
  };

  const teamMember = React.useMemo(
    () => teamMemberResponse?.data?.data?.find((x) => x?.id === inviteId),
    [teamMemberResponse]
  );

  const reportData = {
    reportSearchData: salesLeaderboardSearchResponse?.data?.data,
    reportEnterData: salesLeaderboardEnterResponse?.data?.data,
    reportsData: salesLeaderboardResponse?.data?.data,
  };

  const reportsData = showSearchedResults
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  const summaryData = [
    {
      title: 'Total Salespersons',
      value: salesLeaderboardResponse?.data?.totalSalesPersons ?? 0,
    },
    {
      title: 'Total Customers',
      value: salesLeaderboardResponse?.data?.totalCustomers ?? 0,
    },
    {
      title: 'Total Orders',
      value: salesLeaderboardResponse?.data?.totalOrders ?? 0,
    },
    {
      title: 'Total Order Value',
      value: reportSummaryCurrencyValue(
        salesLeaderboardResponse?.data?.totalOrderValue
          ? Number(salesLeaderboardResponse?.data?.totalOrderValue)
          : 0,
        'Total Order Value'
      ),
    },
    {
      title: 'Total Payments Collected',
      value:
        reportSummaryCurrencyValue(
          salesLeaderboardResponse?.data?.totalPaymentCollected
            ? Number(salesLeaderboardResponse?.data?.totalPaymentCollected)
            : 0,
          'Total Payments Collected',
          true
        ) ?? 0,
    },
  ];

  const footerData = {
    isFooter: true,
    updatedAt: '',
    salesTeamMemberId: '',
    salesPersonsName: renderFooterContentItem(
      {
        title: 'Total Salespersons',
        value: salesLeaderboardResponse?.data?.totalSalesPersons ?? 0,
      },
      theme,
      false,
      -30
    ),
    sellerworkspacename: '',
    customers: renderFooterContentItem(
      {
        title: 'Total Customers',
        value: salesLeaderboardResponse?.data?.totalCustomers ?? 0,
      },
      theme,
      false,
      -30
    ),
    checkins: renderFooterContentItem(
      {
        title: 'Total Checkins',
        value: salesLeaderboardResponse?.data?.totalCheckins ?? 0,
      },
      theme,
      false,
      -30
    ),
    noOfOrders: renderFooterContentItem(
      {
        title: 'Total Orders',
        value: salesLeaderboardResponse?.data?.totalOrders ?? 0,
      },
      theme,
      false,
      -30
    ),
    totalSku: renderFooterContentItem(
      {
        title: 'Total SKUs',
        value: salesLeaderboardResponse?.data?.totalSku ?? 0,
      },
      theme,
      true,
      -60
    ),
    totalValue: renderFooterContentItem(
      {
        title: 'Total Order Value',
        value: getFormattedAmount(
          salesLeaderboardResponse?.data?.totalOrderValue
            ? Number(salesLeaderboardResponse?.data?.totalOrderValue)
            : 0
        ),
        color: colors.middleGreen.color,
      },
      theme,
      false,
      -30
    ),
    totalInvoices: renderFooterContentItem(
      {
        title: 'Total Invoices',
        value: salesLeaderboardResponse?.data?.totalInvoices ?? 0,
      },
      theme,
      false,
      -30
    ),
    paymentCollected: '',
    payments: renderFooterContentItem(
      {
        title: 'Total Payments Collected',
        value: salesLeaderboardResponse?.data?.totalPayments ?? 0,
      },
      theme,
      false,
      -30
    ),
    paymentCollectedByUpi: renderFooterContentItem(
      {
        title: 'Total Payments Collected by UPI',
        value:
          getFormattedAmount(
            salesLeaderboardResponse?.data?.totalPaymentCollectedByUpi
              ? Number(
                  salesLeaderboardResponse?.data?.totalPaymentCollectedByUpi
                )
              : 0,
            true
          ) ?? 0,
      },
      theme,
      false,
      -30
    ),
    paymentCollectedByCash: renderFooterContentItem(
      {
        title: 'Total Payments Collected by Cash',
        value:
          getFormattedAmount(
            salesLeaderboardResponse?.data?.totalPaymentCollectedByCash
              ? Number(
                  salesLeaderboardResponse?.data?.totalPaymentCollectedByCash
                )
              : 0,
            true
          ) ?? 0,
      },
      theme,
      false,
      -30
    ),
    paymentCollectedByCheque: renderFooterContentItem(
      {
        title: 'Total Payments Collected by Cheque',
        value:
          getFormattedAmount(
            salesLeaderboardResponse?.data?.totalPaymentCollectedByCheque
              ? Number(
                  salesLeaderboardResponse?.data?.totalPaymentCollectedByCheque
                )
              : 0,
            true
          ) ?? 0,
      },
      theme,
      true,
      -60
    ),
    position: 0,
    name: '',
  };

  const tableData = reportsData?.length > 0 ? [...reportsData, footerData] : [];

  const lastUpdatedAt = salesLeaderboardResponse?.data?.updatedAt
    ? convertUTCToIST(salesLeaderboardResponse?.data?.updatedAt)
    : '';

  const reportId = '';

  const onEnterPagination = {
    startRecord: salesLeaderboardEnterResponse?.data?.startRecord ?? 0,
    endRecord: salesLeaderboardEnterResponse?.data?.endRecord ?? 20,
    totalRecords: salesLeaderboardEnterResponse?.data?.totalRecords ?? 0,
  };

  const pagination = {
    startRecord: salesLeaderboardResponse?.data?.startRecord ?? 0,
    endRecord: salesLeaderboardResponse?.data?.endRecord ?? 20,
    totalRecords: salesLeaderboardResponse?.data?.totalRecords ?? 0,
  };

  const isReportFetching = {
    isSearchLoading: salesLeaderboardSearchResponse?.isLoading,
    isEnterLoading: salesLeaderboardEnterResponse?.isLoading,
    isDataLoading: salesLeaderboardResponse?.isLoading,
    isApiUninitialised: salesLeaderboardResponse?.isUninitialized,
  };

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
    reportClockInColumnConfig,
    fetchTeamMember,
    teamMember,
    setOpenTeamDetailsDrawer,
    openTeamDetailsDrawer,
    setSelectedTab,
    selectedTab,
    theme,
    isSearchShow,
    appliedFilters,
  };
};
