import React, { useCallback } from 'react';
import { RefreshControl } from 'react-native';
import { FlashList } from '@shopify/flash-list/src';
import {
  ListFilterKeys,
  MobileSiftScreen,
  PaymentList,
  clearMobileAppliedFiltersByScreen,
  dispatch,
  updateAllSelectedItem,
  updateMobileFiltersByScreen,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../../assets';
import { EmptyStateView, ListShimmerLoader } from '../../common';
import { useGetPayment } from '../../hooks';
import { PaymentCard } from './payment-card';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { ACTUAL_HEIGHT, ZONOAPPROUTES } from '../../constants';
import { Strings } from '../../locales';

interface PaymentViewProps {
  requireSelection?: boolean;
  paddingBottom?: number;
}

export const PaymentView: React.FC<PaymentViewProps> = (props) => {
  const { requireSelection = false, paddingBottom = 10 } = props;
  const { data, handleEndReached, refreshing, onRefresh, isLoading } =
    useGetPayment();

  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(updateAllSelectedItem({}));
        dispatch(
          updateMobileFiltersByScreen({
            screen: MobileSiftScreen.PAYMENTS,
            filter: {
              listFilter: {
                [ListFilterKeys.PaymentStatus]: {
                  multiSelect: false,
                  value: [],
                },
              },
            },
          }),
        );
        dispatch(
          clearMobileAppliedFiltersByScreen({
            screen: MobileSiftScreen.PAYMENTS,
          }),
        );
      };
    }, []),
  );

  const onPress = (item: PaymentList) => {
    if (requireSelection) {
      dispatch(updateAllSelectedItem(item));
    } else {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
        screen: ZONOAPPROUTES.PAYMENT_DETAILS_SCREEN,
        params: {
          id: item?.id,
          screen: ZONOAPPROUTES.DAYBOOK_SCREEN,
        },
      });
    }
  };

  const renderItem = ({ item }: { item: PaymentList }) => {
    return (
      <PaymentCard
        item={item}
        onPress={onPress}
        requireSelection={requireSelection}
      />
    );
  };

  return isLoading ? (
    <ListShimmerLoader height={ACTUAL_HEIGHT * 0.18} />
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
          headerText={Strings.SORRY_NO_PAYMENT_FOUND}
        />
      )}
      showsVerticalScrollIndicator={false}
    />
  );
};
