import { APP_TYPE } from './../../../../../zono-money/store/src/lib/app/app.model';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import moment from 'moment';
import {
  useListOrdersMutation,
  OrderDataResponse,
  useAppSelector,
  getWorkspaceId,
  dispatch,
  updateOrderStatus,
  useOrdersFiltersMutation,
  OrderSearchParameter,
  useLazyGetCustomerListSearchQuery,
  useLazyGetTeamSearchQuery,
  useGetProductsMutation,
  updateSearchKey,
  getSearchKey,
  getAppliedFilters,
  FilterRoute,
  ListFilterKey,
  getAppState,
} from '@zonofi/zono-money-store';
import {
  FIELD_OPS_ROUTES,
  SELLER_WEBAPP_ROUTES,
  SortDirection,
} from '../../constants';
import { usePaginatedList, useUrlDateRange } from '../../hooks';
import { SVGS } from '../../assets';
import { searchCriterias } from '../constants';
import { useSearchListApi } from '../../hooks';
import { isEmpty } from 'lodash';
import { shallowEqual } from 'react-redux';
import { getOrderStatusText, getTextFromRange } from '../../helper';
import { ChipFilterSection } from '../../types';

export const useOrderList = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const appState = useAppSelector(getAppState);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(
    getAppliedFilters(FilterRoute.Order),
    shallowEqual
  );

  const [getCustomerSearchApi, customerSearchApiResponse] =
    useLazyGetCustomerListSearchQuery();
  const [fetchOrdersApi, ordersApiResponse] = useListOrdersMutation();
  const [fetchOrderSearchApi, orderSearchApiResponse] = useListOrdersMutation();
  const [fetchOrdersFilter, ordersFilterResponse] = useOrdersFiltersMutation();
  const [getTeamMemberSearchApi, teamMemberSearchApiResponse] =
    useLazyGetTeamSearchQuery();
  const [fetchProductSearchApi, productSearchApiResponse] =
    useGetProductsMutation();

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();

  const [searchFilterKey, setSearchFilterKey] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [filterPage, setFilterPage] = useState<string>();
  const [showSearch, setShowSearch] = useState(false);
  const [showSearchWindow, setShowSearchWindow] = useState<boolean>(false);
  const [selectedCriteria, setSelectedCriteria] = useState(
    searchCriterias?.[0]?.id
  );
  const [appliedStatus, setAppliedStatus] = useState<string[]>([]);
  const [searchParameter, setSearchParameter] = useState<OrderSearchParameter>({
    parameterId: '',
    value: '',
    updateSearchValue: '',
  });

  const lastPath = useMemo(() => pathname.split('/').pop(), [pathname]);
  console.log('pathname ; ', pathname);

  const statusMap: Record<string, string[]> = {
    submitted: ['SubmittedByCustomer'],
    draft: ['AddingItems'],
    accepted: ['Approved'],
    orders: [],
  };

  const { fetchSearchListApi } = useSearchListApi({
    fetchOrderSearchApi,
    fetchCustomerSearchApi: getCustomerSearchApi,
    fetchTeamMemberSearchApi: getTeamMemberSearchApi,
    fetchProductSearchApi,
  });

  const updateStatusFilter = (status: string) => {
    setAppliedStatus(status ? [status] : []);
    if (
      ![
        SELLER_WEBAPP_ROUTES.ORDERS_LIST,
        FIELD_OPS_ROUTES.ORDERS_LIST,
      ].includes(pathname) &&
      status !== statusMap[lastPath as string]?.[0]
    ) {
      const baseRouteToNavigateTo =
        appState === APP_TYPE.FIELDS_OPS
          ? FIELD_OPS_ROUTES
          : SELLER_WEBAPP_ROUTES;
      navigate(baseRouteToNavigateTo.ORDERS_LIST);
    }
  };

  useEffect(() => {
    const status = statusMap[lastPath as string]?.[0];
    if (status) updateStatusFilter(statusMap[lastPath as string]?.[0]);
  }, [lastPath]);

  const onOrderItemPress = (order: OrderDataResponse) => {
    dispatch(updateOrderStatus(order.status));
    const baseRouteToNavigate =
      appState === APP_TYPE.FIELDS_OPS
        ? FIELD_OPS_ROUTES
        : SELLER_WEBAPP_ROUTES;
    navigate(
      `${baseRouteToNavigate.ORDER_DETAILS}/${order.poFile?.id}?orderId=${order?.id}`
    );
  };

  const emptyStateMap: Record<string, { image: string; message: string }> = {
    submitted: {
      image: SVGS.NoAcceptOrder,
      message: 'No Orders Found',
    },
    draft: {
      image: SVGS.NoDraftOrder,
      message: 'No Draft Orders Found',
    },
    accepted: {
      image: SVGS.NoFulfillOrder,
      message: 'No orders to fulfil',
    },
    orders: {
      image: SVGS.NoFulfillOrder,
      message: 'No orders found',
    },
  };
  const onSearchCancel = () => {
    setSearchParameter({ parameterId: '', value: '' });
  };

  const updateSearchParameter = (
    parameterId: string,
    value: string,
    updateSearchValue?: string | string[]
  ) => {
    setSearchParameter({ parameterId, value, updateSearchValue });
    dispatch(updateSearchKey(value));
  };

  const memoizedOrderData = useMemo(() => {
    return ordersApiResponse?.data?.order ?? [];
  }, [ordersApiResponse?.data?.order]);

  const searchResult = useMemo(() => {
    if (!searchParameter?.parameterId || !searchParameter?.value) {
      return [];
    }

    switch (searchParameter.parameterId) {
      case 'customerId':
        return customerSearchApiResponse?.data?.customers ?? [];
      case 'userId':
        return teamMemberSearchApiResponse?.data?.data ?? [];
      case 'searchKeyword':
        return orderSearchApiResponse?.data?.order ?? [];
      case 'productVariantIds':
        return productSearchApiResponse?.data?.products ?? [];
      default:
        return [];
    }
  }, [
    searchParameter?.parameterId,
    searchParameter?.value,
    customerSearchApiResponse,
    teamMemberSearchApiResponse,
    orderSearchApiResponse,
    productSearchApiResponse,
  ]);

  const isSearchListApiLoading = useMemo(() => {
    return (
      customerSearchApiResponse?.isLoading ||
      teamMemberSearchApiResponse?.isLoading ||
      productSearchApiResponse?.isLoading
    );
  }, [
    customerSearchApiResponse,
    teamMemberSearchApiResponse,
    productSearchApiResponse,
  ]);

  const isOrdersApiLoading = useMemo(() => {
    return ordersApiResponse?.isLoading || ordersFilterResponse?.isLoading;
  }, [ordersApiResponse, ordersFilterResponse]);

  const isOrderSearchApiLoading = useMemo(() => {
    return orderSearchApiResponse?.isLoading;
  }, [orderSearchApiResponse]);

  const statusFilter = useMemo(() => {
    const status = statusMap[lastPath as string] || [];
    if (status.length !== 0) return status;
    return appliedStatus.length > 0 ? appliedStatus : [];
  }, [appliedStatus, lastPath]);

  const statusFilters = useMemo(() => {
    const filters =
      ordersFilterResponse?.data?.status
        ?.slice()
        .sort((a, b) => b.statusCount - a.statusCount)
        .map(({ status, statusCount }) => ({
          id: status,
          value: `${getOrderStatusText(status)} (${statusCount})`,
          selected: appliedStatus.includes(status),
        })) || [];
    filters.unshift({
      id: '',
      value: 'All',
      selected: appliedStatus.length === 0,
    });
    return filters;
  }, [lastPath, ordersFilterResponse?.data?.status, appliedStatus]);

  const chips: ChipFilterSection[] = useMemo(
    () => [
      {
        items: [
          { id: '', value: getTextFromRange(appliedDateRange), selected: true },
        ],
        onItemPress: () => {},
      },
      {
        items: statusFilters,
        onItemPress: ({ id }: { id: string }) => updateStatusFilter(id),
      },
    ],
    [appliedDateRange, statusFilters]
  );

  const cfaIds = appliedFilters.listFilter?.[ListFilterKey.Cfa] || [];
  const tagIds =
    appliedFilters.listFilter?.[ListFilterKey.OrderTags]?.map(Number) || [];

  const fetchOrders = useCallback(
    ({ pageNo, pageSize }: { pageNo: number; pageSize: number }) => {
      const { parameterId, updateSearchValue } = searchParameter;
      fetchOrdersApi({
        params: { workspaceId: sellerWorkspaceId },
        body: {
          workspaceId: sellerWorkspaceId,
          customerId:
            parameterId === 'customerId' && updateSearchValue
              ? (updateSearchValue as string)
              : '',
          skip: pageNo,
          sortBy: appliedFilters?.sortOptions?.field ?? 'orderPlacedAt',
          sortDirection:
            appliedFilters?.sortOptions?.direction ?? SortDirection.DESCENDING,
          includeInvoice: true,
          startDate: moment(appliedDateRange?.startDate)
            .startOf('day')
            .format(),
          endDate: moment(appliedDateRange?.endDate)
            .add(1, 'days')
            .startOf('day')
            .format(),
          ...(parameterId.length > 0 &&
            parameterId === 'searchKeyword' && {
              sarchKeyword: searchParameter?.updateSearchValue,
            }),
          filterModel: {
            status: statusFilter,
            ...(parameterId.length > 0 &&
            parameterId !== 'customerId' &&
            parameterId !== 'searchKeyword' &&
            updateSearchValue &&
            updateSearchValue?.length > 0
              ? { [parameterId]: searchParameter?.updateSearchValue }
              : {}),
            cfaIds,
            tagIds,
          },
          pageNo,
          pageSize,
        },
      });
    },
    [appliedDateRange, statusFilter]
  );

  const {
    data: ordersData,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
    isEndOfList,
  } = usePaginatedList<OrderDataResponse>({
    fetchDataApiCall: fetchOrders,
    apiResponseData: memoizedOrderData,
    isLoading: ordersApiResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [
      appliedDateRange?.startDate.toString(),
      appliedDateRange?.endDate.toString(),
      statusFilter,
      searchParameter?.updateSearchValue,
      appliedFilters,
    ],
    isError: ordersApiResponse.isError,
    paginationMeta: {
      startRecord: ordersApiResponse?.data?.startRecord || 0,
      endRecord: ordersApiResponse?.data?.endRecord || 0,
      totalCount: ordersApiResponse?.data?.totalRecords || 0,
    },
  });

  const titleMap: Record<string, string> = {
    submitted: 'Orders to Accept',
    draft: 'Active Carts',
    accepted: 'Fulfil Orders',
    orders: 'Orders Dashboard',
  };

  useEffect(() => {
    fetchOrdersFilter({
      workspaceId: sellerWorkspaceId,
      customerId: '',
      startDate: moment(appliedDateRange?.startDate).startOf('day').format(),
      endDate: moment(appliedDateRange?.endDate)
        .add(1, 'days')
        .startOf('day')
        .format(),
    });
  }, [
    JSON.stringify(appliedDateRange?.startDate),
    JSON.stringify(appliedDateRange?.endDate),
    lastPath,
  ]);

  useEffect(() => {
    if (
      searchParameter &&
      !isEmpty(searchParameter.parameterId) &&
      !isEmpty(searchParameter.value)
    ) {
      fetchSearchListApi({
        paramId: searchParameter.parameterId,
        value: searchKey,
        appliedDateRange: appliedDateRange,
      });
    }
  }, [searchKey]);

  useEffect(() => {
    if (searchResult && searchKey?.length > 0) {
      setShowSearchWindow(true);
    }
  }, [searchResult, searchKey]);

  return {
    ordersData,
    pageNo,
    lastItemRef,
    isPageLoading,
    lastPath,
    onOrderItemPress,
    titleMap,
    emptyStateMap,
    statusFilters,
    updateStatusFilter,
    onScroll,
    onSearchCancel,
    updateSearchParameter,
    searchCriterias,
    selectedCriteria,
    setSelectedCriteria,
    fetchSearchListApi,
    searchResult,
    searchParameter,
    showSearchWindow,
    setShowSearchWindow,
    showFilter,
    setShowFilter,
    showSearch,
    setShowSearch,
    searchFilterKey,
    setSearchFilterKey,
    isSearchListApiLoading,
    isOrdersApiLoading,
    isOrderSearchApiLoading,
    isLoading:
      pageNo === 1 &&
      (ordersApiResponse?.isUninitialized || ordersApiResponse?.isLoading),
    filterPage,
    setFilterPage,
    isEndOfList,
    chips,
  };
};
