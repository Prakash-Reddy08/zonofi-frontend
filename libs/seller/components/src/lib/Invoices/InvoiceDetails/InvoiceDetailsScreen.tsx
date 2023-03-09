import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { connect, ConnectedProps } from 'react-redux';
import { Colors } from '../colors';
import _ from 'lodash';
import InvoiceDetailsHeader from './InvoiceDetailsHeader';
import InvoiceMainDetails from './InvoiceMainDetails';
import PaymentsTable from './PaymentsTable/Table';
import { useRoute } from '@react-navigation/native';
import {
  paymentInvoiceOperations,
  invitesOperations,
  BillDetail,
  InvoicesEntity,
  PaymentInvoiceByIdPayloadProps,
  customerOperations,
} from '@zonofi/seller-store';
import { STRINGS } from '../strings';
import { AlertMessage } from '../../AlertMessage';
import ShareModal from '../ShareModal';
import { DocumentDownloader as DocumentDownloaderWeb } from '@zonofi/seller-helpers';
import ProvideContactModal, { CustomerData } from '../ProvideContactModal';
import {
  Invoice,
  useInvoiceCommunicationMutation,
  useLazyGetCommunicationTemplateQuery,
  useLazyGetCustomerInviteDetailsQuery,
  useLazyGetInvoiceDetailsQuery,
  useUpdateInvoiceMutation,
} from '@zonofi/seller-rtk-store';

interface Props extends PropsFromRedux {}

