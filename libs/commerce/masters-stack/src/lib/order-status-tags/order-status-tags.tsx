import { Tag } from '@zonofi/commerce-design-system';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';

/* eslint-disable-next-line */
export interface OrderStatusTagsProps {
  orderStatus: string;
  inList: boolean;
}

export const OrderStatusTags: React.FC<OrderStatusTagsProps> = ({
  orderStatus,
  inList,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const tagStyle = () => {
    switch (orderStatus) {
      case 'SUBMITTED':
      case 'SUBMITTED BY CFA':
      case 'ACKNOWLEDGED…':
      case 'CONFIRMED':
        return theme.orderStatusTags.submitted;
      case 'REJECTED BY CFA':
      case 'Product Not Found':
      case 'TEMPLATE NOT FOUND':
        return theme.orderStatusTags.cancelled;
      case 'WAITING FOR CONFIRMATION':
      case 'TICKET CREATED':
        return theme.orderStatusTags.waiting;
      case 'BILLED':
      case 'DISPATCHED':
        return theme.orderStatusTags.billed;
      default:
        return theme.orderStatusTags.waiting;
    }
  };

  return (
    <Tag
      style={tagStyle()}
      label={orderStatus}
      borderless={true}
      letterSpacing={true}
      truncate={inList ? 15 : undefined}
    />
  );
};

export default OrderStatusTags;
