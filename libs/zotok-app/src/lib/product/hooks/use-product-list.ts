import {
  useGetProductsMutation,
  Product,
  useAppSelector,
  getOrderDetails,
  getSearchKey,
  getProductLineItems,
} from '@zonofi/zono-money-store';
import { SortDirection } from '../../constants';
import { usePaginatedList } from '../../hooks';
import { useEffect, useMemo, useRef } from 'react';
import { debounce } from 'lodash';

export const useProductList = () => {
  const orderInfo = useAppSelector(getOrderDetails);
  const searchKey = useAppSelector(getSearchKey);
  const productLineItems = useAppSelector(getProductLineItems);

  const [getProductsListApi, getProductsListApiResponse] =
    useGetProductsMutation();
  const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';
  const totalRef = useRef<number | null>(null);
  const searchKeyRef = useRef(searchKey);

  useEffect(() => {
    searchKeyRef.current = searchKey;
    totalRef.current = null;
  }, [searchKey]);

  const fetchProducts = useMemo(
    () =>
      debounce((pageParams: { pageNo: number; pageSize: number }) => {
        getProductsListApi({
          workspaceId: sellerWorkspaceId,
          params: {
            customerId: orderInfo.customerId,
            ...pageParams,
          },
          body: {
            ...(searchKeyRef.current
              ? { searchKey: searchKeyRef.current }
              : {}),
            sortBy: 'sortOrder',
            sortDirection: SortDirection.ASCENDING,
            customerId: orderInfo.customerId,
          },
        });
      }, 500),
    []
  );

  const {
    data: productsData,
    pageNo,
    lastItemRef,
    onScroll,
    resetAll,
    isPageLoading,
  } = usePaginatedList<Product>({
    fetchDataApiCall: fetchProducts,
    apiResponseData: getProductsListApiResponse?.data?.products ?? [],
    isLoading: getProductsListApiResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [searchKey],
    isError: getProductsListApiResponse.isError,
  });

  useEffect(() => {
    if (
      totalRef.current === null &&
      getProductsListApiResponse?.data &&
      getProductsListApiResponse?.data?.total > 0
    ) {
      totalRef.current = getProductsListApiResponse.data.total;
    }
  }, [getProductsListApiResponse?.data?.total]);

  return {
    productsData,
    total: totalRef.current ?? 0,
    pageNo,
    lastItemRef,
    onScroll,
    isPageLoading,
    resetAll,
  };
};
