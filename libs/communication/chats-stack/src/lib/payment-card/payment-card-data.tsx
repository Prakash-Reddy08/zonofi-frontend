/* eslint-disable jsx-a11y/accessible-emoji */
import { PaymentMesssage } from '@zonofi/seller-rtk-store';
import { Theme, getFormattedAmount } from '@zonofi/shared';
import React from 'react';
import { paymentCardImg } from './png';
import moment from 'moment';
import { min } from 'lodash';

interface PaymentCardDataProps {
  header?: string;
  image: string;
  title?: string;
  content: JSX.Element;
  infoSection?: { key: string; value: string }[];
  buttons?: {
    id: string;
    text: string;
    color?: string;
    isLoading?: boolean;
  }[];
}

export const PaymentCardData = (
  theme: Theme,
  channelName: string,
  data: PaymentMesssage,
  imageUrl: string
): Record<string, PaymentCardDataProps> => {
  return {
    sendPaymentRequest: {
      header: 'Sent Payment Request',
      image: imageUrl,
      title: '💳 Payment Request:',
      content: (
        <>
          <div
            className="text comms-font-size-medium"
            style={theme.fontConfig.regular}
          >
            Your Company, {channelName}, has an outstanding amount{' '}
            <span style={theme.fontConfig.semiBoldRegFW}>
              {getFormattedAmount(data?.amount)}
            </span>
            .
          </div>
          {data?.invoice && data?.invoice?.length > 0 && (
            <>
              <div
                className="text comms-font-size-medium"
                style={theme.fontConfig.semiBoldRegFW}
              >
                {`💳 Outstanding Details:`}
              </div>
              <div
                className="text comms-font-size-medium"
                style={theme.fontConfig.regular}
              >
                🆔 Invoice Number:
                <span style={theme.fontConfig.semiBoldRegFW}>
                  {` ${data.invoice
                    ?.map(({ docNumber }) => docNumber)
                    .slice(0, 2)
                    .join(', ')}${data.invoice?.length > 2 ? ', ...' : ''}`}
                </span>
              </div>
              <div
                className="text comms-font-size-medium"
                style={theme.fontConfig.regular}
              >
                🗓️ Invoice Date:
                <span style={theme.fontConfig.semiBoldRegFW}>
                  {` ${moment(
                    min(
                      data.invoice?.map(
                        ({ invoiceDate }) => new Date(invoiceDate)
                      )
                    )
                  ).format('Do MMM YYYY')}`}
                </span>
              </div>
              <div
                className="text comms-font-size-medium"
                style={theme.fontConfig.regular}
              >
                💲 Amount Pending:{' '}
                <span style={theme.fontConfig.semiBoldRegFW}>
                  {getFormattedAmount(data?.amount)}
                </span>
              </div>
            </>
          )}
          <div
            className="text comms-font-size-medium"
            style={theme.fontConfig.regular}
          >
            Please make the required payment as soon as possible. We appreciate
            your business with us 😊.
          </div>
          {data?.note && (
            <div
              className="text comms-font-size-medium"
              style={{ ...theme.fontConfig.semiBoldRegFW, fontStyle: 'italic' }}
            >
              Note: {data?.note}
            </div>
          )}
        </>
      ),
      buttons: data.invoice
        ? [{ id: 'reviewInvoice', text: 'Review Invoices' }]
        : [],
    },
    c: {
      image: paymentCardImg.paymentReceived,
      content: (
        <>
          <div
            className="text comms-font-size-regular"
            style={theme.fontConfig.regular}
          >
            Thanks for doing the payment! We will confirm the receipt in a short
            while!
          </div>
          <div
            className="text comms-font-size-medium"
            style={theme.fontConfig.semiBoldRegFW}
          >
            Your Payment Details
          </div>
        </>
      ),
      infoSection: [
        ...(data?.transactionDate
          ? [
              {
                key: '🗓️ Date: ',
                value: data?.transactionDate,
              },
            ]
          : []),
        {
          key: '💲Amount Received: ',
          value: getFormattedAmount(Number(data?.amountReceived) || 0),
        },
        ...(data?.bankTransactionId
          ? [
              {
                key: '🏛️ Bank Transaction Id: ',
                value: data?.bankTransactionId,
              },
            ]
          : []),
        ...(data?.upiId
          ? [
              {
                key: '🆔 UPI ID: ',
                value: data?.upiId,
              },
            ]
          : []),
        ...(data?.upiTransactionId
          ? [
              {
                key: '🔁 UPI Transaction Id:',
                value: data?.paymentRefCode,
              },
            ]
          : []),
      ],
      buttons: [
        {
          id: 'confirmPaymentReceived',
          text: 'Confirm Payment Received',
        },
        {
          id: 'paymentNotReceived',
          text: 'Payment Not Received',
          color: '#EA0500',
        },
      ],
    },
    cnf: {
      image: paymentCardImg.paymentConfirmation,
      content: (
        <>
          <div
            className="text comms-font-size-regular"
            style={theme.fontConfig.regular}
          >
            Your payment is confirmed! We will update your ledger accordingly.
          </div>
          <div
            className="text comms-font-size-medium"
            style={theme.fontConfig.semiBoldRegFW}
          >
            Payment Details Confirmed
          </div>
        </>
      ),
      infoSection: [
        ...(data?.paymentDate
          ? [
              {
                key: '🗓️ Date: ',
                value: moment(data?.paymentDate)
                  .add(-5, 'hours')
                  .add(-30, 'minutes')
                  .format('DD/MM/YYYY, h:mm a'),
              },
            ]
          : []),
        {
          key: '💲Amount Received: ',
          value: getFormattedAmount(data?.amountReceived || 0),
        },
        ...(data?.date
          ? [
              {
                key: '🏛️ Bank Transaction Id ',
                value: data?.bankTransactionId,
              },
            ]
          : []),
        ...(data?.date
          ? [
              {
                key: '🆔 UPI ID: ',
                value: data?.upiId,
              },
            ]
          : []),
        ...(data?.date
          ? [
              {
                key: '🔁 UPI Transaction Id:',
                value: data?.paymentRefCode,
              },
            ]
          : []),
      ],
    },
  };
};

export type ModalMode = 'confirm' | 'reject';

export const WarningModalData: Record<
  ModalMode,
  { heading: string; content: string; actionType: string }
> = {
  confirm: {
    heading: 'Confirm Payment',
    content:
      'Are you sure, you want to confirm payment? This action cannot be undone.',
    actionType: 'confirmPaymentReceived',
  },
  reject: {
    heading: 'Reject Payment',
    content:
      'Are you sure, you want to reject payment? This action cannot be undone.',
    actionType: 'paymentNotReceived',
  },
};
