import React from 'react';
import { Colors } from '../../colors';
import { STRINGS } from '../../strings';
//todo
import moment from 'moment-timezone';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { Pressable, Text, View } from 'react-native';

// removed seller store

// import { InvoicesEntity } from '@zonofi/seller-store';
import { SVGS } from '../../../Assets';
import { useNavigation } from '@react-navigation/native';
import {
  PaymentInvoicesStatusParamCode,
  InvoicePaymentSummaryStatus,
  getInvoicePaymentStatusAsset,
} from '../../../Invoices';
import { currencyFormat } from '@zonofi/seller-helpers';
import { Theme } from '@zonofi/shared';

/**
 * @description Each Column has three items, an Id, Header & Accessor.
 * @information Header - For Column Header & Accessor renders the cells under that columns.
 * */
export const Columns = (paymentId: string, theme: Theme) => [
  {
    id: 'invoiceDate',
    Header: () => {
      return <Text style={styles.header}>{STRINGS.INVOICE_DATE_TEXT}</Text>;
    },
    // InvoicesEntity should be here
    accessor: (data) => {
      return (
        <View style={styles.flexAlignCenter}>
          {!paymentId ? (
            <>
              <View style={styles.flextTenStart}>
                {data?.isSelected ? (
                  <img src={SVGS.CheckBoxGreenSVG} />
                ) : (
                  <img src={SVGS.CheckBox} />
                )}
              </View>
              <View style={styles.flextNinetyStart}>
                <Text
                  style={[
                    styles.accessor,
                    { color: theme.text.primary, marginLeft: '1%' },
                  ]}
                >
                  {moment(data.invoiceDate).format('Do MMM, YYYY')}
                </Text>
              </View>
            </>
          ) : (
            <Text
              style={[
                styles.accessor,
                {
                  color: theme.text.primary,
                },
              ]}
            >
              {moment(data.invoiceDate).format('Do MMM, YYYY')}
            </Text>
          )}
        </View>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'dueDate',
    Header: () => {
      return <Text style={styles.header}>{STRINGS.DUE_DATE}</Text>;
    },
    accessor: (data) => {
      return (
        <Text
          style={[
            paymentId ? styles.accessorView : styles.accessor,
            {
              color: theme.text.primary,
            },
          ]}
        >
          {moment(data.dueDate).format('Do MMM, YYYY')}
        </Text>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'invoiceNumber',
    Header: () => {
      return <Text style={[styles.header]}>{STRINGS.INVOICE_NUMBER}</Text>;
    },
    accessor: (data: {
      docNumber: string;
      id: string;
      inviteId: string;
      invoiceStatus: string;
    }) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      let navigation = useNavigation();

      function getStatus(status) {
        switch (status) {
          case PaymentInvoicesStatusParamCode.All_Payments:
            return InvoicePaymentSummaryStatus.Default;
          case PaymentInvoicesStatusParamCode.Pending:
            return InvoicePaymentSummaryStatus.Pending;
          case PaymentInvoicesStatusParamCode.UnPaid:
            return InvoicePaymentSummaryStatus.UnPaid;
          case PaymentInvoicesStatusParamCode.PartiallyPaid:
            return InvoicePaymentSummaryStatus.PartiallyPaid;
          case PaymentInvoicesStatusParamCode.Paid:
            return InvoicePaymentSummaryStatus.Paid;
          case PaymentInvoicesStatusParamCode.OverDue:
            return InvoicePaymentSummaryStatus.OverDue;
          default:
            return InvoicePaymentSummaryStatus.Default;
        }
      }
      let statusInvoice = getStatus(data.invoiceStatus);
      return (
        <Pressable
          onPress={() => {
            //@ts-ignore
            navigation.navigate('invoices', {
              screen: 'details',
              params: {
                id: data.id,
                inviteId: data.inviteId,
              },
            });
          }}
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
          }}
        >
          {getInvoicePaymentStatusAsset(getStatus(data.invoiceStatus))}
          <Text
            style={[
              styles.accessor,
              { color: theme.text.primary, textDecorationLine: 'underline' },
            ]}
          >
            {` ${data.docNumber} - ${statusInvoice}`}
          </Text>
        </Pressable>
      );
    },
    alignment: 'center',
  },
  {
    id: 'invoiceAmount',
    Header: () => {
      return <Text style={styles.header}>{STRINGS.INVOICE_AMOUNT}</Text>;
    },
    accessor: (data: { invoiceAmount: number }) => {
      return (
        <Text
          style={[
            paymentId ? styles.accessorView : styles.accessor,
            {
              color: theme.text.primary,
            },
          ]}
        >
          {currencyFormat.format(data?.invoiceAmount ?? 0)}
        </Text>
      );
    },
    alignment: 'flex-end',
  },
  {
    id: 'amountCleared',
    Header: () => {
      return <Text style={styles.header}>{STRINGS.AMOUNT_CLEARED}</Text>;
    },
    accessor: (data: { amountCleared: number }) => {
      return (
        <Text
          style={[
            paymentId ? styles.accessorView : styles.accessor,
            {
              color: theme.text.primary,
            },
          ]}
        >
          {currencyFormat.format(data?.amountCleared ?? 0)}
        </Text>
      );
    },
    alignment: 'flex-end',
  },
  {
    id: 'totalSettled',
    Header: () => {
      return <Text style={styles.header}>{STRINGS.TOTAL_SETTELED}</Text>;
    },
    accessor: (data: { invoiceAmount: number; pendingAmount: number }) => {
      return (
        <Text
          style={[
            paymentId ? styles.accessorView : styles.accessor,
            {
              color: theme.text.primary,
            },
          ]}
        >
          {currencyFormat.format(data.invoiceAmount - data.pendingAmount ?? 0)}
        </Text>
      );
    },
    alignment: 'flex-end',
  },

  {
    id: 'totalPending',
    Header: () => {
      return <Text style={styles.header}>{STRINGS.TOTAL_PENDING}</Text>;
    },
    accessor: (data: { pendingAmount: number }) => {
      return (
        <Text
          style={[
            paymentId ? styles.accessorView : styles.accessor,
            {
              color: theme.text.primary,
            },
          ]}
        >
          {currencyFormat.format(data?.pendingAmount ?? 0)}
        </Text>
      );
    },
    alignment: 'flex-end',
  },
];

export let ActualPaymentsInvoicesTableData = [
  {
    id: '1',
    invoiceNumber: '1',
    dueDate: '2020-10-10',
    amount: 20112,
    amountSettled: 20112,
    amountPending: 20112,
    isSelected: false,
  },
  {
    id: '2',
    invoiceNumber: '1',
    dueDate: '2020-10-10',
    amount: 20112,
    amountSettled: 20112,
    amountPending: 20112,
    isSelected: false,
  },
  {
    id: '3',
    invoiceNumber: '1',
    dueDate: '2020-10-10',
    amount: 20112,
    amountSettled: 20112,
    amountPending: 20112,
    isSelected: false,
  },
  {
    id: '4',
    invoiceNumber: '1',
    dueDate: '2020-10-10',
    amount: 20112,
    amountSettled: 20112,
    amountPending: 20112,
    isSelected: false,
  },
  {
    id: '5',
    invoiceNumber: '1',
    dueDate: '2020-10-10',
    amount: 20112,
    amountSettled: 20112,
    amountPending: 20112,
    isSelected: false,
  },
  {
    id: '6',
    invoiceNumber: '1',
    dueDate: '2020-10-10',
    amount: 20112,
    amountSettled: 20112,
    amountPending: 20112,
    isSelected: false,
  },
  {
    id: '7',
    invoiceNumber: '1',
    dueDate: '2020-10-10',
    amount: 20112,
    amountSettled: 20112,
    amountPending: 20112,
    isSelected: false,
  },
  {
    id: '8',
    invoiceNumber: '1',
    dueDate: '2020-10-10',
    amount: 20112,
    amountSettled: 20112,
    amountPending: 20112,
    isSelected: false,
  },
  {
    id: '9',
    invoiceNumber: '1',
    dueDate: '2020-10-10',
    amount: 20112,
    amountSettled: 20112,
    amountPending: 20112,
    isSelected: false,
  },
  {
    id: '10',
    invoiceNumber: '1',
    dueDate: '2020-10-10',
    amount: 20112,
    amountSettled: 20112,
    amountPending: 20112,
    isSelected: false,
  },
  {
    id: '11',
    invoiceNumber: '1',
    dueDate: '2020-10-10',
    amount: 20112,
    amountSettled: 20112,
    amountPending: 20112,
    isSelected: false,
  },
];

const styles = EStyleSheet.create({
  flexAlignCenter: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flexAlignStart: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '60%',
  },
  flextTenStart: {
    width: '18px',
    display: 'flex',
    justifyContent: 'center',
    marginRight: 10,
  },
  flextNinetyStart: {
    width: '90%',
    display: 'flex',
    justifyContent: 'center',
  },
  marginLeftOne: { marginLeft: 1 },
  header: {
    display: 'flex',
    fontSize: '12px',
    fontFamily: 'Fira Sans',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    color: Colors.zonoDarkGrey,
  },
  accessor: {
    fontSize: '14px',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
    color: Colors.zonoWhite,
  },
  accessorView: {
    fontSize: '14px',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
    color: Colors.zonoWhite,
    marginLeft: '2%',
  },
});
