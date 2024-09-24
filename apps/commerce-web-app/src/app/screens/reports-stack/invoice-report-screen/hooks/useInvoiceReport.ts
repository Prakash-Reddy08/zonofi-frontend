import { getFormattedAmount } from '@zonofi/common';
import {
  getConfigByTableKey,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useInvoiceReportMutation,
} from '@zonofi/seller-rtk-store';

import { ThemeContext, renderFooterContentItem, colors } from '@zonofi/shared';
import {
  reportSummaryCurrencyValue,
  useReportCore,
} from '@zonofi/commerce-reports-stack';
import moment from 'moment';
import { useContext } from 'react';

export const useInvoiceReport = () => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('invoiceReport')
  );

  const [invoicePerformanceReportAPI, invoicePerformanceReportAPIResponse] =
    useInvoiceReportMutation();
  const [
    invoicePerformanceReportSearchAPI,
    invoicePerformanceReportSearchAPIResponse,
  ] = useInvoiceReportMutation();
  const [
    invoicePerformanceReportEnterAPI,
    invoicePerformanceReportEnterAPIResponse,
  ] = useInvoiceReportMutation();

  const fetchReport = (type?: string) => {
    const fetchApi =
      type === 'search'
        ? invoicePerformanceReportSearchAPI
        : type === 'enter'
        ? invoicePerformanceReportEnterAPI
        : invoicePerformanceReportAPI;
    const payload = {
      sellerWorkspaceId: workspaceId,
      searchKey: searchText,
      pageNo: pageNo,
      pageSize: pageSize,
      startDate: moment(dateSelectionRange?.startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(dateSelectionRange?.endDate)
        .format('YYYY-MM-DD')
        .toString(),
      ...(type === 'search' || type === 'enter'
        ? { searchKey: searchText }
        : {}),
      orderBy: [],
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
    sortDirection,
    setSortDirection,
    setDrawerOpen,
    drawerOpen,
    sortBy, 
    setSortBy,
    setViewSchedulersDrawerOpen,
    viewSchedulersDrawerOpen,
    setSelectedSchedule,
    selectedSchedule,
    setSuccessModal,
    successModal,
    setToastMsg,
    toastMsg,
    handleKeyEnter,
  } = useReportCore({ fetchReport, initialSortValue: 'invoiceDate' });

  const reportData = {
    reportSearchData: invoicePerformanceReportSearchAPIResponse?.data?.data,
    reportEnterData: invoicePerformanceReportEnterAPIResponse?.data?.data,
    reportsData: invoicePerformanceReportAPIResponse?.data?.data,
  };

  const tableData = showSearchedResults
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  const summaryData = [
    {
      title: 'Total Invoices Issued',
      value:
        invoicePerformanceReportAPIResponse?.data?.totalInvoicesIssued ?? 0,
      percentage: 0,
    },
    {
      title: 'Total Invoice Value',
      value: reportSummaryCurrencyValue(
        invoicePerformanceReportAPIResponse?.data?.totalInvoiceValue
          ? Number(
              invoicePerformanceReportAPIResponse?.data?.totalInvoiceValue
            ) / 100
          : 0,
        'Total Invoice Value'
      ),
      percentage: 0,
    },
    {
      title: 'Number of Paid Invoices',
      value:
        invoicePerformanceReportAPIResponse?.data?.numberOfPaidInvoices ?? 0,
      percentage: 0,
    },
    {
      title: 'Number of Unpaid Invoices',
      value:
        invoicePerformanceReportAPIResponse?.data?.numberOfUnpaidInvoices ?? 0,
      percentage: 0,
    },
    {
      title: 'Total Outstanding Amount',
      value: reportSummaryCurrencyValue(
        invoicePerformanceReportAPIResponse?.data?.totalOutstandingAmount
          ? Number(
              invoicePerformanceReportAPIResponse?.data?.totalOutstandingAmount
            ) / 100
          : 0,
        'Total Outstanding Amount'
      ),
      percentage: 0,
    },
  ];

  const summaryFooterData = [
    {
      title: 'Total Amount Paid',
      value: getFormattedAmount(
        invoicePerformanceReportAPIResponse?.data?.totalAmountPaid
          ? Number(invoicePerformanceReportAPIResponse?.data?.totalAmountPaid) /
              100
          : 0
      ),
      color: colors.middleGreen.color,
    },
    {
      title: 'Total Number of SKUs Across All Orders',
      value:
        invoicePerformanceReportAPIResponse?.data
          ?.totalNumberOfSKUsAcrossAllOrders ?? 0,
    },
    {
      title: 'Total Overdue Invoices',
      value:
        invoicePerformanceReportAPIResponse?.data?.totalOverdueInvoices ?? 0,
    },
    {
      title: 'Average Invoice Value',
      value: getFormattedAmount(
        invoicePerformanceReportAPIResponse?.data?.averageInvoiceValue
          ? Number(
              invoicePerformanceReportAPIResponse?.data?.averageInvoiceValue
            ) / 100
          : 0
      ),
      color: theme.status.neutral,
    },
  ];

  const lastUpdatedAt = invoicePerformanceReportAPIResponse?.data?.updatedAt;

  const reportId = '';

  const onEnterPagination = {
    startRecord:
      invoicePerformanceReportEnterAPIResponse?.data?.startRecord ?? 0,
    endRecord: invoicePerformanceReportEnterAPIResponse?.data?.endRecord ?? 20,
    totalRecords:
      invoicePerformanceReportEnterAPIResponse?.data?.totalRecords ?? 0,
  };

  const pagination = {
    startRecord: invoicePerformanceReportAPIResponse?.data?.startRecord ?? 0,
    endRecord: invoicePerformanceReportAPIResponse?.data?.endRecord ?? 20,
    totalRecords: invoicePerformanceReportAPIResponse?.data?.totalRecords ?? 0,
  };

  const isReportFetching = {
    isSearchLoading: invoicePerformanceReportSearchAPIResponse?.isLoading,
    isEnterLoading: invoicePerformanceReportEnterAPIResponse?.isLoading,
    isDataLoading: invoicePerformanceReportAPIResponse?.isLoading,
  };

  // totalInvoicesIssued: number;
  // totalInvoiceValue: number;
  // numberOfPaidInvoices: number;
  // numberOfUnpaidInvoices: number;
  // totalOutstandingAmount: number;
  // totalAmountPaid: number;
  // totalNumberOfSKUsAcrossAllOrders: number;
  // totalOverdueInvoices: number;
  // averageInvoiceValue: number;
  // totalRecords: number;
  // startRecord: number;
  // endRecord: number;
  // updatedAt: string;

  const footerData = {
    isFooter: true,
  qty: '',
  customerName: '',
  docNumber:   renderFooterContentItem(
    {
      title: 'Total Invoices',
      value: invoicePerformanceReportAPIResponse?.data?.totalInvoicesIssued ?? 0,
    },
    theme,
    true,
    -60
  ),
  invoiceId: '',
  status: '',
  invoiceDate: '',
  
  invoiceValue: renderFooterContentItem(
    {
      title: 'Total Invoice Value',
      value: getFormattedAmount(
        invoicePerformanceReportAPIResponse?.data?.totalInvoiceValue
          ? Number(
              invoicePerformanceReportAPIResponse?.data?.totalInvoiceValue
            ) / 100
          : 0
      ),
      color: theme.status.neutral,
    },
    theme,
    true,
    -60
  ),
  dueDate: '',
  orderNumber: '',
  orderValue: renderFooterContentItem(
    {
      title: 'Total Order Value',
      value: getFormattedAmount(
        invoicePerformanceReportAPIResponse?.data?.totalOrderValue
          ? Number(
              invoicePerformanceReportAPIResponse?.data?.totalOrderValue
            ) / 100
          : 0
      ),
    },
    theme,
    false,
    -30
  ),
  numberOfSKUs:  renderFooterContentItem(
    {
      title: 'Total SKUs',
      value: invoicePerformanceReportAPIResponse?.data
      ?.totalNumberOfSKUsAcrossAllOrders ?? 0,
    },
    theme,
    true,
    -60
  ),
  dispatchDocNumber: '',
  dispatchDate: '',
  paymentId: '',
  amountPaid: '',
  }

  const tableData_ = tableData?.length > 0 ? [...tableData, footerData] : []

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
  };
};
