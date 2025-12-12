import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  useAppSelector,
  getWorkspaceId,
  dispatch,
  getSearchKey,
  useLazyGetInvoiceListQuery,
  Invoice,
  updateSelectedItemsMap,
  updateSearchKey,
  APP_TYPE,
  getAppState,
} from '@zonofi/zono-money-store';
import {
  FIELD_OPS_ROUTES,
  InvoiceStatusEnum,
  SELLER_WEBAPP_ROUTES,
  SortDirection,
} from '../../constants';
import { usePaginatedList, useUrlDateRange } from '../../hooks';
import moment from 'moment';
import {
  getInvoiceStatus,
  getTextFromRange,
  invoiceStatusList,
} from '../../helper';
import { debounce } from 'lodash';

export const useInvoiceList = ({
  selectInvoice = false,
  setSelectInvoice = () => {},
}: {
  selectInvoice?: boolean;
  setSelectInvoice?: (value: boolean) => void;
}) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const customerId = searchParams.get('customerId');

  const appState = useAppSelector(getAppState);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const [debouncedSearchValue, setDebouncedSearchValue] = useState<string>();

  const [fetchInvoicesApi, invoicesApiResponse] = useLazyGetInvoiceListQuery();

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();

  const [appliedStatus, setAppliedStatus] = useState<string[]>([]);

  const lastPath = useMemo(() => pathname.split('/').pop(), [pathname]);

  const debouncedFunction = useMemo(
    () =>
      debounce((value: string) => {
        setDebouncedSearchValue(value);
      }, 500),
    []
  );

  const statusFilters = useMemo(() => {
    const statusList = invoiceStatusList ?? [];
    const filters = statusList.map((status) => ({
      id: status,
      value: getInvoiceStatus(status),
      selected: appliedStatus.includes(status),
    }));

    filters.unshift({
      id: InvoiceStatusEnum.DEFAULT,
      value: 'All',
      selected: appliedStatus.length === 0,
    });

    return filters;
  }, [appliedStatus, lastPath]);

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
          setAppliedStatus(id ? [id as InvoiceStatusEnum] : []),
      },
    ],
    [appliedDateRange, statusFilters]
  );

  useEffect(() => {
    debouncedFunction(searchKey);
  }, [searchKey]);

  const onInvoiceItemPress = (invoice: Invoice) => {
    dispatch(updateSelectedItemsMap(invoice));
    !selectInvoice &&
      (() => {
        const baseRouteToNavigate =
          appState === APP_TYPE.FIELDS_OPS
            ? FIELD_OPS_ROUTES
            : SELLER_WEBAPP_ROUTES;
        pathname === baseRouteToNavigate.INVOICES_LIST &&
          navigate(`${baseRouteToNavigate.INVOICES_LIST}/${invoice.id}`);
      })();
  };

  const handleSelectAll = (invoiceData: Invoice[]) => {
    if (invoiceData && invoiceData?.length > 0)
      dispatch(updateSelectedItemsMap(invoiceData));
  };

  const memoizedInvoiceData = useMemo(() => {
    return invoicesApiResponse?.data?.invoices ?? [];
  }, [invoicesApiResponse?.data?.invoices]);

  const fetchInvoices = useCallback(
    ({ pageNo, pageSize }: { pageNo: number; pageSize: number }) => {
      fetchInvoicesApi({
        workspaceId: sellerWorkspaceId,
        pageNo,
        pageSize,
        startDate: `${moment(appliedDateRange?.startDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )} 23:59:59`,
        endDate: `${moment(appliedDateRange?.endDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )} 23:59:59`,
        sortBy: 'createdDate',
        sortDirection: SortDirection.DESCENDING,
        ...(appliedStatus &&
          appliedStatus?.length > 0 && { invoiceStatus: appliedStatus }),
        dispatchFilter: true,
        ...(searchKey &&
          searchKey?.length && { searchKey: debouncedSearchValue }),
        ...(customerId && { inviteId: customerId }),
      });
    },
    [appliedDateRange, appliedStatus, debouncedSearchValue, customerId]
  );

  const {
    data: invoiceData,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
    isEndOfList,
  } = usePaginatedList<Invoice>({
    fetchDataApiCall: fetchInvoices,
    apiResponseData: memoizedInvoiceData,
    isLoading: invoicesApiResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [
      appliedDateRange?.startDate.toString(),
      appliedDateRange?.endDate.toString(),
      statusFilters,
      debouncedSearchValue,
    ],
    isError: invoicesApiResponse.isError,
    paginationMeta: {
      startRecord: invoicesApiResponse?.data?.startRecord || 0,
      endRecord: invoicesApiResponse?.data?.endRecord || 0,
      totalCount: invoicesApiResponse?.data?.totalInvoices || 0,
    },
  });

  const onSearchCancel = () => {
    setDebouncedSearchValue('');
    dispatch(updateSearchKey(''));
  };

  return {
    invoiceData,
    pageNo,
    lastItemRef,
    isPageLoading,
    lastPath,
    onInvoiceItemPress,
    onScroll,
    statusFilters,
    isLoading:
      pageNo === 1 &&
      (invoicesApiResponse?.isUninitialized || invoicesApiResponse?.isFetching),
    setAppliedStatus,
    handleSelectAll,
    onSearchCancel,
    isEndOfList,
    chips,
  };
};
