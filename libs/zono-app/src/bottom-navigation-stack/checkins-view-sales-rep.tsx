import {
  ListInputItemOptions,
  OrderInvoice,
  PoFile,
  getAppliedFilters,
  getSelectedPrincipalAccount,
  getTabsCurrentIndex,
  getUserData,
  useAppSelector,
  useLazyGetVisitsQuery,
  useListPoOrdersMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { getSelectedFilterIds, usePagination } from '../helpers';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  ScrollView,
  View,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import _ from 'lodash';
import { TrackPOCard } from './track-po-card';
import { EmptyStateView, Toast } from '../common';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { InvoiceDownloadModal } from '../order-stack';
import { SVGS } from '../assets';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Strings,
  ZONOAPPROUTES,
} from '../constants';
import { FlashList } from '@shopify/flash-list/src';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Text } from 'react-native';

interface CheckInsViewProps {
  navigate: (id: string) => void;
  paddingTop?: number;
  // dateRange?: any;
}

const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const CheckInsView: React.FC<CheckInsViewProps> = ({
  navigate,
  paddingTop = 0,
  // dateRange,
}) => {
  const [refreshing, setRefreshing] = React.useState(false);
  const { id } = useAppSelector(getUserData);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetchVisits, visitsResponse] = useLazyGetVisitsQuery();

  const currentTabConfig = useAppSelector(getTabsCurrentIndex);
  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.ORDERS_SCREEN];

  React.useEffect(() => {
    if (id) {
      fetchVisits({
        startDate: moment().subtract(30, 'days').toString(),
        endDate: moment().toString(),
        userId: id,
      });
    }
  }, [id]);

  const numbersArray = Array.from({ length: 5 }, (_, index) => index + 1);

  return visitsResponse?.isLoading ? (
    <ScrollView
      contentContainerStyle={{ alignItems: 'center', paddingTop: paddingTop }}
    >
      {numbersArray.map((val) => (
        <ShimmerView
          height={ACTUAL_HEIGHT * 0.25}
          width={ACTUAL_WIDTH * 0.9}
          visible={false}
          shimmerStyle={{ marginVertical: 10, borderRadius: 20 }}
        />
      ))}
    </ScrollView>
  ) : (
    <React.Fragment>
      <FlashList
        data={visitsResponse?.data ? visitsResponse.data : []}
        showsVerticalScrollIndicator={false}
        estimatedItemSize={100}
        contentContainerStyle={{
          paddingTop: paddingTop,
          paddingHorizontal: 12,
        }}
        renderItem={({ item }) => (
          <View style={{ backgroundColor: 'red' }}>
            <Text>{item.customerId}</Text>
            <Text>{item.lat}</Text>
            <Text>{item.lng}</Text>
            <Text>{item.userId}</Text>
          </View>
        )}
        //   onEndReached={() => handleEndReached()}
        onEndReachedThreshold={0.0001}
        ListEmptyComponent={() =>
          !(visitsResponse?.isUninitialized || visitsResponse?.isLoading) &&
          _.isEmpty(visitsResponse?.data) && (
            <EmptyStateView
              icon={<SVGS.NoProduct />}
              headerText={Strings.NO_POS_FOUND}
            />
          )
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </React.Fragment>
  );
};
