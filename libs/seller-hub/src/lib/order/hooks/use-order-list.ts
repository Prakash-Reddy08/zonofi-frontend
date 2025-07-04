import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import moment from 'moment';
import {
  useListOrdersMutation,
  OrderDataResponse,
  useAppSelector,
  getSellerWorkspaceId,
  dispatch,
  updateOrderStatus,
  getAppliedDateRange,
  updateAppliedDateRange,
  DateRangeState,
  useOrdersFiltersMutation,
} from '@zonofi/zono-money-store';
import {
  defaultDateRangeValue,
  getOrderStatus,
  isValidDateRangeObject,
} from '../../helper';
import { SELLER_WEBAPP_ROUTES, SortDirection } from '../../constants';
import { usePaginatedList } from '../../hooks';
import { SVGS } from '../../assets';

export function isToday(startDate: string, endDate: string): boolean {
  const start = moment(startDate).startOf('day');
  const end = moment(endDate).startOf('day');
  const today = moment().startOf('day');

  return start.isSame(today) && end.isSame(today);
}

export function isThisWeek(startDate: string, endDate: string): boolean {
  const start = moment(startDate).startOf('day');
  const end = moment(endDate).startOf('day');
  const weekStart = moment().startOf('week'); // or 'isoWeek' if your week starts on Monday
  const weekEnd = moment().endOf('week');

  return start.isSame(weekStart, 'day') && end.isSame(weekEnd, 'day');
}

interface OrderSearchParameter {
  parameterId: string;
  value: string;
}

export const useOrderList = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const startDateParam = searchParams.get('startDate');
  const endDateParam = searchParams.get('endDate');
  const startDate = startDateParam
    ? moment(startDateParam, 'DD-MM-YYYY').startOf('day').format()
    : undefined;
  const endDate = endDateParam
    ? moment(endDateParam, 'DD-MM-YYYY').endOf('day').format()
    : undefined;
  const appliedDateRange = useAppSelector(getAppliedDateRange);
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const lastPath = useMemo(() => pathname.split('/').pop(), [pathname]);
  const [appliedStatus, setAppliedStatus] = useState<string[]>([]);
  const [searchParameter, setSearchParameter] = useState<OrderSearchParameter>({
    parameterId: '',
    value: '',
  });

  const [showCalender, setShowCalender] = useState(false);
  const [dateRangeSelection, setDateRangeSelection] = useState(
    defaultDateRangeValue
  );

  useEffect(() => {
    if (isValidDateRangeObject(appliedDateRange)) {
      setDateRangeSelection(appliedDateRange);
    }
  }, [appliedDateRange]);

  useEffect(() => {
    if (startDate && endDate) {
      dispatch(updateAppliedDateRange({ startDate, endDate }));
    }
  }, [endDate, startDate]);

  const [fetchOrdersApi, ordersApiResponse] = useListOrdersMutation();
  const [fetchOrdersFilter, ordersFilterResponse] = useOrdersFiltersMutation();

  const titleMap: Record<string, string> = {
    submitted: 'Orders to Accept',
    draft: 'Active Carts',
    accepted: 'Fulfil Orders',
    orders:
      startDate && endDate
        ? isToday(startDate, endDate)
          ? 'Today’s Orders'
          : isThisWeek(startDate, endDate)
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
    if (status === '') {
      setAppliedStatus([]);
    } else setAppliedStatus([status]);
  };

  const fetchOrders = (pageParams: { pageNo: number; pageSize: number }) => {
    const { parameterId, value } = searchParameter;
    fetchOrdersApi({
      params: { workspaceId: sellerWorkspaceId },
      body: {
        workspaceId: sellerWorkspaceId,
        customerId: parameterId === 'customerId' ? value : '',
        skip: pageParams.pageNo,
        sortBy: 'orderPlacedAt',
        sortDirection: SortDirection.DESCENDING,
        includeSummary: true,
        includeInvoice: true,
        includeProductInfo: true,
        includeCFA: true,
        includeDivision: true,
        includeStatus: true,
        startDate: moment(appliedDateRange?.startDate).startOf('day').format(),
        endDate: moment(appliedDateRange?.endDate)
          .add(1, 'days')
          .startOf('day')
          .format(),
        filterModel: {
          status: statusFilter,
        },
        ...pageParams,
        ...(parameterId.length > 0 && parameterId !== 'customerId'
          ? { [parameterId]: value }
          : {}),
      },
    });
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
    sellerWorkspaceId,
    appliedDateRange?.startDate,
    appliedDateRange?.endDate,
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
    onScroll,
    resetAll,
    isPageLoading,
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
    setDateRangeSelection({
      startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
      endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
      key: 'selection',
    });
  };

  const applyNewDateRange = () => {
    dispatch(updateAppliedDateRange(dateRangeSelection as DateRangeState));
    setShowCalender(false);
    resetAll();
  };

  const onOrderItemPress = (order: OrderDataResponse) => {
    dispatch(updateOrderStatus(order.status));
    navigate(`${SELLER_WEBAPP_ROUTES.ORDER_DETAILS}/${order.poFile.id}`);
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
    appliedDateRange,
    dateRangeSelection,
    setDateRangeSelection,
    handleSelect,
    applyNewDateRange,
    ordersData,
    pageNo,
    lastItemRef,
    onScroll,
    isPageLoading,
    lastPath,
    onOrderItemPress,
    titleMap,
    emptyStateMap,
    statusFilters,
    updateStatusFilter,
    onSearchCancel,
    updateSearchParameter,
  };
};
