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
} from '@zonofi/zono-money-store';
import { debounce } from 'lodash';
import { usePaginatedList } from './use-paginated-list';
import { onClickBackToWhatsapp } from '../helper';
import { useNavigate } from 'react-router-dom';
import { FIELD_OPS_ROUTES } from '../constants';
import { tripModalGroupRef } from '../modals';
import { TripInfoTaskType } from '../types';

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

  const [getBeatPlanInfoApi, beatPlanInfoResponse] =
    useLazyGetBeatPlanInfoQuery();
  const [fetchCFAsList] = useLazyGetCfaListQuery();
  const [fetchDivisionsAPI] = useLazyGetDivisionsQuery();
  const [getCustomerListApi, customerListApiResponse] =
    useLazyGetCustomerListQuery();
  const [getCustomerFiltersApi] = useLazyGetCustomerFilterQuery();

  useEffect(() => {
    if (beatPlanInfoResponse.isSuccess && beatPlanInfoResponse.data?.id) {
      dispatch(updateNonPeriodicBeatPlanInfo(beatPlanInfoResponse.data));
    }
  }, [beatPlanInfoResponse]);

  useEffect(() => {
    if (sellerWorkspaceId && appType === APP_TYPE.FIELDS_OPS) {
      Promise.all([
        fetchCFAsList({ workspaceId: sellerWorkspaceId }).unwrap(),
        fetchDivisionsAPI({ workspaceId: sellerWorkspaceId }).unwrap(),
        getCustomerFiltersApi({ sellerWorkspaceId }),
        getBeatPlanInfoApi({ sellerWorkspaceId }),
      ]).then(([cfasData, divisionsData]) => {
        dispatch(updateHasDefaultCfas(cfasData.cfas.some((c) => c.isDefault)));
        dispatch(
          updateHasDefaultDivisions(
            divisionsData.divisions.some((d) => d.isDefault)
          )
        );
      });
    }
  }, [sellerWorkspaceId, appType]);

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
      getCustomerListApi({
        workspaceId: sellerWorkspaceId,
        ...(debouncedSearchValue ? { searchKey: debouncedSearchValue } : {}),
        ...params,
      });
    },
    [debouncedSearchValue]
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
    dependencies: [debouncedSearchValue],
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
  };
};
