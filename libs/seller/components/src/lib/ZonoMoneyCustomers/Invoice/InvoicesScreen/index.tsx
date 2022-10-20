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
  ProvideContactModal,
  ShareModal,
  CustomerData,
} from '../../../Invoices';
import _ from 'lodash';

const InvoicesScreen = (props) => {
  const {
    inviteId,
    invoiceDetails,
    getCommunicationTemplateData,
    triggerShareEvent,
    setSortValue,
    sortInvoiceDateTableHeader,
    setSortInvoiceDateTableHeader,
    sortInvoiceAmountTableHeader,
    setSortInvoiceAmountTableHeader,
    sortCreatedDateTableHeader,
    setSortCreatedDateTableHeader,
    getInviteLink,
    updatePhone,
    getCustomerDetails,
  } = props;
  const [showModal, setShowModal] = useState(false);
  const [customerDetails, setCustomerDetails] = useState<CustomerData>();
  const [isShare, setIsShare] = useState(true);
  const [communicationType, setCommunicationType] = useState('EMAIL');
  const [communicationEvent, setCommunicationEvent] = useState('');
  const [docNumber, setDocNumber] = useState('');
  const [subjectText, setSubjectText] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [emailList, setEmailList] = useState([]);
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [editedSubject, setEditedSubject] = useState('');
  const [editedBody, setEditedBody] = useState('');
  const [showAddNumberModal, setShowAddNumberModal] = useState(false);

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
    setDocNumber(customerData.docNumber);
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
      inviteId: inviteId,
      communicationType: communicationType,
      communicationEvent: communicationEvent,
      docNumber: docNumber,
    };
    const response = await getCommunicationTemplateData(payloadObj);
    if (response?.status === 200) {
      setSubjectText(response.data?.subject ?? '');
      setBodyText(response.data?.body ?? '');
      setEmailList(response.data?.toEmail ?? []);
      setPhone(response.data?.toPhone ?? '');
      setIsLoading(false);
    }
  };

  const handleShareClick = async (editedSubject, editedBody, phoneNumber, canSend = true) => {
    if(canSend){
      const payloadObj = {
        inviteId: inviteId,
        communicationType: communicationType,
        communicationEvent: communicationEvent,
        providedPhone: _.isEmpty(phone) ? phoneNumber : phone,
        providedEmail: emailList,
        providedSubject: editedSubject,
        providedContent: editedBody,
        docNumber: [docNumber],
      };
  
      const response = await triggerShareEvent(payloadObj);
      if (response?.status === 200) {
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
        <>
          <View style={{ marginTop: '10%' }}>
            <EmptyStateView
              link={SVGS.WarningSymbol}
              title={'At the moment, there are no invoices for the customer.'}
            />
          </View>
        </>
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
          setSubjectText={setSubjectText}
          setBodyText={setBodyText}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
          getInviteLink={getInviteLink}
          editedSubject={editedSubject}
          setEditedSubject={setEditedSubject}
          editedBody={editedBody}
          setEditedBody={setEditedBody}
          setShowAddNumberModal={setShowAddNumberModal}
          getCustomerDetails={getCustomerDetails}
        />
      )}
      {showAddNumberModal && (
        <ProvideContactModal
          showModal={showAddNumberModal}
          setShowModal={setShowAddNumberModal}
          handleShareClick={handleShareClick}
          customerData={customerDetails}
          updatePhone={updatePhone}
          editedSubject={editedSubject}
          editedBody={editedBody}
          setCustomerData={setCustomerDetails}
        />
      )}
    </View>
  );
};

export default InvoicesScreen;
