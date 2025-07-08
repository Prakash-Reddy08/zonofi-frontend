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
} from '@zonofi/zono-money-store';
import { getOrderStatus, isThisWeek, isToday } from '../../helper';
import { SELLER_WEBAPP_ROUTES, SortDirection } from '../../constants';
import { usePaginatedList, useUrlDateRange } from '../../hooks';
import { SVGS } from '../../assets';

interface OrderSearchParameter {
  parameterId: string;
  value: string;
}

export const useOrderList = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const lastPath = useMemo(() => pathname.split('/').pop(), [pathname]);
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);

  const { dateRangeSelection: appliedDateRange, updateRange } =
    useUrlDateRange();

  const [appliedStatus, setAppliedStatus] = useState<string[]>([]);
  const [searchParameter, setSearchParameter] = useState<OrderSearchParameter>({
    parameterId: '',
    value: '',
  });

  const [showCalender, setShowCalender] = useState(false);
  const [dateRangeSelection, setDateRangeSelection] =
    useState<DateRangeState | null>(null);

  const [fetchOrdersApi, ordersApiResponse] = useListOrdersMutation();
  const [fetchOrdersFilter, ordersFilterResponse] = useOrdersFiltersMutation();

  const statusMap: Record<string, string[]> = {
    submitted: ['SubmittedByCustomer'],
    draft: ['AddingItems'],
    accepted: ['Approved'],
    orders: [],
  };

  const statusFilter = useMemo(() => {
    const status = statusMap[lastPath as string];
    if (status.length !== 0) return status;
    return appliedStatus.length > 0 ? appliedStatus : [];
  }, [appliedStatus, lastPath]);

  const updateStatusFilter = (status: string) => {
    setAppliedStatus(status ? [status] : []);
  };

  const fetchOrders = useCallback(
    ({ pageNo, pageSize }: { pageNo: number; pageSize: number }) => {
      const { parameterId, value } = searchParameter;
      fetchOrdersApi({
        params: { workspaceId: sellerWorkspaceId },
        body: {
          workspaceId: sellerWorkspaceId,
          customerId: parameterId === 'customerId' ? value : '',
          skip: pageNo,
          sortBy: 'orderPlacedAt',
          sortDirection: SortDirection.DESCENDING,
          includeSummary: true,
          includeInvoice: true,
          includeProductInfo: true,
          includeCFA: true,
          includeDivision: true,
          includeStatus: true,
          startDate: moment(appliedDateRange?.startDate)
            .startOf('day')
            .format(),
          endDate: moment(appliedDateRange?.endDate)
            .add(1, 'days')
            .startOf('day')
            .format(),
          filterModel: {
            status: statusFilter,
          },
          pageNo,
          pageSize,
          ...(parameterId.length > 0 && parameterId !== 'customerId'
            ? { [parameterId]: value }
            : {}),
        },
      });
    },
    [appliedDateRange, statusFilter]
  );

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

  const statusFilters = useMemo(() => {
    const status = statusMap[lastPath as string] || [];
    if (status.length !== 0) {
      return [];
    } else {
      const filters =
        ordersFilterResponse?.data?.status?.map(({ status }) => ({
          id: status,
          value: getOrderStatus(status),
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

  const memoizedOrderData = useMemo(() => {
    return ordersApiResponse?.data?.order ?? [];
  }, [ordersApiResponse?.data?.order]);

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
    ],
    isError: ordersApiResponse.isError,
  });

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

  const updateSearchParameter = (parameterId: string, value: string) => {
    setSearchParameter({ parameterId, value });
  };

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
  };
};
