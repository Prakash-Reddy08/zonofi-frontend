import ReactTable from '../../../ReactTable';
import { Colors } from '../../colors';
//todo
import moment from 'moment-timezone';
import React, { useMemo } from 'react';
import { View } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { getTransactionType } from '../DatePicker';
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
          let transactionDate =
            moment(data?.transactionDate).format('Do MMMM, YYYY') ?? '-';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '100%',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                borderWidth: 1,
                borderColor: 'red',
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
          let id = data?.docNumber ?? '-';
          return (
            <div
              style={{
                alignItems: 'center',
                fontFamily: 'Fira Sans',
                textAlign: 'center',
                width: '100%',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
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
                borderColor: 'red',
                borderWidth: 2,
              }}
            >
              Transaction type
            </div>
          );
        },
        accessor: (data: { transactionType: any }) => {
          let transactionType2 = getTransactionType(data.transactionType);

          let transactionType = transactionType2 ?? '';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '100%',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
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
                justifyContent: 'center',
                color: Colors.zonoDarkGrey,
                fontSize: 12,
                width: 40,
                height: 14,
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Narration
            </div>
          );
        },
        accessor: (data: { narration: any }) => {
          let narration = data?.narration ?? '-';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '100%',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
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
                justifyContent: 'center',
                color: Colors.zonoDarkGrey,
                fontSize: 12,
                width: '50%',
                height: 14,
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Credit
            </div>
          );
        },
        accessor: (data: { creditAmount: any }) => {
          let creditedAmount = data?.creditAmount
            ? `₹ ${data?.creditAmount}`
            : '-';
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                color: '#EB7554',
                fontFamily: 'Fira Sans',
                width: '32.3%',
                justifyContent: 'right',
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
                marginLeft: 10,
                width: 100,
                color: Colors.zonoDarkGrey,
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Debit
            </div>
          );
        },
        accessor: (data: { debitAmount: any }) => {
          let DebitedAmount = data?.debitAmount
            ? `₹ ${data?.debitAmount}`
            : '-';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '100px',
                display: 'flex',
                justifyContent: 'flex-end',
                marginLeft: 10,
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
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
          let balanceAmount = data?.balance ? `₹ ${data?.balance}` : '-';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '100px',
                display: 'flex',
                justifyContent: 'flex-end',
                marginLeft: 10,
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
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
    <View>
      <ReactTable
        columns={columns}
        data={data ?? []}
        isCustomer={true}
        navigation={() => {}}
      />
    </View>
  );
};

const styles = EStyleSheet.create({});

export default CustomerLedgerTable;
