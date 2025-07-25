import React from 'react';
import './payment-header-card.scss';
import { View, Text } from '../../common';

interface PaymentHeaderCardProps {
  title: string;
  subtitle: string;
}

export const PaymentHeaderCard: React.FC<PaymentHeaderCardProps> = ({
  title,
  subtitle,
}) => {
  return (
    <View>
      <Text className="payment-detail-header font-semibold">{title}</Text>
      <Text className="payment-detail-sub-header font-regular">{subtitle}</Text>
    </View>
  );
};
