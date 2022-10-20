import React from 'react';
import { Colors } from '../colors';
import moment from 'moment-timezone';
import _ from 'lodash';

/**
 * @description Each Column has three items, an Id, Header & Accessor.
 * @information Header - For Column Header & Accessor renders the cells under that columns.
 * */
export const Columns = [
  {
    id: 'date',
    Header: () => {
      return (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            textAlign: 'left',
            marginLeft: 10,
            color: Colors.zonoDarkGrey,
            font: 'normal normal normal 12px/15px Fira Sans',
            paddingTop: 16,
            paddingBottom: 16,
          }}
        >
          Date
        </div>
      );
    },
    accessor: (data) => {
      return (
        <div
          style={{
            alignItems: 'center',
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
            marginLeft: 10,
            fontSize: 14,
            fontFamily: 'Fira Sans',
            paddingTop: 16,
            paddingBottom: 16,
          }}
        >
          {moment(data.paymentDate).format('Do MMMM, YYYY')}
        </div>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'teamMember',
    Header: () => {
      return (
        <div
          style={{
            textAlign: 'left',
            marginLeft: 10,
            color: Colors.zonoDarkGrey,
            font: 'normal normal normal 12px/15px Fira Sans',
            paddingTop: 16,
            paddingBottom: 16,
          }}
        >
          Team Member
        </div>
      );
    },
    accessor: (data) => {
      return (
        <div
          style={{
            alignItems: 'center',
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
            marginLeft: 10,
            fontSize: 14,
            fontFamily: 'Fira Sans',
            paddingTop: 16,
            paddingBottom: 16,
          }}
        >
          {data?.teamMember ?? ''}
        </div>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'amountReceived',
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
            marginRight: '19%',
            paddingTop: 16,
            paddingBottom: 16,
          }}
        >
          Amount Received
        </div>
      );
    },
    accessor: (data) => {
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
            marginRight: '19%',
            paddingTop: 16,
            paddingBottom: 16,
          }}
        >
          {data.amountReceived ?? 0}
        </div>
      );
    },
    alignment: 'flex-end',
  },
  {
    id: 'receivedCash',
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
            marginRight: '19%',
            paddingTop: 16,
            paddingBottom: 16,
          }}
        >
          Received Cash
        </div>
      );
    },
    accessor: (data) => {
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
            marginRight: '19%',
            paddingTop: 16,
            paddingBottom: 16,
          }}
        >
          {data.receivedCash ?? 0}
        </div>
      );
    },
    alignment: 'flex-end',
  },
  {
    id: 'receivedCheque',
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
            marginRight: '19%',
            paddingTop: 16,
            paddingBottom: 16,
          }}
        >
          Received Cheque
        </div>
      );
    },
    accessor: (data) => {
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
            marginRight: '19%',
            paddingTop: 16,
            paddingBottom: 16,
          }}
        >
          {data.receivedCheque ?? 0}
        </div>
      );
    },
    alignment: 'flex-end',
  },
  {
    id: 'noOfPayments',
    Header: () => {
      return (
        <div
          style={{
            textAlign: 'left',
            marginLeft: 10,
            color: Colors.zonoDarkGrey,
            font: 'normal normal normal 12px/15px Fira Sans',
            paddingTop: 16,
            paddingBottom: 16,
          }}
        >
          No Of Payments
        </div>
      );
    },
    accessor: (data) => {
      return (
        <div
          style={{
            alignItems: 'center',
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
            marginLeft: 10,
            fontSize: 14,
            fontFamily: 'Fira Sans',
            paddingTop: 16,
            paddingBottom: 16,
          }}
        >
          {data?.paymentsCount ?? ''}
        </div>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'chashierName',
    Header: () => {
      return (
        <div
          style={{
            textAlign: 'left',
            marginLeft: 10,
            color: Colors.zonoDarkGrey,
            font: 'normal normal normal 12px/15px Fira Sans',
            paddingTop: 16,
            paddingBottom: 16,
          }}
        >
          Cashier Name
        </div>
      );
    },
    accessor: (data) => {
      return (
        <div
          style={{
            alignItems: 'center',
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
            marginLeft: 10,
            fontSize: 14,
            fontFamily: 'Fira Sans',
            paddingTop: 16,
            paddingBottom: 16,
          }}
        >
          {data?.cashierName ?? ''}
        </div>
      );
    },
    alignment: 'flex-start',
  },
];

export const Data = [
  {
    id: 0,
    paymentDate: '2022-10-13T13:48:58+05:30',
    teamMember: 'Rajesh',
    amountReceived: 12000,
    receivedCash: 3000,
    receivedCheque: 9000,
    paymentsCount: 20,
    cashierName: 'Balaji',
  },
  {
    id: 1,
    paymentDate: '2022-10-13T13:48:58+05:30',
    teamMember: 'Rajesh',
    amountReceived: 12000,
    receivedCash: 3000,
    receivedCheque: 9000,
    paymentsCount: 20,
    cashierName: 'Balaji',
  },
  {
    id: 2,
    paymentDate: '2022-10-13T13:48:58+05:30',
    teamMember: 'Rajesh',
    amountReceived: 12000,
    receivedCash: 3000,
    receivedCheque: 9000,
    paymentsCount: 20,
    cashierName: 'Balaji',
  },
  {
    id: 3,
    paymentDate: '2022-10-13T13:48:58+05:30',
    teamMember: 'Rajesh',
    amountReceived: 12000,
    receivedCash: 3000,
    receivedCheque: 9000,
    paymentsCount: 20,
    cashierName: 'Balaji',
  },
  {
    id: 4,
    paymentDate: '2022-10-13T13:48:58+05:30',
    teamMember: 'Rajesh',
    amountReceived: 12000,
    receivedCash: 3000,
    receivedCheque: 9000,
    paymentsCount: 20,
    cashierName: 'Balaji',
  },
  {
    id: 5,
    paymentDate: '2022-10-13T13:48:58+05:30',
    teamMember: 'Rajesh',
    amountReceived: 12000,
    receivedCash: 3000,
    receivedCheque: 9000,
    paymentsCount: 20,
    cashierName: 'Balaji',
  },
  {
    id: 6,
    paymentDate: '2022-10-13T13:48:58+05:30',
    teamMember: 'Rajesh',
    amountReceived: 12000,
    receivedCash: 3000,
    receivedCheque: 9000,
    paymentsCount: 20,
    cashierName: 'Balaji',
  },
  {
    id: 7,
    paymentDate: '2022-10-13T13:48:58+05:30',
    teamMember: 'Rajesh',
    amountReceived: 12000,
    receivedCash: 3000,
    receivedCheque: 9000,
    paymentsCount: 20,
    cashierName: 'Balaji',
  },
  {
    id: 8,
    paymentDate: '2022-10-13T13:48:58+05:30',
    teamMember: 'Rajesh',
    amountReceived: 12000,
    receivedCash: 3000,
    receivedCheque: 9000,
    paymentsCount: 20,
    cashierName: 'Balaji',
  },
  {
    id: 9,
    paymentDate: '2022-10-13T13:48:58+05:30',
    teamMember: 'Rajesh',
    amountReceived: 12000,
    receivedCash: 3000,
    receivedCheque: 9000,
    paymentsCount: 20,
    cashierName: 'Balaji',
  },
  {
    id: 10,
    paymentDate: '2022-10-13T13:48:58+05:30',
    teamMember: 'Rajesh',
    amountReceived: 12000,
    receivedCash: 3000,
    receivedCheque: 9000,
    paymentsCount: 20,
    cashierName: 'Balaji',
  },
  {
    id: 11,
    paymentDate: '2022-10-13T13:48:58+05:30',
    teamMember: 'Rajesh',
    amountReceived: 12000,
    receivedCash: 3000,
    receivedCheque: 9000,
    paymentsCount: 20,
    cashierName: 'Balaji',
  },
];
