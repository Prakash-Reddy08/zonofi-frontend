import React from 'react';
import { Colors } from '../../colors';
import { STRINGS } from '../../strings';
//todo
import moment from 'moment-timezone';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { Text, View } from 'react-native';

// removed seller store

// import { InvoicesEntity } from '@zonofi/seller-store';
import { SVGS } from '../../../Assets';

/**
 * @description Each Column has three items, an Id, Header & Accessor.
 * @information Header - For Column Header & Accessor renders the cells under that columns.
 * */
export const Columns = (paymentId: string) => [
  {
    id: 'invoiceDate',
    Header: () => {
      return <Text style={styles.header}>{STRINGS.INVOICE_DATE_TEXT}</Text>;
    },
     // InvoicesEntity interface should be here
    accessor: (data) => {
      return (
        <View style={styles.flexAlignCenter}>
          {/* {!paymentId ? ( */}
          <>
            <View style={styles.flextTenStart}>
              {data?.isSelected ? (
                <img src={SVGS.CheckBoxGreenSVG} />
              ) : (
                <img src={SVGS.CheckBox} />
              )}
            </View>
            <View style={styles.flextNinetyStart}>
              <Text style={[styles.accessor, { marginLeft: '1%' }]}>
                {moment(data.invoiceDate).format('Do MMM, YYYY')}
              </Text>
            </View>
          </>
          {/* ) : (
            <Text style={styles.accessor}>
              {moment(data.invoiceDate).format('Do MMM, YYYY')}
            </Text>
          )} */}
        </View>
      );
    },
  },
  {
    id: 'dueDate',
    Header: () => {
      return <Text style={styles.header}>{STRINGS.DUE_DATE}</Text>;
    },
    // InvoicesEntity interface should be here
    accessor: (data) => {
      return (
        <Text style={paymentId ? styles.accessorView : styles.accessor}>
          {moment(data.dueDate).format('Do MMM, YYYY')}
        </Text>
      );
    },
  },
  {
    id: 'invoiceNumber',
    Header: () => {
      return <Text style={styles.header}>{STRINGS.INVOICE_NUMBER}</Text>;
    },
    accessor: (data: { docNumber: string }) => {
      return (
        <Text style={paymentId ? styles.accessorView : styles.accessor}>
          {data.docNumber}
        </Text>
      );
    },
  },
  {
    id: 'amount',
    Header: () => {
      return <Text style={styles.header}>{STRINGS.AMOUNT}</Text>;
    },
    accessor: (data: { invoiceAmount: string }) => {
      return (
        <Text style={paymentId ? styles.accessorView : styles.accessor}>
          ₹{' '}
          {data.invoiceAmount
            ? (+data.invoiceAmount)
                .toFixed(2)
                .toString()
                .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
            : '0.00'}
        </Text>
      );
    },
    alignment: 'flex-end',
  },
  {
    id: 'amountSettled',
    Header: () => {
      return <Text style={styles.header}>{STRINGS.AMOUNT_SETTLED}</Text>;
    },
    accessor: (data: { invoiceAmount: string; pendingAmount: string }) => {
      return (
        <Text style={paymentId ? styles.accessorView : styles.accessor}>
          ₹{' '}
          {+data.invoiceAmount - +data.pendingAmount
            ? (+data.invoiceAmount - +data.pendingAmount)
                .toFixed(2)
                .toString()
                .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
            : '0.00'}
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
        <Text style={paymentId ? styles.accessorView : styles.accessor}>
          ₹{' '}
          {data.amountCleared
            ? (+data.amountCleared)
                .toFixed(2)
                .toString()
                .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
            : '0.00'}
        </Text>
      );
    },
    alignment: 'flex-end',
  },
  {
    id: 'amountPending',
    Header: () => {
      return <Text style={styles.header}>{STRINGS.AMOUNT_PENDING}</Text>;
    },
    accessor: (data: { pendingAmount: string }) => {
      return (
        <Text style={paymentId ? styles.accessorView : styles.accessor}>
          ₹{' '}
          {data.pendingAmount
            ? (+data.pendingAmount)
                .toFixed(2)
                .toString()
                .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
            : '0.00'}
        </Text>
      );
    },
    alignment: 'flex-end',
  },
];

export const ActualPaymentsInvoicesTableData = [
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
