import React from 'react';
import './order-status-badge.scss';
import { Text, View } from '../../common';
import { getOrderStatus, getOrderStatusStyle } from '../../helper';

interface OrderStatusBadgeProps {
  status: string;
}

export const OrderStatusBadge: React.FC<OrderStatusBadgeProps> = ({
  status,
}) => {
  const style = getOrderStatusStyle(status);

  return (
    <View className={`order-status-badge ${style.backgroundClass}`}>
      <Text className={`order-status-text font-medium ${style.textClass}`}>
        {getOrderStatus(status)}
      </Text>
    </View>
  );
};
