import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { PaymentList, RecentSearchTypes } from '@zonofi/seller-rtk-store';
import React, { Ref, useCallback } from 'react';
import { SearchView } from '../common';
import { useGetPayment } from '../hooks';
import { DateRange } from '../types';
import { PaymentCard } from './payment-card';
import { globalStyles } from '../styles';

interface PaymentSearchViewProps {
  dateRange?: DateRange;
  searchRef?: Ref<BottomSheetModal>;
}

export const PaymentSearchView: React.FC<PaymentSearchViewProps> = ({
  dateRange,
  searchRef,
}) => {
  const { data, isLoading } = useGetPayment({
    dateRange,
  });

  const onPress = () => {
    //@ts-ignore
    // searchRef.current?.close();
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
