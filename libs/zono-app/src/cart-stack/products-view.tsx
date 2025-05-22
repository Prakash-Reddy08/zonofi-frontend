import React, { useEffect, useMemo, useState } from 'react';
import { RefreshControl } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { ProductsInfoCard } from '../quick-links-stack';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../constants';
import { SVGS } from '../assets';
import {
  CatalogueView,
  ProductVariants,
  dispatch,
  getCatalogConfig,
  updateAllSelectedItem,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePagination } from '../helpers';
import { FlashList } from '@shopify/flash-list/src';
import { colors, globalStyles } from '../styles';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { useGetProductsList } from '../hooks';
import { QuickLinksStackParamList } from '../navigation';

interface ProductsViewProps {
  absoluteHeaderHeight?: number;
  paddingbottom?: number;
  paddingTop?: number;
  shimmerWidth?: number;
  shimmerHeight?: number;
  screen?: string;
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
  screen = '',
  onTotalProductUpdate = () => {},
  refreshing = false,
  onRefresh,
}) => {
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<QuickLinksStackParamList, 'ProductsScreen'>>();

  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const catalogueConfg = useAppSelector(getCatalogConfig);

  const [lastPageNo, setLastPageNo] = useState<number | null>(null);

  const { productsResponse } = useGetProductsList({
    pageNo: pageNo,
    resetPageNo: resetPageNo,
    screen: screen,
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
      onTotalProductUpdate(Number(productsResponse?.data?.total));
    }
  }, [productsResponse, config]);

  useEffect(() => {
    if (refreshing) {
      resetPageNo();
    }
  }, [refreshing]);

  const handleEndReached = () => {
    if (!_.isEmpty(productsResponse?.data?.products)) {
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
          <ProductsInfoCard
            onProductCardPress={(id) => onProductCardPress(id)}
            isHideAddToCartOrOrder={route?.params?.isHideAddToCartOrOrder}
            item={item}
            index={index}
            screen={screen}
            isShowImg={catalogueConfg === CatalogueView.ListWithImagesView}
            onProductItemPress={(item: number) =>
              dispatch(updateAllSelectedItem(item))
            }
          />
        ),
    [route?.params?.isHideAddToCartOrOrder, screen, catalogueConfg]
  );

  return pageNo === 1 && config.loading ? (
    <ListShimmerLoader
      paddingTop={paddingTop}
      height={shimmerHeight}
      width={shimmerWidth}
    />
  ) : (
    <>
      <StatusBar
        translucent
        backgroundColor={colors['lightTheme'].transparent}
      />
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
              : globalStyles.pB40.paddingBottom,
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
    </>
  );
};
