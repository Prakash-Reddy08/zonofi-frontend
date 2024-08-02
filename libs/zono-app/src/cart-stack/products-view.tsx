import React, { useCallback, useEffect, useState } from 'react';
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
  ProductVariants,
  clearAppliedFilter,
  dispatch,
  getActivePoOrderFiles,
  getAllSelectedItems,
  getCategoriesList,
  getIsDistributorFlow,
  getSelectedPrincipalAccount,
  store,
  updateAllSelectedItem,
  updateCategoriesChipList,
  useAppSelector,
  useGetCfaProductsListMutation,
  useGetLoggedInUserType,
  useGetProductsList,
  useGetProductsListMutation,
  useLazyCollectionListQuery,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import _, { isUndefined } from 'lodash';
import { usePagination } from '../helpers';
import { FlashList } from '@shopify/flash-list/src';
import { colors, globalStyles } from '../styles';
import { useFocusEffect } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { ImportSourceEnum, InviteUserType } from '../types';
import { ViewCart } from '../common/bottom-view-cart-card';
import { getFormattedAmount } from '@zonofi/common';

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

  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const [fetchProductsByTeamMember, productsByTeamMemberResponse] =
    useGetCfaProductsListMutation();

  const [fetchCart] = useLazyListCartQuery();
  const [collectionList] = useLazyCollectionListQuery();

  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());

  const loggedInUserType = useGetLoggedInUserType();
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);
  const isNotDistributor = loggedInUserType !== InviteUserType.DISTRIBUTOR;
  const allSelectedItems = useAppSelector(getAllSelectedItems);

  const cartData = useAppSelector(getActivePoOrderFiles)?.filter(
    (file) => file.importSource === ImportSourceEnum.MANUAL
  );

  const CategoryList = useAppSelector(getCategoriesList);

  const totalManualSkuCounts = cartData?.[0]?.skuCount;

  const totalManualOrderValue = cartData?.reduce(
    (totalTax, currentPO) => totalTax + Number(currentPO?.totalWithTax ?? 0),
    0
  );
  const FetchProducts =
    isNotDistributor && isDistributorFlow
      ? fetchProductsByTeamMember
      : fetchProducts;

  const FetchProductsResponse =
    isNotDistributor && isDistributorFlow
      ? productsByTeamMemberResponse
      : fetchProductsResponse;

  const { productsData, totalProducts } = useGetProductsList({
    fetchProducts: FetchProducts,
    fetchProductsResponse: FetchProductsResponse,
    pageNo: pageNo,
    resetPageNo: resetPageNo,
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
      const tree =
        !isUndefined(FetchProductsResponse?.data?.categoryTree) &&
        FetchProductsResponse?.data?.categoryTree?.length > 0
          ? FetchProductsResponse?.data?.categoryTree
          : [];

      let allCategories = [
        {
          id: '',
          name: 'All',
          categoryCode: '',
          children: [],
        },
      ];

      tree?.map((i) => {
        if (i?.children?.length > 0) {
          i?.children?.map((i) => allCategories.push(i));
        }
      });

      if (allCategories?.length === 1) {
        allCategories = [];
      }

      dispatch(updateCategoriesChipList(allCategories));
    }
  }, [FetchProductsResponse]);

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
    if (
      !config.loading &&
      !config.paginatedLoading &&
      FetchProductsResponse?.data
    ) {
      let updatedProducts: ProductVariants[];
      onTotalProductUpdate(totalProducts);
      if (screen === 'product') {
        updatedProducts = productsData.map((product) => ({
          ...product,
          isSelected: allSelectedItems.some(
            (existingItem) => existingItem.id === product.id
          ),
        }));
      } else {
        updatedProducts = productsData;
      }

      if (pageNo === 1) {
        setProductsList(updatedProducts);
      } else {
        setProductsList((prevData) => [...prevData, ...updatedProducts]);
      }
    }
  }, [FetchProductsResponse, config, allSelectedItems, screen, pageNo]);

  useEffect(() => {
    if (screen !== 'product') {
      collectionList({
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      });
    }
  }, [screen]);

  useEffect(() => {
    if (refreshing) {
      resetPageNo();
    }
  }, [refreshing]);

  const handleEndReached = () => {
    if (!_.isEmpty(FetchProductsResponse?.data?.products)) {
      nextPage();
    }
  };

  useEffect(() => {
    paginate(
      FetchProductsResponse,
      FetchProductsResponse?.data?.products,
      () => {}
    );
  }, [FetchProductsResponse]);

  const onProductCardPress = (id: number) => {
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN,
      params: { id: id },
    });
  };

  const renderItem = React.useCallback(
    ({ item, index }) => (
      <ProductsInfoCard
        onProductCardPress={(id) => onProductCardPress(id)}
        isHideAddToCartOrOrder={route?.params?.isHideAddToCartOrOrder}
        item={item}
        index={index}
        screen={screen}
        onProductItemPress={(item: ProductVariants) =>
          dispatch(updateAllSelectedItem(item))
        }
      />
    ),
    [screen]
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

      {totalManualSkuCounts > 0 && (
        <ViewCart
          totalSkuCounts={totalManualSkuCounts}
          totalOrderValue={totalManualOrderValue}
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
