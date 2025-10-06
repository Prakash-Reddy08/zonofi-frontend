import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { RefreshControl } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../constants';
import { ProductCard } from '../quick-links-stack';
import { SVGS } from '../assets';
import {
  MobileSiftScreen,
  ProductVariants,
  clearMobileAppliedFiltersByScreen,
  dispatch,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { usePagination } from '../helpers';
import { FlashList } from '@shopify/flash-list/src';
import { colors, globalStyles } from '../styles';
import {
  RouteProp,
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { useGetProductsList } from '../hooks';
import { QuickLinksStackParamList } from '../navigation';
import { Strings } from '../locales';

interface ProductsViewProps {
  absoluteHeaderHeight?: number;
  paddingbottom?: number;
  paddingTop?: number;
  shimmerWidth?: number;
  shimmerHeight?: number;
  onTotalProductUpdate?: (totalProduct: number) => void;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export const ProductsView: React.FC<ProductsViewProps> = ({
  absoluteHeaderHeight,
  paddingbottom,
  paddingTop = 0,
  shimmerWidth = ACTUAL_WIDTH * 0.92,
  shimmerHeight,
  onTotalProductUpdate = () => {},
  refreshing = false,
  onRefresh,
}) => {
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<QuickLinksStackParamList, 'ProductsScreen'>>();

  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const [lastPageNo, setLastPageNo] = useState<number | null>(null);

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const { productsResponse } = useGetProductsList({
    pageNo: pageNo,
    resetPageNo: resetPageNo,
  });

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(
          clearMobileAppliedFiltersByScreen({
            screen: MobileSiftScreen.PRODUCTS,
          })
        );
      };
    }, [])
  );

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
      onTotalProductUpdate(Number(productsResponse?.data?.total));
    }
  }, [productsResponse, config]);

  useEffect(() => {
    if (refreshing) {
      resetPageNo();
    }
  }, [refreshing]);

  const handleEndReached = () => {
    if (!isEmpty(productsResponse?.data?.products)) {
      nextPage();
    }
  };

  useEffect(() => {
    paginate(productsResponse, productsResponse?.data?.products, () => {});
  }, [productsResponse]);

  const onProductCardPress = (id: number) => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
      screen: ZONOAPPROUTES.ADD_PRODUCT_SCREEN,
      params: { id: id },
    });
  };

  const renderItem = useMemo(
    () =>
      ({ item, index }: { item: ProductVariants; index: number }) =>
        (
          <ProductCard
            key={item?.productVariantId}
            item={item}
            onProductCardPress={(id) => onProductCardPress(id)}
            isHideAddToCartOrOrder={route?.params?.isHideAddToCartOrOrder}
          />
        ),
    [route?.params?.isHideAddToCartOrOrder]
  );

  return pageNo === 1 && config.loading ? (
    <ListShimmerLoader
      paddingTop={paddingTop}
      height={shimmerHeight}
      width={shimmerWidth}
    />
  ) : (
    <FlashList
      extraData={productsList}
      data={productsList}
      estimatedItemSize={180}
      contentContainerStyle={{
        paddingHorizontal: 14,
        paddingTop: absoluteHeaderHeight ? absoluteHeaderHeight : 10,
        paddingBottom:
          paddingbottom !== undefined
            ? paddingbottom
            : globalStyles.pB50.paddingBottom,
        backgroundColor: colors['lightTheme'].background,
      }}
      showsVerticalScrollIndicator={false}
      renderItem={renderItem}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.001}
      ListFooterComponent={
        config.paginatedLoading ? (
          <ActivityIndicator size={'small'} style={[globalStyles.mT4]} />
        ) : null
      }
      ListEmptyComponent={() => (
        <EmptyStateView
          icon={<SVGS.NoProduct />}
          headerText={Strings.NO_PRODUCT_FOUND}
        />
      )}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};
