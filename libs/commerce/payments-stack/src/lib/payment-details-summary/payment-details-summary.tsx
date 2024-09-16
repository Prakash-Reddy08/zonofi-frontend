import { currencyFormat } from '@zonofi/common';
import { OfflinePaymentDetails } from '@zonofi/seller-rtk-store';
import { ThemeContext, DetailsItem } from '@zonofi/shared';
import React, { useContext, useRef, useState } from 'react';
import { View } from 'react-native';

export interface PaymentDetailsSummaryProps {
  paymentDetails: OfflinePaymentDetails;
}

interface SummaryItem {
  id: string;
  header: string;
  value: string | number | JSX.Element;
  color?: string;
  underline?: boolean;
  size?: number;
  bold?: boolean;
  list?: JSX.Element;
  horizontalLine?: boolean;
}

export const PaymentDetailsSummary: React.FC<PaymentDetailsSummaryProps> = ({
  paymentDetails,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const formatDate = (inputDate: string | Date) => {
    const date = new Date(inputDate);
    return `${date.getDate().toString().padStart(2, '0')}/${(
      date.getMonth() + 1
    )
      .toString()
      .padStart(2, '0')}/${date.getFullYear()}`;
  };

  const upperSection: SummaryItem[] = [
    {
      id: 'paymentDate',
      header: 'Payment Date',
      value: paymentDetails?.paymentDate
        ? formatDate(paymentDetails?.paymentDate)
        : '-',
      size: 2,
    },
    // {
    //   id: 'paymentMode',
    //   header: 'Payment Mode',
    //   value: paymentDetails?.paymentMode ?? '-',
    //   size: 1,
    // },
    {
      id: 'referenceNumber',
      header: 'Reference Number',
      value: paymentDetails?.instrumentNumber ?? '-',
      size: 2,
    },
    {
      id: 'clearingDate',
      header: 'Clearing Date',
      value: paymentDetails?.clearingDate
        ? formatDate(paymentDetails?.clearingDate)
        : '-',
      size: 2,
    },
    {
      id: 'transactionReference',
      header: 'Transaction Reference',
      value: paymentDetails?.paymentRefCode ?? '-',
      size: 2,
    },
    {
      id: 'amountPaid',
      header: 'Amount Paid',
      value:
        currencyFormat.format(Number(paymentDetails?.amountPaid ?? 0)) ?? '-',
      size: 1,
    },
  ];

  const displayData = (item: SummaryItem) => {
    const bold = item.bold ?? false;
    const size = item.size ?? 1;

    return (
      <DetailsItem
        heading={item.header}
        value={item.value}
        padding={true}
        headingFont={theme.fontConfig.bold}
        underline={item.underline}
        textColor={item.color}
        valueFont={bold ? theme.fontConfig.bold : theme.fontConfig.regular}
        list={item.list}
        horizontalLine={item.horizontalLine}
      />
    );
  };

  return (
    <div
      style={{
        marginTop: '8px',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        backgroundColor: 'white',
        padding: '8px',
        borderRadius: '4px',
      }}
    >
      {upperSection.map((item) => displayData(item))}
    </div>
  );
};

export default PaymentDetailsSummary;
