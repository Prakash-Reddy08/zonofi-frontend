import { useEffect } from 'react';
import { isEmpty } from 'lodash';
import { usePagination } from '../../helpers';
import { useGetProductsList } from '../../hooks';
import { transformProducts } from './transform-product-response';
import { ProductVariantStateData } from '@zonofi/seller-rtk-store';

export const useGetProductsBySeller = (
  pageNo: number,
  resetPageNo: () => void,
  setProductVariantsData: React.Dispatch<
    React.SetStateAction<ProductVariantStateData[]>
  >
) => {
  const { getProducts, productsResponse: getProductsSellerApiResponse } =
    useGetProductsList({
      pageNo,
      resetPageNo,
    });

  const { paginate, config } = usePagination();

  useEffect(() => {
    if (pageNo !== 1 && isEmpty(getProductsSellerApiResponse?.data?.products)) {
      return;
    }
    getProducts();
  }, [pageNo]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      getProductsSellerApiResponse?.data?.products
    ) {
      const newVariants = transformProducts(
        getProductsSellerApiResponse?.data?.products || []
      );

      setProductVariantsData((prevData) => {
        if (pageNo === 1) {
          return newVariants;
        } else {
          return [...prevData, ...newVariants];
        }
      });
    }
  }, [getProductsSellerApiResponse, config]);

  useEffect(() => {
    paginate(
      getProductsSellerApiResponse,
      getProductsSellerApiResponse?.data?.products,
      () => {}
    );
  }, [getProductsSellerApiResponse]);

  return { getProductsSellerApiResponse };
};
