import {
  ColumnKey,
  CustomerByOrderValuee,
  EpochScreenType,
  ListInputItemOptions,
  ListInputItemOptionsWithSearch,
  ScreenNameEnums,
  SiftScreenEnum,
  dispatch,
  getAppliedFilters,
  getAppliedFiltersByScreen,
  getConfigByTableKey,
  getEpochRangeWithScreen,
  getSearchKey,
  getWorkspaceId,
  updateMultipleColumnsState,
  useAppSelector,
  useCustomerPerformanceReportFilterMutation,
  useTopCustomersByOrderValueMutation,
} from '@zonofi/seller-rtk-store';
import {
  reportSummaryCurrencyValue,
  useReportCore,
} from '@zonofi/commerce-reports-stack';
import moment from 'moment';
import { ThemeContext, renderFooterContentItem } from '@zonofi/shared';
import { getFormattedAmount, convertUTCToIST } from '@zonofi/common';
import React, { useContext, useEffect, useMemo } from 'react';
import { useUserViewPreferenceUtils } from '@zonofi/seller-utilities';

export const useCustomerPerformanceReport = () => {
  const { theme } = useContext(ThemeContext);
  //   const { startDate, endDate } = useAppSelector(
  //     getEpochRangeWithScreen(EpochScreenType.REPORT)
  //   );
  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.CUSTOMER_PERFORMANCE_REPORTS)
  );
  const {
    userViewPreference,
    getPreferences,
    getUserViewPreferenceResponse,
    updatePreferences,
    updateColumnConfig,
  } = useUserViewPreferenceUtils(
    ScreenNameEnums.CUSTOMER_ANALYSIS_REPORTS_LIST
  );

  const appliedFilters = useAppSelector(getAppliedFilters);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('customerPerformanceReport')
  );
  const [isCustomerDetailsDrawerOpen, setIsCustomerDetailsDrawerOpen] =
    React.useState(false);
  const [selectedId, setSelectedId] = React.useState('');
  const [customerPerformanceReportAPI, customerPerformanceReportAPIResponse] =
    useTopCustomersByOrderValueMutation();
  const [
    customerPerformanceReportSearchAPI,
    customerPerformanceReportSearchAPIResponse,
  ] = useTopCustomersByOrderValueMutation();
  const [
    customerPerformanceReportEnterAPI,
    customerPerformanceReportEnterAPIResponse,
  ] = useTopCustomersByOrderValueMutation();

  const [customerPerformanceReportFilterAPI] =
    useCustomerPerformanceReportFilterMutation();
  const {
    pageNo,
    pageSize,
    additionalColumns: selectedAdditionalColumns,
    sortBy,
    sortDirection,
  } = useMemo(() => {
    const { pageNo, pageSize, additionalColumns, sort } = userViewPreference;
    return {
      pageNo: pageNo || 1,
      pageSize: pageSize || 10,
      additionalColumns: additionalColumns || [],
      sortDirection: sort?.sortDirection || 'DESC',
      sortBy: sort?.sortBy || 'totalOrders',
    };
  }, [userViewPreference]);
  const fetchReport = (type?: string) => {
    const fetchApi =
      type === 'search'
        ? customerPerformanceReportSearchAPI
        : type === 'enter'
        ? customerPerformanceReportEnterAPI
        : customerPerformanceReportAPI;

    const payload = {
      sellerWorkspaceId: workspaceId,
      sortDirection: sortDirection,
      orderBy: [
        {
          column: sortBy,
          order: sortDirection,
        },
      ],
      searchKey: searchText,
      pageNo: pageNo,
      pageSize: pageSize,
      ...(type === 'search' || type === 'enter'
        ? { searchKey: searchText }
        : {}),
      startDate: moment(startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(endDate).format('YYYY-MM-DD').toString(),
    };

    const salesTeamMemberId = appliedSiftFilters?.salesTeamMemberId;
    // const pincodes = appliedFilters?.listInputItem?.[
    //   ListInputItemOptions.pinCode
    // ]
    //   ?.filter((i) => i.selected)
    //   ?.map((item) => item.value);
    // const districts = appliedFilters?.listInputItem?.[
    //   ListInputItemOptions.district
    // ]
    //   ?.filter((i) => i.selected)
    //   ?.map((item) => item.value);
    // const states = appliedFilters?.listInputItem?.[ListInputItemOptions.states]
    //   ?.filter((i) => i.selected)
    //   ?.map((item) => item.value);
    // const customers = appliedFilters?.listInputItemWithSearch?.[
    //   ListInputItemOptionsWithSearch.customers
    // ]
    //   ?.filter((i) => i.selected)
    //   ?.map((item) => item.value);
    const pincodes = appliedSiftFilters?.pincodes;
    const districts = appliedSiftFilters?.districts;
    const states = appliedSiftFilters?.state;
    const customers = appliedSiftFilters?.customer;
    fetchApi({
      ...payload,
      filters: {
        district: (districts || []) as any,
        pinCode: (pincodes || []) as any,
        state: (states || []) as any,
        customerId: (customers || []) as any,
        salesTeamMemberId: salesTeamMemberId,
      },
    });
  };
  console.log('appliedSiftFilters', appliedSiftFilters);
  const getReportSearchResults = (data: CustomerByOrderValuee) => {
    const searchCardHeaderText = `${data?.companyName}`;
    const searchCardContentText = `Total Orders: ${
      data?.totalOrders
    } | Order Value: ${getFormattedAmount(
      data?.totalValue ? Number(data?.totalValue) / 100 : 0
    )} | No of Invoices: ${
      data?.totalInvoices
    } | Invoices Value : ${getFormattedAmount(
      data?.totalInvoicesValue ? Number(data?.totalInvoicesValue) / 100 : 0
    )} | Total Pending Invoices: ${
      data?.totalPendingInvoices
    } | Total Pending Invoices Value: ${getFormattedAmount(
      data?.totalPendingInvoicesValue
        ? Number(data?.totalPendingInvoicesValue) / 100
        : 0
    )} | Total Outstanding: ${getFormattedAmount(
      data?.totalOutstandingAmount
        ? Number(data?.totalOutstandingAmount) / 100
        : 0
    )}`;
    return {
      searchCardHeaderText,
      searchCardContentText,
    };
  };

  const {
    showSearchedResults,
    showSearchCard,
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
    handleKeyEnter,
    isSearchShow,
    endDate,
    startDate,
  } = useReportCore({
    fetchReport,
    initialSortValue: 'totalOrders',
    SiftScreenType: SiftScreenEnum.CUSTOMER_PERFORMANCE_REPORTS,
  });

  const reportData = {
    reportSearchData: customerPerformanceReportSearchAPIResponse?.data?.data,
    reportEnterData: customerPerformanceReportEnterAPIResponse?.data?.data,
    reportsData: customerPerformanceReportAPIResponse?.data?.data,
  };

  const reportsData = showSearchedResults
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  const convertToNumber = (val: string | undefined) => {
    if (Number(val)) {
      return Number(val);
    }
    return 0;
  };
  const updateCustomColumns = (customColumns: ColumnKey) => {
    let newColumns = [...selectedAdditionalColumns];
    if (newColumns.includes(customColumns)) {
      newColumns = newColumns.filter((column) => column !== customColumns);
    } else {
      newColumns.push(customColumns);
    }
    updatePreferences({
      additionalColumns: newColumns,
    });
  };
  const additionalColumns = Object.keys(reportColumnConfig)
    .filter((key) => reportColumnConfig[key].isAdditional)
    .map((filteredKey) => ({
      ...reportColumnConfig[filteredKey],
      key: filteredKey,
    }));

  const summaryData = [
    {
      title: 'Total Orders',
      value:
        convertToNumber(
          customerPerformanceReportAPIResponse?.data?.totalNumberOfOrders
        ) ?? 0,
      percentage: 0,
    },
    {
      title: 'Total Order Value',
      value: reportSummaryCurrencyValue(
        customerPerformanceReportAPIResponse?.data?.totalOrderValue
          ? Number(
              customerPerformanceReportAPIResponse?.data?.totalOrderValue
            ) / 100
          : 0,
        'Total Order Amount'
      ),
      percentage: 0,
    },
    {
      title: 'Total Invoices',
      value:
        convertToNumber(
          customerPerformanceReportAPIResponse?.data?.totalNumberOfInvoices
        ) ?? 0,
      percentage: 0,
    },
    {
      title: 'Total Invoices Value',
      value: reportSummaryCurrencyValue(
        customerPerformanceReportAPIResponse?.data?.totalInvoiceValue
          ? Number(
              customerPerformanceReportAPIResponse?.data?.totalInvoiceValue
            ) / 100
          : 0,
        'Total Invoices Value'
      ),
      percentage: 0,
    },
    {
      title: 'Total Outstanding',
      value: reportSummaryCurrencyValue(
        customerPerformanceReportAPIResponse?.data?.totalOutStanding
          ? Number(
              customerPerformanceReportAPIResponse?.data?.totalOutStanding
            ) / 100
          : 0,
        'Total Outstanding'
      ),
      percentage: 0,
    },
  ];

  const lastUpdatedAt = customerPerformanceReportAPIResponse?.data?.updatedAt
    ? convertUTCToIST(customerPerformanceReportAPIResponse?.data?.updatedAt)
    : '';

  const reportId = '';

  const onEnterPagination = {
    startRecord:
      customerPerformanceReportEnterAPIResponse?.data?.startRecord ?? 0,
    endRecord: customerPerformanceReportEnterAPIResponse?.data?.endRecord ?? 20,
    totalRecords:
      customerPerformanceReportEnterAPIResponse?.data?.totalRecords ?? 0,
  };

  const pagination = {
    startRecord: customerPerformanceReportAPIResponse?.data?.startRecord ?? 0,
    endRecord: customerPerformanceReportAPIResponse?.data?.endRecord ?? 20,
    totalRecords: customerPerformanceReportAPIResponse?.data?.totalRecords ?? 0,
  };

  const isReportFetching = {
    isSearchLoading: customerPerformanceReportSearchAPIResponse?.isLoading,
    isEnterLoading: customerPerformanceReportEnterAPIResponse?.isLoading,
    isDataLoading: customerPerformanceReportAPIResponse?.isLoading,
    isApiUninitialised: customerPerformanceReportAPIResponse?.isUninitialized,
  };

  const footerData = {
    isFooter: true,
    customerName: '',
    totalValue: renderFooterContentItem(
      {
        title: 'Total Order Value',
        value: getFormattedAmount(
          customerPerformanceReportAPIResponse?.data?.totalOrderValue
            ? Number(
                customerPerformanceReportAPIResponse?.data?.totalOrderValue
              ) / 100
            : 0
        ),
      },
      theme,
      false,
      -30
    ),
    totalOrders: renderFooterContentItem(
      {
        title: 'Total Orders',
        value:
          customerPerformanceReportAPIResponse?.data?.totalNumberOfOrders ?? 0,
      },
      theme,
      false,
      -30
    ),
    companyName: '',
    totalInvoices: renderFooterContentItem(
      {
        title: 'Total Invoices',
        value:
          customerPerformanceReportAPIResponse?.data?.totalNumberOfInvoices ??
          0,
      },
      theme,
      false,
      -30
    ),
    totalInvoicesValue: renderFooterContentItem(
      {
        title: 'Total Invoices Value',
        value: getFormattedAmount(
          customerPerformanceReportAPIResponse?.data?.totalInvoiceValue
            ? Number(
                customerPerformanceReportAPIResponse?.data?.totalInvoiceValue
              ) / 100
            : 0
        ),
      },
      theme,
      false,
      -30
    ),
    totalPendingInvoices: renderFooterContentItem(
      {
        title: 'Total Pending Invoices',
        value:
          customerPerformanceReportAPIResponse?.data?.totalPendingInvoices ?? 0,
      },
      theme,
      false,
      -30
    ),

    totalPendingInvoicesValue: renderFooterContentItem(
      {
        title: 'Total Pending Invoices Value',
        value: getFormattedAmount(
          customerPerformanceReportAPIResponse?.data?.totalPendingInvoicesValue
            ? Number(
                customerPerformanceReportAPIResponse?.data
                  ?.totalPendingInvoicesValue
              ) / 100
            : 0
        ),
      },
      theme,
      true,
      -60
    ),
    outstandingAmount: renderFooterContentItem(
      {
        title: 'Total Outstanding',
        value: getFormattedAmount(
          customerPerformanceReportAPIResponse?.data?.totalOutStanding
            ? Number(
                customerPerformanceReportAPIResponse?.data?.totalOutStanding
              ) / 100
            : 0
        ),
      },
      theme,
      false,
      -30
    ),
    state: '',
    district: '',
    pincode: '',
  };

  const tableData = reportsData?.length > 0 ? [...reportsData, footerData] : [];

  const onSelectPage = (pageSize: number) => {
    updatePreferences({
      pageSize,
      pageNo: 1,
    });
  };
  const setPageNo = (pageNo: number) => {
    updatePreferences({
      pageNo,
    });
  };
  const setSortBy = (sortBy: string) => {
    updatePreferences({
      sort: {
        sortBy,
        sortDirection: userViewPreference?.sort?.sortDirection,
      },
    });
  };
  const setSortDirection = (sortDirection: string) => {
    updatePreferences({
      sort: {
        sortBy: userViewPreference?.sort?.sortBy,
        sortDirection,
      },
    });
  };
  useEffect(() => {
    customerPerformanceReportFilterAPI({
      body: {
        startDate: moment(startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(endDate).format('YYYY-MM-DD').toString(),
        sellerWorkspaceId: workspaceId,
      },
      filterScreen: SiftScreenEnum.CUSTOMER_PERFORMANCE_REPORTS,
    });
  }, [startDate, endDate]);
  useEffect(() => {
    if (userViewPreference) {
      updateColumnConfig(reportColumnConfig, (newColumnsData) => {
        dispatch(
          updateMultipleColumnsState({
            key: 'customerPerformanceReport',
            toggleColumns: newColumnsData,
          })
        );
      });
    }
  }, [userViewPreference]);
  useEffect(() => {
    getPreferences();
  }, []);
  return {
    searchText,
    lastUpdatedAt,
    showSearchedResults,
    onEnterPagination,
    pagination,
    pageNo,
    pageSize,
    onSelectPage,
    setPageNo,
    handleKeyEnter,
    showSearchCard,
    isReportFetching,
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
    reportColumnConfig,
    reportId,
    reportData,
    tableData,
    summaryData,
    isSearchShow,
    getReportSearchResults,
    footerData,
    setIsCustomerDetailsDrawerOpen,
    isCustomerDetailsDrawerOpen,
    selectedId,
    setSelectedId,
    additionalColumns,
    updateCustomColumns,
  };
};
