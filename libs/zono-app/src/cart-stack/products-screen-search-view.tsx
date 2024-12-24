import React, { useEffect, useState } from 'react';
import { SearchView } from '../common';
import {
  CatalogueView,
  ProductVariants,
  RecentSearchTypes,
  dispatch,
  getCatalogConfig,
  getSearchKey,
  updateAllSelectedItem,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ProductsInfoCard } from '../quick-links-stack';
import { ZONOAPPROUTES } from '../constants';
import { useGetProductsList } from '../hooks';
import { usePagination } from '../helpers';
import { isEmpty } from 'lodash';

interface ProductsScreenSearchViewProps {
  navigation?: any;
  route?: any;
  closeSearch?: () => void;
  fromCart?: boolean;
  screen?: string;
  isShowInitialData?: boolean;
}
export const ProductsScreenSearchView: React.FC<
  ProductsScreenSearchViewProps
> = ({
  navigation,
  route,
  closeSearch,
  fromCart = false,
  screen = '',
  isShowInitialData = true,
}) => {
  const searchKey = useAppSelector(getSearchKey);
  const catalogueConfg = useAppSelector(getCatalogConfig);
  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const [lastPageNo, setLastPageNo] = useState<number | null>(null);

  const { productsResponse } = useGetProductsList({
    pageNo: pageNo,
    resetPageNo: resetPageNo,
    searchKey,
    isSearchPaginated: true,
  });

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      productsResponse.data?.products
    ) {
      const currentPageNo = productsResponse?.originalArgs?.params?.pageNo;
      setProductsList((prevData) => {
        if (currentPageNo === 1) {
          return productsResponse.data?.products || [];
        } else {
          if (currentPageNo !== lastPageNo) {
            return [...prevData, ...(productsResponse.data?.products || [])];
          } else {
            return prevData;
          }
        }
      });
      setLastPageNo(Number(currentPageNo));
    }
  }, [productsResponse, config]);

  const handleEndReached = () => {
    if (!isEmpty(productsResponse?.data?.products)) {
      nextPage();
    }
  };

  useEffect(() => {
    paginate(productsResponse, productsResponse?.data?.products, () => {});
  }, [productsResponse]);

  // useEffect(() => {
  //   setProductsList(productsResponse?.data?.products);
  // }, [productsResponse?.data?.products, screen]);

  return (
    <SearchView<ProductVariants>
      recentSearchType={
        fromCart ? RecentSearchTypes.CART : RecentSearchTypes.PRODUCTS
      }
      searchedResponseItems={productsList}
      isLoading={config?.loading}
      recordsFound={productsResponse?.data?.total}
      searchListElement={(item) => (
        <ProductsInfoCard
          onProductCardPress={
            screen !== 'product'
              ? (id) => {
                  closeSearch();
                  if (!fromCart)
                    navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
                      screen: ZONOAPPROUTES.ADD_PRODUCT_SCREEN,
                      params: { id: id },
                    });
                }
              : () => {}
          }
          item={item}
          isHideAddToCartOrOrder={route?.params?.isHideAddToCartOrOrder}
          onProductItemPress={
            screen === 'product'
              ? (item: ProductVariants) => dispatch(updateAllSelectedItem(item))
              : () => {}
          }
          isShowImg={catalogueConfg === CatalogueView.ListWithImagesView}
          screen={screen}
        />
      )}
      isShowInitialData={isShowInitialData}
      onEndReached={handleEndReached}
    />
  );
};
