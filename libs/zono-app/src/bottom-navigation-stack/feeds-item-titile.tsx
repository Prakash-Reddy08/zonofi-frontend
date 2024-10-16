import React from 'react';
import { OrderStatus } from '../types';
import { Strings } from '../constants';

interface FeedsItemTitleProps {
  status: OrderStatus;
  userName: string;
}

export const FeedsItemTitle: React.FC<FeedsItemTitleProps> = ({
  status,
  userName = '',
}) => {
  const getOrderText = (status: OrderStatus, userName?: string) => {
    switch (status) {
      case OrderStatus.ADDING_ITEMS:
        return Strings.DRAFT_ORDER;
      case OrderStatus.WAITING_FOR_CONFIRMATION:
        return Strings.ORDER_WAIT_CONFIRM;
      case OrderStatus.SUBMITTED_BY_CUSTOMER:
        return `${Strings.ORDER_FROM} ${userName}`;
      default:
        return `${Strings.ORDER} ${status}`;
    }
  };

  return <>{getOrderText(status, userName)}</>;
};
