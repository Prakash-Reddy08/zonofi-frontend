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
  textColor?: string;
}

export const getOrderStatusText = (
  orderStatus: OrderStatusEnum,
  theme: Theme,
  textColor: string | undefined
) => {
  switch (orderStatus) {
    case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
    case OrderStatusEnum.SUBMITTED:
    case OrderStatusEnum.SUBMITTED_BY_SALES:
      return 'Submitted';
    case OrderStatusEnum.SUBMITTED_BY_CFA:
      return 'Submitted by CFA';
    case OrderStatusEnum.APPROVED:
      return 'Accepted';
    case OrderStatusEnum.APPROVED_BY_CFA:
      return 'Accepted';
    case OrderStatusEnum.CONFIRMED:
      return 'Confirmed';
    case OrderStatusEnum.ORDER_SUBMITTED:
      return 'Order Submitted';
    case OrderStatusEnum.ORDER_CREATED:
      return 'Order Created';
    case OrderStatusEnum.REJECTED_BY_CFA:
      return 'Rejected by CFA';
    case OrderStatusEnum.PRODUCT_NOT_FOUND:
      return 'Product Not Found';
    case OrderStatusEnum.TEMPLATE_NOT_FOUND:
    case OrderStatusEnum.TEMPLATE_NOT_AVAILABLE:
    case OrderStatusEnum.PARSING_FAILED:
      return 'Template Not Found';
    case OrderStatusEnum.CANCELLED:
      return 'Cancelled';
    case OrderStatusEnum.WAITING_FOR_CONFIRMATION_:
      return 'Waiting For Confirmation';
    case OrderStatusEnum.WAITING_FOR_CONFIRMATION:
      return 'Waiting For CNF';
    case OrderStatusEnum.TICKET_CREATED:
      return 'Ticket Created';
    case OrderStatusEnum.BILLED:
      return 'Billed';
    case OrderStatusEnum.DISPATCHED:
      return 'Dispatched';
    case OrderStatusEnum.ADDING_ITEMS:
      return 'Draft';
    case OrderStatusEnum.DRAFT:
      return 'Draft';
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
    case OrderStatusEnum.CANCELLED:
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
  textColor,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View style={{ marginHorizontal: -4, ...outerStyle }}>
      <Tag
        // style={getOrderStatusTagStyle(orderStatus as OrderStatusEnum, theme)}
        // label={getOrderStatusText(orderStatus as OrderStatusEnum, theme)}
        style={{
          ...getOrderStatusTagStyle(orderStatus as OrderStatusEnum, theme),
          paddingVertical: 4,
          paddingHorizontal: 8,
        }}
        label={getOrderStatusText(
          orderStatus as OrderStatusEnum,
          theme,
          textColor
        )}
        borderless={true}
        letterSpacing={false}
        truncate={inList ? 25 : undefined}
        fontSize={fontSize}
        // isBold={isBold ?? false}
        isBold={false}
        variant="small"
      />
    </View>
  );
};

export default OrderStatusTags;
