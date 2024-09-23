import { getFormattedAmount } from '@zonofi/common';
import {
  getConfigByTableKey,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  useSalesLeaderboardReportMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors } from '@zonofi/shared';
import {
  reportSummaryCurrencyValue,
  useReportCore,
} from '@zonofi/commerce-reports-stack';
import moment from 'moment';
import React, { useContext, useState } from 'react';
import _ from 'lodash';

export const useSalesLeaderboardReport = () => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('salesLeaderboardReport')
  );

  const [inviteId, setInviteId] = useState('');
  const [salesLeaderboardReq, salesLeaderboardResponse] =
    useSalesLeaderboardReportMutation();
  const [salesLeaderboardSearchReq, salesLeaderboardSearchResponse] =
    useSalesLeaderboardReportMutation();
  const [salesLeaderboardEnterReq, salesLeaderboardEnterResponse] =
    useSalesLeaderboardReportMutation();
  const [fetchTeamMembers, teamMemberResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [openTeamDetailsDrawer, setOpenTeamDetailsDrawer] =
    useState<boolean>(false);
  const [selectedTab, setSelectedTab] = useState(0);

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

  React.useEffect(() => {
    setSortBy('date');
  }, []);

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
    () => teamMemberResponse?.data?.find((x) => x?.id === inviteId),
    [teamMemberResponse]
  );

  const reportData = {
    reportSearchData: salesLeaderboardSearchResponse?.data?.data,
    reportEnterData: salesLeaderboardEnterResponse?.data?.data,
    reportsData: salesLeaderboardResponse?.data?.data,
  };

  const tableData = showSearchedResults
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  const summaryData = [
    {
      title: 'Total Salespersons',
      value: Number(salesLeaderboardResponse?.data?.totalSalesPersons) ?? 0,
    },
    {
      title: 'Total Customers',
      value: Number(salesLeaderboardResponse?.data?.totalCustomers) ?? 0,
    },
    {
      title: 'Total Orders',
      value: Number(salesLeaderboardResponse?.data?.totalOrders) ?? 0,
    },
    {
      title: 'Total Order Value',
      value: reportSummaryCurrencyValue(
        salesLeaderboardResponse?.data?.totalOrderValue
          ? Number(salesLeaderboardResponse?.data?.totalOrderValue) / 100
          : 0,
        'Total Order Value'
      ),
    },
    {
      title: 'Total Payments Collected',
      value: Number(salesLeaderboardResponse?.data?.totalPaymentCollected) ?? 0,
    },
  ];

  const summaryFooterData = [
    {
      title: 'Total Payments Collected by UPI',
      value:
        Number(salesLeaderboardResponse?.data?.totalPaymentCollectedByUpi) ?? 0,
    },
    {
      title: 'Total Payments Collected by Cash',
      value:
        Number(salesLeaderboardResponse?.data?.totalPaymentCollectedByCash) ??
        0,
    },
    {
      title: 'Total Payments Collected by Cheque',
      value:
        Number(salesLeaderboardResponse?.data?.totalPaymentCollectedByCheque) ??
        0,
    },
    {
      title: 'Total Order Value',
      value: getFormattedAmount(
        salesLeaderboardResponse?.data?.totalOrderValue
          ? Number(salesLeaderboardResponse?.data?.totalOrderValue) / 100
          : 0
      ),
      color: colors.middleGreen.color,
    },
  ];

  const lastUpdatedAt = salesLeaderboardResponse?.data?.updatedAt;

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
    fetchTeamMember,
    teamMember,
    setOpenTeamDetailsDrawer,
    openTeamDetailsDrawer,
    setSelectedTab,
    selectedTab,
    theme,
    isSearchShow,
  };
};
