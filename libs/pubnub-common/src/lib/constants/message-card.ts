import {
  InvoiceMessage,
  OrderMessage,
  PaymentMessage,
  getCurrentChannel,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { isString, isUndefined, max } from 'lodash';
import { ImageUrl } from './image-url';
import { getFormattedAmount, isWeb } from '@zonofi/common';
import moment from 'moment';
import { MessageCardData } from '../types';

export const MessageCard = (
  data: string | OrderMessage | InvoiceMessage | PaymentMessage,
  image?: string
): Record<string, MessageCardData> => {
  const loggedInUserType = useGetLoggedInUserType();
  const order = data as OrderMessage;
  const invoice = data as InvoiceMessage;
  const payment = data as PaymentMessage;
  const channelName = useAppSelector(getCurrentChannel)?.channelName || '-';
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
      user: order?.userType === 'Sales' ? { ...order?.userDetails } : null,
      requirement: order?.orderLines
        ?.map((line) => `${line?.skuName} - ${line?.quantity}`)
        .join('\n'),
      data: [
        { key: '📦 Total SKU’s: ', value: order?.itemCount?.toString() || '-' },
      ],
      buttons: [
        {
          id: 'viewOrder',
          text: 'View Order',
          condition: !isUndefined(order?.orderId || order?.poFileId),
        },
      ],
    },
    submitted: {
      title:
        order?.userType === 'Sales'
          ? '📋Order Estimate - created by salesman'
          : '📋Order Estimate',
      image: ImageUrl.orderSubmitted,
      user: order?.userType === 'Sales' ? { ...order?.userDetails } : null,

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
      buttons: [
        {
          id: 'viewOrder',
          text: 'View Order',
          condition: !isUndefined(order?.orderId || order?.poFileId),
        },
      ],
    },
    modified: {
      title: '📋Modified Order Estimate',
      image: ImageUrl.orderModified,
      user: order?.userType === 'Sales' ? { ...order?.userDetails } : null,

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
      buttons: [
        {
          id: 'viewOrder',
          text: 'View Order',
          condition: !isUndefined(order?.orderId || order?.poFileId),
        },
      ],
    },
    approved: {
      title: '✅ Final Order Estimate',
      image: ImageUrl.orderConfirmed,
      user: order?.userType === 'Sales' ? { ...order?.userDetails } : null,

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
      buttons: [
        {
          id: 'createInvoice',
          text: 'Upload Invoice',
          condition: loggedInUserType !== 'distributor',
        },
        {
          id: 'viewOrder',
          text: 'View Order',
          condition: !isUndefined(order?.orderId || order?.poFileId),
        },
      ],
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
        {
          id: 'viewOrder',
          text: 'View Order',
          condition: !isUndefined(invoice?.orderId || invoice?.poFileId),
        },

        {
          id: 'viewInvoice',
          text: 'View Invoice',
          condition: !isUndefined(invoice?.invoiceId),
        },
        { id: 'downloadInvoice', text: 'Download Invoice', condition: isWeb() },
      ],
    },
    snt: {
      image: ImageUrl.paymentReceived,
      title: 'Your Payment Details',
      subHeading: `Thanks for making the payment! We'll confirm the receipt shortly!`,
      data: [
        ...(payment?.transactionDate
          ? [
              {
                key: '🗓️ Date: ',
                value: payment?.transactionDate,
              },
            ]
          : []),
        {
          key: '💲Amount Received: ',
          value: getFormattedAmount(Number(payment?.amountReceived) || 0),
        },
        ...(payment?.bankTransactionId
          ? [
              {
                key: '🏛️ Bank Transaction Id: ',
                value: payment?.bankTransactionId,
                truncate: true,
              },
            ]
          : []),
        {
          key: '🆔 UPI ID: ',
          value: payment?.upiId || '-',
        },
        {
          key: '🔁 UPI Transaction Id:',
          value: payment?.paymentRefCode || '-',
          truncate: true,
        },
      ],
      buttons: [
        {
          id: 'confirmPayment',
          text: 'Confirm Payment Received',
          condition: loggedInUserType !== 'distributor',
        },
        {
          id: 'rejectPayment',
          text: 'Payment Not Received',
          color: '#EA0500',
          condition: loggedInUserType !== 'distributor',
        },
      ],
    },
    cnf: {
      title: 'Payment Details Confirmed',
      image: ImageUrl.paymentConfirmed,
      subHeading: `Your payment has been received and confirmed! We'll update your ledger accordingly.`,
      data: [
        ...(payment.paymentDate
          ? [
              {
                key: '🗓️ Date: ',
                value: moment(payment?.paymentDate)
                  .add(-5, 'hours')
                  .add(-30, 'minutes')
                  .format('DD/MM/YYYY, h:mm a'),
              },
            ]
          : []),
        {
          key: '💲Amount Received: ',
          value: getFormattedAmount(payment?.amountReceived || 0),
        },
        ...(payment?.bankTransactionId
          ? [
              {
                key: '🏛️ Bank Transaction Id ',
                value: payment?.bankTransactionId || '-',
                truncate: true,
              },
            ]
          : []),
        {
          key: '🆔 UPI ID: ',
          value: payment?.upiId || '-',
        },
        {
          key: '🔁 UPI Transaction Id:',
          value: payment?.paymentRefCode || '-',
          truncate: true,
        },
      ],
    },
    sendPaymentRequest: {
      header: 'Payment Request',
      image: image,
      title: '💳 Payment Request:',
      data:
        (payment?.invoice || [])?.length > 0
          ? [
              {
                key: '🆔 Invoice Number: ',
                value: `${payment?.invoice
                  ?.map(({ docNumber }) => docNumber)
                  .slice(0, 2)
                  .join(', ')}${
                  (payment?.invoice || [])?.length > 2 ? ', ...' : ''
                }`,
              },
              {
                key: '🗓️ Invoice Date: ',
                value: payment?.invoice ? payment?.invoice[0]?.invoiceDate : '',
              },
              {
                key: '💲 Amount Pending: ',
                value: getFormattedAmount(payment?.amount),
              },
            ]
          : [],
      content: [
        `Your Company, ${channelName}, has an outstanding amount `,
        getFormattedAmount(payment?.amount),
        'Please make the required payment as soon as possible. We appreciate your business with us 😊.',
      ],
      buttons: [
        {
          id: 'reviewInvoice',
          text: 'Review Invoices',
          condition: isWeb() && payment.invoice?.length !== 0,
        },
      ],
    },
  };
};
