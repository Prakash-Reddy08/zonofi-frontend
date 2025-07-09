import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import moment from 'moment';
import {
  useListOrdersMutation,
  OrderDataResponse,
  useAppSelector,
  getSellerWorkspaceId,
  dispatch,
  updateOrderStatus,
  useOrdersFiltersMutation,
  DateRangeState,
  OrderSearchParameter,
  useLazyGetCustomerListSearchQuery,
  useLazyGetTeamSearchQuery,
  useGetProductsMutation,
  updateSearchKey,
  getSearchKey,
} from '@zonofi/zono-money-store';
import { getOrderStatus, isThisWeek, isToday } from '../../helper';
import { SELLER_WEBAPP_ROUTES, SortDirection } from '../../constants';
import { usePaginatedList, useUrlDateRange } from '../../hooks';
import { SVGS } from '../../assets';
import { searchCriterias } from '../constants';
import { useSearchListApi } from '../../hooks';
import { isEmpty } from 'lodash';

export const useOrderList = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);

  const [getCustomerSearchApi, customerSearchApiResponse] =
    useLazyGetCustomerListSearchQuery();
  const [fetchOrdersApi, ordersApiResponse] = useListOrdersMutation();
  const [fetchOrderSearchApi, orderSearchApiResponse] = useListOrdersMutation();
  const [fetchOrdersFilter, ordersFilterResponse] = useOrdersFiltersMutation();
  const [getTeamMemberSearchApi, teamMemberSearchApiResponse] =
    useLazyGetTeamSearchQuery();
  const [fetchProductSearchApi, productSearchApiResponse] =
    useGetProductsMutation();

  const { dateRangeSelection: appliedDateRange, updateRange } =
    useUrlDateRange();

  const [searchFilterKey, setSearchFilterKey] = useState('');
  const [showFilter, setShowFilter] = useState(false);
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
  const [dateRangeSelection, setDateRangeSelection] =
    useState<DateRangeState | null>(null);
  const [showCalender, setShowCalender] = useState(false);

  const lastPath = useMemo(() => pathname.split('/').pop(), [pathname]);

  const statusMap: Record<string, string[]> = {
    submitted: ['SubmittedByCustomer'],
    draft: ['AddingItems'],
    accepted: ['Approved'],
    orders: [],
  };

  const { fetchSearchListApi } = useSearchListApi(
    fetchOrderSearchApi,
    getCustomerSearchApi,
    getTeamMemberSearchApi,
    fetchProductSearchApi
  );

  const updateStatusFilter = (status: string) => {
    setAppliedStatus(status ? [status] : []);
  };

  const handleSelect = (ranges: any) => {
    console.log('ranges', ranges);
    const newRange: DateRangeState = {
      key: 'selection',
      startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
      endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
    };
    setDateRangeSelection(newRange);
  };

  const applyNewDateRange = (dateRange?: DateRangeState) => {
    updateRange(dateRange ?? (dateRangeSelection as DateRangeState));
    setShowCalender(false);
    resetAll();
  };

  const onOrderItemPress = (order: OrderDataResponse) => {
    dispatch(updateOrderStatus(order.status));
    navigate(
      `${SELLER_WEBAPP_ROUTES.ORDER_DETAILS}/${order.poFile.id}?orderId=${order?.id}`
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
    console.log('received update call for: ', {
      parameterId,
      value,
      updateSearchValue,
    });
    setSearchParameter({ parameterId, value, updateSearchValue });
    dispatch(updateSearchKey(value));
  };

  const memoizedOrderData = useMemo(() => {
    return ordersApiResponse?.data?.order ?? [];
  }, [ordersApiResponse?.data?.order]);

  const searchResult = useMemo(() => {
    if (!searchParameter?.parameterId) {
      console.log('returning empty array : ', searchParameter);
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
    const status = statusMap[lastPath as string];
    if (status.length !== 0) return status;
    return appliedStatus.length > 0 ? appliedStatus : [];
  }, [appliedStatus, lastPath]);

  const statusFilters = useMemo(() => {
    const status = statusMap[lastPath as string] || [];
    if (status.length !== 0) {
      return [];
    } else {
      const filters =
        ordersFilterResponse?.data?.status?.map(({ status, statusCount }) => ({
          id: status,
          value: `${getOrderStatus(status)} (${statusCount})`,
          selected: appliedStatus.includes(status),
        })) || [];
      filters.unshift({
        id: '',
        value: 'All',
        selected: appliedStatus.length === 0,
      });

      return filters;
    }
  }, [lastPath, ordersFilterResponse?.data?.status, appliedStatus]);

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
          sortBy: 'orderPlacedAt',
          sortDirection: SortDirection.DESCENDING,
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
    resetAll,
    isPageLoading,
    onScroll,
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
    ],
    isError: ordersApiResponse.isError,
  });

  const titleMap: Record<string, string> = {
    submitted: `${ordersData?.length} Orders to Accept`,
    draft: 'Active Carts',
    accepted: 'Fulfil Orders',
    orders:
      appliedDateRange?.startDate && appliedDateRange?.endDate
        ? isToday(
            moment(appliedDateRange.startDate).format('YYYY-MM-DD'),
            moment(appliedDateRange.endDate).format('YYYY-MM-DD')
          )
          ? 'Today’s Orders'
          : isThisWeek(
              moment(appliedDateRange.startDate).format('YYYY-MM-DD'),
              moment(appliedDateRange.endDate).format('YYYY-MM-DD')
            )
          ? 'This Week’s Orders'
          : 'Search Orders'
        : 'Orders',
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
  ]);

  useEffect(() => {
    if (
      searchParameter &&
      !isEmpty(searchParameter.parameterId) &&
      !isEmpty(searchParameter.value)
    ) {
      console.log(
        'calling search api for : ',
        searchParameter.parameterId,
        searchKey
      );
      fetchSearchListApi({
        paramId: searchParameter.parameterId,
        value: searchKey,
        appliedDateRange: appliedDateRange,
      });
    }
  }, [searchKey]);

  useEffect(() => {
    if (searchResult && searchKey?.length > 0) {
      console.log('searchResult', searchResult);
      setShowSearchWindow(true);
    }
  }, [searchResult, searchKey]);

  return {
    showCalender,
    setShowCalender,
    dateRangeSelection: dateRangeSelection ?? appliedDateRange,
    setDateRangeSelection,
    handleSelect,
    applyNewDateRange,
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
  };
};
