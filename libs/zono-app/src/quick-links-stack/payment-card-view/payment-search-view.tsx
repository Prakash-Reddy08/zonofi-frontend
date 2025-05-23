import React from 'react';
import { PaymentList, RecentSearchTypes } from '@zonofi/seller-rtk-store';
import { SearchView } from '../../common';
import { useGetPayment } from '../../hooks';
import { globalStyles } from '../../styles';
import { PaymentCard } from './payment-card';

interface PaymentSearchViewProps {
  onPress: (id: string) => void;
}

export const PaymentSearchView: React.FC<PaymentSearchViewProps> = ({
  onPress,
}) => {
  const { data, isLoading } = useGetPayment(true);
  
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
