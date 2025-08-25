import React, { useCallback } from 'react';
import { RefreshControl } from 'react-native';
import { FlashList } from '@shopify/flash-list/src';
import {
  DispatchList,
  ListFilterKeys,
  MobileSiftScreen,
  clearMobileAppliedFiltersByScreen,
  dispatch,
  updateAllSelectedItem,
  updateMobileFiltersByScreen,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../assets';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { useGetDispatchList } from '../hooks';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, ZONOAPPROUTES } from '../constants';
import { DispatchNoteCard } from '../quick-links-stack';
import { Strings } from '../locales';

interface DispatchViewProps {
  paddingBottom?: number;
  needCustomerFilter?: boolean;
  thread_customerId?: string;
  requiredSelection?: boolean;
}

export const DispatchView: React.FC<DispatchViewProps> = (props) => {
  const {
    paddingBottom = 50,
    needCustomerFilter = true,
    thread_customerId = '',
    requiredSelection = false,
  } = props;
  const { data, handleEndReached, refreshing, onRefresh, isLoading } =
    useGetDispatchList(needCustomerFilter, thread_customerId);

  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(updateAllSelectedItem({}));
        dispatch(
          updateMobileFiltersByScreen({
            screen: MobileSiftScreen.DISPATCH,
            filter: {
              listFilter: {
                [ListFilterKeys.DispatchStatus]: {
                  multiSelect: false,
                  value: [],
                },
              },
            },
          }),
        );
        dispatch(
          clearMobileAppliedFiltersByScreen({
            screen: MobileSiftScreen.DISPATCH,
          }),
        );
      };
    }, []),
  );

  const onPress = (item: DispatchList) => {
    if (requiredSelection) {
      dispatch(updateAllSelectedItem(item));
    } else {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
        screen: ZONOAPPROUTES.DISPATCH_DETAILS_SCREEN,
        params: {
          id: item?.id,
        },
      });
    }
  };

  const renderItem = ({ item }: { item: DispatchList }) => {
    return (
      <DispatchNoteCard
        item={item}
        onPress={onPress}
        requiredSelection={requiredSelection}
      />
    );
  };

  return isLoading ? (
    <ListShimmerLoader
      height={ACTUAL_HEIGHT * 0.18}
      width={ACTUAL_WIDTH * 0.92}
    />
  ) : (
    <FlashList
      data={data}
      renderItem={renderItem}
      onEndReached={handleEndReached}
      estimatedItemSize={170}
      onEndReachedThreshold={0.2}
      contentContainerStyle={{
        paddingTop: 4,
        paddingHorizontal: 16,
        paddingBottom: paddingBottom,
      }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      ListEmptyComponent={() => (
        <EmptyStateView
          icon={<SVGS.NoProduct />}
          headerText={Strings.SORRY_NO_DISPATCH_FOUND}
        />
      )}
      showsVerticalScrollIndicator={false}
    />
  );
};
