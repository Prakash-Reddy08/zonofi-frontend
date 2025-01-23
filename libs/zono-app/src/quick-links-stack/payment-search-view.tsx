import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import { PaymentList, RecentSearchTypes } from '@zonofi/seller-rtk-store';
import React, { Ref } from 'react';
import { SearchView } from '../common';
import { ZONOAPPROUTES } from '../constants';
import { useGetPayment } from '../hooks';
import { globalStyles } from '../styles';
import { DateRangeInString } from '../types';
import { PaymentCard } from './payment-card';

interface PaymentSearchViewProps {
  dateRange?: DateRangeInString;
  searchRef?: Ref<BottomSheetModal>;
}

export const PaymentSearchView: React.FC<PaymentSearchViewProps> = ({
  dateRange,
  searchRef,
}) => {
  const { data, isLoading } = useGetPayment({
    dateRange,
    isSearchModal: true,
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

  const renderPaymentCard = (item: PaymentList) => (
    <PaymentCard
      key={item.id}
      item={item}
      onPress={onPress}
      containerStyle={[globalStyles.mH0]}
    />
  );

  return (
    <SearchView<PaymentList>
      recentSearchType={RecentSearchTypes.PAYMENT}
      searchedResponseItems={data}
      isLoading={isLoading}
      recordsFound={data.length}
      searchListElement={renderPaymentCard}
    />
  );
};
