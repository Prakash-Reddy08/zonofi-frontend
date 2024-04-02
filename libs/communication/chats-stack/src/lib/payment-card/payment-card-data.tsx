/* eslint-disable jsx-a11y/accessible-emoji */
import { PaymentMesssage } from '@zonofi/seller-rtk-store';
import { Theme, getFormattedAmount } from '@zonofi/shared';
import React from 'react';
// import { paymentCardImg } from './png';

interface PaymentCardDataProps {
  header?: string;
  image: string;
  title: string;
  content: JSX.Element;
  infoSection?: { key: string; value: string }[];
  buttons?: {
    id: string;
    text: string;
    onClick: () => void;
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
        ? [{ id: 'reviewInvoice', text: 'Review Invoices', onClick: () => {} }]
        : [],
    },
    // c: {
    //   image: paymentCardImg.paymentReceived,
    //   title: 'Your Payment Details',
    //   content: (
    //     <div
    //       className="text comms-font-size-regular"
    //       style={theme.fontConfig.regular}
    //     >
    //       Thanks for doing the payment! We will confirm the receipt in a short
    //       while!
    //     </div>
    //   ),
    //   infoSection: [
    //     ...(data?.transactionDate
    //       ? [
    //           {
    //             key: '🗓️ Date: ',
    //             value: data?.transactionDate,
    //           },
    //         ]
    //       : []),
    //     {
    //       key: '💲Amount Received: ',
    //       value: getFormattedAmount(Number(data?.amountReceived) || 0),
    //     },
    //     ...(data?.bankTransactionId
    //       ? [
    //           {
    //             key: '🏛️ Bank Transaction Id: ',
    //             value: data?.bankTransactionId,
    //           },
    //         ]
    //       : []),
    //     ...(data?.upiId
    //       ? [
    //           {
    //             key: '🆔 UPI ID: ',
    //             value: data?.upiId,
    //           },
    //         ]
    //       : []),
    //     ...(data?.upiTransactionId
    //       ? [
    //           {
    //             key: '🔁 UPI Transaction Id:',
    //             value: data?.paymentRefCode,
    //           },
    //         ]
    //       : []),
    //   ],
    // },
  };
};
