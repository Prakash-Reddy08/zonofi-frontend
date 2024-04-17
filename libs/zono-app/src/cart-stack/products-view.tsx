import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  Animated as RNAnimated,
  View,
} from 'react-native';
import { EmptyStateView } from '../common';
import { ProductsInfoCard } from '../quick-links-stack';
import { Strings, ZONOAPPROUTES } from '../constants';
import { SVGS } from '../assets';
import {
  ProductVariants,
  clearAppliedFilter,
  dispatch,
  getActivePoOrderFiles,
  getSelectedPrincipalAccount,
  getUserData,
  store,
  useAppSelector,
  useGetCfaProductsListMutation,
  useGetProductsList,
  useGetProductsListMutation,
  useLazyCollectionListQuery,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePagination } from '../helpers';
import { FlashList } from '@shopify/flash-list/src';
import { colors, fonts, globalStyles } from '../styles';
import { useFocusEffect } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { StatusBar } from 'react-native';
import { ImportSourceEnum, InviteUserType } from '../types';

interface ProductsViewProps {
  navigation: any;
  headerTransparentOnScroll?: RNAnimated.Value;
  absoluteHeaderHeight?: number;
}

const AnimatedFlashList = RNAnimated.createAnimatedComponent(FlashList);
export const ProductsView: React.FC<ProductsViewProps> = ({
  navigation,
  headerTransparentOnScroll,
  absoluteHeaderHeight,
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
  const [fetchProductsByTeamMember, productsByTeamMemberResponse] =
    useGetCfaProductsListMutation();

  const [fetchCart] = useLazyListCartQuery();
  const [collectionList] = useLazyCollectionListQuery();

  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const isSalesRoleEnabled =
    getUserData(store.getState()).inviteUserType === InviteUserType.SALES;
  const cartData = useAppSelector(getActivePoOrderFiles)?.filter(
    (file) => file.importSource === ImportSourceEnum.MANUAL
  );

  const totalManualSkuCounts = cartData?.reduce(
    (totalSKU, currentPO) => totalSKU + (currentPO?.totalItemsCount ?? 0),
    0
  );

  const totalManualOrderValue = cartData?.reduce(
    (totalTax, currentPO) => totalTax + Number(currentPO?.totalWithTax ?? 0),
    0
  );
  const FetchProducts = isSalesRoleEnabled
    ? fetchProductsByTeamMember
    : fetchProducts;
  const FetchProductsResponse = isSalesRoleEnabled
    ? productsByTeamMemberResponse
    : fetchProductsResponse;

  const { productsData } = useGetProductsList({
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
    if (!_.isEmpty(FetchProductsResponse?.data?.products)) {
      nextPage();
    }
  };

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      FetchProductsResponse?.data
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
      FetchProductsResponse,
      FetchProductsResponse?.data?.products,
      () => {}
    );
  }, [FetchProductsResponse]);

  const renderItem = React.useCallback(
    ({ item, index }) => (
      <ProductsInfoCard
        onPress={(id) => {
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN,
            params: { id: id },
          });
        }}
        item={item}
        index={index}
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
    <>
      <StatusBar translucent backgroundColor={'transparent'} />

      <AnimatedFlashList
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
          paddingBottom: globalStyles.pB100.paddingBottom,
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
        <LinearGradient
          colors={Object.values(colors['lightTheme'].shadowWhiteGradient)}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={[
            {
              position: 'absolute',
              bottom: 0,
              width: SCREEN_WIDTH,
              height: SCREEN_HEIGHT * 0.15,
            },
            globalStyles.alignSelfCenter,
            globalStyles.p12,
            globalStyles.pL16,
            globalStyles.pV14,
          ]}
        >
          <LinearGradient
            colors={Object.values(colors['lightTheme'].shadowGreenGradient)}
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 1 }}
            style={[
              {
                position: 'absolute',
                bottom: 2,
                width: SCREEN_WIDTH * 0.95,
                maxWidth: SCREEN_WIDTH * 0.95,
              },
              globalStyles.alignSelfCenter,
              globalStyles.p12,
              globalStyles.borderRd10,
              globalStyles.pL16,
              globalStyles.pV14,
            ]}
          >
            <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
              <View style={[globalStyles.flexColumn]}>
                <Text
                  style={[
                    { color: colors['lightTheme'].white, fontSize: 14 },
                    fonts.ttHovesMedium,
                  ]}
                >
                  {`${totalManualSkuCounts} SKUs · ₹${totalManualOrderValue}`}
                </Text>
                <Text
                  style={[
                    { color: colors['lightTheme'].white, fontSize: 10 },
                    fonts.ttHovesRegular,
                  ]}
                >
                  <Text>Savings from scheme</Text>
                  <Text style={[fonts.ttHovesBold]}>{` ₹${'0'}`}</Text>
                </Text>
              </View>
              <TouchableOpacity
                style={[globalStyles.flexRowAlCenterJcCenter]}
                onPress={navigateToCart}
              >
                <Text
                  style={[
                    { color: colors['lightTheme'].white },
                    globalStyles.ttHovesDemiBold16,
                  ]}
                >
                  {Strings.VIEW_CART}
                </Text>
                <Icon
                  type="antdesign"
                  name="right"
                  size={18}
                  style={{
                    color: colors['lightTheme'].white,
                    marginLeft: globalStyles.mL8.marginLeft,
                  }}
                />
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </LinearGradient>
      )}
    </>
  );
};
