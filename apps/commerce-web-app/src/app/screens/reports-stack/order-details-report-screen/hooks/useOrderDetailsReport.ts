import {
  EpochScreenType,
  getConfigByTableKey,
  getEpochRangeWithScreen,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useOrderDetailsReportMutation,
  useOrderDetailsReportFilterMutation,
  SiftScreenEnum,
  getAppliedFiltersByScreen,
  useGetLoggedInUserType,
  getPrincipalWorkspaceDetails,
  getAppliedFilters,
  dispatch,
  updateSearchKey,
  updateSearchActive,
  updateHeaderVisible,
  ListInputItemOptionsWithSearch,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import {
  reportSummaryCurrencyValue,
  useReportCore,
} from '@zonofi/commerce-reports-stack';
import { getFormattedAmount } from '@zonofi/common';
import moment from 'moment';
import React, { useContext, useEffect } from 'react';
import {
  CFA_COMMERCE_ROUTES_VARIABLES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  ThemeContext,
  renderFooterContentItem,
} from '@zonofi/shared';
import _ from 'lodash';
import { convertUTCToIST } from '@zonofi/common';
import { useNavigate } from 'react-router-dom';

export const useOrderDetailsReport = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.REPORT)
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('orderDetailsReport')
  );
  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.ORDER_DETAILS_REPORT)
  );
  const loggedInUserType = useGetLoggedInUserType();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrincipalName = selectedPrincipal.spaceName;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [orderReportReq, orderReportResponse] = useOrderDetailsReportMutation();
  const [orderReportSearchReq, orderReportSearchResponse] =
    useOrderDetailsReportMutation();
  const [orderReportEnterReq, orderReportEnterResponse] =
    useOrderDetailsReportMutation();
  const [isCustomerDetailsDrawerOpen, setIsCustomerDetailsDrawerOpen] =
    React.useState(false);
  const [selectedId, setSelectedId] = React.useState('');

  const [orderReportFilterAPI] = useOrderDetailsReportFilterMutation();

  const fetchReport = (type?: string) => {
    // const customer = appliedFilters?.listInputItemWithSearch?.[
    //   ListInputItemOptionsWithSearch.customers
    // ]
    //   ?.filter((item) => item.selected)
    //   ?.map((item) => item.value);
    const customer = appliedSiftFilters?.customers;
    // const cfa = appliedFilters?.listInputItem?.[ListInputItemOptions.cfa]
    //   ?.filter((item) => item.selected)
    //   ?.map((item) => item.value);
    const cfa = appliedSiftFilters?.cfa;
    const tags = appliedSiftFilters?.tags;
    // const salesmen = appliedFilters?.listInputItem?.[
    //   ListInputItemOptions.salesmen
    // ]
    //   ?.filter((item) => item.selected)
    //   ?.map((item) => item.value);
    const salesmen = appliedSiftFilters?.salesmen;
    const checkinIds = appliedSiftFilters?.checkinIds;
    const productVariantIds = appliedSiftFilters?.productVariantIds;

    const payload = {
      startDate: moment(startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(endDate).format('YYYY-MM-DD').toString(),
      ...(type === 'search' || type === 'enter'
        ? { searchKey: searchText }
        : {}),
      sellerWorkspaceId: workspaceId,
      pageSize: pageSize,
      pageNo: pageNo,
      inviteIds: customer,
      salesmenIds: salesmen,
      productVariantIds: productVariantIds,
      cfaIds: cfa,
      tags: tags,
      checkinIds: checkinIds,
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
  console.log('orderFilters', appliedSiftFilters);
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
    initialSortValue: 'orderdate',
    SiftScreenType: SiftScreenEnum.ORDER_DETAILS_REPORT,
  });

  useEffect(() => {
    orderReportFilterAPI({
      body: {
        startDate: moment(startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(endDate).format('YYYY-MM-DD').toString(),
        sellerWorkspaceId: workspaceId,
      },
      filterScreen: SiftScreenEnum.ORDER_DETAILS_REPORT,
    });
  }, [startDate, endDate]);

  const reportData = {
    reportSearchData: orderReportSearchResponse?.data?.data,
    reportEnterData: orderReportEnterResponse?.data?.data,
    reportsData: orderReportResponse?.data?.data,
  };

  const reportsData = showSearchedResults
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
    customerName: renderFooterContentItem(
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
    refordernumber: renderFooterContentItem(
      {
        title: 'Total Orders',
        value: orderReportResponse?.data?.totalOrders ?? 0,
      },
      theme,
      true,
      -30
    ),
    invoicedquantity: '',
    salesteammembername: renderFooterContentItem(
      {
        title: 'Total Sales Team Members',
        value: orderReportResponse?.data?.totalSalesMember ?? 0,
      },
      theme,
      false,
      -30
    ),
  };

  const tableData = reportsData?.length > 0 ? [...reportsData, foterData] : [];

  const lastUpdatedAt = orderReportResponse?.data?.updatedAt
    ? convertUTCToIST(orderReportResponse?.data?.updatedAt)
    : '';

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
    isApiUninitialised: orderReportResponse?.isUninitialized,
  };

  const filters = [];

  const handleNavigate = (
    id: number,
    customerId?: string,
    importSource?: string
  ) => {
    if (loggedInUserType === 'distributor') {
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.method(
          id,
          selectedPrincipalName
        ),
        {
          state: {
            pageNo,
            pageSize,
            appliedFilters,
            importSource,
          },
        }
      );
    } else if (loggedInUserType === 'principal') {
      navigate(
        `${CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(
          id
        )}?customerId=${customerId}`,
        {
          state: {
            pageNo,
            pageSize,
            appliedFilters,
            importSource,
          },
        }
      );
    }

    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updateHeaderVisible(false));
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
    theme,
    isSearchShow,
    filters,
    setIsCustomerDetailsDrawerOpen,
    isCustomerDetailsDrawerOpen,
    selectedId,
    setSelectedId,
    handleNavigate,
  };
};
