/* eslint-disable jsx-a11y/accessible-emoji */
import React from 'react';
import {
  InvoiceMessage,
  OrderMessage,
  PaymentMesssage,
} from '@zonofi/seller-rtk-store';
import { ChatActionType, Theme, getFormattedAmount } from '@zonofi/shared';
import { orderCardImg } from './png';
import { loggedInUserType } from '@zonofi/seller-utilities';
import moment from 'moment';

export const OrderCardData = (
  theme: Theme,
  data: OrderMessage | InvoiceMessage | PaymentMesssage,
  onActionButton: (type: ChatActionType) => void,
  loggedInUserType: loggedInUserType,
  buttonIsLoading: {
    [key: string]: boolean;
  }
): {
  [key: string]: {
    title?: string;
    subTitle?: string;
    subHeading?: JSX.Element;
    image?: string;
    infoSection1?: { key: string; value: string }[];
    buttons?: {
      text: string;
      onClick: () => void;
      color?: string;
      isLoading?: boolean;
    }[];
  };
} => {
  const order = data as OrderMessage;
  const payment = data as PaymentMesssage;
  const invoice = data as InvoiceMessage;

  const str = payment.text;

  // Split the string into an array using "/n" as the delimiter
  const parts = str?.split('/n');

  // Join the array elements using newline character "\n"
  const parsedString = parts?.join('\n');

  return {
    addingItems: {
      title: '🛒 New Order Created 🎉',
      image: orderCardImg.orderCreated,
      subHeading: (
        <div
          className="text comms-font-size-regular"
          style={theme.fontConfig.regular}
        >
          Your order is ready for submission. Please review and submit
        </div>
      ),
      infoSection1: [
        { key: '📦 Total SKU’s: ', value: order?.itemCount?.toString() || '-' },
      ],
      buttons: getButtons(['viewOrder'], onActionButton, buttonIsLoading),
    },
    submitted: {
      title: '🛒 Order Received 🎉',
      image: orderCardImg.orderSubmitted,
      subHeading: (
        <div
          className="text comms-font-size-regular"
          style={theme.fontConfig.regular}
        >
          We have received your order, we will send you the final estimate as
          soon as possible.
        </div>
      ),
      infoSection1: [
        {
          key: '🛍️ Order No: ',
          value: order?.refOrderNumber || '',
        },

        { key: '📦 Total SKU’s: ', value: order?.itemCount?.toString() || '-' },
      ],
      buttons: getButtons(['viewOrder'], onActionButton, buttonIsLoading),
    },
    approvedOld: {
      title: '✅ Order Approved',
      subHeading: (
        <div
          className="text comms-font-size-regular"
          style={theme.fontConfig.regular}
        >
          You have approved the{' '}
          <span style={theme.fontConfig.semiBold}>
            Order 🛍️ {order?.orderId?.toString()}
          </span>
          , and now you can invoice the order.
        </div>
      ),
      infoSection1: [
        { key: '📦 Total SKU’s: ', value: order?.itemCount?.toString() || '-' },
        {
          key: '💰 Total Order Value: ',
          value: getFormattedAmount(Number(order?.orderValue) || 0),
        },
        ...(Number(order?.orderSaving)
          ? [
              {
                key: '💸 Discount: ',
                value: getFormattedAmount(Number(order?.orderSaving) || 0),
              },
            ]
          : []),
        ...(Number(order?.tax)
          ? [
              {
                key: '🧾 Tax: ',
                value: getFormattedAmount(Number(order?.tax) || 0),
              },
            ]
          : []),
        {
          key: '💳 Net Order Value: ',
          value: getFormattedAmount(order?.orderValue || 0),
        },
      ],
      buttons: getButtons(
        loggedInUserType !== 'distributor'
          ? ['createInvoice', 'viewOrder']
          : ['viewOrder'],
        onActionButton,
        buttonIsLoading
      ),
    },
    waitingForCNF: {
      title: 'Order Waiting for Confirmation',
      infoSection1: [
        { key: '📦 Total SKU’s: ', value: order?.itemCount?.toString() || '-' },
        {
          key: '💰 Total Order Value: ',
          value: getFormattedAmount(Number(order?.orderValue) || 0),
        },
        ...(Number(order?.orderSaving)
          ? [
              {
                key: '💸 Discount: ',
                value: getFormattedAmount(Number(order?.orderSaving) || 0),
              },
            ]
          : []),
        ...(Number(order?.tax)
          ? [
              {
                key: '🧾 Tax: ',
                value: getFormattedAmount(Number(order?.tax) || 0),
              },
            ]
          : []),
        {
          key: '💳 Net Order Value: ',
          value: getFormattedAmount(order?.orderValue || 0),
        },
      ],
      buttons: getButtons(
        loggedInUserType !== 'distributor'
          ? ['createInvoice', 'viewOrder']
          : ['viewOrder'],
        onActionButton,
        buttonIsLoading
      ),
    },
    approved: {
      title: '✅ Final Order Estimate',
      image: orderCardImg.orderConfirmed,
      subHeading: (
        <div
          className="text comms-font-size-regular"
          style={theme.fontConfig.regular}
        >
          Your order has been confirmed!. Now you can invoice the order.
        </div>
      ),
      infoSection1: [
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
                  Number(order?.orderSaving) || 0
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
      buttons: getButtons(
        loggedInUserType !== 'distributor'
          ? ['createInvoice', 'viewOrder']
          : ['viewOrder'],
        onActionButton,
        buttonIsLoading
      ),
    },
    invoice: {
      title: '💵 Invoice Details',
      image: orderCardImg.invoiceCreated,
      subHeading: (
        <div
          className="text comms-font-size-regular"
          style={theme.fontConfig.regular}
        >
          A new invoice has been raised for you!
          <br />
          Order No:{' '}
          <span className="link">{invoice?.refOrderNumber ?? '-'}</span>
        </div>
      ),
      infoSection1: [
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
      buttons: getButtons(
        ['viewOrder', 'viewInvoice', 'downloadInvoice'],
        onActionButton,
        buttonIsLoading
      ),
    },
    confirmPaymentReceived: {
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
        ...(payment?.paymentDate
          ? [
              {
                key: '🗓️ Date: ',
                value: moment(payment?.paymentDate)
                  .add(-5, 'hours')
                  .add(-30, 'minutes')
                  .format('DD/MM/YYYY, , h:mm a'),
              },
            ]
          : []),
        {
          key: '💲Amount Received: ',
          value: getFormattedAmount(payment?.amountReceived || 0),
        },
        ...(payment?.date
          ? [
              {
                key: '🏛️ Bank Transaction Id ',
                value: payment?.bankTransactionId,
              },
            ]
          : []),
        ...(payment?.date
          ? [
              {
                key: '🆔 UPI ID: ',
                value: payment?.upiId,
              },
            ]
          : []),
        ...(payment?.date
          ? [
              {
                key: '🔁 UPI Transaction Id:',
                value: payment?.upiTransactionId,
              },
            ]
          : []),
      ],
    },
    payment: {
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
              },
            ]
          : []),
        ...(payment?.upiId
          ? [
              {
                key: '🆔 UPI ID: ',
                value: payment?.upiId,
              },
            ]
          : []),
        ...(payment?.upiTransactionId
          ? [
              {
                key: '🔁 UPI Transaction Id:',
                value: payment?.upiTransactionId,
              },
            ]
          : []),
      ],
      buttons: getButtons(
        ['confirmPaymentReceived', 'paymentNotReceived'],
        onActionButton,
        buttonIsLoading
      ),
    },
    requirement: {
      title: '',
      image: orderCardImg.requiremt,

      infoSection1: [],
      subHeading: (
        <div
          className="text comms-font-size-regular"
          style={theme.fontConfig.semiBold}
        >
          {`Your requirement is
          
          `}
          <br></br>
          <div style={{ ...theme.fontConfig.regular, marginTop: 16 }}>
            {parts?.map((line) => (
              <>
                {line}
                <br />
              </>
            ))}
          </div>
          <div style={{ ...theme.fontConfig.semiBold, marginTop: 16 }}>
            Note: Copy and send this message to get instant estimate. order
            would be created after your confirmation.
          </div>
        </div>
      ),
    },
  };
};

