import React from 'react';
import { useEffect } from 'react';
import {
  dispatch,
  showToast,
  getWorkspace,
  useAppSelector,
  ProductVariantStateData,
  updateHasFetchedEmptyProducts,
  useLazyGetProductsByBuyerQuery,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { Strings } from '../../constants';
import { ErrorVariants } from '../../types';
import { usePagination } from '../../helpers';
import { useFocusEffect } from '@react-navigation/native';
import { transformNewProductVariants } from './transform-new-product-variants';

export const useGetProductsByBuyer = (
  pageNo: number,
  productsResponse: any,
  hasFetchedEmptyProducts: boolean,
  setProductVariantsData: React.Dispatch<
    React.SetStateAction<ProductVariantStateData[]>
  >,
  lastPageNo: number,
  setLastPageNo: React.Dispatch<React.SetStateAction<number | undefined>>
) => {
  const [getProductsByBuyerApi, getProductsByBuyerApiResponse] =
    useLazyGetProductsByBuyerQuery();
  const workspace = useAppSelector(getWorkspace) ?? {};
  const { principal } = workspace ?? [];

  const { paginate, config } = usePagination();

  useFocusEffect(
    React.useCallback(() => {
      if (isEmpty(productsResponse.data?.products) || hasFetchedEmptyProducts) {
        dispatch(updateHasFetchedEmptyProducts(true));
        getProductsByBuyerApi({
          sellerWorkspaceId: principal[0]?.principalWorkspaceId,
          customerId: principal[0]?.inviteId,
          pageNo: pageNo,
          pageSize: 20,
        });
      } else if (productsResponse.isError) {
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.UNABLE_TO_FETCH,
            responseStatus: 'Error',
            type: ErrorVariants.DANGER,
          })
        );
      }
    }, [pageNo, productsResponse])
  );

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !getProductsByBuyerApiResponse.isFetching &&
      getProductsByBuyerApiResponse?.data?.productVariants
    ) {
      const currentPageNo =
        getProductsByBuyerApiResponse?.originalArgs?.pageNo || 0;

      const newVariants = transformNewProductVariants(
        getProductsByBuyerApiResponse?.data?.productVariants || []
      );

      setProductVariantsData((prevData) => {
        if (currentPageNo === 1) {
          return newVariants;
        } else if (currentPageNo !== lastPageNo) {
          return [...prevData, ...newVariants];
        } else {
          return prevData;
        }
      });
      setLastPageNo(currentPageNo);
    }
  }, [getProductsByBuyerApiResponse, config]);

  useEffect(() => {
    paginate(
      getProductsByBuyerApiResponse,
      getProductsByBuyerApiResponse?.data?.productVariants,
      () => {}
    );
  }, [getProductsByBuyerApiResponse]);

  return { getProductsByBuyerApiResponse };
};
