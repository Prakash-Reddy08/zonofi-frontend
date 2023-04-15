import React from 'react';
import { Colors } from '../../colors';
import { STRINGS } from '../../strings';
//todo
import moment from 'moment-timezone';
import {
  getPaymentsStatusAsset,
  getPaymentStatusFromCode,
} from '../../helpers';
import { Text } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { PaymentModeObj } from '../../constants';
import _ from 'lodash';
import { currencyFormat } from '@zonofi/seller-helpers';
import { PaymentsTransactionsEntity } from '@zonofi/seller-rtk-store';

/**
 * @description Each Column has three items, an Id, Header & Accessor.
 * @information Header - For Column Header & Accessor renders the cells under that columns.
 * */
export const Columns = [
  {
    id: 'transactionDate',
    Header: () => {
      return <Text style={styles.thead}>{STRINGS.Date}</Text>;
    },
    accessor: (data: PaymentsTransactionsEntity) => {
      return (
        <Text style={styles.textAccessor}>
          {moment(data.paymentDate).format('Do MMM, YYYY, hh:mm A')}
        </Text>
      );
    },
  },
  {
    id: 'id',
    Header: () => {
      return <Text style={styles.thead}>{STRINGS.Payment_Id}</Text>;
    },
    accessor: (data: PaymentsTransactionsEntity) => {
      return <Text style={styles.textAccessor}>{data.paymentRefCode}</Text>;
    },
  },
  {
    id: 'customerName',
    Header: () => {
      return <Text style={styles.thead}>{STRINGS.Customer_Name}</Text>;
    },
    accessor: (data: PaymentsTransactionsEntity) => {
      return <Text style={styles.textAccessor}>{data.customerName}</Text>;
    },
    alignment: 'flex-start',
  },
  {
    id: 'paymentType',
    Header: () => {
      return <Text style={styles.thead}>{STRINGS.Type_Of_Payment}</Text>;
    },
    accessor: (data: PaymentsTransactionsEntity) => {
      return (
        <Text style={styles.textAccessor}>
          {PaymentModeObj.find((p) => p.key === data.paymentType)?.value}
        </Text>
      );
    },
  },
  {
    id: 'amountPaid',
    Header: () => {
      return (
        <Text style={[styles.thead, { marginRight: '19%' }]}>
          {STRINGS.Amount}
        </Text>
      );
    },
    accessor: (data: PaymentsTransactionsEntity) => {
      return (
        <Text style={[styles.textAccessor, { marginRight: '19%' }]}>
          {data.amountPaid}
        </Text>
      );
    },
    alignment: 'flex-end',
  },
  {
    id: 'status',
    Header: () => {
      return <Text style={styles.thead}>{STRINGS.STATUS}</Text>;
    },
    accessor: (data: PaymentsTransactionsEntity) => {
      return (
        <>
          {!_.isEmpty(data.paymentSettleMent) &&
          (data.paymentSettleMent.settlementStatus === 'SS' ||
            data.paymentSettleMent.settlementStatus === 'SSI')
            ? getPaymentsStatusAsset(
                getPaymentStatusFromCode(
                  data.paymentSettleMent.settlementStatus
                )
              )
            : getPaymentsStatusAsset(getPaymentStatusFromCode(data.status))}
          <Text style={[styles.textAccessor, { marginLeft: 4 }]}>
            {!_.isEmpty(data.paymentSettleMent) &&
            (data.paymentSettleMent.settlementStatus === 'SS' ||
              data.paymentSettleMent.settlementStatus === 'SSI')
              ? getPaymentStatusFromCode(
                  data.paymentSettleMent.settlementStatus
                )
              : getPaymentStatusFromCode(data.status)}
          </Text>
        </>
      );
    },
    disableSortBy: true,
  },
];

const styles = EStyleSheet.create({
  thead: {
    fontSize: '12px',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
    color: Colors.zonoDarkGrey,
  },
  textAccessor: {
    fontSize: '14px',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
    color: Colors.zonoWhite,
  },
});
