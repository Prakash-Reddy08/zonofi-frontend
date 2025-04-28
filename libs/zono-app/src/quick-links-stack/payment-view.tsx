import { FlashList } from '@shopify/flash-list/src';
import { PaymentList } from '@zonofi/seller-rtk-store';
import { RefreshControl } from 'react-native';
import { SVGS } from '../assets';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { useGetPayment } from '../hooks';
import { PaymentCard } from './payment-card';
import { useNavigation } from '@react-navigation/native';
import { ZONOAPPROUTES } from '../constants';
import React from 'react';
import { Strings } from '../locales';

interface Props {}

export const PaymentView: React.FC<Props> = () => {
  const { data, handleEndReached, refreshing, onRefresh, isLoading } =
    useGetPayment();

  const navigation = useNavigation();
  const onPress = (id: string) => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.PAYMENT_DETAILS_SCREEN,
      params: {
        id,
        screen: ZONOAPPROUTES.DAYBOOK_SCREEN,
      },
    });
  };

  const renderItem = ({ item }: { item: PaymentList }) => {
    return <PaymentCard item={item} onPress={onPress} />;
  };

  return isLoading ? (
    <ListShimmerLoader />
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
      }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      ListEmptyComponent={() => (
        <EmptyStateView
          icon={<SVGS.NoProduct />}
          headerText={Strings.SORRY_NO_PAYMENT_FOUND}
        />
      )}
    />
  );
};
