import { Tag } from '@zonofi/commerce-design-system';
import { OrderStatusEnum, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';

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

  const getOrderText = () => {
    switch (orderStatus) {
      case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
      case OrderStatusEnum.SUBMITTED_BY_SALES:
        return 'SUBMITTED';
      case OrderStatusEnum.SUBMITTED_BY_CFA:
        return 'SUBMITTED BY CFA';
      case OrderStatusEnum.APPROVED:
        return 'APPROVED';
      case OrderStatusEnum.CONFIRMED:
        return 'CONFIRMED';
      default:
        return '';
    }
  };

  const tagStyle = () => {
    const orderText = getOrderText();
    switch (orderText) {
      case 'SUBMITTED':
      case 'SUBMITTED BY CFA':
      case 'APPROVED':
      case 'CONFIRMED':
        return theme.orderStatusTags.submitted;
      // case 'REJECTED BY CFA':
      // case 'Product Not Found':
      // case 'TEMPLATE NOT FOUND':
      //   return theme.orderStatusTags.cancelled;
      // case 'WAITING FOR CONFIRMATION':
      // case 'TICKET CREATED':
      //   return theme.orderStatusTags.waiting;
      // case 'BILLED':
      // case 'DISPATCHED':
      //   return theme.orderStatusTags.billed;
      default:
        return theme.orderStatusTags.waiting;
    }
  };

  return (
    <View style={{ marginHorizontal: -4 }}>
      <Tag
        style={tagStyle()}
        label={orderStatus?.toUpperCase()}
        borderless={true}
        letterSpacing={true}
        truncate={inList ? 25 : undefined}
      />
    </View>
  );
};

export default OrderStatusTags;
