import {
  CustomerData,
  getCustomerInvite,
  getSearchKey,
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListQuery,
} from '@zonofi/zono-money-store';
import { debounce } from 'lodash';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePaginatedList } from '../../../hooks';
import { onClickBackToWhatsapp } from '../../../helper';

export const useCustomerListForPayment = () => {
  const [debouncedSearchValue, setDebouncedSearchValue] = useState<string>();

  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, waConfig } = inviteDetails;

  const [getCustomerListApi, customerListApiResponse] =
    useLazyGetCustomerListQuery();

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
  };
};
