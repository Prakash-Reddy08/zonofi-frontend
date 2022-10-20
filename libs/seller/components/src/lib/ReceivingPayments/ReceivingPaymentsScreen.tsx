import React from 'react';
import { connect, ConnectedProps } from 'react-redux';
import {
  userOperations,
  paymentsOperations,
  invitesOperations,
  importOperations,
  paymentInvoiceOperations,
} from '@zonofi/seller-store';
import { ReceivingPaymentsScreen } from './ReceivingPayments';

interface Props extends PropsFromRedux {}

const ReduxContainerReceivingPaymentsScreen = (props: Props) => {
  const {
    getPaymentsTransactionsDataRecords: getPaymentsDataRecords,
    workspaceId,
    paymentTransactionsRecords,
    getCustomersList,
    getPaymentsTransactionsAggregatedData,
    uploadPayments,
    getUploadPaymentHistory,
    getBatchLogs,
    downloadPaymentCSV,
  } = props;
  return <ReceivingPaymentsScreen />;
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  const paymentTransactionsRecords =
    paymentsOperations.getPaymentsTransactionsRecords();

  const userName = user?.name ?? '';

  return {
    workspaceId: workspaceId,
    userName: userName,
    paymentTransactionsRecords: paymentTransactionsRecords,
  };
};

const mapDispatchToProps = {
  getPaymentsTransactionsDataRecords:
    paymentsOperations.getPaymentsTransactionsDataRecords,
  getCustomersList: invitesOperations.getCustomersList,
  getPaymentsTransactionsAggregatedData:
    paymentsOperations.getPaymentsTransactionsAggregatedData,
  uploadPayments: paymentInvoiceOperations.uploadCSVFile,
  getUploadPaymentHistory: paymentInvoiceOperations.getUploadHistoryFromServer,
  getBatchLogs: importOperations.getBatchLogs,
  downloadPaymentCSV: paymentsOperations.downloadPaymentCSV,
};

const ReduxConnector = connect(mapStateToProps, mapDispatchToProps);

type PropsFromRedux = ConnectedProps<typeof ReduxConnector>;

export default ReduxConnector(ReduxContainerReceivingPaymentsScreen);
