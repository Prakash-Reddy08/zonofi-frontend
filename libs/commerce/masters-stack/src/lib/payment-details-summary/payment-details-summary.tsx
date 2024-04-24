import { OfflinePaymentDetails } from '@zonofi/seller-rtk-store';
import { ThemeContext, DetailsItem, currencyFormat } from '@zonofi/shared';
import React, { useContext, useRef, useState } from 'react';
import { View, Text } from 'react-native';
import _ from 'lodash';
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
  const ref = useRef(null) as any;

  const [width, setWidth] = useState(0);
  const handleLayout = () => {
    ref.current?.measure((_x: any, _y: any, width: any, _height: any) => {
      setWidth(width);
    });
  };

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
      value: formatDate(paymentDetails?.paymentDate) ?? '-',
      size: 1,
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
      size: 1,
    },
    {
      id: 'clearingDate',
      header: 'Clearing Date',
      value: paymentDetails?.clearingDate
        ? formatDate(paymentDetails?.clearingDate)
        : '-',
      size: 1,
    },
    {
      id: 'transactionReference',
      header: 'Transaction Reference',
      value: paymentDetails?.paymentRefCode ?? '-',
      size: 1,
    },
    {
      id: 'amountPaid',
      header: 'Amount Paid',
      value:
        currencyFormat.format(Number(paymentDetails?.amountPaid ?? 0)) ?? '-',
      size: 1,
    },
    {
      id: 'clearingDocumentNumber',
      header: 'Clearing Document No',
      value: paymentDetails?.clearingDocumentNo ?? '-',
      size: 1,
    },
    {
      id: 'divisionName',
      header: 'Division Name',
      value: paymentDetails?.divisionName ?? '-',
      size: 1,
    }
  ];

  const displayData = (item: SummaryItem) => {
    const bold = item.bold ?? false;
    const size = item.size ?? 1;

    return (
      <View
        key={item?.id}
        style={[
          { width: 170 },
          item.id === 'netPaymentValue' && {
            borderRightWidth: 1,
            borderRightColor: theme.table.highlight,
          },
        ]}
      >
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
      </View>
    );
  };

  return (
    <View
      ref={ref}
      onLayout={handleLayout}
      style={{
        backgroundColor: theme.table.linearGradient.primary,
        borderRadius: 4,
        marginTop: 10,
        padding: 8,
        height: 72,
        width: '100%',
        maxWidth: '110vw',
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'flex-start',
          justifyContent: 'flex-start',
          height: 72,
          width: '100%',
        }}
      >
        {upperSection.map((item) => displayData(item))}
      </View>
    </View>
  );
};

export default PaymentDetailsSummary;
