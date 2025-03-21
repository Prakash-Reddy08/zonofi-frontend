import { useEffect, useRef, useState } from 'react';
import {
  useLazyGetCustomerListQuery,
  getWorkspaceId,
  getSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { CustomerData, AllContactsData } from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { usePagination } from '../../helpers';
import { useIsFocused } from '@react-navigation/native';

export const useAllPaginatedCustomerList = (isEdit: boolean) => {
  const endReachedRef = useRef(false);
  const isFocus = useIsFocused();
  const workspaceId = useAppSelector(getWorkspaceId) || '';
  const searchKey = useAppSelector(getSearchKey);
  const [customerList, setCustomerList] = useState<AllContactsData[]>([]);
  const [lastPageNo, setLastPageNo] = useState<number | undefined>();

  const [fetchCustomers, fetchCustomersResponse] =
    useLazyGetCustomerListQuery();
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const transformCustomerData = (
    customers: CustomerData[]
  ): AllContactsData[] =>
    customers.map((customer) => ({
      id: customer?.id,
      phone: customer?.phone || '',
      customerDetails: {
        name: customer?.name || '',
        companyName: customer?.companyName || '',
        telephone: customer?.phone || '',
        customerCode: customer?.distributorCode || '',
        email: customer?.email || '',
        status: customer?.status || '',
        isActive: customer?.isActive === 1 ? true : false,
      },
    }));

  useEffect(() => {
    if (!isEdit) {
      fetchCustomers({
        workspaceId,
        pageNo,
        pageSize: 20,
        ...(isFocus && searchKey ? { searchKey } : {}),
      });
    }
  }, [isEdit, pageNo, searchKey, isFocus]);

  useEffect(() => {
    resetPageNo();
    endReachedRef.current = false;
  }, [searchKey]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !fetchCustomersResponse.isFetching &&
      fetchCustomersResponse.data?.customers
    ) {
      const currentPageNo = fetchCustomersResponse.originalArgs?.pageNo;

      setCustomerList((prevData) => {
        if (currentPageNo === 1) {
          return transformCustomerData(
            fetchCustomersResponse.data?.customers as CustomerData[]
          );
        } else if (currentPageNo !== lastPageNo) {
          return [
            ...prevData,
            ...transformCustomerData(
              fetchCustomersResponse.data?.customers as CustomerData[]
            ),
          ];
        } else {
          return prevData;
        }
      });
      setLastPageNo(currentPageNo);
    }
  }, [fetchCustomersResponse, config, pageNo]);

  useEffect(() => {
    paginate(
      fetchCustomersResponse,
      fetchCustomersResponse?.data?.customers,
      () => {}
    );
  }, [fetchCustomersResponse]);

  const handleEndReached = () => {
    if (
      !endReachedRef.current &&
      !config.loading &&
      !config.paginatedLoading &&
      !isEmpty(fetchCustomersResponse?.data?.customers)
    ) {
      nextPage();
    } else if (isEmpty(fetchCustomersResponse?.data?.customers)) {
      endReachedRef.current = true;
    }
  };

  useEffect(() => {
    if (!fetchCustomersResponse.isFetching) {
      endReachedRef.current = false;
    }
  }, [fetchCustomersResponse.isFetching]);

  return {
    customerList,
    loading: pageNo === 1 && config.loading,
    paginatedLoading: config.paginatedLoading,
    handleEndReached,
  };
};
