import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  APP_TYPE,
  dispatch,
  FilterRoute,
  getAppliedFilters,
  getAppState,
  getSearchKey,
  getWorkspaceId,
  ListFilterKey,
  Payment,
  updateExtraDetails,
  updatePaymentCustomerInfo,
  useAppSelector,
  useGetPaymentFilterMutation,
  useLazyGetPaymentListQuery,
} from '@zonofi/zono-money-store';

import moment from 'moment';
import { camelCase, debounce, isEmpty, startCase } from 'lodash';
import { shallowEqual } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { usePaginatedList, useUrlDateRange } from '../../../hooks';
import {
  FIELD_OPS_ROUTES,
  PaymentStatusEnum,
  SELLER_WEBAPP_ROUTES,
} from '../../../constants';
import { getTextFromRange } from '../../../helper';

export const usePaymentList = () => {
  const navigate = useNavigate();
  const { customerId } = useParams();

  const [appliedStatus, setAppliedStatus] = useState<string[]>([]);
  const [debouncedSearchValue, setDebouncedSearchValue] = useState<string>();
  const [isSearching, setIsSearching] = useState(false);

  const appState = useAppSelector(getAppState);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(
    getAppliedFilters(FilterRoute.Payment),
    shallowEqual
  );

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();

  const [getPaymentListApi, getPaymentListApiResponse] =
    useLazyGetPaymentListQuery();
  const [getPaymentFilterApi, getPaymentFilterApiResponse] =
    useGetPaymentFilterMutation();

  useEffect(() => {
    getPaymentFilterApi({ sellerWorkspaceId });
  }, []);

  const debouncedFunction = useMemo(
    () =>
      debounce((value: string) => {
        setDebouncedSearchValue(value);
      }, 500),
    []
  );

  useEffect(() => {
    if (searchKey) {
      setIsSearching(true);
    }
    debouncedFunction(searchKey);
  }, [searchKey, debouncedFunction]);

  const statusFilters = useMemo(() => {
    const statusList = getPaymentFilterApiResponse?.data?.status ?? [];
    const filters = statusList.map((status) => ({
      id: PaymentStatusEnum[status as keyof typeof PaymentStatusEnum],
      value: startCase(camelCase(status)),
      selected: appliedStatus.includes(
        PaymentStatusEnum[status as keyof typeof PaymentStatusEnum]
      ),
    }));

    filters.unshift({
      id: PaymentStatusEnum.DEFAULT,
      value: 'All',
      selected: appliedStatus.length === 0,
    });

    return filters;
  }, [getPaymentFilterApiResponse?.data?.status, appliedStatus]);

  const fetchPaymentList = useCallback(
    (params: { pageNo: number; pageSize: number }) => {
      const doctype = appliedFilters.listFilter?.[ListFilterKey.PaymentType];
      const paymentMode =
        appliedFilters.listFilter?.[ListFilterKey.PaymentMode];

      getPaymentListApi({
        endDate: `${moment(appliedDateRange?.endDate).format('YYYY-MM-DD')} 23:59:59`,
        startDate: `${moment(appliedDateRange?.startDate).format('YYYY-MM-DD')} 00:00:00`,
        sellerWorkspaceId,
        includeSettlement: true,
        ...(customerId && { inviteIds: customerId }),
        ...(appliedStatus?.length ? { status: appliedStatus.join(',') } : {}),
        ...(doctype?.length ? { doctype: doctype.join(',') } : {}),
        ...(paymentMode?.length ? { paymentMode: paymentMode.join(',') } : {}),
        ...(debouncedSearchValue ? { searchKey: debouncedSearchValue } : {}),
        ...params,
      });
    },
    [
      appliedDateRange,
      appliedStatus,
      appliedFilters,
      debouncedSearchValue,
      customerId,
    ]
  );

  const memoizedPaymentData = useMemo(() => {
    return getPaymentListApiResponse?.data?.payments ?? [];
  }, [getPaymentListApiResponse?.data?.payments]);

  const {
    data: paymentsData,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
    isEndOfList,
  } = usePaginatedList<any>({
    fetchDataApiCall: fetchPaymentList,
    apiResponseData: memoizedPaymentData,
    isLoading: getPaymentListApiResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [
      appliedDateRange?.startDate.toString(),
      appliedDateRange?.endDate.toString(),
      appliedStatus,
      appliedFilters,
      debouncedSearchValue,
    ],
    isError: getPaymentListApiResponse.isError,
    paginationMeta: {
      startRecord: getPaymentListApiResponse?.data?.startRecord || 0,
      endRecord: getPaymentListApiResponse?.data?.endRecord || 0,
      totalCount: getPaymentListApiResponse?.data?.total || 0,
    },
  });

  const chips = useMemo(
    () => [
      {
        items: [
          {
            id: '',
            value: getTextFromRange(appliedDateRange),
            selected: true,
          },
        ],
        onItemPress: () => {},
      },
      {
        items: statusFilters,
        onItemPress: ({ id }: { id: string }) =>
          setAppliedStatus(id ? [id as PaymentStatusEnum] : []),
      },
    ],
    [appliedDateRange, statusFilters]
  );

  const onPaymentCardPress = (item: Payment) => {
    dispatch(
      updatePaymentCustomerInfo({
        paymentRefCode: item?.paymentRefCode,
        customerName: item?.customerName,
        status: item?.status,
      })
    );
    dispatch(
      updateExtraDetails({
        customerName: item?.customerName ?? '',
        customerId: item?.inviteId ?? '',
      })
    );
    let routeToNavigate;
    if (customerId) {
      routeToNavigate = item.id ?? '';
      navigate(routeToNavigate);
    } else {
      routeToNavigate =
        appState === APP_TYPE.FIELDS_OPS
          ? FIELD_OPS_ROUTES
          : SELLER_WEBAPP_ROUTES;
      navigate(`${routeToNavigate.PAYMENT_DETAILS}/${item?.id}`);
    }
  };

  useEffect(() => {
    if (getPaymentListApiResponse.isSuccess && isSearching) {
      setIsSearching(false);
    }
  }, [getPaymentListApiResponse]);

  return {
    // Filter & Search
    appliedDateRange,
    chips,

    // Pagination
    paymentsData,
    onScroll,
    pageNo,
    lastItemRef,
    isPageLoading,
    isLoading:
      pageNo === 1 &&
      (getPaymentListApiResponse?.isUninitialized ||
        getPaymentListApiResponse?.isLoading ||
        isSearching),
    onPaymentCardPress,
    isEndOfList,
  };
};
