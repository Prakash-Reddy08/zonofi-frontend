import React from 'react';
import { SearchView } from '../common';
import {
  ProductVariants,
  RecentSearchTypes,
  getSearchKey,
  useAppSelector,
  useGetProductsList,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { ProductsInfoCard } from '../quick-links-stack';
import { ZONOAPPROUTES } from '../constants';

interface ProductsScreenSearchViewProps {
  navigation?: any;
  route?: any;
  closeSearch: () => void;
  fromCart?: boolean;
}
export const ProductsScreenSearchView: React.FC<
  ProductsScreenSearchViewProps
> = ({ navigation, route, closeSearch, fromCart = false }) => {
  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const searchKey = useAppSelector(getSearchKey);

  const { productsData, totalProducts } = useGetProductsList({
    fetchProducts,
    fetchProductsResponse,
    pageNo: 1,
    resetPageNo: () => {},
    searchKey: searchKey,
  });

  return (
    <SearchView<ProductVariants>
      recentSearchType={
        fromCart ? RecentSearchTypes.CART : RecentSearchTypes.PRODUCTS
      }
      searchedResponseItems={productsData}
      isLoading={fetchProductsResponse?.isLoading}
      recordsFound={totalProducts}
      searchListElement={(item) => (
        <ProductsInfoCard
          onProductCardPress={(id) => {
            closeSearch();
            if (!fromCart)
              navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
                screen: ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN,
                params: { id: id },
              });
          }}
          item={item}
          isHideAddToCartOrOrder={route?.params?.isHideAddToCartOrOrder}
        />
      )}
    />
  );
};
