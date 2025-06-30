import { useMemo } from 'react';
import {
  useGetProductsMutation,
  Product,
  useAppSelector,
  getOrderDetails,
  getSearchKey,
} from '@zonofi/zono-money-store';
import { SortDirection } from '../../constants';
import { usePaginatedList } from '../../hooks';
import { debounce } from 'lodash';

export const usePaginatedProductList = () => {
  const orderInfo = useAppSelector(getOrderDetails);
  const searchKey = useAppSelector(getSearchKey);
  const [getProductsListApi, getProductsListApiResponse] =
    useGetProductsMutation();
  const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

  const fetchProducts = useMemo(
    () =>
      debounce(
        (
          pageParams: { pageNo: number; pageSize: number },
          searchValue: string
        ) => {
          getProductsListApi({
            workspaceId: sellerWorkspaceId,
            params: {
              customerId: orderInfo.customerId,
              ...pageParams,
            },
            body: {
              ...(searchValue ? { searchKey: searchValue } : {}),
              sortBy: 'sortOrder',
              sortDirection: SortDirection.ASCENDING,
              customerId: orderInfo.customerId,
            },
          });
        },
        300
      ),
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
    fetchDataApiCall: (pageParams) =>
      fetchProducts(pageParams, searchKey || ''),
    apiResponseData: getProductsListApiResponse?.data?.products ?? [],
    isLoading: getProductsListApiResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [searchKey],
    isError: getProductsListApiResponse.isError,
  });

  return {
    productsData,
    total: getProductsListApiResponse?.data?.total ?? 0,
    pageNo,
    lastItemRef,
    onScroll,
    isPageLoading,
    resetAll,
  };
};
