import { Tag } from '@zonofi/commerce-design-system';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';

/* eslint-disable-next-line */
export interface OrderStatusTagsProps {
  orderStatus: string;
}

export const OrderStatusTags: React.FC<OrderStatusTagsProps> = ({
  orderStatus,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  switch (orderStatus) {
    case 'SUBMITTED':
      return (
        <Tag label={'SUBMITTED'} style={theme.orderStatusTags.submitted} />
      );
    case 'SUBMITTED BY CFA':
      return (
        <Tag
          label={'SUBMITTED BY CFA'}
          style={theme.orderStatusTags.submitted}
        />
      );

    case 'ACKNOWLEDGED…':
      return (
        <Tag label={'ACKNOWLEDGED…'} style={theme.orderStatusTags.submitted} />
      );
    case 'REJECTED BY CFA':
      return (
        <Tag
          label={'REJECTED BY CFA'}
          style={theme.orderStatusTags.cancelled}
        />
      );
    case 'WAITING FOR CONFIRMATION':
      return (
        <Tag
          label={'WAITING FOR CONFIRMATION'}
          style={theme.orderStatusTags.waiting}
        />
      );
    case 'CONFIRMED':
      return (
        <Tag label={'CONFIRMED'} style={theme.orderStatusTags.submitted} />
      );
    case 'BILLED':
      return <Tag label={'BILLED'} style={theme.orderStatusTags.billed} />;
    case 'DISPATCHED':
      return <Tag label={'DISPATCHED'} style={theme.orderStatusTags.billed} />;
    case 'Product Not Found':
      return (
        <Tag
          label={'Product Not Found'}
          style={theme.orderStatusTags.cancelled}
        />
      );
    default:
      return null;
  }
};

export default OrderStatusTags;
