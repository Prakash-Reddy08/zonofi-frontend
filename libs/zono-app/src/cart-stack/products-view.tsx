import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  Animated as RNAnimated,
} from 'react-native';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { ProductsInfoCard } from '../quick-links-stack';
import { Strings, ZONOAPPROUTES } from '../constants';
import { SVGS } from '../assets';
import {
  CatalogueView,
  CategoryChildren,
  ProductVariants,
  clearAppliedFilter,
  dispatch,
  getActivePoOrderFiles,
  getCatalogConfig,
  getCategoriesList,
  getSelectedPrincipalAccount,
  store,
  updateAllSelectedItem,
  updateCategoriesChipList,
  useAppSelector,
  useLazyGetCartQuery,
} from '@zonofi/seller-rtk-store';
import _, { isUndefined } from 'lodash';
import { usePagination } from '../helpers';
import { FlashList } from '@shopify/flash-list/src';
import { colors, globalStyles } from '../styles';
import { useFocusEffect } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { ImportSourceEnum } from '../types';
import { ViewCart } from '../common/bottom-view-cart-card';
import { getFormattedAmount } from '@zonofi/common';
import { useGetProductsList } from '../hooks';

interface ProductsViewProps {
  navigation: any;
  route?: any;
  headerTransparentOnScroll?: RNAnimated.Value;
  absoluteHeaderHeight?: number;
  paddingbottom?: number;
  paddingTop?: number;
  shimmerWidth?: number;
  shimmerHeight?: number;
  screen?: string;
  onTotalProductUpdate?: (totalProduct: number) => void;
}

const AnimatedFlashList = RNAnimated.createAnimatedComponent(FlashList);

export const ProductsView: React.FC<ProductsViewProps> = ({
  navigation,
  route,
  headerTransparentOnScroll,
  absoluteHeaderHeight,
  paddingbottom,
  paddingTop = 0,
  shimmerWidth,
  shimmerHeight,
  screen = '',
  onTotalProductUpdate = () => {},
}) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    if (screen !== 'product') {
      getCartList();
    }
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetchCart] = useLazyGetCartQuery();

  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const catalogueConfg = useAppSelector(getCatalogConfig);

  const [lastPageNo, setLastPageNo] = useState<number | null>(null);

  const cartData = useAppSelector(getActivePoOrderFiles)?.filter(
    (file) => file.importSource === ImportSourceEnum.MANUAL
  );

  const CategoryList = useAppSelector(getCategoriesList);
  const totalManualSkuCounts = cartData?.[0]?.skuCount;

  const totalManualOrderValue = cartData?.reduce(
    (totalTax, currentPO) => totalTax + Number(currentPO?.totalWithTax ?? 0),
    0
  );

  const { productsResponse } = useGetProductsList({
    pageNo: pageNo,
    resetPageNo: resetPageNo,
    screen: screen,
  });

  const navigateToCart = () => {
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.CART_SCREEN,
    });
  };

  const getSchemeSavings = () => {
    let schemeSavings = 0;
    cartData?.[0]?.lines?.map(
      (i) =>
        (schemeSavings += Number(i?.linePrice) - Number(i?.discountedLinePrice))
    );
    return schemeSavings;
  };

  useEffect(() => {
    if (CategoryList?.length === 0) {
      const rootCategoryChildren =
        productsResponse?.data?.categoryTree?.find(
          (category) => category.categoryCode === '__root_category__'
        )?.children || [];

      const allCategories: CategoryChildren[] = rootCategoryChildren.length
        ? [
            {
              id: '',
              name: 'All',
              categoryCode: '',
              children: [],
            },
            ...rootCategoryChildren,
          ]
        : [];

      dispatch(updateCategoriesChipList(allCategories));
    }
  }, [productsResponse]);

  const getCartList = () => {
    if (
      !_.isNull(selectedPrincipal?.inviteId) &&
      !_.isEmpty(selectedPrincipal?.inviteId)
    ) {
      fetchCart({
        workspaceId: String(selectedPrincipal?.principalWorkspaceId),
        params: {
          sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || '',
          customerId: selectedPrincipal?.inviteId || '',
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  };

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

  useEffect(() => {
    getCartList();
  }, []);

  const onProductCardPress = (id: number) => {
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
    [screen, catalogueConfg, route]
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
      };
    }, [])
  );

  return pageNo === 1 && config.loading ? (
    <ListShimmerLoader
      paddingTop={paddingTop}
      height={shimmerHeight}
      width={shimmerWidth}
    />
  ) : (
    <>
      <StatusBar translucent backgroundColor={'transparent'} />
      <AnimatedFlashList
        extraData={productsList}
        data={productsList}
        onScroll={RNAnimated.event(
          [
            {
              nativeEvent: {
                contentOffset: {
                  y: headerTransparentOnScroll,
                },
              },
            },
          ],
          {
            useNativeDriver: true,
          }
        )}
        estimatedItemSize={180}
        contentContainerStyle={{
          paddingHorizontal: 14,
          paddingTop: absoluteHeaderHeight ? absoluteHeaderHeight : 0,
          paddingBottom:
            paddingbottom !== undefined
              ? paddingbottom
              : totalManualSkuCounts > 0
              ? globalStyles.pB70.paddingBottom
              : globalStyles.pB20.paddingBottom,
          backgroundColor: colors['lightTheme'].background,
        }}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.0001}
        ListFooterComponent={
          config.paginatedLoading ? <ActivityIndicator size={'large'} /> : <></>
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

      {totalManualSkuCounts > 0 && (
        <ViewCart
          totalSkuCounts={totalManualSkuCounts}
          totalOrderValue={totalManualOrderValue?.toFixed(2)}
          schemeSavings={getFormattedAmount(getSchemeSavings()) ?? '0'}
          onPress={navigateToCart}
          disabled={totalManualSkuCounts === 0}
          buttonText={Strings.VIEW_CART}
          gradientColors={Object.values(
            colors['lightTheme'].shadowGreenGradient
          )}
          gradientStyles={[
            {
              bottom: 2,
            },
          ]}
        />
      )}
    </>
  );
};
