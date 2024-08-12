import React, { useEffect, useState } from 'react';
import { SearchView } from '../common';
import {
  ProductVariants,
  RecentSearchTypes,
  dispatch,
  getSearchKey,
  updateAllSelectedItem,
  useAppSelector,
  useGetProductsList,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { ProductsInfoCard } from '../quick-links-stack';
import { ZONOAPPROUTES } from '../constants';

interface ProductsScreenSearchViewProps {
  navigation?: any;
  route?: any;
  closeSearch?: () => void;
  fromCart?: boolean;
  screen?: string;
}
export const ProductsScreenSearchView: React.FC<
  ProductsScreenSearchViewProps
> = ({ navigation, route, closeSearch, fromCart = false, screen = '' }) => {
  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const searchKey = useAppSelector(getSearchKey);
  const [productsList, setProductsList] = useState<ProductVariants[]>([]);

  const { productsData, totalProducts } = useGetProductsList({
    fetchProducts,
    fetchProductsResponse,
    pageNo: 1,
    resetPageNo: () => {},
    searchKey: searchKey,
  });

  useEffect(() => {
    setProductsList(productsData);
  }, [screen, productsData]);

  return (
    <SearchView<ProductVariants>
      recentSearchType={
        fromCart ? RecentSearchTypes.CART : RecentSearchTypes.PRODUCTS
      }
      searchedResponseItems={productsList}
      isLoading={fetchProductsResponse?.isLoading}
      recordsFound={totalProducts}
      searchListElement={(item) => (
        <ProductsInfoCard
          onProductCardPress={
            screen !== 'product'
              ? (id) => {
                  closeSearch();
                  if (!fromCart)
                    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
                      screen: ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN,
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
          screen={screen}
        />
      )}
    />
  );
};
