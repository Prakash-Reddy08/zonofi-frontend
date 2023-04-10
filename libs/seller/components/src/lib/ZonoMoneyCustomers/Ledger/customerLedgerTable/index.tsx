import ReactTable from '../../../ReactTable';
import { Colors } from '../../colors';
import moment from 'moment-timezone';
import React, { useMemo } from 'react';
import { View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getTransactionType } from '../DatePicker';
import { currencyFormat } from '@zonofi/seller-helpers';
const CustomerLedgerTable = (props) => {
  const { data } = props;

  const columns = useMemo(
    () => [
      {
        id: 'date',
        Header: () => {
          return (
            <div
              style={{
                borderBottomWidth: 0.1,
                borderBottomColor: '#292933',
                justifyContent: 'center',
                color: Colors.zonoDarkGrey,
                fontSize: 12,
                width: 40,
                height: 14,
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Date
            </div>
          );
        },
        accessor: (data: { transactionDate: any }) => {
          const transactionDate =
            moment(data?.transactionDate).format('Do MMM, YYYY') ?? '-';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '80%',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                paddingLeft: '5%',
              }}
            >
              {transactionDate}
            </div>
          );
        },
      },
      {
        id: 'documentno',
        Header: () => {
          return (
            <div
              style={{
                borderBottomWidth: 0.1,
                borderBottomColor: '#292933',
                justifyContent: 'center',
                color: Colors.zonoDarkGrey,
                fontSize: 12,
                height: 14,
                width: 74,
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Document No
            </div>
          );
        },
        accessor: (data: { docNumber: any }) => {
          const id = data?.docNumber ?? '-';
          return (
            <div
              style={{
                alignItems: 'center',
                fontFamily: 'Fira Sans',
                textAlign: 'center',
                width: '70%',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                marginLeft: '1%',
              }}
            >
              {id}
            </div>
          );
        },
      },
      {
        id: 'transactiontype',
        Header: () => {
          return (
            <div
              style={{
                borderBottomWidth: 0.1,
                borderBottomColor: '#292933',
                justifyContent: 'center',
                color: Colors.zonoDarkGrey,
                fontSize: 12,
                width: '5.7rem',
                height: 14,
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Transaction type
            </div>
          );
        },
        accessor: (data: { transactionType: any }) => {
          const transactionType2 = getTransactionType(data.transactionType);

          const transactionType = transactionType2 ?? '';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '70%',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                marginLeft: '4.1%',
              }}
            >
              {transactionType}
            </div>
          );
        },
      },
      {
        id: 'narration',
        Header: () => {
          return (
            <div
              style={{
                borderBottomWidth: 0.1,
                borderBottomColor: '#292933',
                justifyContent: 'left',
                color: Colors.zonoDarkGrey,
                fontSize: 12,
                width: '40%',
                height: 14,
                font: 'normal normal normal 12px/15px Fira Sans',
                marginRight: '9%',
                textAlign: 'left',
              }}
            >
              Narration
            </div>
          );
        },
        accessor: (data: { narration: any }) => {
          const narration = data?.narration ?? '-';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '75%',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                marginLeft: '6.2%',
              }}
            >
              {narration}
            </div>
          );
        },
      },
      {
        id: 'credit',
        Header: () => {
          return (
            <div
              style={{
                justifyContent: 'right',
                color: Colors.zonoDarkGrey,
                fontSize: 12,
                width: '70%',
                marginLeft: '1%',
                height: 14,
                font: 'normal normal normal 12px/15px Fira Sans',
                textAlign: 'right',
              }}
            >
              Credit
            </div>
          );
        },
        accessor: (data: { creditAmount: any }) => {
          const creditedAmount = data?.creditAmount
            ? currencyFormat.format(data?.creditAmount)
            : '-';
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                color: '#EB7554',
                fontFamily: 'Fira Sans',
                width: '70%',
                marginLeft: '9.4%',
                justifyContent: 'right',
                textAlign: 'right',
                overflowWrap: 'break-word',
                wordBreak: 'break-all',
              }}
            >
              {creditedAmount}
            </div>
          );
        },
      },
      {
        id: 'debit',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'flex-end',
                textAlign: 'left',
                marginLeft: '22%',
                width: 70,
                color: Colors.zonoDarkGrey,
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Debit
            </div>
          );
        },
        accessor: (data: { debitAmount: any }) => {
          const DebitedAmount = data?.debitAmount
            ? currencyFormat.format(data?.debitAmount)
            : '-';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '70%',
                display: 'flex',
                justifyContent: 'flex-end',
                marginLeft: 10,
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                textAlign: 'right',
                overflowWrap: 'break-word',
                wordBreak: 'break-all',
              }}
            >
              {DebitedAmount}
            </div>
          );
        },
      },
      {
        id: 'balance',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'flex-end',
                textAlign: 'left',
                marginLeft: 10,
                width: 100,
                color: Colors.zonoDarkGrey,
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Balance
            </div>
          );
        },
        accessor: (data: { balance: any }) => {
          const balanceAmount = data?.balance
            ? currencyFormat.format(data?.balance)
            : '-';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '130px',
                display: 'flex',
                justifyContent: 'flex-end',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                textAlign: 'right',
                overflowWrap: 'break-word',
                wordBreak: 'break-all',
                marginLeft: '3%',
              }}
            >
              {balanceAmount}
            </div>
          );
        },
      },
    ],
    []
  );

  return (
    <View style={{ height: '100%' }}>
      <ReactTable
        columns={columns}
        data={data ?? []}
        isCustomer={true}
        navigation={() => {}}
        padding={15}
      />
    </View>
  );
};

const styles = EStyleSheet.create({});

export default CustomerLedgerTable;
