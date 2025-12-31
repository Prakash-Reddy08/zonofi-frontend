import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  APP_TYPE,
  CustomerData,
  dispatch,
  getAppType,
  getClockInInfo,
  getCustomerInvite,
  getSearchKey,
  getWorkspaceId,
  updateHasDefaultCfas,
  updateHasDefaultDivisions,
  updateNonPeriodicBeatPlanInfo,
  useAppSelector,
  useLazyGetBeatPlanInfoQuery,
  useLazyGetCfaListQuery,
  useLazyGetCustomerFilterQuery,
  useLazyGetCustomerListQuery,
  useLazyGetDivisionsQuery,
  getAppliedFilters,
  getFilterByRoute,
  FilterRoute,
  AppliedFilters,
  FiltersPayload,
  buildTreeValueMap,
  TreeFilterKeys,
  getNonPeriodicBeatPlanInfo,
  useLazyGetRouteScheduleQuery,
  getUserData,
  updatePeriodicBeatPlanInfo,
  BeatPlanTypeEnum,
  getHasDefaultCfas,
  getHasDefaultDivision,
  removeSearchKey,
  updateExtraDetails,
  getPeriodicBeatPlanInfo,
} from '@zonofi/zono-money-store';
import { debounce, isEmpty, isNull, isUndefined } from 'lodash';
import { usePaginatedList } from './use-paginated-list';
import { onClickBackToWhatsapp } from '../helper';
import { useNavigate } from 'react-router-dom';
import { FIELD_OPS_ROUTES } from '../constants';
import { tripModalGroupRef } from '../modals';
import { TripInfoTaskType } from '../types';
import { shallowEqual } from 'react-redux';

const buildCustomerListFilterPayload = (
  appliedFilters: AppliedFilters,
  filters: FiltersPayload
) => {
  const payload: Record<string, string[]> = {};

  // ---------- LIST FILTERS ----------
  const { listFilter } = appliedFilters;

  if (listFilter?.CFAs?.length) {
    payload.cfaIds = listFilter.CFAs;
  }

  if (listFilter?.Divisions?.length) {
    payload.divisionIds = listFilter.Divisions;
  }

  // ---------- TREE FILTERS ----------
  const { treeFilter: appliedTreeFilter } = appliedFilters;
  const { treeFilter: availableTreeFilter } = filters;

  if (appliedTreeFilter && availableTreeFilter) {
    Object.entries(appliedTreeFilter).forEach(([treeKey, selectedIds]) => {
      if (!selectedIds?.length) return;

      const tree = availableTreeFilter[treeKey as TreeFilterKeys];
      if (!tree) return;

      const valueMap = buildTreeValueMap(tree.value);
      const resolvedValues = selectedIds
        .map((id) => valueMap[id])
        .filter(Boolean);
      if (!resolvedValues.length) return;

      switch (treeKey) {
        case TreeFilterKeys.CustomerLifeCycle:
          payload.customerLifeCycleGroups = resolvedValues;
          break;
        case TreeFilterKeys.DynamicSegments:
          payload.dynamicSegments = resolvedValues;
          break;
        case TreeFilterKeys.Routes:
          payload.routes = resolvedValues;
          break;
        case TreeFilterKeys.Segments:
          payload.customer_segment = resolvedValues;
          break;
      }
    });
  }
  return payload;
};

