import { getFormattedAmount } from '@zonofi/common';
import {
  getConfigByTableKey,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useOrderDetailsReportMutation,
} from '@zonofi/seller-rtk-store';
import {
  reportSummaryCurrencyValue,
  useReportCore,
} from '@zonofi/commerce-reports-stack';
import moment from 'moment';
import { useContext } from 'react';
import { ThemeContext, renderFooterContentItem } from '@zonofi/shared';
import _ from 'lodash';

export const useOrderDetailsReport = () => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('orderDetailsReport')
  );
  const [orderReportReq, orderReportResponse] = useOrderDetailsReportMutation();
  const [orderReportSearchReq, orderReportSearchResponse] =
    useOrderDetailsReportMutation();
  const [orderReportEnterReq, orderReportEnterResponse] =
    useOrderDetailsReportMutation();

  const fetchReport = (type?: string) => {
    const payload = {
      startDate: moment(dateSelectionRange?.startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(dateSelectionRange?.endDate)
        .format('YYYY-MM-DD')
        .toString(),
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
    };
    const apiRequest =
      type === 'search'
        ? orderReportSearchReq
        : type === 'enter'
        ? orderReportEnterReq
        : orderReportReq;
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
    handleKeyEnter
  } = useReportCore({ fetchReport, initialSortValue: 'orderdate' });

  const reportData = {
    reportSearchData: orderReportSearchResponse?.data?.data,
    reportEnterData: orderReportEnterResponse?.data?.data,
    reportsData: orderReportResponse?.data?.data,
  };

  const tableData = showSearchedResults
    ? reportData?.reportEnterData
    : reportData?.reportsData;

  const summaryData = [
    {
      title: 'Total SKUs',
      value: orderReportResponse?.data?.totalSkus ?? 0,
    },
    {
      title: 'Total CFAs',
      value: orderReportResponse?.data?.totalCfas ?? 0,
    },
    {
      title: 'Total Customers',
      value: orderReportResponse?.data?.totalCustomers ?? 0,
    },
    {
      title: 'Total Orders',
      value: orderReportResponse?.data?.totalOrders ?? 0,
    },
    {
      title: 'Total Order Value',
      value: reportSummaryCurrencyValue(
        orderReportResponse?.data?.totalOrderValue
          ? Number(orderReportResponse?.data?.totalOrderValue) / 100
          : 0,
        'Total Order Value'
      ),
    },
  ];

  const foterData = {
    isFooter: true,
    cfaname: renderFooterContentItem(
      {
        title: 'Total CFAs',
        value: orderReportResponse?.data?.totalCfas ?? 0,
      },
      theme,
      false,
      -30
    ),
    skucount: renderFooterContentItem(
      {
        title: 'Total SKUs',
        value: orderReportResponse?.data?.totalSkus ?? 0,
      },
      theme,
      false,
      -30
    ),
    orderdate: '',
    created_at: '',
    updated_at: '',
    ordersaving: '',
    customername: renderFooterContentItem(
      {
        title: 'Total Customers',
        value: orderReportResponse?.data?.totalCustomers ?? 0,
      },
      theme,
      false,
      -30
    ),
    invoiceamount: '',
    invoicenumber: '',
    netordervalue: renderFooterContentItem(
      {
        title: 'Total Order Value',
        value: getFormattedAmount(
          orderReportResponse?.data?.totalOrderValue
            ? Number(orderReportResponse?.data?.totalOrderValue) / 100
            : 0
        ),
      },
      theme,
      false,
      -30
    ),
    refordernumber:  renderFooterContentItem(
      {
        title: 'Total Orders',
        value: orderReportResponse?.data?.totalOrders ?? 0,
      },
      theme,
      true,
      -30
    ),
    invoicedquantity: '',
    salesteammembername:  renderFooterContentItem(
      {
        title: 'Total Sales Team Members',
        value: orderReportResponse?.data?.totalOrders ?? 0,
      },
      theme,
       false,
      -30
    ),
  };

  const tableData_ = tableData?.length > 0 ? [...tableData, foterData] : []

  const lastUpdatedAt = orderReportResponse?.data?.lastUpdatedAt;

  const reportId = '';

  const onEnterPagination = {
    startRecord: orderReportEnterResponse?.data?.startRecord ?? 0,
    endRecord: orderReportEnterResponse?.data?.endRecord ?? 20,
    totalRecords: orderReportEnterResponse?.data?.totalRecords ?? 0,
  };

  const pagination = {
    startRecord: orderReportResponse?.data?.startRecord ?? 0,
    endRecord: orderReportResponse?.data?.endRecord ?? 20,
    totalRecords: orderReportResponse?.data?.totalRecords ?? 0,
  };

  const isReportFetching = {
    isSearchLoading: orderReportSearchResponse?.isLoading,
    isEnterLoading: orderReportEnterResponse?.isLoading,
    isDataLoading: orderReportResponse?.isLoading,
  };

  const filters = [];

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
    theme,
    isSearchShow,
    filters,
  };
};
