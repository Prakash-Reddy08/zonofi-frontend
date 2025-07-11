import { useEffect, useRef, useState } from 'react';
import { usePagination } from '../../helpers';
import { useAppSelector } from '@zonofi/seller-rtk-store';
import { getCurrentChannel, getSearchKey } from '@zonofi/seller-rtk-store';
import { useGetProductsList } from '../../hooks';
import { useIsFocused } from '@react-navigation/native';
import { ProductVariants } from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';

export const useAllPaginatedProductList = (isEdit: boolean) => {
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const channel = useAppSelector(getCurrentChannel);
  const searchKey = useAppSelector(getSearchKey);
  const isFocus = useIsFocused();
  const { customerId } = channel || {};

  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const [lastPageNo, setLastPageNo] = useState<number | null>(null);

  const isFetchingNextPage = useRef(false);

  useEffect(() => {
    resetPageNo();
  }, [searchKey]);

  const { productsResponse } = useGetProductsList({
    pageNo: pageNo,
    resetPageNo: resetPageNo,
    customerId: customerId,
    ...(isFocus && searchKey ? { searchKey } : {}),
    isSearchPaginated: true,
    needApiCall: !isEdit,
  });

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      productsResponse.isSuccess &&
      productsResponse.data?.products
    ) {
      const currentPageNo = productsResponse?.originalArgs?.params?.pageNo;
      setProductsList((prevData) => {
        if (currentPageNo === 1) {
          return productsResponse.data?.products ?? [];
        } else {
          if (currentPageNo !== lastPageNo) {
            return [...prevData, ...(productsResponse.data?.products ?? [])];
          } else {
            return prevData;
          }
        }
      });
      setLastPageNo(Number(currentPageNo));

      isFetchingNextPage.current = false;
    }
  }, [productsResponse, config]);

  const handleEndReached = () => {
    if (
      !isFetchingNextPage.current &&
      !isEmpty(productsResponse?.data?.products)
    ) {
      isFetchingNextPage.current = true;
      nextPage();
    }
  };

  useEffect(() => {
    paginate(productsResponse, productsResponse?.data?.products, () => {});
  }, [productsResponse]);

  return {
    productsList,
    isLoading: pageNo === 1 && config.loading,
    isPaginatedLoading: config.paginatedLoading,
    handleEndReached,
  };
};
