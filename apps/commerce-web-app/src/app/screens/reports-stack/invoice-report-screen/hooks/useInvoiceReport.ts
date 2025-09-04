import { convertUTCToIST, getFormattedAmount } from '@zonofi/common';
import {
  EpochScreenType,
  getConfigByTableKey,
  getEpochRangeWithScreen,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useInvoiceReportMutation,
  useInvoiceReportFilterMutation,
  SiftScreenEnum,
  getAppliedFiltersByScreen,
  getAppliedFilters,
  ListInputItemOptions,
  ListInputItemOptionsWithSearch,
} from '@zonofi/seller-rtk-store';

import { ThemeContext, renderFooterContentItem, colors } from '@zonofi/shared';
import {
  reportSummaryCurrencyValue,
  useReportCore,
} from '@zonofi/commerce-reports-stack';
import moment from 'moment';
import { useContext, useEffect, useState } from 'react';

export const useInvoiceReport = () => {
  const { theme } = useContext(ThemeContext);
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.REPORT)
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('invoiceReport')
  );

  const appliedFilters = useAppSelector(getAppliedFilters);
  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.INVOICE_REPORTS)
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
  const [isCustomerDetailsDrawerOpen, setIsCustomerDetailsDrawerOpen] =
    useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [invoiceReportFilterApi] = useInvoiceReportFilterMutation();

  const fetchReport = (type?: string) => {
    const invoiceStatus = appliedSiftFilters?.invoiceStatus;
    const customerId = appliedSiftFilters?.customers;
    const orderNumber = appliedSiftFilters?.refOrderNumber;
    const dueDate = appliedSiftFilters?.dueDate;
    const dispatchDate = appliedSiftFilters?.dispatchDate;
    // const invoiceStatus = appliedFilters?.listInputItem?.[
    //   ListInputItemOptions.invoiceStatus
    // ]
    //   ?.filter((item) => item.selected)
    //   ?.map((item) => item.value);
    // const customerId = appliedFilters?.listInputItemWithSearch?.[
    //   ListInputItemOptionsWithSearch.customers
    // ]
    //   ?.filter((item) => item.selected)
    //   ?.map((item) => item.value);
    // const orderNumber = appliedFilters?.listInputItem?.[
    //   ListInputItemOptions.orderNumber
    // ]
    //   ?.filter((item) => item.selected)
    //   ?.map((item) => item.value);
    // const dueDate = appliedFilters?.listInputItem?.[
    //   ListInputItemOptions.dueDate
    // ]
    //   ?.filter((item) => item.selected)
    //   ?.map((item) => item.value);
    // const dispatchDate = appliedFilters?.listInputItem?.[
    //   ListInputItemOptions.dispatchDate
    // ]
    //   ?.filter((item) => item.selected)
    //   ?.map((item) => item.value);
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
      startDate: moment(startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(endDate).format('YYYY-MM-DD').toString(),
      ...(type === 'search' || type === 'enter'
        ? { searchKey: searchText }
        : {}),
      filters: {
        invoiceStatus: invoiceStatus,
        customerId: customerId,
        orderNumber: orderNumber,
        dueDate: dueDate,
        dispatchDate: dispatchDate,
      },
      orderBy: [
        {
          column: sortBy,
          order: sortDirection,
        },
      ],
    };
    fetchApi(payload);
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
  } = useReportCore({
    fetchReport,
    initialSortValue: 'invoiceDate',
    SiftScreenType: SiftScreenEnum.INVOICE_REPORTS,
  });

  useEffect(() => {
    invoiceReportFilterApi({
      body: {
        startDate: moment(startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(endDate).format('YYYY-MM-DD').toString(),
        sellerWorkspaceId: workspaceId,
      },
      filterScreen: SiftScreenEnum.INVOICE_REPORTS,
    });
  }, [startDate, endDate]);

  const reportData = {
    reportSearchData: invoicePerformanceReportSearchAPIResponse?.data?.data,
    reportEnterData: invoicePerformanceReportEnterAPIResponse?.data?.data,
    reportsData: invoicePerformanceReportAPIResponse?.data?.data,
  };

  const reportsData = showSearchedResults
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

  const lastUpdatedAt = invoicePerformanceReportAPIResponse?.data?.updatedAt
    ? convertUTCToIST(invoicePerformanceReportAPIResponse?.data?.updatedAt)
    : '';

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
    isApiUninitialised: invoicePerformanceReportAPIResponse?.isUninitialized,
  };

  const footerData = {
    isFooter: true,
    qty: '',
    customerName: '',
    docNumber: renderFooterContentItem(
      {
        title: 'Total Invoices',
        value:
          invoicePerformanceReportAPIResponse?.data?.totalInvoicesIssued ?? 0,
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
    numberOfSKUs: renderFooterContentItem(
      {
        title: 'Total SKUs',
        value:
          invoicePerformanceReportAPIResponse?.data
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
    setIsCustomerDetailsDrawerOpen,
    isCustomerDetailsDrawerOpen,
    selectedId,
    setSelectedId,
  };
};
