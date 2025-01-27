import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, RefreshControl, StatusBar } from 'react-native';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { SchemesInfoCard } from '../quick-links-stack';
import { colors, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, ZONOAPPROUTES } from '../constants';
import {
  Scheme,
  clearAppliedFilter,
  dispatch,
  getSelectedPrincipalAccount,
  store,
  useGetAllSchemesMutation,
  useLazyGetCartQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePagination } from '../helpers';
import {
  RouteProp,
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { SVGS } from '../assets';
import { useGetSchemesList } from '../hooks';
import { FlashList } from '@shopify/flash-list/src';
import { QuickLinksStackParamList } from '../navigation';

interface SchemesViewProps {
  absoluteHeaderHeight?: number;
}

export const SchemesView: React.FC<SchemesViewProps> = ({
  absoluteHeaderHeight,
}) => {
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<QuickLinksStackParamList, 'ProductsScreen'>>();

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

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  useGetSchemesList({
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
        setSchemesList(fetchSchemesResponse?.data?.promotions);
      } else {
        setSchemesList((prevData) => [
          ...prevData,
          ...(fetchSchemesResponse?.data?.promotions || []),
        ]);
      }
    }
  }, [fetchSchemesResponse]);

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

  return config.loading ? (
    <ListShimmerLoader
      height={ACTUAL_HEIGHT * 0.2}
      width={ACTUAL_WIDTH * 0.9}
    />
  ) : (
    <>
      <StatusBar translucent backgroundColor={colors['lightTheme'].white} />
      <FlashList
        data={schemesList}
        style={[globalStyles.mH12]}
        estimatedItemSize={100}
        contentContainerStyle={{
          paddingBottom: globalStyles.pB20.paddingBottom,
          paddingTop: absoluteHeaderHeight ? absoluteHeaderHeight : 0,
          backgroundColor: colors['lightTheme'].background,
        }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <SchemesInfoCard
            route={route}
            onPress={(id) => {
              // @ts-ignore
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
          config.paginatedLoading ? <ActivityIndicator size={'large'} /> : null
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
    </>
  );
};
