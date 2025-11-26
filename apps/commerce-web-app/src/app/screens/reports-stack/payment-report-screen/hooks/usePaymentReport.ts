import {
  EpochScreenType,
  ListInputItemOptions,
  ListInputItemOptionsWithSearch,
  SiftScreenEnum,
  getAppliedFilters,
  getAppliedFiltersByScreen,
  getConfigByTableKey,
  getEpochRangeWithScreen,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useGetPaymentReportApiMutation,
  useRecentPaymentsReportFilterMutation,
} from '@zonofi/seller-rtk-store';
import {
  reportSummaryCurrencyValue,
  useReportCore,
} from '@zonofi/commerce-reports-stack';
import { getFormattedAmount, convertUTCToIST } from '@zonofi/common';
import moment from 'moment';
import { useContext, useEffect, useState } from 'react';
import { ThemeContext, renderFooterContentItem } from '@zonofi/shared';
import _ from 'lodash';

export const usePaymentReport = () => {
  const { theme } = useContext(ThemeContext);
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.REPORT)
  );
  const appliedFilters = useAppSelector(getAppliedFilters);
  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.PAYMENTS_REPORT)
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('paymentReport')
  );
  const [paymentReq, paymentResponse] = useGetPaymentReportApiMutation();
  const [paymentSearchReq, paymentSearchResponse] =
    useGetPaymentReportApiMutation();
  const [paymentEnterReq, paymentEnterResponse] =
    useGetPaymentReportApiMutation();
  const [isCustomerDetailsDrawerOpen, setIsCustomerDetailsDrawerOpen] =
    useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [paymentFilterAPI] = useRecentPaymentsReportFilterMutation();

  const fetchReport = (type?: string) => {
    const customer = appliedSiftFilters?.customers;
    const paymentStatus = appliedSiftFilters?.paymentStatus;
    const orderNumber = appliedSiftFilters?.orderNumber;
    // const customer = appliedFilters?.listInputItemWithSearch?.[
    //   ListInputItemOptionsWithSearch.customers
    // ]
    //   ?.filter((item) => item.selected)
    //   ?.map((item) => item.value);
    // const paymentStatus = appliedFilters?.listInputItem?.[
    //   ListInputItemOptions.paymentStatus
    // ]
    //   ?.filter((item) => item.selected)
    //   ?.map((item) => item.value);
    const apiRequest =
      type === 'search'
        ? paymentSearchReq
        : type === 'enter'
          ? paymentEnterReq
          : paymentReq;
    apiRequest &&
      apiRequest({
        startDate: moment(startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(endDate).format('YYYY-MM-DD').toString(),
        ...(type === 'search' || type === 'enter'
          ? { searchKey: searchText }
          : {}),
        sellerWorkspaceId: workspaceId,
        pageSize: pageSize,
        pageNo: pageNo,
        orderBy: [
          {
            column: sortBy,
            order: sortDirection,
          },
        ],
        filters: {
          customerId: customer,
          status: paymentStatus,
          // orderNumber,
        },
      });
  };

  useEffect(() => {
    paymentFilterAPI({
      body: {
        startDate: moment(startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(endDate).format('YYYY-MM-DD').toString(),
        sellerWorkspaceId: workspaceId,
        pageSize: pageSize,
        pageNo: pageNo,
      },
      filterScreen: SiftScreenEnum.PAYMENTS_REPORT,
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
  } = useReportCore({
    fetchReport,
    initialSortValue: 'paymentDate',
    SiftScreenType: SiftScreenEnum.PAYMENTS_REPORT,
  });

  const reportData = {
    reportSearchData: paymentSearchResponse?.data?.data,
    reportEnterData: paymentEnterResponse?.data?.data,
    reportsData: paymentResponse?.data?.data,
  };

  const reportsData = showSearchedResults
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  const summaryData = [
    {
      title: 'Total Payments',
      value: paymentResponse?.data?.totalPayments ?? 0,
    },
    {
      title: 'Total Payments Value',
      value: reportSummaryCurrencyValue(
        paymentResponse?.data?.totalTransactionsValue
          ? Number(paymentResponse?.data?.totalTransactionsValue)
          : 0,
        'Total Payments Value',
        true
      ),
    },
  ];

  const foterData = {
    isFooter: true,
    transactionDate: '',
    referenceNumber: renderFooterContentItem(
      {
        title: 'Total Payments',
        value: paymentResponse?.data?.totalPayments ?? 0,
      },
      theme,
      true,
      -30
    ),
    bankTransactionId: '',
    paymentMode: '',
    transactionType: '',
    transactionValue: renderFooterContentItem(
      {
        title: 'Total Transaction Value',
        value: getFormattedAmount(
          paymentResponse?.data?.totalTransactionsValue
            ? Number(paymentResponse?.data?.totalTransactionsValue)
            : 0,
          true
        ),
      },
      theme,
      true,
      -60
    ),
    status: '',
    collectedBy: '',
    customerName: '',
    invoiceNumber: '',
    orderNumber: '',
  };

  const tableData = reportsData?.length > 0 ? [...reportsData, foterData] : [];

  const lastUpdatedAt = paymentResponse?.data?.updatedAt
    ? convertUTCToIST(paymentResponse?.data?.updatedAt)
    : '';

  const reportId = '';

  const onEnterPagination = {
    startRecord: paymentEnterResponse?.data?.startRecord ?? 0,
    endRecord: paymentEnterResponse?.data?.endRecord ?? 20,
    totalRecords: paymentEnterResponse?.data?.totalRecords ?? 0,
  };

  const pagination = {
    startRecord: paymentResponse?.data?.startRecord ?? 0,
    endRecord: paymentResponse?.data?.endRecord ?? 20,
    totalRecords: paymentResponse?.data?.totalRecords ?? 0,
  };

  const isReportFetching = {
    isSearchLoading: paymentSearchResponse?.isLoading,
    isEnterLoading: paymentEnterResponse?.isLoading,
    isDataLoading: paymentResponse?.isLoading,
    isApiUninitialised: paymentResponse?.isUninitialized,
  };

  const filters = [];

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
    theme,
    isSearchShow,
    filters,
    setIsCustomerDetailsDrawerOpen,
    isCustomerDetailsDrawerOpen,
    selectedId,
    setSelectedId,
  };
};
