import { OrderStatusEnum } from '@zonofi/seller-rtk-store';
import { Tag, Theme, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, ViewStyle } from 'react-native';

/* eslint-disable-next-line */
export interface OrderStatusTagsProps {
  orderStatus: string;
  inList: boolean;
  outerStyle?: ViewStyle;
  fontSize?: number;
  isBold?: boolean;
}

export const getOrderStatusText = (
  orderStatus: OrderStatusEnum,
  theme: Theme
) => {
  switch (orderStatus) {
    case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
    case OrderStatusEnum.SUBMITTED:
    case OrderStatusEnum.SUBMITTED_BY_SALES:
      return 'SUBMITTED';
    case OrderStatusEnum.SUBMITTED_BY_CFA:
      return 'SUBMITTED BY CFA';
    case OrderStatusEnum.APPROVED:
      return 'ACCEPTED';
    case OrderStatusEnum.APPROVED_BY_CFA:
      return 'ACCEPTED';
    case OrderStatusEnum.CONFIRMED:
      return 'CONFIRMED';
    case OrderStatusEnum.ORDER_SUBMITTED:
      return 'ORDER SUBMITTED';
    case OrderStatusEnum.ORDER_CREATED:
      return 'ORDER CREATED';
    case OrderStatusEnum.REJECTED_BY_CFA:
      return 'REJECTED BY CFA';
    case OrderStatusEnum.PRODUCT_NOT_FOUND:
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
    case OrderStatusEnum.ADDING_ITEMS:
      return 'DRAFT';
    case OrderStatusEnum.DRAFT:
      return 'DRAFT';
    default:
      return orderStatus?.toUpperCase();
  }
};

export const getOrderStatusTagStyle = (
  orderStatus: OrderStatusEnum,
  theme: Theme
) => {
  switch (orderStatus as string) {
    case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
    case OrderStatusEnum.SUBMITTED:
    case OrderStatusEnum.SUBMITTED_BY_SALES:
    case OrderStatusEnum.SUBMITTED_BY_CFA:
    case OrderStatusEnum.APPROVED:
    case OrderStatusEnum.CONFIRMED:
    case OrderStatusEnum.APPROVED_BY_CFA:
    case OrderStatusEnum.ORDER_SUBMITTED:
    case 'SUBMITTEDBYCUSTOMER':
    case 'TICKET RESOLVED':
      return theme.orderStatusTags.submitted;
    case OrderStatusEnum.ORDER_CREATED:
    case OrderStatusEnum.WAITING_FOR_CONFIRMATION_:
    case OrderStatusEnum.WAITING_FOR_CONFIRMATION:
    case OrderStatusEnum.TICKET_CREATED:
      return theme.orderStatusTags.waiting;
    case OrderStatusEnum.REJECTED_BY_CFA:
    case OrderStatusEnum.PRODUCT_NOT_FOUND:
    case OrderStatusEnum.PARSING_FAILED:
      return theme.orderStatusTags.cancelled;
    case OrderStatusEnum.BILLED:
    case OrderStatusEnum.DISPATCHED:
      return theme.orderStatusTags.billed;
    case OrderStatusEnum.ADDING_ITEMS:
      return theme.orderStatusTags.inCart;
    case OrderStatusEnum.DRAFT:
      return theme.orderStatusTags.draft;
    default:
      return theme.orderStatusTags.waiting;
  }
};

export const OrderStatusTags: React.FC<OrderStatusTagsProps> = ({
  orderStatus,
  inList,
  outerStyle,
  fontSize = 12,
  isBold,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View style={{ marginHorizontal: -4, ...outerStyle }}>
      <Tag
        style={getOrderStatusTagStyle(orderStatus as OrderStatusEnum, theme)}
        label={getOrderStatusText(orderStatus as OrderStatusEnum, theme)}
        borderless={true}
        letterSpacing={true}
        truncate={inList ? 25 : undefined}
        fontSize={fontSize}
        isBold={isBold ?? false}
      />
    </View>
  );
};

export default OrderStatusTags;
