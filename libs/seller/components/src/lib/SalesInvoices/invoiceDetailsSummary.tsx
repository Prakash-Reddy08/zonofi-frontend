import { CustomerInviteResponse, Invoice } from '@zonofi/seller-rtk-store';
import {
  LoadingSpinner,
  ThemeContext,
  DetailsItem,
  currencyFormat,
} from '@zonofi/shared';
import React, { useContext, useRef, useState } from 'react';
import { View, Text } from 'react-native';

/* eslint-disable-next-line */
export interface InvoiceDetailsSummaryProps {
  invoiceDetails: Invoice;
  paymentData: CustomerInviteResponse;
}

interface SummaryItem {
  id: string;
  header: string;
  value: string;
  color?: string;
  underline?: boolean;
  size?: number;
  bold?: boolean;
  list?: JSX.Element;
  horizontalLine?: boolean;
}

export const InvoiceDetailsSummary: React.FC<InvoiceDetailsSummaryProps> = ({
  invoiceDetails,
  paymentData,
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

  const formatDate = (inputDate: string) => {
    const date = new Date(inputDate);
    return `${date.getDate().toString().padStart(2, '0')}/${(
      date.getMonth() + 1
    )
      .toString()
      .padStart(2, '0')}/${date.getFullYear()}`;
  };
  const upperSection: SummaryItem[] = [
    {
      id: 'invoiceAmount',
      header: 'Invoice Amount',
      value: currencyFormat.format(invoiceDetails?.invoiceAmount),
      color: '#4481B4',
      size: 1,
      list: (
        <Text
          style={{
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 12,
          }}
        >{`Invoiced On ${formatDate(invoiceDetails?.invoiceDate)}`}</Text>
      ),
    },
    {
      id: 'receivedAmount',
      header: 'Received Amount',
      value: currencyFormat.format(Number(invoiceDetails?.paidAmount)) ?? '0',
    },
    {
      id: 'balanceAmount',
      header: 'Balance Amount',
      value: currencyFormat.format(
        Number(invoiceDetails?.invoiceAmount) -
          Number(invoiceDetails?.paidAmount) ?? 0
      ),
      horizontalLine: true,
      size: 2,
    },
    {
      id: 'invoiceRaisedBy',
      header: 'Invoice Raised By',
      value: paymentData?.seller?.name,
      size: 2,
      list: (
        <Text
          style={{
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 12,
          }}
        >{`Phone No: +${paymentData?.seller?.phone?.slice(
          1,
          3
        )} ${paymentData?.seller?.phone?.slice(
          3,
          paymentData?.seller?.phone?.length
        )}`}</Text>
      ),
    },
    {
      id: 'billedTo',
      header: 'Billed To',
      value: paymentData?.buyer?.name,
      size: 2,
      list: (
        <Text
          style={{
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 12,
          }}
        >{`Phone No: +${paymentData?.buyer?.phone?.slice(
          1,
          3
        )} ${paymentData?.buyer?.phone?.slice(
          3,
          paymentData?.buyer?.phone?.length
        )}`}</Text>
      ),
    },
  ];

  const lowerSection: SummaryItem[] = [
    {
      id: 'orderNumber',
      header: 'Order Number',
      value: invoiceDetails?.refOrderNumber ?? '-',
    },
    {
      id: 'coNumber',
      header: 'CO Number',
      value: invoiceDetails?.erpOrderNmber ?? '-',
    },
  ];

  const itemWidth = 1500 / 8;

  const displayData = (item: SummaryItem) => {
    const bold = item.bold ?? false;
    const size = item.size ?? 1;

    return (
      <View
        key={item?.id}
        style={[
          { width: itemWidth * size },
          item.id === 'netInvoiceValue' && {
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
        marginVertical: 10,
        marginHorizontal: 10,
        height: 164,
        padding: 10,
      }}
    >
      {width === 0 ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <>
          <View
            style={{ flexDirection: 'row', alignItems: 'center', height: 82 }}
          >
            {upperSection.map((item) => displayData(item))}
          </View>
          <View
            style={{
              height: 1,
              backgroundColor: theme.table.highlight,
              marginVertical: 6,
              marginHorizontal: 10,
            }}
          />
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              height: 82,
              marginTop: -14,
            }}
          >
            {lowerSection.map((item) => displayData(item))}
          </View>
        </>
      )}
    </View>
  );
};

export default InvoiceDetailsSummary;
