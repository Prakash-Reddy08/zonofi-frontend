import React from 'react';
import { connect, ConnectedProps } from 'react-redux';
import {
  customerOperations,
  importOperations,
  invitesOperations,
  paymentInvoiceOperations,
  userOperations,
} from '@zonofi/seller-store';
import InvoiceScreen from './InvoiceScreen';

interface Props extends PropsFromRedux {}

const ReduxContainerInvoiceScreen = (props: Props) => {
  const {
    workspaceId,
    invoiceDetails,
    getPaymentInvoiceRecords,
    userName,
    getPaymentAggregationResults,
    getUploadInvoiceHistory,
    uploadInvoices,
    getBatchLogs,
    getCommunicationTemplateData,
    triggerShareEvent,
    triggerSMS,
    getInviteLink,
    updatePhone,
    getCustomerDetails,
  } = props;

  const customerMobile = async (inviteId: string, workspaceId: string) => {
    const response = await getCustomerDetails(inviteId, workspaceId);
    return response.records[0].phone;
  };

  return (
    <InvoiceScreen
      invoiceDetails={invoiceDetails}
      getPaymentAggregationResults={getPaymentAggregationResults}
      userName={userName}
      workspaceId={workspaceId}
      getPaymentInvoiceRecords={getPaymentInvoiceRecords}
      getUploadInvoiceHistory={getUploadInvoiceHistory}
      uploadInvoices={uploadInvoices}
      getBatchLogs={getBatchLogs}
      getCommunicationTemplateData={getCommunicationTemplateData}
      triggerShareEvent={triggerShareEvent}
      triggerSMS={triggerSMS}
      getInviteLink={getInviteLink}
      updatePhone={updatePhone}
      //@ts-ignore
      customerMobile={customerMobile}
    />
  );
};

const mapStateToProps = (props) => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  const userName = user?.name ?? '';
  const invoiceDetails = paymentInvoiceOperations.getInvoiceRecords();
  return {
    workspaceId: workspaceId,
    invoiceDetails: invoiceDetails,
    userName: userName,
  };
};

const mapDispatchToProps = {
  getPaymentInvoiceRecords: paymentInvoiceOperations.getPaymentInvoiceRecords,
  getPaymentAggregationResults:
    paymentInvoiceOperations.getPaymentInvoiceAggregationResults,
  getUploadInvoiceHistory: paymentInvoiceOperations.getUploadHistoryFromServer,
  uploadInvoices: paymentInvoiceOperations.uploadCSVFile,
  getBatchLogs: importOperations.getBatchLogs,
  getCommunicationTemplateData:
    paymentInvoiceOperations.getCommunicationTemplateData,
  triggerShareEvent: paymentInvoiceOperations.triggerShareEvent,
  triggerSMS: paymentInvoiceOperations.sendSMS,
  getInviteLink: invitesOperations.getInviteLink,
  updatePhone: customerOperations.updateMobileNumber,
  getCustomerDetails: customerOperations.getCustomerById,
};

const ReduxConnector = connect(mapStateToProps, mapDispatchToProps);

type PropsFromRedux = ConnectedProps<typeof ReduxConnector>;

export default ReduxConnector(ReduxContainerInvoiceScreen);
