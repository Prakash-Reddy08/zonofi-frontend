/* eslint-disable jsx-a11y/accessible-emoji */
import React from 'react';
import { OrderMessage, PaymentMesssage } from '@zonofi/seller-rtk-store';
import { ChatActionType, Theme, getFormattedAmount } from '@zonofi/shared';
import { orderCardImg } from './png';
import { loggedInUserType } from '@zonofi/seller-utilities';
import moment from 'moment';

export const OrderCardData = (
  theme: Theme,
  data: OrderMessage,
  onActionButton: (type: ChatActionType) => void,
  loggedInUserType: loggedInUserType
): {
  [key: string]: {
    title?: string;
    subTitle?: string;
    subHeading?: JSX.Element;
    image?: string;
    infoSection1: { key: string; value: string }[];
    buttons?: { text: string; onClick: () => void; color?: string }[];
  };
} => ({
  addingItems: {
    title: '🛒 New Order Created 🎉',
    image: orderCardImg.orderCreated,
    subHeading: (
      <div
        className="text comms-font-size-regular"
        style={theme.fontConfig.regular}
      >
        Namaste, We have received your order. Please review and edit or confirm
        the order.
      </div>
    ),
    infoSection1: [
      {
        key: '🛍️ Order Id: ',
        value: data?.orderId?.toString() || '',
      },
      { key: '📦 Total SKU’s: ', value: data?.itemCount?.toString() || '-' },
      {
        key: '💰 Total Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue)),
      },
      ...(Number(data?.orderSaving)
        ? [
            {
              key: '💸 Discount: ',
              value: getFormattedAmount(Number(data?.orderSaving) || 0),
            },
          ]
        : []),
      ...(Number(data?.tax)
        ? [
            {
              key: '🧾 Tax: ',
              value: getFormattedAmount(Number(data?.tax) || 0),
            },
          ]
        : []),
      {
        key: '💳 Net Order Value: ',
        value: getFormattedAmount(
          Number(data?.totalWithTax || data?.orderValue) || 0
        ),
      },
    ],
    buttons: getButtons(['viewOrder'], onActionButton),
  },
  submitted: {
    title: '📋 Order Estimate',
    image: orderCardImg.orderSubmitted,
    subHeading: (
      <div
        className="text comms-font-size-regular"
        style={theme.fontConfig.regular}
      >
        Thanks for your confirmation! Your order estimate is
      </div>
    ),
    infoSection1: [
      {
        key: '🛍️ Order Id: ',
        value: data?.orderId?.toString() || '',
      },

      { key: '📦 Total SKU’s: ', value: data?.itemCount?.toString() || '-' },
      {
        key: '💰 Total Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
      ...(Number(data?.orderSaving)
        ? [
            {
              key: '💸 Discount: ',
              value: getFormattedAmount(Number(data?.orderSaving) || 0),
            },
          ]
        : []),
      ...(Number(data?.tax)
        ? [
            {
              key: '🧾 Tax: ',
              value: getFormattedAmount(Number(data?.tax) || 0),
            },
          ]
        : []),
      {
        key: '💳 Net Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
    ],
    buttons: getButtons(['viewOrder'], onActionButton),
  },
  approved: {
    title: '✅ Order Approved',
    subHeading: (
      <div
        className="text comms-font-size-regular"
        style={theme.fontConfig.regular}
      >
        You have approved the{' '}
        <span style={theme.fontConfig.semiBold}>
          Order 🛍️ {data?.orderId?.toString()}
        </span>
        , and now you can invoice the order.
      </div>
    ),
    infoSection1: [
      { key: '📦 Total SKU’s: ', value: data?.itemCount?.toString() || '-' },
      {
        key: '💰 Total Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
      ...(Number(data?.orderSaving)
        ? [
            {
              key: '💸 Discount: ',
              value: getFormattedAmount(Number(data?.orderSaving) || 0),
            },
          ]
        : []),
      ...(Number(data?.tax)
        ? [
            {
              key: '🧾 Tax: ',
              value: getFormattedAmount(Number(data?.tax) || 0),
            },
          ]
        : []),
      {
        key: '💳 Net Order Value: ',
        value: getFormattedAmount(data?.orderValue || 0),
      },
    ],
    buttons: getButtons(
      loggedInUserType === 'cfa'
        ? ['createInvoice', 'viewOrder']
        : ['viewOrder'],
      onActionButton
    ),
  },
  waitingForCNF: {
    title: 'Order Waiting for Confirmation',
    infoSection1: [
      { key: '📦 Total SKU’s: ', value: data?.itemCount?.toString() || '-' },
      {
        key: '💰 Total Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
      ...(Number(data?.orderSaving)
        ? [
            {
              key: '💸 Discount: ',
              value: getFormattedAmount(Number(data?.orderSaving) || 0),
            },
          ]
        : []),
      ...(Number(data?.tax)
        ? [
            {
              key: '🧾 Tax: ',
              value: getFormattedAmount(Number(data?.tax) || 0),
            },
          ]
        : []),
      {
        key: '💳 Net Order Value: ',
        value: getFormattedAmount(data?.orderValue || 0),
      },
    ],
    buttons: getButtons(
      loggedInUserType === 'cfa'
        ? ['createInvoice', 'viewOrder']
        : ['viewOrder'],
      onActionButton
    ),
  },
  confirmed: {
    title: '✅ Final Order Estimate',
    image: orderCardImg.orderConfirmed,
    infoSection1: [
      {
        key: '🛍️ Order Id: ',
        value: data?.orderId?.toString() || '',
      },
      { key: '📦 Total SKU’s: ', value: data?.itemCount?.toString() || '-' },
      {
        key: '💰 Total Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
      ...(Number(data?.orderSaving)
        ? [
            {
              key: '💸 Discount: ',
              value: getFormattedAmount(Number(data?.orderSaving) || 0),
            },
          ]
        : []),
      ...(Number(data?.tax)
        ? [
            {
              key: '🧾 Tax: ',
              value: getFormattedAmount(Number(data?.tax) || 0),
            },
          ]
        : []),
      {
        key: '💳 Net Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
    ],
    buttons: getButtons(
      loggedInUserType === 'cfa'
        ? ['createInvoice', 'viewOrder']
        : ['viewOrder'],
      onActionButton
    ),
  },
  billed: {
    title: '💵 Invoice Details',
    image: orderCardImg.invoiceCreated,
    subHeading: (
      <div
        className="text comms-font-size-regular"
        style={theme.fontConfig.regular}
      >
        A new invoice has been raised for you!
      </div>
    ),
    infoSection1: [
      { key: '📄 Invoice No. : ', value: data?.docNumber || '-' },
      {
        key: '💸 Total Invoiced Value: ',
        value: getFormattedAmount(Number(data?.invoiceAmount) || 0),
      },
      {
        key: '🗓️ Invoice Date: ',
        value: data?.invoiceDate
          ? moment(data?.invoiceDate).format('DD/MM/YYYY')
          : '-',
      },
      {
        key: '⏰ Due Date: ',
        value: data?.dueDate ? moment(data?.dueDate).format('DD/MM/YYYY') : '-',
      },
      // {
      //   key: 'Total Invoiced SKU’s: ',
      //   value: data?.itemCount?.toString() || '-',
      // },
    ],
    buttons: getButtons(['viewOrder', 'downloadInvoice'], onActionButton),
  },
  paymentConfirmation: {
    subTitle: 'Payment Details Confirmed',
    image: orderCardImg.paymentConfirmation,
    subHeading: (
      <div
        className="text comms-font-size-regular"
        style={theme.fontConfig.regular}
      >
        Your payment is confirmed! We will update your ledger accordingly.
      </div>
    ),
    infoSection1: [
      ...((data as PaymentMesssage)?.date
        ? [{ key: '🗓️ Date: ', value: (data as PaymentMesssage)?.date }]
        : []),
      {
        key: '💲Amount Received: ',
        value: getFormattedAmount(
          (data as PaymentMesssage)?.amountReceived || 0
        ),
      },
      ...((data as PaymentMesssage)?.date
        ? [
            {
              key: '🏛️ Bank Transaction Id ',
              value: (data as PaymentMesssage)?.bankTransactionId,
            },
          ]
        : []),
      ...((data as PaymentMesssage)?.date
        ? [
            {
              key: '🆔 UPI ID: ',
              value: (data as PaymentMesssage)?.upiId,
            },
          ]
        : []),
      ...((data as PaymentMesssage)?.date
        ? [
            {
              key: '🔁 UPI Transaction Id:',
              value: (data as PaymentMesssage)?.upiTransactionId,
            },
          ]
        : []),
    ],
  },
  paymentRecieved: {
    subTitle: 'Your Payment Details',
    image: orderCardImg.paymentReceived,
    subHeading: (
      <div
        className="text comms-font-size-regular"
        style={theme.fontConfig.regular}
      >
        Thanks for doing the payment! We will confirm the receipt in a short
        while!
      </div>
    ),
    infoSection1: [
      ...((data as PaymentMesssage)?.date
        ? [{ key: '🗓️ Date: ', value: (data as PaymentMesssage)?.date }]
        : []),
      {
        key: '💲Amount Received: ',
        value: getFormattedAmount(
          (data as PaymentMesssage)?.amountReceived || 0
        ),
      },
      ...((data as PaymentMesssage)?.date
        ? [
            {
              key: '🏛️ Bank Transaction Id ',
              value: (data as PaymentMesssage)?.bankTransactionId,
            },
          ]
        : []),
      ...((data as PaymentMesssage)?.date
        ? [
            {
              key: '🆔 UPI ID: ',
              value: (data as PaymentMesssage)?.upiId,
            },
          ]
        : []),
      ...((data as PaymentMesssage)?.date
        ? [
            {
              key: '🔁 UPI Transaction Id:',
              value: (data as PaymentMesssage)?.upiTransactionId,
            },
          ]
        : []),
    ],
    buttons: getButtons(
      ['confirmPaymentReceived', 'paymentNotReceived'],
      onActionButton
    ),
  },
});

const actionsButtons = (
  onActionButton?: (type: ChatActionType) => void
): {
  [key: string]: { text: string; onClick: () => void; color?: string };
} => ({
  viewOrder: {
    text: 'View Order',
    onClick: () => onActionButton(ChatActionType.VIEW_ORDER),
  },
  downloadInvoice: {
    text: 'Download Invoice',
    onClick: () => onActionButton(ChatActionType.DOWNLOAD_INVOICE),
  },
  createInvoice: {
    text: 'Create Invoice',
    onClick: () => onActionButton(ChatActionType.CREATE_INVOICE),
  },
  confirmPaymentReceived: {
    text: 'Confirm Payment Received',
    onClick: () => {},
  },
  paymentNotReceived: {
    text: 'Payment Not Received',
    onClick: () => {},
    color: '#EA0500',
  },
});

const getButtons = (
  buttons: string[],
  onActionButton: (type: ChatActionType) => void
) => buttons.map((buttonKey) => actionsButtons(onActionButton)[buttonKey]);
