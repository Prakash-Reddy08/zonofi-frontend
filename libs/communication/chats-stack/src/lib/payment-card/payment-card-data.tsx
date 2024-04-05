/* eslint-disable jsx-a11y/accessible-emoji */
import {
  PaymentMesssage,
  getSelectedPrincipalAccount,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Theme, getFormattedAmount } from '@zonofi/shared';
import React, { useMemo } from 'react';
import { paymentCardImg } from './png';
import moment from 'moment';
import { min } from 'lodash';
import { CustomEllipsis } from '@zonofi/seller-design-system';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

interface PaymentCardDataProps {
  header?: string;
  image: string;
  title?: string;
  content: JSX.Element;
  footerText?: string;
  infoSection?: { key: string; value: string | JSX.Element }[];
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
  const workspace = useAppSelector(getWorkspace);
  const loggedInUserType = useGetLoggedInUserType();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const sellerName = useMemo(() => {
    if (loggedInUserType === 'principal' || loggedInUserType === 'cfa') {
      return workspace?.spaceName;
    }
    if (loggedInUserType === 'distributor') {
      return selectedPrincipal?.spaceName;
    }
    return '';
  }, [loggedInUserType, workspace, selectedPrincipal]);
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
            Thanks for making the payment! We'll confirm the receipt shortly!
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
        ...(true
          ? [
              {
                key: '🆔 UPI ID: ',
                value: data?.upiId || '-',
              },
            ]
          : []),
        ...(true
          ? [
              {
                key: '🔁 UPI Transaction Id:',
                value: (
                  <CustomEllipsis
                    maxLength={10}
                    content={data?.paymentRefCode || '-'}
                  />
                ),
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
      footerText: `Team ${sellerName}`,
    },
    cnf: {
      image: paymentCardImg.paymentConfirmation,
      content: (
        <>
          <div
            className="text comms-font-size-regular"
            style={theme.fontConfig.regular}
          >
            Your payment has been received and confirmedd! We'll update your
            ledger accordingly.
          </div>
          <div
            className="text comms-font-size-medium"
            style={theme.fontConfig.semiBoldRegFW}
          >
            Payment Details Confirmed
          </div>
        </>
      ),
      footerText: `Team ${sellerName}`,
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
        ...(true
          ? [
              {
                key: '🆔 UPI ID: ',
                value: data?.upiId || '-',
              },
            ]
          : []),
        ...(true
          ? [
              {
                key: '🔁 UPI Transaction Id:',
                value: (
                  <CustomEllipsis
                    maxLength={10}
                    content={data?.paymentRefCode || '-'}
                  />
                ),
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
