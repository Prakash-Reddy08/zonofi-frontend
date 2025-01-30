import { convertUTCToIST, getFormattedAmount } from '@zonofi/common';
import {
  EpochScreenType,
  getConfigByTableKey,
  getEpochRangeWithScreen,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useCampaignCustomersReportMutation
  SiftScreenEnum,
  getAppliedFiltersByScreen,
} from '@zonofi/seller-rtk-store';

import { ThemeContext, renderFooterContentItem, colors } from '@zonofi/shared';
import {
  reportSummaryCurrencyValue,
  useReportCore,
} from '@zonofi/commerce-reports-stack';
import moment from 'moment';
import { useContext, useEffect, useState } from 'react';

export const useCampaignCustomerReport = () => {
  const { theme } = useContext(ThemeContext);
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.REPORT)
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('CampaignCustomerReport')
  );

  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.CAMPAIGN_CUSTOMER_REPORTS)
  );

  const [CampaignCustomerPerformanceReportAPI, CampaignCustomerPerformanceReportAPIResponse] =
    useCampaignCustomersReportMutation();
  const [
    CampaignCustomerPerformanceReportSearchAPI,
    CampaignCustomerPerformanceReportSearchAPIResponse,
  ] = useCampaignCustomersReportMutation();
  const [
    CampaignCustomerPerformanceReportEnterAPI,
    CampaignCustomerPerformanceReportEnterAPIResponse,
  ] = useCampaignCustomersReportMutation();
  const [isCustomerDetailsDrawerOpen, setIsCustomerDetailsDrawerOpen] =
    useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [CampaignCustomerReportFilterApi] = useCampaignCustomerReportFilterMutation();

  const fetchReport = (type?: string) => {
    const CampaignCustomerStatus = appliedSiftFilters?.CampaignCustomerStatus;
    const customerId = appliedSiftFilters?.customer;
    const orderNumber = appliedSiftFilters?.refOrderNumber;
    const dueDate = appliedSiftFilters?.dueDate;
    const dispatchDate = appliedSiftFilters?.dispatchDate;
    const fetchApi =
      type === 'search'
        ? CampaignCustomerPerformanceReportSearchAPI
        : type === 'enter'
        ? CampaignCustomerPerformanceReportEnterAPI
        : CampaignCustomerPerformanceReportAPI;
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
        CampaignCustomerStatus: CampaignCustomerStatus,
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
    initialSortValue: 'CampaignCustomerDate',
    SiftScreenType: SiftScreenEnum.CAMPAIGN_CUSTOMER_REPORTS,
  });

  useEffect(() => {
    CampaignCustomerReportFilterApi({
      body: {
        startDate: moment(startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(endDate).format('YYYY-MM-DD').toString(),
        sellerWorkspaceId: workspaceId,
      },
      filterScreen: SiftScreenEnum.CAMPAIGN_CUSTOMER_REPORTS,
    });
  }, [startDate, endDate]);

  const reportData = {
    reportSearchData: CampaignCustomerPerformanceReportSearchAPIResponse?.data?.data,
    reportEnterData: CampaignCustomerPerformanceReportEnterAPIResponse?.data?.data,
    reportsData: CampaignCustomerPerformanceReportAPIResponse?.data?.data,
  };

  const reportsData = showSearchedResults
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  const summaryData = [
    {
      title: 'Total CampaignCustomers Issued',
      value:
        CampaignCustomerPerformanceReportAPIResponse?.data?.totalCampaignCustomersIssued ?? 0,
      percentage: 0,
    },
    {
      title: 'Total CampaignCustomer Value',
      value: reportSummaryCurrencyValue(
        CampaignCustomerPerformanceReportAPIResponse?.data?.totalCampaignCustomerValue
          ? Number(
              CampaignCustomerPerformanceReportAPIResponse?.data?.totalCampaignCustomerValue
            ) / 100
          : 0,
        'Total CampaignCustomer Value'
      ),
      percentage: 0,
    },
    {
      title: 'Number of Paid CampaignCustomers',
      value:
        CampaignCustomerPerformanceReportAPIResponse?.data?.numberOfPaidCampaignCustomers ?? 0,
      percentage: 0,
    },
    {
      title: 'Number of Unpaid CampaignCustomers',
      value:
        CampaignCustomerPerformanceReportAPIResponse?.data?.numberOfUnpaidCampaignCustomers ?? 0,
      percentage: 0,
    },
    {
      title: 'Total Outstanding Amount',
      value: reportSummaryCurrencyValue(
        CampaignCustomerPerformanceReportAPIResponse?.data?.totalOutstandingAmount
          ? Number(
              CampaignCustomerPerformanceReportAPIResponse?.data?.totalOutstandingAmount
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
        CampaignCustomerPerformanceReportAPIResponse?.data?.totalAmountPaid
          ? Number(CampaignCustomerPerformanceReportAPIResponse?.data?.totalAmountPaid) /
              100
          : 0
      ),
      color: colors.middleGreen.color,
    },
    {
      title: 'Total Number of SKUs Across All Orders',
      value:
        CampaignCustomerPerformanceReportAPIResponse?.data
          ?.totalNumberOfSKUsAcrossAllOrders ?? 0,
    },
    {
      title: 'Total Overdue CampaignCustomers',
      value:
        CampaignCustomerPerformanceReportAPIResponse?.data?.totalOverdueCampaignCustomers ?? 0,
    },
    {
      title: 'Average CampaignCustomer Value',
      value: getFormattedAmount(
        CampaignCustomerPerformanceReportAPIResponse?.data?.averageCampaignCustomerValue
          ? Number(
              CampaignCustomerPerformanceReportAPIResponse?.data?.averageCampaignCustomerValue
            ) / 100
          : 0
      ),
      color: theme.status.neutral,
    },
  ];

  const lastUpdatedAt = CampaignCustomerPerformanceReportAPIResponse?.data?.updatedAt
    ? convertUTCToIST(CampaignCustomerPerformanceReportAPIResponse?.data?.updatedAt)
    : '';

  const reportId = '';

  const onEnterPagination = {
    startRecord:
      CampaignCustomerPerformanceReportEnterAPIResponse?.data?.startRecord ?? 0,
    endRecord: CampaignCustomerPerformanceReportEnterAPIResponse?.data?.endRecord ?? 20,
    totalRecords:
      CampaignCustomerPerformanceReportEnterAPIResponse?.data?.totalRecords ?? 0,
  };

  const pagination = {
    startRecord: CampaignCustomerPerformanceReportAPIResponse?.data?.startRecord ?? 0,
    endRecord: CampaignCustomerPerformanceReportAPIResponse?.data?.endRecord ?? 20,
    totalRecords: CampaignCustomerPerformanceReportAPIResponse?.data?.totalRecords ?? 0,
  };

  const isReportFetching = {
    isSearchLoading: CampaignCustomerPerformanceReportSearchAPIResponse?.isLoading,
    isEnterLoading: CampaignCustomerPerformanceReportEnterAPIResponse?.isLoading,
    isDataLoading: CampaignCustomerPerformanceReportAPIResponse?.isLoading,
  };

  const footerData = {
    isFooter: true,
    qty: '',
    customerName: '',
    docNumber: renderFooterContentItem(
      {
        title: 'Total CampaignCustomers',
        value:
          CampaignCustomerPerformanceReportAPIResponse?.data?.totalCampaignCustomersIssued ?? 0,
      },
      theme,
      true,
      -60
    ),
    CampaignCustomerId: '',
    status: '',
    CampaignCustomerDate: '',

    CampaignCustomerValue: renderFooterContentItem(
      {
        title: 'Total CampaignCustomer Value',
        value: getFormattedAmount(
          CampaignCustomerPerformanceReportAPIResponse?.data?.totalCampaignCustomerValue
            ? Number(
                CampaignCustomerPerformanceReportAPIResponse?.data?.totalCampaignCustomerValue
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
          CampaignCustomerPerformanceReportAPIResponse?.data?.totalOrderValue
            ? Number(
                CampaignCustomerPerformanceReportAPIResponse?.data?.totalOrderValue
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
          CampaignCustomerPerformanceReportAPIResponse?.data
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
