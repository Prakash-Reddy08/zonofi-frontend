import React, { useCallback, useEffect, useMemo, useState } from 'react';
import './accept-payment-screen.scss';
import {
  ChipFilters,
  DateRangeFilter,
  FilterButton,
  FilterModal,
  getTextFromRange,
  PaymentStatusEnum,
  useCustomDateRange,
  usePaginatedList,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import {
  DateRangeState,
  FilterRoute,
  getAppliedFilters,
  getSearchKey,
  getSellerWorkspaceId,
  ListFilterKey,
  useAppSelector,
  useGetPaymentFilterMutation,
  useLazyGetPaymentListQuery,
} from '@zonofi/zono-money-store';
import moment from 'moment';
import { camelCase, debounce, isEmpty, startCase } from 'lodash';
import { shallowEqual } from 'react-redux';

export const AcceptPaymentsScreen: React.FC = () => {
  const [filterIndex, setFilterIndex] = useState(0);
  const [showFilter, setShowFilter] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [appliedStatus, setAppliedStatus] = useState<string[]>([]);
  const [debouncedSearchValue, setDebouncedSearchValue] = useState<string>();

  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(
    getAppliedFilters(FilterRoute.Payment),
    shallowEqual
  );

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const [getPaymentListApi, getPaymentListApiResponse] =
    useLazyGetPaymentListQuery();
  const [getPaymentFilterApi, getPaymentFilterApiResponse] =
    useGetPaymentFilterMutation();

  useEffect(() => {
    getPaymentFilterApi({
      sellerWorkspaceId,
    });
  }, []);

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
      id: '',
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
        startDate: `${moment(appliedDateRange?.startDate).format(
          'YYYY-MM-DD'
        )} 00:00:00`,
        endDate: `${moment(appliedDateRange?.endDate).format(
          'YYYY-MM-DD'
        )} 23:59:59`,
        sellerWorkspaceId: sellerWorkspaceId,
        includeSettlement: true,
        ...(!isEmpty(appliedStatus) ? { status: appliedStatus } : {}),
        ...(!isEmpty(doctype) ? { doctype } : {}),
        ...(!isEmpty(paymentMode) ? { paymentMode } : {}),
        ...(debouncedSearchValue ? { searchKey: debouncedSearchValue } : {}),
        ...params,
      });
    },
    [appliedDateRange, appliedStatus, appliedFilters, debouncedSearchValue]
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
  });

  const chips = useMemo(
    () => [
      {
        items: [
          { id: '', value: getTextFromRange(appliedDateRange), selected: true },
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

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Accept Payments',
          rightIcons: [
            {
              icon: <SearchIcon color="#ffffff" />,
              onPress: () => setShowSearch(true),
            },
            {
              icon: <FilterButton route={FilterRoute.Payment} />,
              onPress: () => {
                setFilterIndex(0);
                setShowFilter(true);
              },
            },
            {
              icon: (
                <DateRangeFilter
                  dateRange={appliedDateRange}
                  setDateRange={(datesRange) => {
                    applyNewDateRange(datesRange as DateRangeState);
                  }}
                  handleCustomRange={() => {
                    setFilterIndex(2);
                    setShowFilter(true);
                  }}
                />
              ),
              allowCustomStyle: true,
            },
          ],
          showSearch,
          placeholderText: 'Search for Payments',
          onSearchLeft: () => {
            setShowSearch(false);
          },
        }}
        screenProps={{ onScroll }}
      >
        <ChipFilters sections={chips} />
      </BaseLayout>
      <FilterModal
        route={FilterRoute.Payment}
        open={showFilter}
        onClose={() => setShowFilter(false)}
        openAtIndex={filterIndex}
      />
    </>
  );
};
