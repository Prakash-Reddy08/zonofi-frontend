import {
  InvoiceMessage,
  OrderMessage,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { isString } from 'lodash';
import { ImageUrl } from './image-url';
import { getFormattedAmount } from '@zonofi/common';
import moment from 'moment';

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
  }[];
}

export const OrderCardData = (
  data: string | OrderMessage | InvoiceMessage
): Record<string, OrderData> => {
  const loggedInUserType = useGetLoggedInUserType();
  const order = data as OrderMessage;
  const invoice = data as InvoiceMessage;
  return {
    requirement: {
      image: ImageUrl.requirement,
      requirement: isString(data)
        ? data
            ?.split('/n')
            .map((line, index) => `${index + 1}. ${line}`)
            .join('\n')
        : '',
    },
    addingItems: {
      title: '🛒 New Order Created 🎉',
      image: ImageUrl.orderCreated,
      subHeading:
        'Your order is ready for submission. Please review and submit',
      requirement: order?.orderLines
        ?.map((line) => `${line?.skuName} - ${line?.quantity}`)
        .join('\n'),
      data: [
        { key: '📦 Total SKU’s: ', value: order?.itemCount?.toString() || '-' },
      ],
      buttons: [{ id: 'viewOrder', text: 'View Order' }],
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
      buttons: [{ id: 'viewOrder', text: 'View Order' }],
    },
    modified: {
      title: '📋Modified Order Estimate',
      image: ImageUrl.orderModified,
      subHeading: 'Your order has been modified. Here is the updated estimate.',
      data: [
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
      buttons: [{ id: 'viewOrder', text: 'View Order' }],
    },
    approved: {
      title: '✅ Final Order Estimate',
      image: ImageUrl.orderConfirmed,
      subHeading: 'Your order is confirmed!',
      data: [
        {
          key: '🛍️ Order No: ',
          value: order?.refOrderNumber?.toString() || '',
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
      buttons:
        loggedInUserType !== 'distributor'
          ? [
              { id: 'createInvoice', text: 'Upload Invoice' },
              { id: 'viewOrder', text: 'View Order' },
            ]
          : [{ id: 'viewOrder', text: 'View Order' }],
    },
    invoice: {
      title: '💵 Invoice Details',
      image: ImageUrl.invoiceCreated,
      subHeading: 'A new invoice is created!',
      data: [
        {
          key: '🛍️ Order Id: ',
          value: order?.refOrderNumber || '',
        },
        { key: '📄 Invoice No. : ', value: invoice?.invoiceNumber || '-' },
        {
          key: '💸 Total Invoiced Value: ',
          value: getFormattedAmount(Number(invoice?.invoiceAmount) || 0),
        },
        {
          key: '🗓️ Invoice Date: ',
          value: invoice?.invoiceDate
            ? moment(invoice?.invoiceDate).format('DD/MM/YYYY')
            : '-',
        },
        {
          key: '⏰ Due Date: ',
          value: invoice?.dueDate
            ? moment(invoice?.dueDate).format('DD/MM/YYYY')
            : '-',
        },
      ],
      buttons: [
        { id: 'viewOrder', text: 'View Order' },
        { id: 'viewInvoice', text: 'View Invoice' },
        { id: 'downloadInvoice', text: 'Download Invoice' },
      ],
    },
  };
};
