import React, { useState } from 'react';
import { View } from 'react-native';
import { Columns } from '../InvoiceTableData';
import ReactTable from '../../../ReactTable';
import { STRINGS } from '../../../Invoices/strings';
import { AlertMessage } from '../../../AlertMessage';
import { useNavigation } from '@react-navigation/native';
import { SVGS } from '../../../Assets';
import { EmptyStateView } from '../../EmptyStateView';
import {
  useLazyGetCommunicationTemplateDataQuery,
  useTriggerShareEventMutation,
} from '@zonofi/seller-rtk-store';
import {
  ProvideContactModal,
  ShareModal,
  CustomerData,
} from '../../../Invoices';
import _ from 'lodash';

const InvoicesScreen = (props) => {
  const {
    inviteId,
    invoiceDetails,
    setSortValue,
    sortInvoiceDateTableHeader,
    setSortInvoiceDateTableHeader,
    sortInvoiceAmountTableHeader,
    setSortInvoiceAmountTableHeader,
    sortCreatedDateTableHeader,
    setSortCreatedDateTableHeader,
  } = props;
  const [showModal, setShowModal] = useState(false);
  const [customerDetails, setCustomerDetails] = useState<CustomerData>();
  const [isShare, setIsShare] = useState(true);
  const [communicationType, setCommunicationType] = useState('EMAIL');
  const [communicationEvent, setCommunicationEvent] = useState('');
  const [invoiceId, setInvoiceId] = useState('');
  const [subjectText, setSubjectText] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showAddNumberModal, setShowAddNumberModal] = useState(false);
  const [fetchCommunicationTemplateData, templateDataRes] = useLazyGetCommunicationTemplateDataQuery()
  const [triggerShareEvent, triggerShareEventRes] =  useTriggerShareEventMutation()
  const navigation = useNavigation();

  const navigateDetailPage = (id) => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    //@ts-ignore
    navigation.navigate('invoices', {
      screen: 'details',
      params: {
        id: id,
        inviteId: inviteId,
      },
    });
  };

  const moreOptionsEventHandler = (eventName: string, customerData) => {
    if (eventName === STRINGS.SHARE) {
      setIsShare(true);
      setCommunicationEvent('SHARE');
    } else {
      setIsShare(false);
      setCommunicationEvent('REMINDER');
    }
    setInvoiceId(customerData.id);
    setCustomerDetails({
      name: customerData.customerName,
      inviteId: customerData.inviteId,
      workspaceId: customerData.workspaceId,
    });
    setShowModal(true);
  };

  const getCommunicationMessageData = async () => {
    setIsLoading(true);
    const payloadObj = {
      workspaceId: customerDetails.workspaceId,
      invoiceId: invoiceId,
      communicationType: communicationType,
      communicationEvent: communicationEvent,
    };
    await fetchCommunicationTemplateData(payloadObj);
    if (templateDataRes?.isSuccess) {
      setSubjectText(templateDataRes.data?.subject ?? '');
      setBodyText(templateDataRes.data?.body ?? '');
      setIsLoading(false);
    }
  };

  const handleShareClick = async (canSend = true) => {
    if (canSend) {
      const payloadObj = {
        invoiceIds: [invoiceId],
        communicationType: communicationType,
        communicationEvent: communicationEvent,
        workspaceId: customerDetails.workspaceId,
      };

      await triggerShareEvent(payloadObj);
      if (triggerShareEventRes?.isSuccess) {
        setShowModal(false);
        setCommunicationType('EMAIL');
        AlertMessage('Success', 'Message sent successfully', true);
      }
    }
  };

  return (
    <View>
      {invoiceDetails?.length > 0 ? (
        <ReactTable
          columns={Columns(
            moreOptionsEventHandler,
            setSortValue,
            sortInvoiceDateTableHeader,
            setSortInvoiceDateTableHeader,
            sortInvoiceAmountTableHeader,
            setSortInvoiceAmountTableHeader,
            sortCreatedDateTableHeader,
            setSortCreatedDateTableHeader
          )}
          data={invoiceDetails ?? []}
          isCustomer={true}
          navigation={navigateDetailPage}
          padding={15}
        />
      ) : (
          <View style={{ marginTop: '10%' }}>
            <EmptyStateView
              link={SVGS.WarningSymbol}
              title={'At the moment, there are no invoices for the customer.'}
            />
          </View>
      )}
      {showModal && (
        <ShareModal
          customerDetails={customerDetails}
          setCommunicationType={setCommunicationType}
          communicationType={communicationType}
          getCommunicationMessageData={getCommunicationMessageData}
          handleShareClick={handleShareClick}
          showShareModal={showModal}
          setShowShareModal={setShowModal}
          isShare={isShare}
          subjectText={subjectText}
          bodyText={bodyText}
          isLoading={isLoading}
          setShowAddNumberModal={setShowAddNumberModal}
        />
      )}
      {showAddNumberModal && (
        <ProvideContactModal
          showModal={showAddNumberModal}
          setShowModal={setShowAddNumberModal}
          handleShareClick={handleShareClick}
          customerData={customerDetails}
        />
      )}
    </View>
  );
};

export default InvoicesScreen;
