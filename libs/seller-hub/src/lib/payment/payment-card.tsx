import React from 'react';
import './payment-card.scss';
import { View } from '../common';
import { Payment } from '@zonofi/zono-money-store';

interface PaymentCardProps {
  data: Payment;
  onCardPress?: () => void;
}

export const PaymentCard: React.FC<PaymentCardProps> = ({
  data,
  onCardPress,
}) => {
  return <View className="payment-card-container"></View>;
};