const InvoiceDetailsScreen: React.FC<Props> = ({
  // getPaymentInvoiceById,
  // getInviteDetails,
  // getCommunicationTemplateData,
  // triggerShareEvent,
  downloadInvoiceDetailsPdf,
  // cancelInvoice,
  // getInviteLink,
  // updatePhone,
  // getCustomerDetails,
}) => {
  const [getInviteDetails] = useLazyGetCustomerInviteDetailsQuery();
  const [getPaymentInvoiceById] = useLazyGetInvoiceDetailsQuery();
  const [getCommunicationTemplateData] = useLazyGetCommunicationTemplateQuery();
  const [triggerShareEvent] = useInvoiceCommunicationMutation();
  const [cancelInvoice] = useUpdateInvoiceMutation();
  const [data, setData] = useState<Invoice>();
  const [billDetails, setBillDetails] = useState<BillDetail>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showModal, setShowModal] = useState(false);
  const [customerDetails, setCustomerDetails] = useState<CustomerData>();
  const [isShare, setIsShare] = useState(true);
  const [invoiceId, setInvoiceId] = useState('');
  const [communicationType, setCommunicationType] = useState('EMAIL');
  const [communicationEvent, setCommunicationEvent] = useState('');
  const [docNumber, setDocNumber] = useState('');
  const [subjectText, setSubjectText] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [emailList, setEmailList] = useState([]);
  const [phone, setPhone] = useState('');
  const [loaders, setLoaders] = useState({
    pdf: false,
    message: false,
  });
  const route = useRoute();
  const [isCancelled, setIsCancelled] = useState(false);
  const [editedSubject, setEditedSubject] = useState('');
  const [editedBody, setEditedBody] = useState('');
  const [showAddNumberModal, setShowAddNumberModal] = useState(false);

  useEffect(() => {
    if (route.params['id']) {
      getData();
      getInviteData();
    }
  }, [route, isCancelled]);

  const getData = async () => {
    setIsLoading(true);
    // let requestObject: PaymentInvoiceByIdPayloadProps = {
    //   invoiceId: route.params['id'] ?? '',
    //   includePayment: true,
    // };
    const invoiceId = route.params['id'] ?? '';
    const response = await getPaymentInvoiceById(invoiceId);

    if (response && response.isSuccess && response.data) {
      setData(response.data);
    }

    setIsLoading(false);
  };

  const getInviteData = async () => {
    let requestObject: any = {
      inviteId: route.params['inviteId'],
    };
    let response = await getInviteDetails(requestObject);
    if (response && response.isSuccess && response.data) {
      let responseData = response.data;
      let billData: BillDetail = {
        customer: {
          name: responseData?.buyer?.name,
          phoneNumber: responseData?.buyer?.phone,
        },
        seller: {
          name: responseData?.seller?.name,
          phoneNumber: responseData?.seller?.phone,
        },
      };
      setBillDetails(billData);
    }
  };

  const shareRemindEventHandler = (eventName: string) => {
    if (eventName === STRINGS.SHARE) {
      setIsShare(true);
      setCommunicationEvent('SHARE');
    } else {
      setIsShare(false);
      setCommunicationEvent('REMINDER');
    }
    setInvoiceId(data.id);
    setDocNumber(data.docNumber);
    setCustomerDetails({
      name: data.customerName,
      inviteId: data.inviteId,
      workspaceId: data.workspaceId,
    });
    setShowModal(true);
  };

  const getCommunicationMessageData = async () => {
    setLoaders((loaders) => ({
      ...loaders,
      message: true,
    }));

    const payloadObj = {
      workspaceId: customerDetails.workspaceId,
      invoiceId: invoiceId,
      communicationType: communicationType,
      communicationEvent: communicationEvent,
    };
    try {
      const response = await getCommunicationTemplateData(payloadObj);
      if (response.isSuccess && response.data) {
        setSubjectText(response.data?.subject ?? '');
        setBodyText(response.data?.body ?? '');
        // setEmailList(response.data?.toEmail ?? []);
        // setPhone(response.data?.toPhone ?? '');

        setLoaders((loaders) => ({
          ...loaders,
          message: false,
        }));
      }
    } catch (error) {}
  };

  const handleShareClick = async (canSend = true) => {
    if (canSend) {
      const payloadObj = {
        invoiceIds: [invoiceId],
        communicationType: communicationType,
        communicationEvent: communicationEvent,
        workspaceId: customerDetails.workspaceId,
      };
      try {
        const response = await triggerShareEvent(payloadObj).unwrap();
        if (response?.statusCode === 200) {
          setShowModal(false);
          setCommunicationType('EMAIL');
          AlertMessage('Success', 'Message sent successfully', true);
        }
      } catch (error) {
        console.error(error);
      }
    }
  };

  const handleCancelInvoice = async () => {
    let requestObject = {
      inviteId: data?.inviteId,
      docNumber: data?.docNumber,
      invoiceStatus: 'C',
      workspaceId: data?.workspaceId,
    };
    try {
      let response = await cancelInvoice(requestObject).unwrap();
      if (response) {
        setIsCancelled(response?.invoiceStatus === 'C');
      } else {
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDownload = async (id: string) => {
    setLoaders((loaders) => ({
      ...loaders,
      pdf: true,
    }));

    let requestObject = {
      invoiceId: id,
    };
    let response = await downloadInvoiceDetailsPdf(requestObject);

    if (response.status === 200) {
      setLoaders((loaders) => ({
        ...loaders,
        pdf: false,
      }));

      DocumentDownloaderWeb.downloadPdf(response.data, `${id}.pdf`);
    } else {
      setLoaders((loaders) => ({
        ...loaders,
        pdf: false,
      }));

      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
    }
  };

  return isLoading ? (
    <ActivityIndicator
      color={Colors.zonoDarkGrey}
      size={'large'}
      style={styles.loader}
    />
  ) : (
    <View style={styles.main}>
      <InvoiceDetailsHeader
        invoiceNo={data?.referenceInvoiceNumber}
        shareRemindEventHandler={shareRemindEventHandler}
        downloadPdf={handleDownload}
        id={data?.id}
        loaders={loaders.pdf}
        invoiceStatus={data?.invoiceStatus}
        cancelInvoice={handleCancelInvoice}
        isCancelled={data?.invoiceStatus === 'C'}
      />
      <InvoiceMainDetails data={data} billDetails={billDetails} />
      {data?.invoiceStatus !== 'P' && !_.isEmpty(data?.payments ?? []) && (
        <PaymentsTable
          data={data?.payments ?? []}
          inviteId={route.params['inviteId']}
        />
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
          // getInviteLink={getInviteLink}
          setShowAddNumberModal={setShowAddNumberModal}
          // getCustomerDetails={getCustomerDetails}
        />
      )}
      {showAddNumberModal && (
        <ProvideContactModal
          showModal={showAddNumberModal}
          setShowModal={setShowAddNumberModal}
          handleShareClick={handleShareClick}
          customerData={customerDetails}
          // updatePhone={updatePhone}
        />
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  main: {
    height: '100%',
  },
  header: {
    backgroundColor: Colors.zonoPrimaryDark,
  },
  details: {
    backgroundColor: Colors.zonoBlackishShade,
    zIndex: 1,
  },
  table: {
    backgroundColor: Colors.zonoBlackishShade,
    height: '88%',
  },
  tableView: {
    backgroundColor: Colors.zonoBlackishShade,
    height: '88%',
  },
  loader: {
    height: '9.25vh',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

const mapDispatchToProps = {
  // getPaymentInvoiceById: paymentInvoiceOperations.getPaymentInvoiceById,
  // getInviteDetails: invitesOperations.getInviteDetails,
  // getInviteLink: invitesOperations.getInviteLink,
  // getCommunicationTemplateData:
  //   paymentInvoiceOperations.getCommunicationTemplateData,
  // triggerShareEvent: paymentInvoiceOperations.triggerShareEvent,
  downloadInvoiceDetailsPdf: paymentInvoiceOperations.downloadInvoiceDetailsPdf,
  // cancelInvoice: paymentInvoiceOperations.cancelInvoice,
  // updatePhone: customerOperations.updateMobileNumber,
  // getCustomerDetails: customerOperations.getCustomerById,
};
const ReduxConnector = connect(null, mapDispatchToProps);

type PropsFromRedux = ConnectedProps<typeof ReduxConnector>;

export default ReduxConnector(InvoiceDetailsScreen);
