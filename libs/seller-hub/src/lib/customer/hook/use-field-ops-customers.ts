import { useState, useCallback, useMemo, useEffect } from 'react';
import moment from 'moment';
import {
  FieldOpsCustomerListData,
  useLazyGetBeatPlanCustomerListQuery,
  DateRangeState,
  getWorkspaceId,
  useAppSelector,
  getUserData,
  dispatch,
  updateSelectedItemIds,
  useLazyGetRouteScheduleQuery,
  RouteScheduleResponse,
  Route,
  updateExtraDetails,
} from '@zonofi/zono-money-store';
import { usePaginatedList, useUrlDateRange } from '../../hooks';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FIELD_OPS_ROUTES } from '../../constants';

export const useFieldOpsCustomers = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramTab = Number(searchParams?.get('tab'));
  const [showCalender, setShowCalender] = useState(false);
  const [showCheckboxes, setShowCheckboxes] = useState(false);
  const [selectedTab, setSelectedTab] = useState<number>(paramTab || 0);
  const [dateRangeSelection, setDateRangeSelection] =
    useState<DateRangeState | null>(null);

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();

  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const teamMemberId = useAppSelector(getUserData).inviteId;

  const [getFieldOpsCustomerListApi, getFieldOpsCustomerListResponse] =
    useLazyGetBeatPlanCustomerListQuery();

  const [getFieldOpsRouteListAPI, getFieldOpsRouteListAPIResponse] =
    useLazyGetRouteScheduleQuery();

  const fetchFieldOpsCustomerList = useCallback(
    (params: { pageNo: number; pageSize: number; refresh?: boolean }) => {
      getFieldOpsCustomerListApi({
        sellerWorkspaceId: sellerWorkspaceId,
        teamMemberId: teamMemberId || '',
        pageNo: params.refresh ? 1 : params.pageNo,
        pageSize: params.pageSize,
      });
    },
    [appliedDateRange]
  );

  const fetchFieldOpsRouteList = useCallback(
    (params: { pageNo: number; pageSize: number; refresh?: boolean }) => {
      getFieldOpsRouteListAPI({
        sellerWorkspaceId: sellerWorkspaceId,
        teamMemberId: teamMemberId || '',
        pageNo: params.refresh ? 1 : params.pageNo,
        pageSize: params.pageSize,
      });
    },
    [appliedDateRange]
  );

  const memoizedCustomersList = useMemo(
    () => getFieldOpsCustomerListResponse?.data?.data ?? [],
    [getFieldOpsCustomerListResponse?.data?.data]
  );

  const memoizedRouteList = useMemo(
    () => getFieldOpsRouteListAPIResponse?.data ?? [],
    [getFieldOpsRouteListAPIResponse?.data]
  );

  const tabs: { id: number; name: string }[] = useMemo(
    () => [
      {
        id: 0,
        name: 'All Customers',
      },
      {
        id: 1,
        name: 'Sort By Route',
      },
    ],
    []
  );

  const {
    data: fieldOpsCustomer,
    lastItemRef,
    resetAll,
    pageNo,
    onScroll,
    isPageLoading,
    isEndOfList,
  } = usePaginatedList<FieldOpsCustomerListData>({
    fetchDataApiCall: fetchFieldOpsCustomerList,
    apiResponseData: memoizedCustomersList,
    isLoading: getFieldOpsCustomerListResponse.isLoading,
    isError: getFieldOpsCustomerListResponse.isError,
    uniqueKey: 'id',
    dependencies: [
      appliedDateRange?.startDate.toString(),
      appliedDateRange?.endDate.toString(),
      selectedTab,
    ],
    paginationMeta: {
      startRecord:
        getFieldOpsCustomerListResponse?.data?.pagination?.startIndex || 0,
      endRecord:
        getFieldOpsCustomerListResponse?.data?.pagination?.endIndex || 0,
      totalCount:
        getFieldOpsCustomerListResponse?.data?.pagination?.totalItems || 0,
    },
  });

  const {
    data: routeData,
    lastItemRef: lastItemRefRoute,
    resetAll: resetAllRoute,
    pageNo: pageNoRoute,
    onScroll: onScrollRoute,
    isPageLoading: isPageLoadingRoute,
    isEndOfList: isEndOfListRoute,
  } = usePaginatedList<RouteScheduleResponse>({
    fetchDataApiCall: fetchFieldOpsRouteList,
    apiResponseData: memoizedRouteList,
    isLoading: getFieldOpsRouteListAPIResponse.isLoading,
    isError: getFieldOpsRouteListAPIResponse.isError,
    uniqueKey: 'id',
    dependencies: [
      appliedDateRange?.startDate.toString(),
      appliedDateRange?.endDate.toString(),
      selectedTab,
    ],
    paginationMeta: {
      startRecord: 0,
      endRecord: 0,
      totalCount: 0,
    },
  });

  const handleSelect = (ranges: any) => {
    const newRange: DateRangeState = {
      key: 'selection',
      startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
      endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
    };
    setDateRangeSelection(newRange);
  };

  const applyNewDateRange = () => {
    if (dateRangeSelection) {
      updateRange(dateRangeSelection);
      setShowCalender(false);
      resetAll();
    }
  };

  const onClickCustomer = (
    customerId: string,
    customerName: string,
    companyName: string,
    mobile?: string
  ) => {
    dispatch(
      updateExtraDetails({
        customerId: customerId,
        customerName: customerName,
        companyName: companyName,
        ...(mobile && { mobile: mobile }),
      })
    );
    navigate(
      `${FIELD_OPS_ROUTES.CUSTOMER_PROFILE?.replace(':customerId', customerId)}`
    );
  };

  const onCartClick = () => {
    navigate(FIELD_OPS_ROUTES.OFFLINE_CART_LIST);
  };

  const onClickRoute = (route: Route) => {
    navigate(
      `${FIELD_OPS_ROUTES.ROUTE_DETAILS?.replace(':routeId', route?.id)}`
    );
  };

  const onSelectItem = (id: string) => {
    dispatch(updateSelectedItemIds(id));
  };

  const isEmptyData = useMemo(() => {
    if (selectedTab === 0) {
      return fieldOpsCustomer?.length === 0;
    }
    return routeData?.length === 0;
  }, [routeData, fieldOpsCustomer]);

  useEffect(() => {
    setSearchParams({ tab: `${selectedTab}` });
  }, [selectedTab]);

  return {
    showCalender,
    setShowCalender,
    dateRangeSelection: dateRangeSelection ?? appliedDateRange,
    handleSelect,
    applyNewDateRange,
    fieldOpsCustomer,
    lastItemRef,
    isPageLoading,
    fetchFieldOpsCustomerList,
    setDateRangeSelection,
    pageNo,
    onScroll,
    isLoading:
      pageNo === 1 &&
      (getFieldOpsCustomerListResponse.isUninitialized ||
        getFieldOpsCustomerListResponse.isLoading),
    isEndOfList,
    selectedTab,
    setSelectedTab,
    showCheckboxes,
    setShowCheckboxes,
    tabs,
    onClickCustomer,
    onSelectItem,
    routeData,
    isEmptyData,
    lastItemRefRoute,
    resetAllRoute,
    pageNoRoute,
    onScrollRoute,
    isPageLoadingRoute,
    isEndOfListRoute,
    onClickRoute,
    onCartClick,
  };
};
