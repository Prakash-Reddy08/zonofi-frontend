import {
  useGetProductsMutation,
  Product,
  useAppSelector,
  getOrderDetails,
  getSearchKey,
} from '@zonofi/zono-money-store';
import { SortDirection } from '../../constants';
import { usePaginatedList } from '../../hooks';
import { useMemo, useRef } from 'react';
import { debounce } from 'lodash';

export const useProductList = () => {
  const orderInfo = useAppSelector(getOrderDetails);
  const searchKey = useAppSelector(getSearchKey);
  const [getProductsListApi, getProductsListApiResponse] =
    useGetProductsMutation();
  const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';
  const stableTotalRef = useRef<number | null>(null);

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
            ...(searchKey ? { searchKey: searchKey } : {}),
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

  if (
    stableTotalRef.current === null &&
    getProductsListApiResponse?.data &&
    getProductsListApiResponse?.data?.total > 0
  ) {
    stableTotalRef.current = getProductsListApiResponse.data.total;
  }

  return {
    productsData,
    total: stableTotalRef.current ?? 0,
    pageNo,
    lastItemRef,
    onScroll,
    isPageLoading,
    resetAll,
  };
};
