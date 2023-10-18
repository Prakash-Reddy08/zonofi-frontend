import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, RefreshControl } from 'react-native';
import { EmptyStateView, SearchView } from '../common';
import { ProductsInfoCard } from '../quick-links-stack';
import { ZONOAPPROUTES } from '../constants';
import { SVGS } from '../assets';
import {
  ProductVariants,
  RecentSearchTypes,
  clearAppliedFilter,
  dispatch,
  getSearchKey,
  getSortField,
  getTabsCurrentIndex,
  useAppSelector,
  useGetProductsList,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePagination } from '../helpers';
import { FlashList } from '@shopify/flash-list';
import { useFocusEffect } from '@react-navigation/native';

interface ProductsViewProps {
  navigation: any;
  searchView?: boolean;
}

export const ProductsView: React.FC<ProductsViewProps> = ({
  navigation,
  searchView = false,
}) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const currentIndex = useAppSelector(getTabsCurrentIndex);
  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const searchKey = useAppSelector(getSearchKey);
  const sortField = useAppSelector(getSortField);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const { productsData } = useGetProductsList({
    fetchProducts,
    fetchProductsResponse,
    pageNo: pageNo,
    sortBy: sortField.field,
    sortDirection: sortField.direction,
    resetPageNo: resetPageNo,
    isFetch: currentIndex === 0,
  });

  useEffect(() => {
    if (refreshing) {
      resetPageNo();
    }
  }, [refreshing]);

  const handleEndReached = () => {
    if (!_.isEmpty(fetchProductsResponse?.data?.products) && searchKey === '') {
      nextPage();
    }
  };

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      fetchProductsResponse?.data
    ) {
      if (searchKey !== '' || pageNo === 1) {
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

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
      };
    }, [])
  );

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

  const renderItem = React.useCallback(
    ({ item }) => (
      <ProductsInfoCard
        onPress={(id) => {
          navigation.navigate(ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN, {
            id: id,
          });
        }}
        item={item}
      />
    ),
    []
  );

  return config.loading ? (
    <ActivityIndicator size={'large'} style={{ flex: 1 }} />
  ) : (
    <FlashList
      data={productsList}
      estimatedItemSize={180}
      contentContainerStyle={{ paddingHorizontal: 12 }}
      showsVerticalScrollIndicator={false}
      renderItem={renderItem}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.0001}
      ListFooterComponent={
        config.paginatedLoading && <ActivityIndicator size={'large'} />
      }
      ListEmptyComponent={() => (
        <EmptyStateView
          icon={<SVGS.NoProduct />}
          headerText={"Sorry! We coundn't find any product"}
        />
      )}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};
