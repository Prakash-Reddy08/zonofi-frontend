/* eslint-disable @typescript-eslint/no-explicit-any */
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
  addCatalogDownloadItems,
  getAllCustomerProfileSynced,
  updateCustomerProfileDownloadStatus,
  updateAllCustomerProfileSynced,
  getCatalogDownloadStatus,
  getIsSelectedAll,
  updateIsSelectedAll,
  clearSelectedItemIds,
  getSearchKey,
} from '@zonofi/zono-money-store';
import { useLoadAllApiData } from '../../hooks';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FIELD_OPS_ROUTES } from '../../constants';
import { useNotificationToast } from '../../notification';
import { ChipFilterSection, DisplayNotificationObject } from '../../types';
import { useCustomerProfileFetcher } from './use-customer-profile-fetcher';
import { customApiQueue } from '../../helper/request-queue';
import { debounce } from 'lodash';
import { searchComponents } from '@zonofi/seller-hub/components/search/search';

export const useFieldOpsCustomers = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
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

  const { onShowToast, onCloseToast } = useNotificationToast();

  const isSelectedAll = useAppSelector(getIsSelectedAll);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const catalogDownloadStatusMap = useAppSelector(getCatalogDownloadStatus);
  const allCustomerProfilesSynced = useAppSelector(getAllCustomerProfileSynced);
  const searchKey = useAppSelector(getSearchKey);

  const [getFieldOpsCustomerListApi, getFieldOpsCustomerListResponse] =
    useLazyGetBeatPlanCustomerListQuery();

  const [getFieldOpsRouteListAPI, getFieldOpsRouteListAPIResponse] =
    useLazyGetRouteScheduleQuery();

  const { fetchProfileLowPriority, fetchProfileHighPriority } =
    useCustomerProfileFetcher();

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

  const onClickCustomer = (
    customerId: string,
    customerName: string,
    companyName: string,
    mobile?: string
  ) => {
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
        ...(mobile && { mobile: mobile }),
      })
    );
    navigate(
      `${FIELD_OPS_ROUTES.CUSTOMER_PROFILE?.replace(':customerId', customerId)}`
    );
  };

  const displayNotification = useCallback(
    (payload: { title: string; body: string }) => {
      const data = payload as unknown as DisplayNotificationObject;

      onShowToast({
        body: data.body,
        title: data.title,
      });

      setTimeout(() => {
        onCloseToast();
      }, 8000);
    },
    []
  );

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

  const searchProp = {
    search: searchComponents({ searchConfig, setShowSearch }),
  };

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
          setSelectedTab(Number(id));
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
  });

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

  function normalize(str = '') {
    return str.toLowerCase().trim();
  }

  function seqMatch(text: string, pattern: string): boolean {
    text = normalize(text);
    pattern = normalize(pattern);

    let ti = 0;
    let pi = 0;

    while (ti < text.length && pi < pattern.length) {
      if (text[ti] === pattern[pi]) {
        pi++;
      }
      ti++;
    }
    return pi === pattern.length; // all pattern chars found in order
  }

  function matchText(text = '', query = '') {
    const t = normalize(text);
    const q = normalize(query);

    if (!t || !q) return false;

    // Split into words: allow search like "ram kum"
    const parts = q.split(/\s+/);

    console.log('parts : ', parts, t, q);

    // Every part must have its sequence inside the text
    return parts.every((p) => seqMatch(t, p));
  }

  const handleSearchCustomers = useCallback(
    debounce(() => {
      if (!showSearch || !searchKey) return;

      const q = searchKey;

      if (selectedTab === 0) {
        setSearchResults(
          (fieldOpsCustomer || []).filter((c) =>
            matchText(c?.name?.toString() ?? '', q)
          )
        );
      }

      if (selectedTab === 1) {
        console.log('setting route date : ', q);
        setSearchResults(
          (routeData || []).filter((r) =>
            matchText(r?.route?.name?.toString() ?? '', q)
          )
        );
      }
    }, 300),
    [searchKey, showSearch, fieldOpsCustomer, routeData, selectedTab]
  );

  useEffect(() => {
    if (selectedTab === 0 && completed && !allCustomerProfilesSynced) {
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
  ]);

  useEffect(() => {
    if (
      selectedTab === 0 &&
      !isPageLoading &&
      completed &&
      !allCustomerProfilesSynced
    ) {
      let fieldOpsCustomerListForProfileDownload =
        Object.entries(catalogDownloadStatusMap)
          .filter(([_, value]) => {
            return value.profile === false;
          })
          ?.map(([key, _]) => ({
            id: key,
          })) ?? [];

      if (fieldOpsCustomerListForProfileDownload?.length === 0) {
        fieldOpsCustomerListForProfileDownload = fieldOpsCustomer;
      }

      // LOW PRIORITY fetch queue
      const profileCalls = fieldOpsCustomerListForProfileDownload.map(
        (customer) =>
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

      displayNotification({
        title: 'Downloading : Customer Profiles',
        body:
          `Downloading profiles for ${fieldOpsCustomerListForProfileDownload?.length === fieldOpsCustomer?.length ? 'all' : 'remaining'} ` +
          fieldOpsCustomerListForProfileDownload?.length +
          ` customer${fieldOpsCustomerListForProfileDownload?.length === 1 ? '' : 's'}.`,
      });

      profileCalls?.length > 0 &&
        Promise.all(profileCalls)
          .then(() => {
            dispatch(updateAllCustomerProfileSynced(true));

            displayNotification({
              title: 'Download Success',
              body:
                'Successfully downloaded profiles for all ' +
                totalCustomers +
                ' customers.',
            });

            console.log('Fetched Customer Profile Data Successfully');
          })
          .catch((err) => {
            console.error('Error fetching one or more profiles: ', err);
          });
    }
  }, [
    selectedTab,
    fieldOpsCustomer,
    allCustomerProfilesSynced,
    isPageLoading,
    completed,
  ]);

  useEffect(() => {
    if (showSearch) {
      handleSearchCustomers();
    }
  }, [showSearch, searchKey]);

  return {
    showCalender,
    setShowCalender,
    handleSelect,
    applyNewDateRange,
    fieldOpsCustomer:
      showSearch && selectedTab === 0 && searchKey?.length > 0
        ? (searchResults as FieldOpsCustomerListData[])
        : fieldOpsCustomer,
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
    routeData:
      showSearch && selectedTab === 1 && searchKey?.length > 0
        ? (searchResults as RouteScheduleResponse[])
        : routeData,
    isPageLoadingRoute,
    onClickRoute,
    onCartClick,
    displayNotification,
    handleToggleSelectAll,
    handleClearSelection,
    showSearch,
    setShowSearch,
    handleSearchCustomers,
    searchProp,
  };
};
