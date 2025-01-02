import { FlashList } from '@shopify/flash-list/src';
import {
  clearAppliedFilter,
  dispatch,
  PaymentList,
} from '@zonofi/seller-rtk-store';
import { RefreshControl } from 'react-native';
import { SVGS } from '../assets';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { useGetPayment } from '../hooks';
import { DateRangeInString } from '../types';
import { PaymentCard } from './payment-card';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { ZONOAPPROUTES } from '../constants';
import { useCallback } from 'react';
import { globalStyles } from '../styles';

interface Props {
  dateRange: DateRangeInString;
  setDatesChanged?: (val: boolean) => void;
  datesChanged?: boolean;
}

export const PaymentView: React.FC<Props> = ({
  dateRange,
  setDatesChanged,
  datesChanged,
}) => {
  const { data, handleEndReached, refreshing, onRefresh, isLoading } =
    useGetPayment({
      dateRange,
      setDatesChanged,
      datesChanged,
    });

  const navigation = useNavigation();
  const onPress = (id: string) => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.PAYMENT_DETAILS_SCREEN,
      params: {
        id,
      },
    });
  };

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
      };
    }, [])
  );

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
          headerText={"Sorry! We coundn't find any payment"}
        />
      )}
    />
  );
};
