import React from 'react';
import { Colors } from '../../colors';
import { STRINGS } from '../../../Payments/strings';
import moment from 'moment-timezone';
import {
  getPaymentsStatusAsset,
  getPaymentStatusFromCode,
} from '../../../Payments/helpers';
import { PaymentsTransactionsEntity } from '../../../../State/Ducks/Payments/interfaces';
import { PaymentModeObj } from 'Features/Payments/constants';
import _ from 'lodash';

/**
 * @description Each Column has three items, an Id, Header & Accessor.
 * @information Header - For Column Header & Accessor renders the cells under that columns.
 * */
export const Columns = [
  {
    id: 'transactionDate',
    Header: () => {
      return (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            textAlign: 'left',
            marginLeft: 10,
            width: 100,
            color: Colors.zonoDarkGrey,
            font: 'normal normal normal 12px/15px Fira Sans',
          }}
        >
          {STRINGS.Date}
        </div>
      );
    },
    accessor: (data: PaymentsTransactionsEntity) => {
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
          }}
        >
          {moment(data.paymentDate).format('Do MMMM, YYYY, hh:mm A')}
        </div>
      );
    },
  },
  {
    id: 'id',
    Header: () => {
      return (
        <div
          style={{
            textAlign: 'left',
            marginLeft: 10,
            width: 80,
            color: Colors.zonoDarkGrey,
            font: 'normal normal normal 12px/15px Fira Sans',
          }}
        >
          {STRINGS.Payment_Id}
        </div>
      );
    },
    accessor: (data: PaymentsTransactionsEntity) => {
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
          }}
        >
          {data.paymentRefCode}
        </div>
      );
    },
  },
  {
    id: 'paymentType',
    Header: () => {
      return (
        <div
          style={{
            textAlign: 'left',
            marginLeft: 10,
            color: Colors.zonoDarkGrey,
            font: 'normal normal normal 12px/15px Fira Sans',
          }}
        >
          {STRINGS.Type_Of_Payment}
        </div>
      );
    },
    accessor: (data: PaymentsTransactionsEntity) => {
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
          }}
        >
          {PaymentModeObj.find((p) => p.key === data.paymentType)?.value}
        </div>
      );
    },
  },
  {
    id: 'amountPaid',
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
          }}
        >
          {STRINGS.Amount}
        </div>
      );
    },
    accessor: (data: PaymentsTransactionsEntity) => {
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
          }}
        >
          {data.amountPaid}
        </div>
      );
    },
    alignment: 'flex-end',
  },
  {
    id: 'status',
    Header: () => {
      return (
        <div
          style={{
            textAlign: 'left',
            marginLeft: 10,
            width: 70,
            color: Colors.zonoDarkGrey,
            font: 'normal normal normal 12px/15px Fira Sans',
          }}
        >
          {STRINGS.STATUS}
        </div>
      );
    },
    accessor: (data: PaymentsTransactionsEntity) => {
      return (
        <div
          style={{
            alignItems: 'center',
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
            marginLeft: 10,
          }}
        >
          {!_.isEmpty(data.paymentSettleMent) &&
          (data.paymentSettleMent.settlementStatus === 'SS' ||
            data.paymentSettleMent.settlementStatus === 'SSI')
            ? getPaymentsStatusAsset(
                getPaymentStatusFromCode(
                  data.paymentSettleMent.settlementStatus
                )
              )
            : getPaymentsStatusAsset(getPaymentStatusFromCode(data.status))}
          <div
            style={{
              fontSize: 14,
              fontFamily: 'Fira Sans',
              marginLeft: 2,
              padding: 3,
            }}
          >
            {!_.isEmpty(data.paymentSettleMent) &&
            (data.paymentSettleMent.settlementStatus === 'SS' ||
              data.paymentSettleMent.settlementStatus === 'SSI')
              ? getPaymentStatusFromCode(
                  data.paymentSettleMent.settlementStatus
                )
              : getPaymentStatusFromCode(data.status)}
          </div>
        </div>
      );
    },
    disableSortBy: true,
  },
];