const actionsButtons = (
  buttonIsLoading: {
    [key: string]: boolean;
  },
  onActionButton?: (type: ChatActionType) => void
): {
  [key: string]: {
    text: string;
    onClick: () => void;
    color?: string;
    isLoading?: boolean;
  };
} => ({
  viewOrder: {
    text: 'View Order',
    onClick: () => onActionButton(ChatActionType.VIEW_ORDER),
  },
  downloadInvoice: {
    text: 'Download Invoice',
    onClick: () => onActionButton(ChatActionType.DOWNLOAD_INVOICE),
    isLoading: buttonIsLoading['downloadInvoice'],
  },
  viewInvoice: {
    text: 'View Invoice',
    onClick: () => onActionButton(ChatActionType.VIEW_INVOICE),
  },
  createInvoice: {
    text: 'Upload Invoice',
    onClick: () => onActionButton(ChatActionType.CREATE_INVOICE),
  },
  confirmPaymentReceived: {
    text: 'Confirm Payment Received',
    onClick: () => onActionButton(ChatActionType.PAYMENT_RECEIVED),
  },
  paymentNotReceived: {
    text: 'Payment Not Received',
    onClick: () => onActionButton(ChatActionType.PAYMENT_REJECTED),
    color: '#EA0500',
  },
});

const getButtons = (
  buttons: string[],
  onActionButton: (type: ChatActionType) => void,
  buttonIsLoading: {
    [key: string]: boolean;
  }
) =>
  buttons.map(
    (buttonKey) => actionsButtons(buttonIsLoading, onActionButton)[buttonKey]
  );
