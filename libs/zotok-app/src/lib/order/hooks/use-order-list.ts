import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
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
} from '@zonofi/zono-money-store';
import { defaultDateRangeValue, isValidDateRangeObject } from '../../helper';
import { SELLER_WEBAPP_ROUTES, SortDirection } from '../../constants';
import { usePaginatedList } from '../../hooks';
import { SVGS } from '../../assets';

export const useOrderList = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const appliedDateRange = useAppSelector(getAppliedDateRange);
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const lastPath = useMemo(() => pathname.split('/').pop(), [pathname]);

  const [showCalender, setShowCalender] = useState(false);
  const [dateRangeSelection, setDateRangeSelection] = useState(
    defaultDateRangeValue
  );

  useEffect(() => {
    if (isValidDateRangeObject(appliedDateRange)) {
      setDateRangeSelection(appliedDateRange);
    }
  }, [appliedDateRange]);

  const [fetchOrdersApi, ordersApiResponse] = useListOrdersMutation();

  const titleMap: Record<string, string> = {
    submitted: 'Orders to Accept',
    draft: 'Active Carts',
    accepted: 'Fulfil Orders',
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
  };

  const fetchOrders = (pageParams: { pageNo: number; pageSize: number }) => {
    const statusMap: Record<string, string[]> = {
      submitted: ['SubmittedByCustomer'],
      draft: ['AddingItems'],
      accepted: ['Approved'],
    };

    fetchOrdersApi({
      params: { workspaceId: sellerWorkspaceId },
      body: {
        workspaceId: sellerWorkspaceId,
        customerId: '',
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
          status: statusMap[lastPath as string],
        },
        ...pageParams,
      },
    });
  };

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
    dispatch(updateOrderStatus(lastPath as string));
    navigate(`${SELLER_WEBAPP_ROUTES.ORDER_DETAILS}/${order.poFile.id}`);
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
  };
};
