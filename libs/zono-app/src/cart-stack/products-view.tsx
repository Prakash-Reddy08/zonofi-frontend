import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList } from 'react-native';
import { EmptyStateView, SearchView } from '../common';
import { ProductsInfoCard } from '../quick-links-stack';
import { globalStyles } from '../styles';
import { ZONOAPPROUTES } from '../constants';
import { SVGS } from '../assets';
import {
  ProductVariants,
  RecentSearchTypes,
  getAppliedFilters,
  getSearchKey,
  useAppSelector,
  useGetProductsList,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePagination } from '../helpers';

interface ProductsViewProps {
  navigation: any;
  sortField: any;
  searchView?: boolean;
}

export const ProductsView: React.FC<ProductsViewProps> = ({
  navigation,
  sortField,
  searchView = false,
}) => {
  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();

  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const { config, paginate, pageNo, nextPage, stopPagination } =
    usePagination();

  const { productsData } = useGetProductsList({
    fetchProducts,
    fetchProductsResponse,
    pageNo: pageNo,
    sortBy: sortField.field,
    sortDirection: sortField.direction,
  });

  const handleEndReached = () => {
    if (
      !_.isEmpty(fetchProductsResponse?.data) &&
      searchKey === '' &&
      Object.keys(appliedFilters)?.length === 0
    ) {
      nextPage();
    }
  };

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      fetchProductsResponse?.data
    ) {
      if (
        searchKey !== '' ||
        pageNo === 1 ||
        Object.keys(appliedFilters)?.length !== 0
      ) {
        setProductsList(productsData);
      } else {
        setProductsList((prevData) => [...prevData, ...productsData]);
      }
    }
  }, [productsData]);

  useEffect(() => {
    paginate(
      fetchProductsResponse,
      fetchProductsResponse?.data?.products,
      () => {}
    );
  }, [fetchProductsResponse]);

  if (searchView) {
    return (
      <SearchView<ProductVariants>
        recentSearchType={RecentSearchTypes.PRODUCTS}
        searchedResponseItems={productsList}
        isLoading={config?.loading}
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
  }

  return productsList?.length === 0 && !config.loading ? (
    <EmptyStateView
      icon={<SVGS.NoProduct />}
      headerText={"Sorry! We coundn't find any product"}
    />
  ) : config.loading ? (
    <ActivityIndicator size={'large'} style={{ flex: 1 }} />
  ) : (
    <FlatList
      data={productsList}
      style={[globalStyles.mH12]}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <ProductsInfoCard
          onPress={(id) => {
            navigation.navigate(ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN, {
              id: id,
            });
          }}
          item={item}
        />
      )}
      keyExtractor={(item, index) => index.toString()}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.0001}
      ListFooterComponent={
        config.paginatedLoading && <ActivityIndicator size={'large'} />
      }
    />
  );
};
