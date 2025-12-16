import {
  DispatchList,
  DispatchNoteStatus,
  SortDirection,
  dispatch,
  getSearchKey,
  getWorkspaceId,
  updateSearchKey,
  useAppSelector,
  useLazyGetDispatchNoteListQuery,
} from '@zonofi/zono-money-store';
import moment from 'moment';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePaginatedList, useUrlDateRange } from '../../hooks';
import { debounce } from 'lodash';
import { ChipFilterSection } from '../../types';
import { getTextFromRange } from '../../helper';

export const useDispatchNoteList = () => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);

  const [fetchDispatchNoteListApi, dispatchNoteListResponse] =
    useLazyGetDispatchNoteListQuery();

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();

  const [debouncedSearchValue, setDebouncedSearchValue] = useState<string>('');
  const [appliedStatus, setAppliedStatus] = useState<DispatchNoteStatus>(
    DispatchNoteStatus.All
  );

  const debouncedFunction = useMemo(
    () =>
      debounce((value: string) => {
        setDebouncedSearchValue(value);
      }, 500),
    []
  );

  const memoizedDispatchNoteListData = useMemo(() => {
    return dispatchNoteListResponse?.data?.dispatchList ?? [];
  }, [dispatchNoteListResponse?.data?.dispatchList]);

  const fetchDispatchNoteList = useCallback(
    ({ pageNo, pageSize }: { pageNo: number; pageSize: number }) => {
      fetchDispatchNoteListApi({
        workspaceId: sellerWorkspaceId,
        body: {
          page: pageNo,
          pageSize,
          startDate: `${moment(
            appliedDateRange?.startDate,
            'DD/MM/YYYY'
          ).format('YYYY-MM-DD')} 23:59:59`,
          endDate: `${moment(appliedDateRange?.endDate, 'DD/MM/YYYY').format(
            'YYYY-MM-DD'
          )} 23:59:59`,
          sortBy: 'createdDate',
          ...(appliedStatus &&
          appliedStatus?.length > 0 &&
          appliedStatus !== 'All'
            ? { status: appliedStatus }
            : {}),
          sortDirection: SortDirection.Descending,
          ...(searchKey ? { searchKey } : {}),
        },
      });
    },
    [appliedDateRange, debouncedSearchValue]
  );

  useEffect(() => {
    debouncedFunction(searchKey);
  }, [searchKey]);

  const {
    data: dispatchNoteListData,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
    isEndOfList,
  } = usePaginatedList<DispatchList>({
    fetchDataApiCall: fetchDispatchNoteList,
    apiResponseData: memoizedDispatchNoteListData,
    isLoading: dispatchNoteListResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [
      appliedDateRange?.startDate.toString(),
      appliedDateRange?.endDate.toString(),
      debouncedSearchValue,
      appliedStatus,
    ],
    isError: dispatchNoteListResponse.isError,
    paginationMeta: {
      startRecord: dispatchNoteListResponse?.data?.startRecord || 0,
      endRecord: dispatchNoteListResponse?.data?.endRecord || 0,
      totalCount: dispatchNoteListResponse?.data?.totalRecords || 0,
    },
  });

  const onSearchCancel = () => {
    setDebouncedSearchValue('');
    dispatch(updateSearchKey(''));
  };

  const statusFilters = useMemo(() => {
    const filters = Object.entries(DispatchNoteStatus).map(([key, val]) => ({
      id: key,
      value: val,
      selected: appliedStatus === val,
    }));

    return filters;
  }, [appliedStatus]);

  const chips: ChipFilterSection[] = useMemo(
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
        onItemPress: ({ id, value }) =>
          setAppliedStatus(value as DispatchNoteStatus),
      },
    ],
    [appliedDateRange, statusFilters]
  );

  console.log(
    'appliedStatus : ',
    debouncedSearchValue,
    typeof debouncedSearchValue
  );

  return {
    dispatchNoteListData,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
    isEndOfList,
    isLoading:
      pageNo === 1 &&
      (dispatchNoteListResponse?.isUninitialized ||
        dispatchNoteListResponse?.isFetching),
    onSearchCancel,
    chips,
  };
};
