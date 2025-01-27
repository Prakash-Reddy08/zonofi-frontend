import React, { useEffect, useState } from 'react';
import { ActivityIndicator, RefreshControl, StatusBar } from 'react-native';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { SchemesInfoCard } from '../quick-links-stack';
import { colors, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, ZONOAPPROUTES } from '../constants';
import { Scheme, useGetAllSchemesMutation } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePagination } from '../helpers';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { SVGS } from '../assets';
import { useGetSchemesList } from '../hooks';
import { FlashList } from '@shopify/flash-list/src';
import { QuickLinksStackParamList } from '../navigation';

interface SchemesViewProps {
  absoluteHeaderHeight?: number;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export const SchemesView: React.FC<SchemesViewProps> = ({
  absoluteHeaderHeight,
  refreshing = false,
  onRefresh,
}) => {
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<QuickLinksStackParamList, 'ProductsScreen'>>();

  const [fetchSchemes, fetchSchemesResponse] = useGetAllSchemesMutation();

  const [schemesList, setSchemesList] = useState<Scheme[]>([]);

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  useGetSchemesList({
    fetchSchemes,
    fetchSchemesResponse,
    pageNo: pageNo,
    resetPageNo: resetPageNo,
  });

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
        estimatedItemSize={100}
        contentContainerStyle={{
          paddingHorizontal: 14,
          paddingTop: absoluteHeaderHeight ? absoluteHeaderHeight : 0,
          paddingBottom: globalStyles.pB20.paddingBottom,
          backgroundColor: colors['lightTheme'].background,
        }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <SchemesInfoCard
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
