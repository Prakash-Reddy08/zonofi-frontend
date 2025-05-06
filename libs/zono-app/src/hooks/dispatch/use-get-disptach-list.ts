import {
  DispatchList,
  ListInputItemOptions,
  MobileSiftScreen,
  getAppliedFilters,
  getMobileSearchByScreen,
  getSearchKey,
  getSelectedFilterValues,
  getSelectedPrincipalAccount,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  useGetPaymentFilterMutation,
  useLazyGetDispatchNoteListQuery,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../helpers';
import React, { useState } from 'react';
import { isEmpty } from 'lodash';
import moment from 'moment';
import { getSelectedFilterIds } from '../../smart-filter';

export const useGetDispatchList = (isSearchModal?: boolean) => {
  // redux state
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const mobileSearch = useAppSelector(
    getMobileSearchByScreen(MobileSiftScreen.DISPATCH)
  );
  //    hook
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  // local State & variables
  const [data, setData] = React.useState<DispatchList[]>([]);
  const [refreshing, setRefreshing] = React.useState(false);
  const [sortDirection, setSortDirection] = useState<string>('DESC');
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const workspace = useAppSelector(getWorkspace);
  const [sortBy, setSortBy] = useState('');
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const getSelectedFilterValue = (key) =>
    getSelectedFilterValues(appliedFilters, key);
  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];

  /* api */
  const [fetchDispatchNoteList, dispatchNoteListRes] =
    useLazyGetDispatchNoteListQuery();

  //   handlers
  const getDispatchListData = () => {
    fetchDispatchNoteList({
      workspaceId: workspace.id,
      body: {
        page: pageNo,
        pageSize: 20,
        sortBy: sortBy,
        customerId: getSelectedIds(ListInputItemOptions.customers),
        status:
          getSelectedFilterValue(ListInputItemOptions.dispatchStatus)[0] ?? '',
        sortDirection: sortDirection,
        startDate: !isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange.startDate).format('YYYY-MM-DD')
          : '',
        endDate: !isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange.endDate).format('YYYY-MM-DD')
          : '',
        ...(mobileSearch?.active && mobileSearch?.searchKey?.length > 2
            ? { searchKey: mobileSearch?.searchKey }
            : {}),
      },
    });
  };

  const handleEndReached = () => {
    if (!isEmpty(dispatchNoteListRes?.data)) {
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
      paginate(dispatchNoteListRes, dispatchNoteListRes?.data?.dispatchList, () => {});
    }, [dispatchNoteListRes]);

  React.useEffect(() => {
    if (searchKey && searchKey?.length > 2) getDispatchListData();
  }, [searchKey]);

  React.useEffect(() => {
    // case 1: active but search is empty (may be previously search was there)
    if (mobileSearch?.active && !mobileSearch?.searchKey?.length) {
        getDispatchListData();
      // case 2: not active and search is also non empty (cancelling without clearing)
    } else if (!mobileSearch?.active && mobileSearch?.searchKey?.length) {
        getDispatchListData();
      // case 3: active and search length > 2 (actively searching)
    } else if (mobileSearch?.active && mobileSearch?.searchKey?.length > 2) {
        getDispatchListData();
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
  }, [appliedFilters]);

  React.useEffect(() => {
    // fetchPaymentFilters({
    //   sellerWorkspaceId: isDistributor
    //     ? selectedPrincipal?.principalWorkspaceId || ''
    //     : workspaceId,
    // });
  }, []);

  React.useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      dispatchNoteListRes?.data
    ) {
      if (pageNo === 1) {
        setData(dispatchNoteListRes?.data?.dispatchList);
      } else {
        setData((prevData) => [
          ...prevData,
          ...(dispatchNoteListRes?.data?.dispatchList || []),
        ]);
      }
    }
  }, [dispatchNoteListRes, config]);

  return {
    // data
    data,
    refreshing,
    isLoading: config.loading,

    //   methods
    handleEndReached,
    onRefresh,
  };
};