export const useCustomerList = () => {
  const navigate = useNavigate();

  const [showSearch, setShowSearch] = useState(false);
  const [debouncedSearchValue, setDebouncedSearchValue] = useState<string>();

  const appType = useAppSelector(getAppType);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, waConfig } = inviteDetails || {};
  const clockInInfo = useAppSelector(getClockInInfo);
  const nonPeriodicBeatPlanInfo = useAppSelector(getNonPeriodicBeatPlanInfo);
  const periodicBeatPlanInfo = useAppSelector(getPeriodicBeatPlanInfo);
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const appliedFilters = useAppSelector(
    getAppliedFilters(FilterRoute.Customer),
    shallowEqual
  );
  const { filters } = useAppSelector(getFilterByRoute(FilterRoute.Customer));
  const hasDefaultCfas = useAppSelector(getHasDefaultCfas);
  const hasDefaultDivisons = useAppSelector(getHasDefaultDivision);

  const [fetchCFAsList] = useLazyGetCfaListQuery();
  const [fetchDivisionsAPI] = useLazyGetDivisionsQuery();
  const [getBeatPlanInfoApi] = useLazyGetBeatPlanInfoQuery();
  const [getCustomerFiltersApi] = useLazyGetCustomerFilterQuery();
  const [getCustomerListApi, customerListApiResponse] =
    useLazyGetCustomerListQuery();
  const [getFieldOpsRouteListAPI] = useLazyGetRouteScheduleQuery();

  useEffect(() => {
    if (sellerWorkspaceId && appType === APP_TYPE.FIELDS_OPS) {
      Promise.allSettled([
        fetchCFAsList({ workspaceId: sellerWorkspaceId }).unwrap(),
        fetchDivisionsAPI({ workspaceId: sellerWorkspaceId }).unwrap(),
        getBeatPlanInfoApi({ sellerWorkspaceId }).unwrap(),
        getCustomerFiltersApi({ sellerWorkspaceId }),
      ]).then((results) => {
        const [cfasResult, divisionsResult, beatPlanResult] = results;

        if (cfasResult.status === 'fulfilled') {
          dispatch(
            updateHasDefaultCfas(cfasResult.value.cfas.some((c) => c.isDefault))
          );
        }
        if (divisionsResult.status === 'fulfilled') {
          dispatch(
            updateHasDefaultDivisions(
              divisionsResult.value.divisions.some((d) => d.isDefault)
            )
          );
        }
        if (beatPlanResult.status === 'fulfilled') {
          dispatch(updateNonPeriodicBeatPlanInfo(beatPlanResult.value));
        }
      });
    }
  }, [sellerWorkspaceId, appType]);

  useEffect(() => {
    if (
      isUndefined(nonPeriodicBeatPlanInfo) ||
      isNull(nonPeriodicBeatPlanInfo)
    ) {
      getFieldOpsRouteListAPI({
        sellerWorkspaceId: sellerWorkspaceId,
        teamMemberId: teamMemberId ?? '',
        pageNo: 1,
        pageSize: 100,
      })
        .unwrap()
        .then((data) => {
          if (isEmpty(data) || isUndefined(data)) {
            dispatch(updatePeriodicBeatPlanInfo(BeatPlanTypeEnum.Customers));
          } else {
            dispatch(updatePeriodicBeatPlanInfo(BeatPlanTypeEnum.Routes));
          }
        });
    }
  }, [nonPeriodicBeatPlanInfo]);

  const debouncedFunction = useMemo(
    () =>
      debounce((value: string) => {
        setDebouncedSearchValue(value);
      }, 500),
    []
  );

  useEffect(() => {
    debouncedFunction(searchKey);
  }, [searchKey, debouncedFunction]);

  const fetchCustomers = useCallback(
    (params: { pageNo: number; pageSize: number }) => {
      const apiFilters = buildCustomerListFilterPayload(
        appliedFilters,
        filters
      );

      getCustomerListApi({
        workspaceId: sellerWorkspaceId,
        ...(debouncedSearchValue ? { searchKey: debouncedSearchValue } : {}),
        ...apiFilters,
        ...params,
      });
    },
    [debouncedSearchValue, appliedFilters]
  );

  const memoizedCustomerData = useMemo(() => {
    return customerListApiResponse?.data?.customers ?? [];
  }, [customerListApiResponse?.data?.customers]);

  const {
    data: customerData,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
    isEndOfList,
  } = usePaginatedList<CustomerData>({
    fetchDataApiCall: fetchCustomers,
    apiResponseData: memoizedCustomerData,
    isLoading: customerListApiResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [debouncedSearchValue, appliedFilters],
    isError: customerListApiResponse.isError,
    paginationMeta: {
      startRecord: customerListApiResponse?.data?.startRecord || 0,
      endRecord: customerListApiResponse?.data?.endRecord || 0,
      totalCount: customerListApiResponse?.data?.totalCount || 0,
    },
  });

  const onWhatsAppPress = () => {
    onClickBackToWhatsapp({
      whatsappPhoneNo: waConfig?.whatsappPhoneNo,
      workspaceId: seller?.workspaceId,
    });
  };

  const onAddCustomerPress = () => {
    if (clockInInfo && clockInInfo?.tripId) {
      navigate(FIELD_OPS_ROUTES.ADD_CUSTOMER);
    } else {
      tripModalGroupRef?.current?.openTripInfoModal(
        TripInfoTaskType.NOT_CLOCKED_IN
      );
    }
  };

  const onAddRoutePress = () => {
    const beatType = nonPeriodicBeatPlanInfo?.beatType ?? periodicBeatPlanInfo;
    const customer = customerData?.[0];
    if (!customer) return;

    dispatch(
      updateExtraDetails({
        customerId: customer?.id || '',
        customerName: customer?.name || '',
        companyName: customer?.companyName || '',
        mobile: customer?.mobile || customer?.telephone || '',
      })
    );
    dispatch(removeSearchKey());
    setShowSearch(false);
    if (!hasDefaultCfas || !hasDefaultDivisons) {
      navigate(FIELD_OPS_ROUTES.ADD_CFA);
      return;
    }
    navigate(
      beatType === BeatPlanTypeEnum.Routes
        ? FIELD_OPS_ROUTES.ASSIGN_ROUTES
        : FIELD_OPS_ROUTES.ASSIGN_BEAT_PLAN
    );
  };

  return {
    customerData,
    lastItemRef,
    isPageLoading,
    onScroll,
    onWhatsAppPress,
    isloading:
      pageNo === 1 &&
      (customerListApiResponse?.isUninitialized ||
        customerListApiResponse?.isLoading),
    isEndOfList,
    searchKey,
    onAddCustomerPress,
    showSearch,
    setShowSearch,
    onAddRoutePress,
    beatType: nonPeriodicBeatPlanInfo?.beatType ?? periodicBeatPlanInfo,
  };
};
