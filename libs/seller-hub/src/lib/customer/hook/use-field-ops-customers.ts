/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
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
  addCatalogDownloadItems,
  updateCustomerProfileDownloadStatus,
  updateAllCustomerProfileSynced,
  getCatalogDownloadStatus,
  getIsSelectedAll,
  updateIsSelectedAll,
  clearSelectedItemIds,
  getSearchKey,
  getAvailableCustomersCount,
  updateBeatPlanScheduleIds,
  updateCurrentCustomer,
  removeSearchKey,
  getCustomerProfileSyncStatusForCustomer,
} from '@zonofi/zono-money-store';
import { useLoadAllApiData } from '../../hooks';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FIELD_OPS_ROUTES } from '../../constants';
import { NotificationData, useNotificationToast } from '../../notification';
import { ChipFilterSection } from '../../types';
import { useCustomerProfileFetcher } from './use-customer-profile-fetcher';
import { customApiQueue } from '../../queue/request';
import { searchComponents } from '../../components/search/search';

export const useFieldOpsCustomers = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramTab = Number(searchParams?.get('tab'));

  const [showCalender, setShowCalender] = useState<boolean>(false);
  const [showCheckboxes, setShowCheckboxes] = useState<boolean>(false);
  const [selectedTab, setSelectedTab] = useState<number>(paramTab || 0);
  const [showSearch, setShowSearch] = useState<boolean>(false);
  const [dateRangeSelection, setDateRangeSelection] =
    useState<DateRangeState | null>(null);
  const [searchResults, setSearchResults] = useState<
    FieldOpsCustomerListData[] | RouteScheduleResponse[]
  >([]);

  const bulkProfileSyncStartedRef = useRef<boolean>(false);

  const { onShowToast, onCloseToast } = useNotificationToast();

  const isSelectedAll = useAppSelector(getIsSelectedAll);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const catalogDownloadStatusMap = useAppSelector(getCatalogDownloadStatus);
  const availableCustomersCount = useAppSelector(getAvailableCustomersCount);
  const customerProfileSyncStatus = useAppSelector(
    getCustomerProfileSyncStatusForCustomer
  );
  const searchKey = useAppSelector(getSearchKey);

  const [getFieldOpsCustomerListApi, getFieldOpsCustomerListResponse] =
    useLazyGetBeatPlanCustomerListQuery();

  const [getFieldOpsRouteListAPI, getFieldOpsRouteListAPIResponse] =
    useLazyGetRouteScheduleQuery();

  const { fetchProfileLowPriority, fetchProfileHighPriority } =
    useCustomerProfileFetcher();

  const onActivityClick = () => {
    navigate(FIELD_OPS_ROUTES.SYNC);
  };

  const onClickRoute = (route: Route, beatPlanId?: string) => {
    dispatch(
      updateExtraDetails({
        routeName: route.name,
        routeId: route.id,
      })
    );
    navigate(
      `${FIELD_OPS_ROUTES.ROUTE_DETAILS?.replace(':routeId', route?.id)}?tab=${1}&beatPlanId=${beatPlanId ?? ''}`
    );
  };

  const onSelectItem = (id: string) => {
    dispatch(updateSelectedItemIds(id));
  };

  const handleSelect = (ranges: any) => {
    const newRange: DateRangeState = {
      key: 'selection',
      startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
      endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
    };
    setDateRangeSelection(newRange);
  };

  const applyNewDateRange = useCallback(() => {
    if (dateRangeSelection) {
      setShowCalender(false);
      selectedTab === 0 ? resetAll() : resetAllRoute();
    }
  }, [selectedTab, dateRangeSelection]);

  const onClickCustomer = ({
    id: customerId,
    name: customerName,
    companyName,
    phone,
    beatPlanScheduleCustomerId,
    beatPlanScheduleRouteId,
  }: FieldOpsCustomerListData) => {
    customApiQueue.cancelTaskById(customerId);
    fetchProfileHighPriority(customerId)
      .then(() => {
        dispatch(
          updateCustomerProfileDownloadStatus({
            customerId: customerId,
            status: true,
          })
        );
      })
      .catch((err) => {
        console.error(
          'Error fetching customer profile (bulk sync): ' + customerId,
          err
        );
      });
    dispatch(
      updateExtraDetails({
        customerId: customerId,
        customerName: customerName,
        companyName: companyName,
        ...(phone && { mobile: phone }),
      })
    );
    dispatch(
      updateBeatPlanScheduleIds({
        beatPlanScheduleCustomerId,
        beatPlanScheduleRouteId,
      })
    );
    navigate(
      `${FIELD_OPS_ROUTES.CUSTOMER_PROFILE?.replace(':customerId', customerId)}`
    );
    dispatch(
      updateCurrentCustomer({
        customerId,
        customerName: companyName ?? customerName,
        phone,
      })
    );
  };

  const displayNotification = useCallback((data: NotificationData) => {
    onShowToast({
      body: data.body,
      title: data.title,
      type: 'download',
    });

    setTimeout(() => {
      onCloseToast();
    }, 8000);
  }, []);

  const fetchFieldOpsCustomerList = useCallback(
    (params: { pageNo: number; maxPageSize: number; refresh?: boolean }) => {
      getFieldOpsCustomerListApi({
        sellerWorkspaceId: sellerWorkspaceId,
        teamMemberId: teamMemberId || '',
        pageNo: params.refresh ? 1 : params.pageNo,
        pageSize: params.maxPageSize,
      });
    },
    []
  );

  const fetchFieldOpsRouteList = useCallback(
    (params: { pageNo: number; maxPageSize: number; refresh?: boolean }) => {
      getFieldOpsRouteListAPI({
        sellerWorkspaceId: sellerWorkspaceId,
        teamMemberId: teamMemberId || '',
        pageNo: params.refresh ? 1 : params.pageNo,
        pageSize: params.maxPageSize,
      });
    },
    []
  );

  const totalCustomers = useMemo(
    () => getFieldOpsCustomerListResponse?.data?.pagination?.totalItems,
    [getFieldOpsCustomerListResponse?.data?.pagination?.totalItems]
  );

  const memoizedCustomersList = useMemo(
    () => getFieldOpsCustomerListResponse?.data?.data ?? [],
    [getFieldOpsCustomerListResponse?.data?.data]
  );

  const searchConfig = useMemo(
    () => ({
      enabled: showSearch,
      onSearchAction: () => {
        setShowSearch(false);
      },
    }),
    [showSearch]
  );

  const memoizedRouteList = useMemo(
    () => getFieldOpsRouteListAPIResponse?.data ?? [],
    [getFieldOpsRouteListAPIResponse?.data]
  );

  const tabs: ChipFilterSection[] = useMemo(
    () => [
      {
        items: [
          {
            id: '0',
            value: 'All Customers',
            selected: selectedTab === 0,
          },
          {
            id: '1',
            value: 'Sort By Route',
            selected: selectedTab === 1,
          },
        ],
        onItemPress: ({ id }: { id: string }) => {
          if (selectedTab !== Number(id)) {
            dispatch(removeSearchKey());
            setShowSearch(false);
          }
          setSelectedTab(Number(id));
          setSearchParams(`?tab=${id}`);
        },
      },
    ],
    [selectedTab]
  );

  const {
    data: fieldOpsCustomer,
    isPageLoading,
    completed,
    resetAll,
  } = useLoadAllApiData<FieldOpsCustomerListData>({
    fetchDataApiCall: fetchFieldOpsCustomerList,
    apiResponseData: getFieldOpsCustomerListResponse?.data?.data ?? [],
    isLoading: getFieldOpsCustomerListResponse.isLoading,
    isError: getFieldOpsCustomerListResponse.isError,
    uniqueKey: 'id',
    maxPageSize: 100,
    dependencies: [selectedTab],
    paginationMeta: {
      startRecord:
        getFieldOpsCustomerListResponse?.data?.pagination?.startIndex || 0,
      endRecord:
        getFieldOpsCustomerListResponse?.data?.pagination?.endIndex || 0,
      totalCount:
        getFieldOpsCustomerListResponse?.data?.pagination?.totalItems || 0,
    },
    searchText: searchKey,
    searchPaths: ['name'],
  });

  const searchProp = {
    search: searchComponents({ searchConfig, setShowSearch, resetAll }),
  };

  const {
    data: routeData,
    isPageLoading: isPageLoadingRoute,
    resetAll: resetAllRoute,
  } = useLoadAllApiData<RouteScheduleResponse>({
    fetchDataApiCall: fetchFieldOpsRouteList,
    apiResponseData: getFieldOpsRouteListAPIResponse?.data ?? [],
    isLoading: getFieldOpsRouteListAPIResponse.isLoading,
    isError: getFieldOpsRouteListAPIResponse.isError,
    uniqueKey: 'id',
    maxPageSize: 100,
    dependencies: [selectedTab],
    paginationMeta: undefined,
    searchText: searchKey,
    searchPaths: ['route.name'],
  });

  // const customerIds = useMemo(
  //   () => fieldOpsCustomer.map((c) => c.id),
  //   [fieldOpsCustomer]
  // );

  const handleToggleSelectAll = useCallback(() => {
    const next = !isSelectedAll;
    dispatch(updateIsSelectedAll(next));
    if (next) {
      if (selectedTab === 0 && completed && fieldOpsCustomer?.length > 0) {
        const allCustomerIds =
          fieldOpsCustomer?.map((customer) => customer?.id) ?? [];
        dispatch(updateSelectedItemIds(allCustomerIds));
      }
      if (selectedTab === 1 && routeData && routeData?.length > 0) {
        dispatch(
          updateSelectedItemIds(routeData?.map((route) => route?.routeId))
        );
      }
    } else {
      dispatch(clearSelectedItemIds());
    }
  }, [fieldOpsCustomer, selectedTab, completed, routeData, isSelectedAll]);

  const handleClearSelection = () => {
    dispatch(clearSelectedItemIds());
    setShowCheckboxes(false);
  };

  const customerCountMismatching = useMemo(() => {
    if (
      getFieldOpsCustomerListResponse &&
      fieldOpsCustomer &&
      fieldOpsCustomer?.length <
        (getFieldOpsCustomerListResponse?.data?.pagination?.totalItems ?? 0)
    ) {
      return true;
    }
    return false;
  }, [getFieldOpsCustomerListResponse, fieldOpsCustomer]);

  const allCustomerProfilesSynced = useMemo(() => {
    if (fieldOpsCustomer && fieldOpsCustomer.length > 0) {
      return fieldOpsCustomer.every((customer) =>
        customerProfileSyncStatus(customer.id)
      );
    }
    return false;
  }, [fieldOpsCustomer, customerProfileSyncStatus]);

  useEffect(() => {
    if (
      selectedTab === 0 &&
      completed &&
      (!allCustomerProfilesSynced ||
        (allCustomerProfilesSynced &&
          fieldOpsCustomer?.length > availableCustomersCount))
    ) {
      dispatch(
        addCatalogDownloadItems(
          fieldOpsCustomer?.map((customer) => customer?.id) || []
        )
      );
    }
  }, [
    selectedTab,
    completed,
    allCustomerProfilesSynced,
    fieldOpsCustomer,
    isSelectedAll,
    availableCustomersCount,
  ]);

  useEffect(() => {
    if (
      selectedTab !== 0 ||
      isPageLoading ||
      !completed ||
      bulkProfileSyncStartedRef.current
    ) {
      return;
    }

    if (
      Object.keys(catalogDownloadStatusMap).length !==
        fieldOpsCustomer?.length ||
      (allCustomerProfilesSynced && !customerCountMismatching)
    ) {
      return;
    }

    bulkProfileSyncStartedRef.current = true;

    let customersToSync =
      Object.entries(catalogDownloadStatusMap)
        .filter(([_, value]) => value.profile === false)
        .map(([id]) => ({ id })) ?? [];

    if (customersToSync.length === 0) {
      customersToSync = fieldOpsCustomer;
    }

    displayNotification({
      title: 'Downloading : Customer Profiles',
      body: `Downloading profiles for ${
        customersToSync.length === fieldOpsCustomer.length
          ? `all ${fieldOpsCustomer.length} customers`
          : `remaining ${customersToSync.length} customer${
              customersToSync.length > 1 ? 's' : ''
            }`
      }.`,
    });

    const profileCalls = customersToSync.map((customer) =>
      fetchProfileLowPriority(customer.id)
        .then(() => {
          dispatch(
            updateCustomerProfileDownloadStatus({
              customerId: customer.id,
              status: true,
            })
          );
        })
        .catch((err) => {
          console.error(
            'Error fetching customer profile (bulk sync): ' + customer.id,
            err
          );
        })
    );

    Promise.all(profileCalls)
      .then(() => {
        dispatch(updateAllCustomerProfileSynced(true));

        displayNotification({
          title: 'Download Success',
          body:
            'Successfully downloaded profiles for all ' +
            profileCalls.length +
            ' customers.',
          route: FIELD_OPS_ROUTES.CUSTOMER_LIST,
        });
      })
      .catch((err) => {
        console.error('Error fetching one or more profiles: ', err);
      });
  }, [
    selectedTab,
    completed,
    isPageLoading,
    catalogDownloadStatusMap,
    fieldOpsCustomer,
    allCustomerProfilesSynced,
    customerCountMismatching,
  ]);

  useEffect(() => {
    bulkProfileSyncStartedRef.current = false;
  }, [selectedTab]);

  return {
    showCalender,
    setShowCalender,
    handleSelect,
    applyNewDateRange,
    fieldOpsCustomer,
    isPageLoading,
    fetchFieldOpsCustomerList,
    setDateRangeSelection,
    isLoading:
      selectedTab === 0
        ? getFieldOpsCustomerListResponse.isUninitialized ||
          getFieldOpsCustomerListResponse.isLoading
        : getFieldOpsRouteListAPIResponse?.isUninitialized ||
          getFieldOpsRouteListAPIResponse?.isLoading,
    selectedTab,
    setSelectedTab,
    showCheckboxes,
    setShowCheckboxes,
    tabs,
    onClickCustomer,
    onSelectItem,
    routeData,
    isPageLoadingRoute,
    onClickRoute,
    onActivityClick,
    displayNotification,
    handleToggleSelectAll,
    handleClearSelection,
    showSearch,
    setShowSearch,
    searchProp,
  };
};
