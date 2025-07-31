import React from 'react';
import './payment-method-list.scss';
import { View } from '../../common';
import { HeaderCard } from '../../components';

export const PaymentMethodsList: React.FC = () => {
  return (
    <View className="payment-method-list-container">
      <HeaderCard
        title={'Receive Payment To'}
        subtitle={'Receive funds via UPI, bank account, or both'}
      />
    </View>
  );
};
