import React from 'react';
import './payment-details-card.scss';
import { isEmpty } from 'lodash';
import { FieldState } from '@zonofi/zono-money-store';
import { PaymentFieldKeys } from '../../constants';
import { View, Text } from '../../common';
import { PaymentHeaderCard } from '../payment-header';

interface PaymentDetailsCardProps {
  paymentDetails: FieldState[];
}

export const PaymentDetailsCard: React.FC<PaymentDetailsCardProps> = ({
  paymentDetails,
}) => {
  if (isEmpty(paymentDetails)) return null;

  const sortedPaymentDetails = [...paymentDetails].sort((a, b) => {
    if (a.label.toLowerCase() === PaymentFieldKeys.NARRATION) return 1;
    if (b.label.toLowerCase() === PaymentFieldKeys.NARRATION) return -1;
    return 0;
  });

  return (
    <View>
      <PaymentHeaderCard
        title={'PARSED PAYMENT DETAILS'}
        subtitle={
          'The information below is pre-populated from the uploaded image'
        }
      />
      <View className="payment-details-info-container">
        {sortedPaymentDetails?.map((item) => (
          <View key={item.key}>
            <Text className="payment-details-info-container--label font-semibold">
              {item.label}
            </Text>
            <Text className="payment-details-info-container--value font-semibold">
              {item.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};
