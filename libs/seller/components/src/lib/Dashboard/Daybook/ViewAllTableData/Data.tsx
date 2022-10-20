import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { DashboardColors } from '../../colors';
import moment from 'moment-timezone';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getMapOfPaymentsModeCode, PaymentType } from '../../helpers';
import { SVGS } from '../../../Assets';
import {
  getFitlerSelectionOptionQueryParamCode,
  getInvoicePaymentStatusAsset,
  PaymentInvoicesStatusParamCode,
} from '../../../Invoices';

/**
 * @description Each Column has three items, an Id, Header & Accessor.
 * @information Header - For Column Header & Accessor renders the cells under that columns.
 * */
export const CollectionColumns = [
  {
    id: 'customerCode',
    Header: () => {
      return <Text style={styles.thead}>Customer Code</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>{data?.customerCode ?? ''}</Text>
      );
    },
    alignment: 'flex-start',
  },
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
    id: 'paymentDate',
    Header: () => {
      return <Text style={styles.thead}>Payment Date</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>
          {moment(data?.paymentDate).format('Do MMM, YYYY')}
        </Text>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'paymentId',
    Header: () => {
      return <Text style={styles.thead}>Payment ID</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>{data?.paymentRefCode ?? ''}</Text>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'paymentType',
    Header: () => {
      return <Text style={styles.thead}>Payment Type</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>
          {PaymentType.find((p) => p.key === data.paymentType)?.value ?? ''}
        </Text>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'paymentMode',
    Header: () => {
      return <Text style={styles.thead}>Payment Mode</Text>;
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
  {
    id: 'paidAmount',
    Header: () => {
      return (
        <Text style={[styles.thead, { marginRight: 20 }]}>Paid Amount</Text>
      );
    },
    accessor: (data) => {
      return (
        <Text style={[styles.textAccessor, { marginRight: 20 }]}>
          ₹{data?.amountPaid ?? 0}
        </Text>
      );
    },
    alignment: 'flex-end',
  },
  {
    id: 'teamMemberName',
    Header: () => {
      return <Text style={styles.thead}>Team Member Name</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>{data?.teamMemberName ?? ''}</Text>
      );
    },
    alignment: 'flex-start',
  },
];

export const DueColumns = [
  {
    id: 'dueDate',
    Header: () => {
      const [show, setShow] = useState(false);

      const getSvgComponent = (flip) => {
        return flip ? (
          <img
            alt=""
            src={SVGS.SortByIcon}
            style={{ transform: 'rotate(180deg)', marginLeft: '5px' }}
          />
        ) : (
          <img alt="" src={SVGS.SortByIcon} style={{ marginLeft: '5px' }} />
        );
      };
      return (
        <>
          <Text
            style={[
              styles.thead,
              {
                marginLeft: 5,
              },
            ]}
          >
            Due Date
          </Text>
          <Pressable
            onPress={() => {
              setShow(!show);
            }}
          >
            {/* {getSvgComponent(show)} */}
          </Pressable>
        </>
      );
    },
    accessor: (data) => {
      return (
        <View style={styles.flexAlignCenter}>
          <View style={styles.flextTenStart}>
            {data?.isSelected ? (
              <img src={SVGS.CheckBoxGreenSVG} />
            ) : (
              <img src={SVGS.CheckBox} />
            )}
          </View>
          <View style={styles.flextNinetyStart}>
            <Text style={[styles.accessor, { marginLeft: '1%' }]}>
              {moment(data?.dueDate).format('Do MMM, YYYY')}
            </Text>
          </View>
        </View>
      );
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
    id: 'invoiceDate',
    Header: () => {
      return <Text style={styles.thead}>Invoice Date</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>
          {moment(data?.invoiceDate).format('Do MMM, YYYY')}
        </Text>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'invoiceAmount',
    Header: () => {
      return (
        <Text style={[styles.thead, { marginRight: 20 }]}>Invoice Amount</Text>
      );
    },
    accessor: (data) => {
      return (
        <Text
          style={[
            styles.textAccessor,
            {
              marginRight: 20,
            },
          ]}
        >
          ₹{data?.invoiceAmount ?? 0}
        </Text>
      );
    },
    alignment: 'flex-end',
  },
  {
    id: 'amountPaid',
    Header: () => {
      return (
        <Text style={[styles.thead, { marginRight: 20 }]}>Paid Amount</Text>
      );
    },
    accessor: (data) => {
      return (
        <Text style={[styles.textAccessor, { marginRight: 20 }]}>
          ₹{data?.paidAmount ?? 0}
        </Text>
      );
    },
    alignment: 'flex-end',
  },
  {
    id: 'status',
    Header: () => {
      return <Text style={styles.thead}>Status</Text>;
    },
    accessor: (data) => {
      let isOverDue =
        (data?.invoiceStatus === PaymentInvoicesStatusParamCode.Pending ||
          data?.invoiceStatus ===
            PaymentInvoicesStatusParamCode.PartiallyPaid) &&
        moment().diff(data?.dueDate, 'days') > 0;
      return (
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {getInvoicePaymentStatusAsset(
            getFitlerSelectionOptionQueryParamCode(
              isOverDue
                ? PaymentInvoicesStatusParamCode.OverDue
                : data?.invoiceStatus,
              false
            )
          )}
          <Text style={[styles.textAccessor, { marginLeft: 4 }]}>
            {`${
              data?.invoiceStatus === 'PP' && isOverDue
                ? 'Partially Paid - '
                : ''
            } ${getFitlerSelectionOptionQueryParamCode(
              isOverDue
                ? PaymentInvoicesStatusParamCode.OverDue
                : data?.invoiceStatus,
              false
            )}`}
          </Text>{' '}
        </View>
      );
    },
    alignment: 'flex-start',
  },
];
export const DepositedColumns = [
  {
    id: 'paymentDate',
    Header: () => {
      return <Text style={styles.thead}>Payment Date</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>
          {moment(data?.paymentDate).format('Do MMM, YYYY')}
        </Text>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'chequeNumber',
    Header: () => {
      return <Text style={styles.thead}>Cheque No.</Text>;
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
    id: 'chequeDate',
    Header: () => {
      return <Text style={styles.thead}>Cheque Date</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>
          {moment(data?.instrumentDate).format('Do MMM, YYYY')}
        </Text>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'bankName',
    Header: () => {
      return <Text style={styles.thead}>Bank Name</Text>;
    },
    accessor: (data) => {
      return <Text style={styles.textAccessor}>{data?.bankName ?? ''}</Text>;
    },
    alignment: 'flex-start',
  },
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
    id: 'paymentId',
    Header: () => {
      return <Text style={styles.thead}>Payment ID</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={styles.textAccessor}>{data?.paymentRefCode ?? ''}</Text>
      );
    },
    alignment: 'flex-start',
  },
  {
    id: 'amount',
    Header: () => {
      return <Text style={[styles.thead, { marginRight: 20 }]}>Amount</Text>;
    },
    accessor: (data) => {
      return (
        <Text style={[styles.textAccessor, { marginRight: 20 }]}>
          ₹{data?.amountPaid ?? 0}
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
  accessor: {
    fontSize: '14px',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
    color: DashboardColors.zonoWhite,
  },
  flexAlignCenter: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
