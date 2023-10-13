import { OrderStatusEnum, ThemeContext, Tag } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, ViewStyle } from 'react-native';

/* eslint-disable-next-line */
export interface OrderStatusTagsProps {
  orderStatus: string;
  inList: boolean;
  outerStyle?: ViewStyle;
  fontSize?: number;
}

export const OrderStatusTags: React.FC<OrderStatusTagsProps> = ({
  orderStatus,
  inList,
  outerStyle,
  fontSize = 12,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getOrderText = () => {
    switch (orderStatus) {
      case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
      case OrderStatusEnum.SUBMITTED:
      case OrderStatusEnum.SUBMITTED_BY_SALES:
        return 'SUBMITTED';
      case OrderStatusEnum.SUBMITTED_BY_CFA:
        return 'SUBMITTED BY CFA';
      case OrderStatusEnum.APPROVED:
        return 'APPROVED';
      case OrderStatusEnum.APPROVED_BY_CFA:
        return 'ACKNOWLEDGED BY CFA';
      case OrderStatusEnum.CONFIRMED:
        return 'CONFIRMED';
      case OrderStatusEnum.ORDER_SUBMITTED:
        return 'ORDER SUBMITTED';
      case OrderStatusEnum.ORDER_CREATED:
        return 'ORDER CREATED';
      case OrderStatusEnum.REJECTED_BY_CFA:
        return 'REJECTED BY CFA';
      case OrderStatusEnum.PRODUCT_NOT_Found:
        return 'Product Not Found';
      case OrderStatusEnum.TEMPLATE_NOT_FOUND:
      case OrderStatusEnum.TEMPLATE_NOT_AVAILABLE:
      case OrderStatusEnum.PARSING_FAILED:
        return 'TEMPLATE NOT FOUND';
      case OrderStatusEnum.WAITING_FOR_CONFIRMATION_:
        return 'WAITING FOR CONFIRMATION';
      case OrderStatusEnum.WAITING_FOR_CONFIRMATION:
        return 'WAITING FOR CNF';
      case OrderStatusEnum.TICKET_CREATED:
        return 'TICKET CREATED';
      case OrderStatusEnum.BILLED:
        return 'BILLED';
      case OrderStatusEnum.DISPATCHED:
        return 'DISPATCHED';
      default:
        return orderStatus?.toUpperCase();
    }
  };

  const tagStyle = () => {
    const orderText = getOrderText();
    switch (orderText) {
      case 'SUBMITTED':
      case 'SUBMITTED BY CFA':
      case 'APPROVED':
      case 'CONFIRMED':
      case 'ACKNOWLEDGED BY CFA':
      case 'ORDER SUBMITTED':
      case 'TICKET RESOLVED':
        return theme.orderStatusTags.submitted;
      case 'ORDER CREATED':
      case 'WAITING FOR CONFIRMATION':
      case 'WAITING FOR CNF':
      case 'TICKET CREATED':
        return theme.orderStatusTags.waiting;
      case 'REJECTED BY CFA':
      case 'Product Not Found':
      case 'TEMPLATE NOT FOUND':
        return theme.orderStatusTags.cancelled;
      case 'BILLED':
      case 'DISPATCHED':
        return theme.orderStatusTags.billed;
      default:
        return theme.orderStatusTags.waiting;
    }
  };

  return (
    <View style={{ marginHorizontal: -4, ...outerStyle }}>
      <Tag
        style={tagStyle()}
        label={getOrderText()}
        borderless={true}
        letterSpacing={true}
        truncate={inList ? 25 : undefined}
        fontSize={fontSize}
      />
    </View>
  );
};

export default OrderStatusTags;
