import React from 'react';
import {
  DispatchList,
  ListFilterKeys,
  MobileSiftScreen,
  getMobileAppliedFilterByScreen,
  getMobileSearchByScreen,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDispatchNoteListQuery,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../helpers';
import { isEmpty } from 'lodash';
import moment from 'moment';
import { getSelectedFilterIds, hasAppliedFilters } from '../../smart-filter';
import { DEFAULT_DATE_RANGE_MAP } from '../../constants';
import { FilterSelectionItemOptions } from '../../types';

export const useGetDispatchList = (
  needCustomerFilter?: boolean,
  thread_customerId?: string
) => {
  // redux state
  const mobileSearch = useAppSelector(
    getMobileSearchByScreen(MobileSiftScreen.DISPATCH)
  );
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.DISPATCH)
  );
  const workspaceId = useAppSelector(getWorkspaceId);

  // hook
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  // local State & variables
  const [data, setData] = React.useState<DispatchList[]>([]);
  const [refreshing, setRefreshing] = React.useState(false);

  /* api */
  const [fetchDispatchNoteList, dispatchNoteListRes] =
    useLazyGetDispatchNoteListQuery();

  // memoized values
  const dateRange = React.useMemo(
    () =>
      appliedFilters?.dateRange ||
      DEFAULT_DATE_RANGE_MAP[MobileSiftScreen.DISPATCH],
    [appliedFilters?.dateRange]
  );

  // handlers
  const getDispatchListData = () => {
    const hasAppliedFilter = hasAppliedFilters(
      MobileSiftScreen.DISPATCH,
      appliedFilters
    );

    const getSelectedIds = (key: FilterSelectionItemOptions) =>
      getSelectedFilterIds(appliedFilters, key);
    const status = getSelectedIds(ListFilterKeys.DispatchStatus);
    const customerId = getSelectedIds(ListFilterKeys.Customers);

    fetchDispatchNoteList({
      workspaceId: workspaceId,
      body: {
        page: pageNo,
        pageSize: 20,
        ...(thread_customerId
          ? { customerId: [thread_customerId] }
          : !isEmpty(customerId)
          ? { customerId }
          : {}),
        ...(status[0] ? { status: status[0] } : {}),
        sortBy: 'createdDate',
        sortDirection: 'DESC',
        endDate: `${moment(dateRange?.endDate).format('YYYY-MM-DD')} 23:59:59`,
        startDate: `${moment(dateRange?.startDate).format(
          'YYYY-MM-DD'
        )} 00:00:00`,
        ...(mobileSearch?.active && mobileSearch?.searchKey?.length > 2
          ? { searchKey: mobileSearch?.searchKey }
          : {}),
      },
      ...(pageNo === 1 && needCustomerFilter
        ? { dispatchFilter: !hasAppliedFilter }
        : {}),
    });
  };

  const handleDispatchListPage = () => {
    if (pageNo === 1) getDispatchListData();
    else resetPageNo();
  };

  const handleEndReached = () => {
    if (!isEmpty(dispatchNoteListRes?.data?.dispatchList)) {
      nextPage();
    }
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  // side effects
  React.useEffect(() => {
    paginate(
      dispatchNoteListRes,
      dispatchNoteListRes?.data?.dispatchList,
      () => {}
    );
  }, [dispatchNoteListRes]);

  React.useEffect(() => {
    // case 1: active but search is empty (may be previously search was there)
    if (mobileSearch?.active && !mobileSearch?.searchKey?.length) {
      handleDispatchListPage();
      // case 2: not active and search is also non empty (cancelling without clearing)
    } else if (!mobileSearch?.active && mobileSearch?.searchKey?.length) {
      handleDispatchListPage();
      // case 3: active and search length > 2 (actively searching)
    } else if (mobileSearch?.active && mobileSearch?.searchKey?.length > 2) {
      handleDispatchListPage();
    }
  }, [mobileSearch]);

  React.useEffect(() => {
    if (refreshing) {
      if (pageNo === 1) getDispatchListData();
      else resetPageNo();
    }
  }, [pageNo, refreshing]);

  React.useEffect(() => {
    if (pageNo !== 1) {
      resetPageNo();
    }
  }, [appliedFilters]);

  React.useEffect(() => {
    getDispatchListData();
  }, [appliedFilters, pageNo]);

  React.useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !dispatchNoteListRes.isLoading &&
      !dispatchNoteListRes.isFetching &&
      dispatchNoteListRes?.data
    ) {
      if (pageNo === 1) {
        setData(dispatchNoteListRes?.data?.dispatchList || []);
      } else {
        setData((prev) => [
          ...prev,
          ...(dispatchNoteListRes?.data?.dispatchList || []),
        ]);
      }
    }
  }, [dispatchNoteListRes, config]);

  return {
    data,
    refreshing,
    isLoading: config.loading,
    handleEndReached,
    onRefresh,
  };
};
