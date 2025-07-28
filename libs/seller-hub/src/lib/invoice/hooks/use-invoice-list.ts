import { InVoiceItem } from './../../../../../commerce/common/src/lib/download-button/invoice-item';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  useAppSelector,
  getSellerWorkspaceId,
  dispatch,
  OrderSearchParameter,
  useLazyGetCustomerListSearchQuery,
  updateSearchKey,
  getSearchKey,
  useLazyGetInvoiceListQuery,
  Invoice,
  getSelectedItemIds,
  useSendInvoiceMutation,
  getSelectedItems,
  MessageType,
  updateSelectedItemsMap,
} from '@zonofi/zono-money-store';
import { SELLER_WEBAPP_ROUTES, SortDirection } from '../../constants';
import { usePaginatedList, useUrlDateRange } from '../../hooks';
import { SVGS } from '../../assets';
import { searchCriterias } from '../constants';
import { useSearchListApi } from '../../hooks';
import { isEmpty } from 'lodash';
import { SendInvoiceRequest } from '@zonofi/zono-money-store';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';

export const useInvoiceList = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const selectedInvoicesMap = useAppSelector(getSelectedItems);

  const [getCustomerSearchApi, customerSearchApiResponse] =
    useLazyGetCustomerListSearchQuery();
  const [fetchInvoicesApi, invoicesApiResponse] = useLazyGetInvoiceListQuery();
  const [fetchInvoicesSearchApi, invoicesSearchApiResponse] =
    useLazyGetInvoiceListQuery();
  const [sendInvoiceApi, sendInvoiceApiResponse] = useSendInvoiceMutation();

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();

  const [searchFilterKey, setSearchFilterKey] = useState('');
  const [selectInvoice, setSelectInvoice] = useState<boolean>(false);
  const [showFilter, setShowFilter] = useState(false);
  const [filterIndex, setFilterIndex] = useState(0);
  const [showSearch, setShowSearch] = useState(false);
  const [showSearchWindow, setShowSearchWindow] = useState<boolean>(false);
  const [selectedCriteria, setSelectedCriteria] = useState(
    searchCriterias?.[0]?.id
  );
  const [searchParameter, setSearchParameter] = useState<OrderSearchParameter>({
    parameterId: '',
    value: '',
    updateSearchValue: '',
  });
  const [showSendInvoiceSuccessModal, setShowSendInvoiceSuccessModal] =
    useState<boolean>(false);

  const lastPath = useMemo(() => pathname.split('/').pop(), [pathname]);

  const { fetchSearchListApi } = useSearchListApi({
    fetchInvoiceSearchApi: fetchInvoicesSearchApi,
    fetchCustomerSearchApi: getCustomerSearchApi,
  });

  const onInvoiceItemPress = (invoice: Invoice) => {
    selectInvoice
      ? dispatch(updateSelectedItemsMap(invoice))
      : navigate(`${SELLER_WEBAPP_ROUTES.INVOICES_LIST}/${invoice.id}`);
  };

  const emptyStateMap: Record<string, { image: string; message: string }> = {
    submitted: {
      image: SVGS.NoAcceptOrder,
      message: 'No Orders Found',
    },
    draft: {
      image: SVGS.NoDraftOrder,
      message: 'No Draft Orders Found',
    },
    accepted: {
      image: SVGS.NoFulfillOrder,
      message: 'No orders to fulfil',
    },
    orders: {
      image: SVGS.NoFulfillOrder,
      message: 'No orders found',
    },
  };

  const handleSendBulkInvoice = async () => {
    if (selectedInvoicesMap?.length > 0) {
      try {
        const payload: SendInvoiceRequest[] = selectedInvoicesMap?.map(
          (invoice: Invoice) => {
            const messageId = uuidv4() as string;
            const inviteIds = [invoice?.inviteId];
            const newData = [
              {
                id: invoice.id,
                docNumber: invoice?.docNumber,
                dueDate: invoice?.dueDate,
                invoiceAmount: Number(invoice?.invoiceAmount),
                docs: [invoice.docs || ''],
                invoiceDate: invoice.invoiceDate,
              },
            ];

            const body = {
              inviteIds,
              sellerWorkspaceId,
              message: {
                type: MessageType.INVOICE_LIST,
                _id: messageId,
                cAt: moment().valueOf().toString(),
                chnType: 'C',
                _v: 2,
                source: 'system',
                data: newData,
              },
            };
            const params = { sellerWorkspaceId };
            return { body, params };
          }
        );
        const results = await Promise.all(
          payload.map((request) => sendInvoiceApi(request))
        );
        setShowSendInvoiceSuccessModal(true);
        console.log('All invoices sent successfully:', results);
      } catch (error) {
        console.error('Failed to send some invoices:', error);
      }
    }
  };
  const onSearchCancel = () => {
    setSearchParameter({ parameterId: '', value: '' });
  };

  const updateSearchParameter = (
    parameterId: string,
    value: string,
    updateSearchValue?: string | string[]
  ) => {
    setSearchParameter({ parameterId, value, updateSearchValue });
    dispatch(updateSearchKey(value));
  };

  const memoizedInvoiceData = useMemo(() => {
    return invoicesApiResponse?.data?.invoices ?? [];
  }, [invoicesApiResponse?.data?.invoices]);

  const searchResult = useMemo(() => {
    if (!searchParameter?.parameterId) {
      console.log('returning empty array : ', searchParameter);
      return [];
    }

    switch (searchParameter.parameterId) {
      case 'customerId':
      case 'invoiceId':
        return invoicesSearchApiResponse?.data?.invoices ?? [];
      // return customerSearchApiResponse?.data?.customers ?? [];
      default:
        return [];
    }
  }, [
    searchParameter?.parameterId,
    customerSearchApiResponse,
    invoicesSearchApiResponse,
  ]);

  const isCustomerSearchApiLoading = useMemo(
    () => customerSearchApiResponse?.isLoading,
    [customerSearchApiResponse]
  );

  const isInvoicesApiLoading = useMemo(
    () => invoicesApiResponse?.isLoading,
    [invoicesApiResponse]
  );

  const isInvoiceSearchApiLoading = useMemo(() => {
    return invoicesSearchApiResponse?.isLoading;
  }, [invoicesSearchApiResponse]);

  const fetchInvoices = useCallback(
    ({ pageNo, pageSize }: { pageNo: number; pageSize: number }) => {
      const { updateSearchValue } = searchParameter;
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
        sortBy: 'invoiceDate',
        sortDirection: SortDirection.DESCENDING,
        dispatchFilter: true,
        ...(updateSearchValue &&
          updateSearchValue?.length && {
            searchKey: updateSearchValue as string,
          }),
      });
    },
    [appliedDateRange]
  );

  const {
    data: invoiceData,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
  } = usePaginatedList<Invoice>({
    fetchDataApiCall: fetchInvoices,
    apiResponseData: memoizedInvoiceData,
    isLoading: invoicesApiResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [
      appliedDateRange?.startDate.toString(),
      appliedDateRange?.endDate.toString(),
    ],
    isError: invoicesApiResponse.isError,
  });

  useEffect(() => {
    if (
      searchParameter &&
      !isEmpty(searchParameter.parameterId) &&
      !isEmpty(searchParameter.value)
    ) {
      fetchSearchListApi({
        paramId: 'invoiceId' /*searchParameter.parameterId*/,
        value: searchKey,
        appliedDateRange: appliedDateRange,
      });
    }
  }, [searchKey]);

  useEffect(() => {
    if (searchResult && searchKey?.length > 0) {
      setShowSearchWindow(true);
    }
  }, [searchResult, searchKey]);

  return {
    invoiceData,
    pageNo,
    lastItemRef,
    isPageLoading,
    lastPath,
    onInvoiceItemPress,
    emptyStateMap,
    onScroll,
    onSearchCancel,
    updateSearchParameter,
    searchCriterias,
    selectedCriteria,
    setSelectedCriteria,
    fetchSearchListApi,
    searchResult,
    searchParameter,
    showSearchWindow,
    setShowSearchWindow,
    showFilter,
    setShowFilter,
    showSearch,
    setShowSearch,
    searchFilterKey,
    setSearchFilterKey,
    isCustomerSearchApiLoading,
    isInvoiceSearchApiLoading,
    isInvoicesApiLoading,
    isLoading:
      pageNo === 1 &&
      (invoicesApiResponse?.isUninitialized || invoicesApiResponse?.isLoading),
    filterIndex,
    setFilterIndex,
    selectInvoice,
    setSelectInvoice,
    handleSendBulkInvoice,
    showSendInvoiceSuccessModal,
    setShowSendInvoiceSuccessModal,
  };
};
