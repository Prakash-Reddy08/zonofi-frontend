import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, RefreshControl } from 'react-native';
import { EmptyStateView } from '../common';
import { ProductsInfoCard } from '../quick-links-stack';
import { ZONOAPPROUTES } from '../constants';
import { SVGS } from '../assets';
import {
  ProductVariants,
  clearAppliedFilter,
  dispatch,
  getSelectedPrincipalAccount,
  store,
  useGetProductsList,
  useGetProductsListMutation,
  useLazyFilterCollectionListQuery,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePagination } from '../helpers';
import { FlashList } from '@shopify/flash-list/src';
import { globalStyles } from '../styles';
import { useFocusEffect } from '@react-navigation/native';

interface ProductsViewProps {
  navigation: any;
}

export const ProductsView: React.FC<ProductsViewProps> = ({ navigation }) => {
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

  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());

  const { productsData } = useGetProductsList({
    fetchProducts,
    fetchProductsResponse,
    pageNo: pageNo,
    resetPageNo: resetPageNo,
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
    if (!_.isEmpty(fetchProductsResponse?.data?.products)) {
      nextPage();
    }
  };

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      fetchProductsResponse?.data
    ) {
      if (pageNo === 1) {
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

  const renderItem = React.useCallback(
    ({ item }) => (
      <ProductsInfoCard
        onPress={(id) => {
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN,
            params: { id: id },
          });
        }}
        item={item}
      />
    ),
    []
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
      };
    }, [])
  );

  return config.loading ? (
    <ActivityIndicator size={'large'} style={{ flex: 1 }} />
  ) : (
    <FlashList
      data={productsList}
      estimatedItemSize={180}
      contentContainerStyle={{
        paddingHorizontal: 12,
        paddingBottom: globalStyles.pB100.paddingBottom,
      }}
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
