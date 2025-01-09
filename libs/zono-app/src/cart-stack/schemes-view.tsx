import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  Animated as RNAnimated,
  StatusBar,
} from 'react-native';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { SchemesInfoCard } from '../quick-links-stack';
import { colors, globalStyles } from '../styles';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Strings,
  ZONOAPPROUTES,
} from '../constants';
import {
  Scheme,
  clearAppliedFilter,
  dispatch,
  getActivePoOrderFiles,
  getSelectedPrincipalAccount,
  store,
  useAppSelector,
  useGetAllSchemesMutation,
  useGetSchemesList,
  useLazyGetCartQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePagination } from '../helpers';
import { useFocusEffect } from '@react-navigation/native';
import { SVGS } from '../assets';
import { ImportSourceEnum } from '../types';
import { ViewCart } from '../common/bottom-view-cart-card';
import { getFormattedAmount } from '@zonofi/common';

interface SchemesViewProps {
  navigation: any;
  route?: any;
  absoluteHeaderHeight?: number;
  headerTransparentOnScroll?: RNAnimated.Value;
}

export const SchemesView: React.FC<SchemesViewProps> = ({
  navigation,
  route,
  absoluteHeaderHeight,
  headerTransparentOnScroll,
}) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    getCartList();
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetchSchemes, fetchSchemesResponse] = useGetAllSchemesMutation();
  const [fetchCart] = useLazyGetCartQuery();
  const [schemesList, setSchemesList] = useState<Scheme[]>([]);

  const selectedPrincipalAccount = getSelectedPrincipalAccount(
    store.getState()
  );

  const cartData = useAppSelector(getActivePoOrderFiles)?.filter(
    (file) => file.importSource === ImportSourceEnum.MANUAL
  );

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const totalSkuCounts = cartData?.reduce(
    (curSkuCount, order) => curSkuCount + (order?.lines?.length || 0),
    0
  );

  const totalOrderValue = cartData?.reduce(
    (totalTax, currentPO) => totalTax + Number(currentPO?.totalWithTax ?? 0),
    0
  );

  const navigateToCart = () => {
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.CART_SCREEN,
    });
  };

  const { schemesData } = useGetSchemesList({
    fetchSchemes,
    fetchSchemesResponse,
    pageNo: pageNo,
    resetPageNo: resetPageNo,
  });

  const getCartList = () => {
    if (
      !_.isNull(selectedPrincipalAccount?.inviteId) &&
      !_.isEmpty(selectedPrincipalAccount?.inviteId)
    ) {
      fetchCart({
        workspaceId: selectedPrincipalAccount?.principalWorkspaceId || '',
        params: {
          sellerWorkspaceId:
            selectedPrincipalAccount?.principalWorkspaceId || '',
          customerId: selectedPrincipalAccount?.inviteId || '',
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  };

  useEffect(() => {
    if (refreshing) {
      resetPageNo();
    }
  }, [refreshing]);

  const handleEndReached = () => {
    if (!_.isEmpty(fetchSchemesResponse?.data?.promotions)) {
      nextPage();
    }
  };

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      fetchSchemesResponse?.data
    ) {
      if (pageNo === 1) {
        setSchemesList(schemesData);
      } else {
        setSchemesList((prevData) => [...prevData, ...schemesData]);
      }
    }
  }, [schemesData]);

  useEffect(() => {
    paginate(
      fetchSchemesResponse,
      fetchSchemesResponse?.data?.promotions,
      () => {}
    );
  }, [fetchSchemesResponse]);

  useEffect(() => {
    getCartList();
  }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
      };
    }, [])
  );

  const getSchemeSavings = () => {
    let schemeSavings = 0;
    cartData?.[0]?.lines?.map(
      (i) =>
        (schemeSavings += Number(i?.linePrice) - Number(i?.discountedLinePrice))
    );
    return schemeSavings;
  };

  return config.loading ? (
    <ListShimmerLoader
      height={ACTUAL_HEIGHT * 0.2}
      width={ACTUAL_WIDTH * 0.9}
    />
  ) : (
    <>
      <StatusBar translucent backgroundColor={colors['lightTheme'].white} />
      <RNAnimated.FlatList
        data={schemesList}
        style={[globalStyles.mH12]}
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
        contentContainerStyle={{
          paddingBottom:
            totalSkuCounts > 0
              ? globalStyles.pB70.paddingBottom
              : globalStyles.pB20.paddingBottom,
          paddingTop: absoluteHeaderHeight ? absoluteHeaderHeight : 0,
          backgroundColor: colors['lightTheme'].background,
        }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <SchemesInfoCard
            route={route}
            onPress={(id) => {
              navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
                screen: ZONOAPPROUTES.SCHEME_DETAILS_SCREEN,
                params: {
                  id: id,
                  isHideAddToCartOrOrder: route?.params?.isHideAddToCartOrOrder,
                },
              });
            }}
            schemeItem={item}
            isHideAddToCartOrOrder={route?.params?.isHideAddToCartOrOrder}
          />
        )}
        keyExtractor={(item, index) => index.toString()}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.001}
        ListFooterComponent={
          config.paginatedLoading && <ActivityIndicator size={'large'} />
        }
        ListEmptyComponent={() => (
          <EmptyStateView
            icon={<SVGS.NoProduct />}
            headerText={"Sorry! We coundn't find any schemes"}
          />
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
      {totalSkuCounts > 0 && (
        <ViewCart
          totalSkuCounts={totalSkuCounts}
          totalOrderValue={totalOrderValue.toFixed(2)}
          onPress={navigateToCart}
          schemeSavings={getFormattedAmount(getSchemeSavings()) ?? '0'}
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
