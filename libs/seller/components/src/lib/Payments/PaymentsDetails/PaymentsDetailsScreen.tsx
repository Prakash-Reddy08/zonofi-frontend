//todo
import moment from 'moment-timezone';
import React, { useEffect, useState } from 'react';
import {
  View,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  Modal,
} from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { connect, ConnectedProps } from 'react-redux';
import {
  paymentInvoiceOperations,
  paymentsOperations,
  PaymentsTransactionDetailPayloadProps,
  RecordDetails,
  userOperations,
  invitesOperations,
  InvoicesEntity,
} from '@zonofi/seller-store';
import { Colors } from '../colors';
import PaymentDetailsHeader from './PaymentDetailsHeader';
import { PaymentsInvoicesTable } from './PaymentsInvoicesTable';
import { useRoute, useNavigation } from '@react-navigation/native';
import PaymentDetailsView from './PaymentDetailsView';
import { getMapOfPaymentsMode } from '../helpers';
import { PaymentModeCode } from '../types/enums';
import _ from 'lodash';
import { DocumentDownloader as DocumentDownloaderWeb } from '@zonofi/seller-helpers';
//todo
import { RFPercentage } from 'react-native-responsive-fontsize';
import { PendingPayment, PaymentFailed } from '../../Icons';
import { AlertMessage } from '../../AlertMessage';
import LinearGradient from 'react-native-linear-gradient';
import { Strings } from '../constants';
import { BlurView } from '../../BlurView';
import {
  PaymentIdRequest,
  PaymentsRequest,
  useCancelPaymentMutation,
  useGetCustomerPaymentsMutation,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetIndividualPaymentsQuery,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';

interface Props extends PropsFromRedux {}

const PaymentsDetailsScreen: React.FC<Props> = ({
  // getPaymentInvoices,
  workspaceId,
  // getPaymentsTransactionsDataRecordById,
  // getCustomersList,
  // getTeamInvite,
  downloadPaymentDetailsPdf,
  // getTeamMemberDetails,
  // cancelPayment,
  // getPaymentsTransactionsDataRecords,
}) => {
  const [getPaymentsTransactionsDataRecords] = useGetCustomerPaymentsMutation();
  const [getPaymentsTransactionsDataRecordById] =
    useLazyGetIndividualPaymentsQuery();
  const [getCustomersList] = useLazySearchCustomerQuery();
  const [getTeamInvite] = useLazyGetChannelMembersSentInviteQuery();
  const [cancelPayment] = useCancelPaymentMutation();
  const route = useRoute();
  const [recordDetails, setRecordDetails] = useState<RecordDetails>({
    id: route.params['id'] ?? '',
    customerName: '',
    sellerWorkspaceId: workspaceId,
    inviteId: route.params['inviteId'] ?? '',
    date: moment().format('YYYY-MM-DD HH:mm:ss'),
    paymentMode: getMapOfPaymentsMode('Cash'),
    amountPaid: 0,
    currencyCode: 'INR',
    narration: '',
    invoice: [],
  });

  const [selectedIds, setSelectedIds] = useState([]);
  const [isChequeMode, setIsChequeMode] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [
    showCancellationConfrimationModal,
    setShowCancellationConfrimationModal,
  ] = useState(false);

  useEffect(() => {
    try {
      getTeamInvite({ workspaceId: workspaceId });
    } catch (error) {
      console.error(error);
    }
  }, [route.params['id']]);

  useEffect(() => {
    let id = route.params['id'];
    if (id) {
      getRecordDetails(id);
    }
  }, [route.params['id']]);

  useEffect(() => {
    if (route.params['inviteId']) {
      getCustomerDetails();
    }
  }, [route.params['inviteId']]);

  useEffect(() => {
    setIsChequeMode(
      recordDetails.paymentMode === PaymentModeCode.OfflineCheque
    );
  }, [recordDetails]);

  const handleDownload = async (id: string) => {
    setPdfLoading(true);
    let requestObject = {
      paymentId: id,
    };
    let response = await downloadPaymentDetailsPdf(requestObject);
    if (response.status === 200) {
      setPdfLoading(false);
      DocumentDownloaderWeb.downloadPdf(response.data, `${id}.pdf`);
    } else {
      setPdfLoading(false);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
    }
  };

  const getRecordDetails = async (id: string) => {
    setIsLoading(true);
    let requestObject: PaymentIdRequest = {
      paymentId: id,
      includeSettlement: true,
    };
    let response = await getPaymentsTransactionsDataRecordById(requestObject);
    if (response && response.isSuccess && response.data) {
      let data = response.data;
      // let teamMemberDetails = {};
      // if (data.teamMemberId) {
      //   teamMemberDetails = await getTeamMemberDetails({
      //     workspaceId: workspaceId,
      //     inviteId: data.teamMemberId,
      //   });
      // }

      let invoices: InvoicesEntity[] = response?.data?.paymentInvoiceMap?.map(
        (i) => {
          let amountCleared = i.amountCleared;
          return {
            ...i.invoice,
            amountCleared: amountCleared,
            pendingAmount: (
              +i.invoice.invoiceAmount - +i.invoice.paidAmount
            ).toString(),
          };
        }
      );
      setRecordDetails({
        channel: data.channel ?? '-',
        id: data.id ?? '',
        customerName: '',
        sellerWorkspaceId: workspaceId,
        inviteId: route.params['inviteId'] ?? '',
        date: moment(data.createdDate).format('Do, MMM YYYY'),
        paymentMode: data.paymentMode,
        paymentType: data.paymentType,
        amountPaid: data.amountPaid,
        instrumentNumber: data.instrumentNumber ?? '-',
        instrumentDate: data.instrumentDate
          ? moment(data.instrumentDate).format('Do, MMM YYYY')
          : '-',
        paymentRefCode: data.paymentRefCode ?? '-',
        bankName: data.bankName ?? '-',
        currencyCode: 'INR',
        narration: data.narration ?? '-',
        invoice: [],
        invoicesWithDetail: invoices,
        status: data.status,
        paymentId: data.paymentRefCode,
        teamMemberId: data.teamMemberId ?? '',
        upiId: data.upiId ?? '-',
        bankAccountNumber: data.bankAccountNumber ?? '-',
        bankCode: data.bankCode ?? '-',
        cardNumber: data.cardNumber ?? '-',
        cardNetwork: data.cardNetwork ?? '-',
        cardType: data.cardType ?? '-',
        collectedBy: data?.teamMemberName ?? '-',
        errorDetails: null,
        paymentSettleMent: data.paymentSettleMent,
        bankReference: data.bankReference ?? '-',
        paymentDate: moment(data.paymentDate).format('Do, MMM YYYY, hh:mm A'),
      });

      setIsLoading(false);
    }
  };

  const getCustomerDetails = async () => {
    setIsLoading(true);
    let requestObject: any = {
      workspaceId: workspaceId,
      inviteId: route.params['inviteId'],
    };
    let response = await getCustomersList(requestObject);
    if (response && response.isSuccess && response.data) {
      let data = response.data;
      setCustomerName(data.companyName);
      setIsLoading(false);
    }
  };

  const renderFailedPendingScreen = (status, details) => {
    return (
      <View
        style={{
          alignItems: 'center',
          marginTop: '2%',
        }}
      >
        <Text
          style={{
            color: 'white',
            fontSize: RFPercentage(1.23),
            opacity: 1,
            fontWeight: '600',
          }}
        >
          {status === 'C' ? 'Payment processing' : 'Payment failed'}
        </Text>
        <Text
          style={{
            color: 'white',
            fontSize: RFPercentage(0.6),
            marginTop: 3,
          }}
        >
          De-select the group names to remove the assignments
        </Text>
        {status === 'C' ? (
          <View
            style={{
              marginTop: '1%',
            }}
          >
            <PendingPayment />
          </View>
        ) : (
          <View
            style={{
              marginTop: '1%',
              width: '160px',
              height: '192px',
            }}
          >
            <PaymentFailed />
          </View>
        )}

        {status !== 'C' && (
          <>
            <Text
              style={{
                color: 'white',
                marginTop: '2%',
              }}
            >
              <Text
                style={{
                  color: '#9295A5',
                  padding: 4,
                }}
              >
                Error code:
              </Text>
              {recordDetails?.errorDetails?.responseCode}
            </Text>
            <Text
              style={{
                color: 'white',
                marginTop: 3,
              }}
            >
              <Text
                style={{
                  color: '#9295A5',
                  padding: 4,
                }}
              >
                Message:
              </Text>
              {recordDetails?.errorDetails?.paymentResponseMsg}
            </Text>
            <Text
              style={{
                color: 'white',
                marginTop: 3,
              }}
            >
              <Text
                style={{
                  color: '#9295A5',
                  padding: 4,
                }}
              >
                Raw Response:
              </Text>
              {recordDetails?.errorDetails?.paymentResponse?.txMsg}
            </Text>
          </>
        )}
      </View>
    );
  };

  const navigation = useNavigation();

  const onCancel = async () => {
    if (route.params['id']) {
      recordDetails.paymentTransactionId = recordDetails.id;
      recordDetails.inviteId = route.params['inviteId'];
      try {
        await cancelPayment({
          paymentTransactionId: recordDetails.id,
          inviteId: route.params['inviteId'],
        });
        AlertMessage('Cancel payment', 'Payment cancelled successfully', true);
      } catch (error) {
        console.error(error);
      }
      let requestObject: PaymentsRequest = {
        endDate: `${moment().format(Strings.DATE_FORMAT_API)} ${
          Strings.DAY_END_TIME
        }`,
        startDate: `${moment().format(Strings.DATE_FORMAT_API)} ${
          Strings.DAY_START_TIME
        }`,
        pageNo: 1,
        pageSize: 20,
        sellerWorkspaceId: workspaceId,
      };
      try {
        await getPaymentsTransactionsDataRecords(requestObject).unwrap();
      } catch (error) {
        console.error(error);
      }
      navigation.reset({
        //@ts-ignore
        routes: [{ name: 'transactions' }],
      });
      //@ts-ignore
      navigation.navigate('payments', { screen: 'transactions' });
    }
  };

  const renderCancellationConfirmationModal = () => {
    return (
      <Modal
        animationType="fade"
        transparent
        visible={showCancellationConfrimationModal}
        onRequestClose={() => {
          setShowCancellationConfrimationModal(false);
        }}
      >
        <BlurView />
        <View style={styles.modalBackground}>
          <View style={styles.modalRecordConfirmation}>
            <View style={styles.recordModalTitle}>
              {/* <View style={styles.recordPaymentHeader}> */}

              <Text style={styles.modalTitleTextSecondary}>
                Do you want to cancel this payment?
              </Text>
            </View>
            <View style={[styles.recordModalButton]}>
              <TouchableOpacity
                style={[styles.buttonWidthHeight, styles.marginBottomTwo]}
                onPress={onCancel}
              >
                <LinearGradient
                  colors={['#21222b', '#000000']}
                  start={{ x: 0, y: 1 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.modalButton}
                >
                  <Text style={styles.buttonText}>Yes</Text>
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.buttonWidthHeight}
                onPress={() => {
                  setShowCancellationConfrimationModal(false);
                }}
              >
                <LinearGradient
                  colors={['#49CCA0', '#00AA70']}
                  start={{ x: 0, y: 1 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.modalButton}
                >
                  <Text style={styles.buttonText}>No</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  return isLoading ? (
    <ActivityIndicator
      color={Colors.zonoDarkGrey}
      size={'large'}
      style={{
        height: '9.25vh',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    />
  ) : (
    <>
      <View style={styles.header}>
        <View>
          <PaymentDetailsHeader
            paymentId={recordDetails.paymentId}
            isOnlinePayment={recordDetails.paymentType === 'ONLN'}
            isEditable={
              recordDetails.status !== 'N' && recordDetails.status !== 'F'
            }
            id={recordDetails.id}
            downloadPdf={handleDownload}
            pdfLoading={pdfLoading}
            inviteId={route.params['inviteId']}
            setShowCancellationConfrimationModal={
              setShowCancellationConfrimationModal
            }
          />
        </View>
        {recordDetails.id && (
          <PaymentDetailsView
            customerName={customerName}
            recordDetails={recordDetails}
          />
        )}
        <View
          style={
            recordDetails.id && !recordDetails.narration
              ? styles.tableView
              : styles.table
          }
        >
          {recordDetails.status === 'C' || recordDetails.status === 'F' ? (
            <>
              {renderFailedPendingScreen(recordDetails.status, recordDetails)}
            </>
          ) : (
            <PaymentsInvoicesTable
              workspaceId={workspaceId}
              // getPaymentInvoiceRecords={getPaymentInvoices}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              amountPaid={recordDetails.amountPaid}
              id={recordDetails.id}
              invoicesWithDetail={recordDetails.invoicesWithDetail}
              isChequeMode={isChequeMode}
            />
          )}
        </View>
      </View>
      {showCancellationConfrimationModal &&
        renderCancellationConfirmationModal()}
      <View style={styles.details}></View>
    </>
  );
};

const styles = EStyleSheet.create({
  header: {
    height: '100%',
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
  modalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#24252ee3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalRecordConfirmation: {
    width: '40%',
    height: '40%',
    borderRadius: 12,
    backgroundColor: '#21222B',
  },
  closeIconView: { width: '33%', alignItems: 'flex-end' },
  recordModalTitle: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '25rem',
  },
  recordModalButton: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '25rem',
    height: '35%',
  },
  modalTitleText: {
    fontSize: RFPercentage(1.5),
    fontFamily: 'Fira Sans',
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  modalTitleTextSecondary: {
    marginTop: '3%',
    fontSize: RFPercentage(1.5),
    fontFamily: 'Fira Sans',
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  buttonText: {
    fontSize: RFPercentage(1.3),
    fontFamily: 'Fira Sans',
    fontWeight: 'bold',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
    marginLeft: '2%',
    alignSelf: 'center',
    width: '100%',
    textAlign: 'center',
  },
  modalButton: {
    width: '100%',
    borderRadius: 6,
    justifyContent: 'center',
    height: '100%',
    alignItems: 'center',
    marginBottom: '3%',
  },
  buttonWidthHeight: { width: '50%', height: '45%' },
  marginBottomTwo: {
    marginBottom: '2%',
  },
});

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  const customerList = invitesOperations.getCustomersList;
  const teamInvitesList = invitesOperations.getAllSentTeamInvitesInWorkspace();
  return {
    workspaceId: workspaceId,
    customerList: customerList,
    teamInvitesList: teamInvitesList,
  };
};

const mapDispatchToProps = {
  // getPaymentInvoices: paymentInvoiceOperations.getPaymentInvoiceRecords,
  // recordPayment: paymentsOperations.recordPaymentOffline,
  // getPaymentsTransactionsDataRecords:
  //   paymentsOperations.getPaymentsTransactionsDataRecords,
  // getPaymentsTransactionsDataRecordById:
  //   paymentsOperations.getPaymentsTransactionsDataRecordById,
  // getCustomersList: invitesOperations.searchCustomerReports,
  // getTeamInvite: invitesOperations.getSentTeamInvitesFromServer,
  downloadPaymentDetailsPdf: paymentsOperations.downloadPaymentDetailsPdf,
  // getTeamMemberDetails: invitesOperations.getTeamMemberDeatils,
  // cancelPayment: paymentsOperations.cancelPayment,
};
const ReduxConnector = connect(mapStateToProps, mapDispatchToProps);

type PropsFromRedux = ConnectedProps<typeof ReduxConnector>;

export default ReduxConnector(PaymentsDetailsScreen);
