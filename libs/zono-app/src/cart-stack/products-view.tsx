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
  getSelectedPrincipalAccount,
  getSortField,
  getTabsCurrentIndex,
  store,
  useAppSelector,
  useGetProductsList,
  useGetProductsListMutation,
  useLazyFilterCollectionListQuery,
  useLazyListCartQuery,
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
    getCartList();
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const [fetchCart] = useLazyListCartQuery();
  const [collectionList] = useLazyFilterCollectionListQuery();
  const currentIndex = useAppSelector(getTabsCurrentIndex);
  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const searchKey = useAppSelector(getSearchKey);
  const sortField = useAppSelector(getSortField);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());

  const { productsData } = useGetProductsList({
    fetchProducts,
    fetchProductsResponse,
    pageNo: pageNo,
    sortBy: sortField.field,
    sortDirection: sortField.direction,
    resetPageNo: resetPageNo,
    isFetch: currentIndex === 0,
  });

  const getCartList = () => {
    if (
      !_.isNull(selectedPrincipal?.inviteId) &&
      !_.isEmpty(selectedPrincipal?.inviteId)
    ) {
      fetchCart({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  };

  useEffect(() => {
    collectionList({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
    });
  }, []);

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
