import React from 'react';
import { Text } from 'react-native';
import { DashboardColors } from '../../colors';
import moment from 'moment-timezone';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getMapOfPaymentsModeCode } from '../../helpers';

/**
 * @description Each Column has three items, an Id, Header & Accessor.
 * @information Header - For Column Header & Accessor renders the cells under that columns.
 * */
export const CollectionColumns = [
  {
    id: 'customerName',
    Header: () => {
      return <Text style={styles.thead}>Customer Name</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>{data?.customerName ?? ''}</Text>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'amount',
    Header: () => {
      return <Text style={styles.thead}>Amount</Text>;
    },
    accessor: (data) => {
      return <Text style={styles.textAccessor}>₹{data?.amountPaid ?? 0}</Text>;
    },
    alignment: 'flex-end',
  },
  {
    id: 'collectedBy',
    Header: () => {
      return <Text style={styles.thead}>Collected By</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>{data?.teamMemberName ?? ''}</Text>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'mode',
    Header: () => {
      return <Text style={styles.thead}>Mode</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>
          {getMapOfPaymentsModeCode(data?.paymentMode) ?? ''}
        </Text>
      );
    },
    alignment: 'flex-start',
  },
];

export const DepositedColumns = [
  {
    id: 'customerName',
    Header: () => {
      return <Text style={styles.thead}>Customer Name</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>{data?.customerName ?? ''}</Text>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'amount',
    Header: () => {
      return <Text style={styles.thead}>Amount</Text>;
    },
    accessor: (data) => {
      return <Text style={styles.textAccessor}>₹{data?.amountPaid ?? 0}</Text>;
    },
    alignment: 'flex-end',
  },
  {
    id: 'chequeNumber',
    Header: () => {
      return <Text style={styles.thead}>Cheque Number</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>
          {data?.instrumentNumber?.length > 20
            ? `${data?.instrumentNumber?.substring(0, 20)}`
            : data?.instrumentNumber ?? ''}
        </Text>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'mode',
    Header: () => {
      return <Text style={styles.thead}>Mode</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>
          {getMapOfPaymentsModeCode(data?.paymentMode) ?? ''}
        </Text>
      );
    },
    alignment: 'flex-start',
  },
];

export const DueColumns = [
  {
    id: 'customerName',
    Header: () => {
      return <Text style={styles.thead}>Customer Name</Text>;
    },
    accessor: (data) => {
      return <Text style={styles.textAccessor}>{data?.customerName}</Text>;
    },
    alignment: 'flex-start',
  },
  {
    id: 'invoiceNumber',
    Header: () => {
      return <Text style={styles.thead}>Invoice Number</Text>;
    },
    accessor: (data) => {
      return <Text style={styles.textAccessor}>{data?.docNumber ?? ''}</Text>;
    },
    alignment: 'flex-start',
  },
  {
    id: 'dueDate',
    Header: () => {
      return <Text style={styles.thead}>Due Date</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>
          {moment(data?.dueDate).format('Do MMMM, YYYY')}
        </Text>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'amount',
    Header: () => {
      return <Text style={styles.thead}>Amount</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>
          ₹{data?.invoiceAmount - data?.paidAmount ?? 0}
        </Text>
      );
    },
    alignment: 'flex-end',
  },
];

const styles = EStyleSheet.create({
  thead: {
    fontSize: '12px',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
    color: DashboardColors.zonoDarkGrey,
  },
  textAccessor: {
    fontSize: '14px',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
    color: DashboardColors.zonoWhite,
  },
});
