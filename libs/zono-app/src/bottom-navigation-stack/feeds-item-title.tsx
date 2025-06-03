import React from 'react';
import { OrderStatus } from '../types';
import { Strings } from '../constants';
import { isEmpty, isNull } from 'lodash';

interface FeedsItemTitleProps {
  status: OrderStatus;
  user_Name: string;
}

export const FeedsItemTitle: React.FC<FeedsItemTitleProps> = ({
  status,
  user_Name = '',
}) => {
  const userName = isNull(user_Name) || isEmpty(user_Name) ? 'N.A.' : user_Name;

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
