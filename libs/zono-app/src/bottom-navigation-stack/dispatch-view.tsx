import React from 'react';
import { RefreshControl } from 'react-native';
import { FlashList } from '@shopify/flash-list/src';
import { DispatchList } from '@zonofi/seller-rtk-store';
import { SVGS } from '../assets';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { useGetDispatchList } from '../hooks';
import { useNavigation } from '@react-navigation/native';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Strings,
  ZONOAPPROUTES,
} from '../constants';
import { DispatchNoteCard } from '../quick-links-stack';

interface Props {}

export const DispatchView: React.FC<Props> = () => {
  const { data, handleEndReached, refreshing, onRefresh, isLoading } =
    useGetDispatchList();

  const navigation = useNavigation();

  const onPress = (id: string) => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
      screen: ZONOAPPROUTES.DISPATCH_DETAILS_SCREEN,
      params: {
        id: id,
      },
    });
  };

  const renderItem = ({ item }: { item: DispatchList }) => {
    return <DispatchNoteCard item={item} onPress={onPress} />;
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
        paddingBottom: 50,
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
