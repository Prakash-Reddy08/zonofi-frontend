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
  navigation: any;
}
export const ProductsScreenSearchView: React.FC<
  ProductsScreenSearchViewProps
> = ({ navigation }) => {
  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const searchKey = useAppSelector(getSearchKey);

  const { productsData } = useGetProductsList({
    fetchProducts,
    fetchProductsResponse,
    pageNo: 1,
    resetPageNo: () => {},
    searchKey: searchKey,
  });

  return (
    <SearchView<ProductVariants>
      recentSearchType={RecentSearchTypes.PRODUCTS}
      searchedResponseItems={productsData}
      isLoading={fetchProductsResponse?.isLoading}
      searchListElement={(item) => (
        <ProductsInfoCard
          onPress={(id) => {
            navigation.navigate(ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN, {
              id: id,
            });
          }}
          item={item}
        />
      )}
    />
  );
};
