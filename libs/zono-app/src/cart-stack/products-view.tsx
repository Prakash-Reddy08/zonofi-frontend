import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, RefreshControl } from 'react-native';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { ProductsInfoCard } from '../quick-links-stack';
import { Strings, ZONOAPPROUTES } from '../constants';
import { SVGS } from '../assets';
import {
  CatalogueView,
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
import _ from 'lodash';
import { usePagination } from '../helpers';
import { FlashList } from '@shopify/flash-list/src';
import { colors, globalStyles } from '../styles';
import {
  RouteProp,
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { ViewCart } from '../common/bottom-view-cart-card';
import { getFormattedAmount } from '@zonofi/common';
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
}

export const ProductsView: React.FC<ProductsViewProps> = ({
  absoluteHeaderHeight,
  paddingbottom,
  paddingTop = 0,
  shimmerWidth,
  shimmerHeight,
  screen = '',
  onTotalProductUpdate = () => {},
}) => {
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<QuickLinksStackParamList, 'ProductsScreen'>>();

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

  const cartData = useAppSelector(getActivePoOrderFiles);

  const CategoryList = useAppSelector(getCategoriesList);
  const totalSkuCounts = cartData?.reduce(
    (curSkuCount, order) => curSkuCount + (order?.lines?.length || 0),
    0
  );

  const totalOrderValue = cartData?.reduce(
    (totalTax, currentPO) => totalTax + Number(currentPO?.totalWithTax ?? 0),
    0
  );

  const { productsResponse } = useGetProductsList({
    pageNo: pageNo,
    resetPageNo: resetPageNo,
    screen: screen,
  });

  const navigateToCart = () => {
    // @ts-ignore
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
      <FlashList
        extraData={productsList}
        data={productsList}
        estimatedItemSize={180}
        contentContainerStyle={{
          paddingHorizontal: 14,
          paddingTop: absoluteHeaderHeight ? absoluteHeaderHeight : 0,
          paddingBottom:
            paddingbottom !== undefined
              ? paddingbottom
              : totalSkuCounts > 0
              ? globalStyles.pB70.paddingBottom
              : globalStyles.pB20.paddingBottom,
          backgroundColor: colors['lightTheme'].background,
        }}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.0001}
        ListFooterComponent={
          config.paginatedLoading ? <ActivityIndicator size={'large'} /> : null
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

      {totalSkuCounts > 0 && (
        <ViewCart
          totalSkuCounts={totalSkuCounts}
          totalOrderValue={totalOrderValue?.toFixed(2)}
          schemeSavings={getFormattedAmount(getSchemeSavings()) ?? '0'}
          onPress={navigateToCart}
          disabled={totalSkuCounts === 0}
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
