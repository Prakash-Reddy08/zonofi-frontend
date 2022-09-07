import React from 'react';
import { connect, ConnectedProps } from 'react-redux';
import { userOperations } from '../../../src/State/Ducks/User';
import { paymentsOperations } from '../../State/Ducks/Payments';
import PaymentsTransactionsScreen from './PaymentTransactionsList/PaymentsTransactionsScreen';
import { invitesOperations } from '../../State/Ducks/Invites';
import { importOperations } from '../../State/Ducks/Imports';
import { paymentInvoiceOperations } from '../../State/Ducks/Invoices';

interface Props extends PropsFromRedux {}

const ReduxContainerPaymentsScreen = (props: Props) => {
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
  return (
    <PaymentsTransactionsScreen
      getPaymentsTransactionsDataRecords={getPaymentsDataRecords}
      workspaceId={workspaceId}
      paymentTransactionsRecords={paymentTransactionsRecords}
      getCustomersList={getCustomersList}
      getPaymentsTransactionsAggregatedData={
        getPaymentsTransactionsAggregatedData
      }
      uploadPayments={uploadPayments}
      getUploadPaymentHistory={getUploadPaymentHistory}
      getBatchLogs={getBatchLogs}
      downloadPaymentCSV={downloadPaymentCSV}
    />
  );
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  const paymentTransactionsRecords = paymentsOperations.getPaymentsTransactionsRecords();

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

export default ReduxConnector(ReduxContainerPaymentsScreen);
