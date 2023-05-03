import { PaymentInvoiceMap } from '@zonofi/seller-rtk-store';
import {
  colors,
  currencyFormat,
  fontConfig,
  ReactTable,
  Strings,
  ThemeContext,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext } from 'react';
import { View } from 'react-native';

/* eslint-disable-next-line */
export interface PaymentInfoListProps {
  data: PaymentInvoiceMap[];
}

export const PaymentInfoList: React.FC<PaymentInfoListProps> = ({ data }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Invoice Date':
          return '12vw';
        case 'Due Date':
          return '12vw';
        case 'Invoice Number':
          return '12vw';
        case 'Invoice Amount':
          return '12vw';
        case 'Amount Cleared':
          return '12vw';
        case 'Total Settled':
          return '12vw';
        case 'Total Pending':
          return '12vw';
        default:
          return '4vw';
      }
    };
    const paddingLeft = headerText === 'Invoice Date' ? 10 : 0;

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          width: renderWidth(),
          paddingLeft,
        }}
      >
        <p
          style={{
            fontSize: 12,
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          {headerText}
        </p>
      </div>
    );
  };

  const columns = [
    {
      id: 'invDate',
      Header: () => tableHeader('Invoice Date'),
      accessor: (data: PaymentInvoiceMap) => {
        return (
          <div style={{ width: '12vw', paddingLeft: 10 }}>
            <p
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {moment(data?.invoice?.invoiceDate).format('Do MMM, YYYY')}
            </p>
          </div>
        );
      },
    },
    {
      id: 'dueDate',
      Header: () => tableHeader('Due Date'),
      accessor: (data: PaymentInvoiceMap) => {
        return (
          <div style={{ width: '12vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {moment(data?.invoice?.dueDate).format('Do MMM, YYYY')}
            </p>
          </div>
        );
      },
    },
    {
      id: 'invNo',
      Header: () => tableHeader('Invoice Number'),
      accessor: (data: PaymentInvoiceMap) => {
        return (
          <div style={{ width: '12vw' }}>
            <div
              style={{
                backgroundColor: theme.table.tag,
                padding: 6,
                borderRadius: 4,
                width: 'fit-content',
              }}
            >
              <div
                style={{
                  ...fontConfig.default.semiBold,
                  fontSize: 10,
                  color: colors.manatee.color,
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                }}
              >
                {data?.invoice?.docNumber}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      id: 'invoiceAmount',
      Header: () => tableHeader('Invoice Amount'),
      accessor: (data: PaymentInvoiceMap) => {
        return (
          <div style={{ width: '12vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {currencyFormat.format(data?.invoice?.invoiceAmount)}
            </p>
          </div>
        );
      },
    },
    {
      id: 'amountCleared',
      Header: () => tableHeader('Amount Cleared'),
      accessor: (data: PaymentInvoiceMap) => {
        return (
          <div style={{ width: '12vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {currencyFormat.format(data?.amountCleared)}
            </p>
          </div>
        );
      },
    },
    {
      id: 'settled',
      Header: () => tableHeader('Total Settled'),
      accessor: (data: PaymentInvoiceMap) => {
        return (
          <div style={{ width: '12vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {currencyFormat.format(data?.invoice?.paidAmount)}
            </p>
          </div>
        );
      },
    },
    {
      id: 'totalPending',
      Header: () => tableHeader('Total Pending'),
      accessor: (data: PaymentInvoiceMap) => {
        return (
          <div style={{ width: '12vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {currencyFormat.format(
                data?.invoice?.invoiceAmount - data?.invoice?.paidAmount
              )}
            </p>
          </div>
        );
      },
    },
  ];

  return (
    <View style={{ height: '85%' }}>
      <ReactTable
        columns={columns}
        data={data ?? []}
        isCustomer={false}
        rowBorder={false}
        navigation={() => {}}
        padding={4}
      />
    </View>
  );
};

export default PaymentInfoList;
