import { InvoiceMessage, OrderMessage } from '@zonofi/seller-rtk-store';
import { isString } from 'lodash';
import { ImageUrl } from './image-url';
import { getFormattedAmount } from '@zonofi/common';

interface OrderData {
  title?: string;
  image?: string;
  subHeading?: string;
  requirement?: string;
  data?: { key: string; value: string }[];
  buttons?: {
    id: string;
    text: string;
    color?: string;
    isLoading?: boolean;
  }[];
}

export const OrderCardData = (
  data: string | OrderMessage | InvoiceMessage
): Record<string, OrderData> => {
  const order = data as OrderMessage;
  const invoice = data as InvoiceMessage;
  return {
    requirement: {
      image: ImageUrl.requirement,
      requirement: isString(data) ? data : '',
    },
    addingItems: {
      title: '🛒 New Order Created 🎉',
      image: ImageUrl.orderCreated,
      subHeading:
        'Your order is ready for submission. Please review and submit',
      requirement: order?.requirement,
      data: [
        { key: '📦 Total SKU’s: ', value: order?.itemCount?.toString() || '-' },
      ],
    },
    submitted: {
      title: '📋Order Estimate',
      image: ImageUrl.orderSubmitted,
      subHeading: 'Thanks for your confirmation! Your order estimate is',
      data: [
        {
          key: '🛍️ Order Id: ',
          value: order?.refOrderNumber || '',
        },

        { key: '📦 Total SKU’s: ', value: order?.itemCount?.toString() || '-' },
        {
          key: '💰 Total Order Value: ',
          value: `${getFormattedAmount(Number(order?.totalAmount) || 0)} ${
            Number(order?.orderSaving)
              ? `| Discount: ${getFormattedAmount(
                  Number(order?.orderSaving) / 100 || 0
                )}`
              : ''
          } ${
            Number(order?.tax)
              ? ` | Tax: ${getFormattedAmount(Number(order?.tax) || 0)}`
              : ''
          }`,
        },
        {
          key: '💳 Net Order Value: ',
          value: getFormattedAmount(Number(order?.netAmount) || 0),
        },
      ],
    },
  };
};
