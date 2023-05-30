import moment from 'moment-timezone';
import React, { useContext, useEffect, useState } from 'react';
import {
  Text,
  View,
  ActivityIndicator,
  Modal,
  TouchableOpacity,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Colors } from '../colors';
import PaymentRecordsDetails from './PaymentRecordsDetails';
import PaymentRecordsHeader from './PaymentRecordsHeader';
import PaymentsInvoicesTable from './PaymentsInvoicesTable/Table';
import { useRoute, useNavigation } from '@react-navigation/native';
import { getMapOfPaymentsMode } from '../helpers';
import { PaymentModeCode } from '../types/enums';
import { Strings } from '../constants';
import _ from 'lodash';
import { RFPercentage } from 'react-native-responsive-fontsize';
import LinearGradient from 'react-native-linear-gradient';
import { AlertMessage } from '../../AlertMessage';
import { BlurView } from '../../BlurView';
import {
  getAllSentTeamInvites,
  getWorkspaceId,
  RecordDetails,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  useUpdatePaymentMutation,
  useRecordPaymentMutation,
  useGetCustomerPaymentsMutation,
  useLazyDownloadPaymentDetailsQuery,
  useLazyGetIndividualPaymentsQuery,
  PaymentIdRequest,
  useCancelPaymentMutation,
  PaymentsInvoicesEntity,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, downloadPdf } from '@zonofi/shared';

const PaymentsRecordsScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getTeamInvite, teamInvitesList] =
    useLazyGetChannelMembersSentInviteQuery();
  const [updatePayment, updateResponse] = useUpdatePaymentMutation();
  const [recordPayment] = useRecordPaymentMutation();
  const [getPaymentsTransactionsDataRecords] = useGetCustomerPaymentsMutation();
  const [downloadPaymentDetailsPdf, downloadResponse] =
    useLazyDownloadPaymentDetailsQuery();
  const [getPaymentsTransactionsDataRecordById, paymentById] =
    useLazyGetIndividualPaymentsQuery();
  const [cancelPayment] = useCancelPaymentMutation();
  const [getCustomerList, customerResponse] = useLazyGetCustomerListQuery();
  const route = useRoute();
  const [recordDetails, setRecordDetails] = useState<RecordDetails>({
    id: route.params['id'] ?? '',
    customerName: '',
    sellerWorkspaceId: workspaceId,
    inviteId: route.params['inviteId'] ?? '',
    date: moment().format('YYYY-MM-DD HH:mm:ss'),
    paymentDate: moment().format('YYYY-MM-DD HH:mm:ss'),
    paymentMode: getMapOfPaymentsMode('Cash'),
    amountPaid: 0,
    currencyCode: 'INR',
    narration: '',
    invoice: [],
  });

  const navigation = useNavigation();
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedInvoices, setSelectedInvoices] = useState<
    PaymentsInvoicesEntity[]
  >([]);
  const [canSubmit, setCanSubmit] = useState(false);
  const [isChequeMode, setIsChequeMode] = useState(false);
  const [teamMembers, setTeamMembers] = useState([]);
  const [teamMember, setTeamMember] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showRecordConfrimationModal, setShowRecordConfrimationModal] =
    useState(false);

  useEffect(() => {
    setTeamMembers(getTeamList());
  }, [teamInvitesList]);

  useEffect(() => {
    getTeamInvite({ workspaceId: workspaceId });
  }, [route.params['inviteId']]);

  const getTeamList = () => {
    const teamList = teamInvitesList.data?.filter(
      (member) => member?.inviteStatus === 'A'
    );
    const list = teamList?.map((member) => member.name ?? 'Unknown');
    return list;
  };

  const getTeamMemberName = (id: string) => {
    const list = teamInvitesList.data?.filter((member) => member.id === id);
    return list ? list[0]?.name : '';
  };

  const onSubmit = async (settleAutomatically = false) => {
    if (
      (selectedIds && selectedIds.length > 0) ||
      settleAutomatically ||
      recordDetails.invoicesWithDetail?.some((i) => i.isSelected)
    ) {
      recordDetails.invoice = selectedIds.map((si) => {
        return { invoiceId: si };
      });
      recordDetails.automatedInvoiceClearance = true;
      if (route.params['id']) {
        recordDetails.paymentTransactionId = recordDetails.id;
        recordDetails.inviteId = route.params['inviteId'];
        await updatePayment(recordDetails);
        AlertMessage('Edit payment', 'Payment edited successfully', true);
      } else {
        await recordPayment(recordDetails);
      }

      setRecordDetails({
        sellerWorkspaceId: workspaceId,
        inviteId: route.params['inviteId'],
        date: moment().format('YYYY-MM-DD HH:mm:ss'),
        paymentDate: moment().format('YYYY-MM-DD HH:mm:ss'),
        paymentMode: getMapOfPaymentsMode('Offline Cash'),
        amountPaid: 0,
        currencyCode: 'INR',
        narration: '',
        invoice: [],
      });
      setSelectedIds([]);
      setSelectedInvoices([]);
      let requestObject: any = {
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
      await getPaymentsTransactionsDataRecords(requestObject);
      navigation.reset({
        //@ts-ignore
        routes: [{ name: 'transactions' }],
      });
      //@ts-ignore
      navigation.navigate('payments', { screen: 'transactions' });
    } else {
      setShowRecordConfrimationModal(true);
    }
  };

  useEffect(() => {
    let id = route.params['id'];
    if (id) {
      getRecordDetails(id);
    }
  }, [route.params['id']]);

  useEffect(() => {
    if (route.params['inviteId'] && !route.params['id']) {
      getCustomerDetails();
    }
  }, [route.params['inviteId']]);

  useEffect(() => {
    setCanSubmit(
      recordDetails.amountPaid > 0 && recordDetails.paymentMode.length > 0
    );
    setIsChequeMode(
      recordDetails.paymentMode === PaymentModeCode.OfflineCheque
    );
  }, [recordDetails]);

  const handleDownload = async (id: string) => {
    await downloadPaymentDetailsPdf(id);
    if (downloadResponse.isSuccess) {
      downloadPdf(downloadResponse.data, `${id}.pdf`);
    }
  };

  const getRecordDetails = async (id: string) => {
    setIsLoading(true);
    let requestObject: PaymentIdRequest = {
      paymentId: id,
      includeSettlement: true,
    };
    await getPaymentsTransactionsDataRecordById(requestObject);
    if (paymentById && paymentById.isSuccess && paymentById.data) {
      let data = paymentById.data;
      let invoices = paymentById?.data?.paymentInvoiceMap?.map((i) => {
        let amountCleared = i.amountCleared;
        return {
          ...i.invoice,
          amountCleared: amountCleared,
          pendingAmount: (
            +i.invoice.invoiceAmount - +i.invoice.paidAmount
          ).toString(),
        };
      });
      setRecordDetails({
        id: data.id ?? '',
        //@ts-ignore
        customerName: data?.customerName ?? '',
        sellerWorkspaceId: workspaceId,
        inviteId: route.params['inviteId'] ?? '',
        date: moment(data.createdDate).format('Do, MMM YYYY'),
        paymentDate: data.paymentDate
          ? moment(data.paymentDate).format('YYYY-MM-DD HH:mm:ss')
          : '',
        paymentMode: data.paymentMode,
        paymentType: data.paymentType,
        amountPaid: data.amountPaid,
        instrumentNumber: data.instrumentNumber,
        instrumentDate: data.instrumentDate
          ? moment(data.instrumentDate).format('YYYY-MM-DD')
          : '',
        paymentRefCode: data.paymentRefCode,
        bankName: data.bankName,
        currencyCode: 'INR',
        narration: data.narration,
        invoice: [],
        //@ts-ignore
        invoicesWithDetail: invoices,
        status: data.status,
        paymentId: data.paymentRefCode,
        teamMemberId: data.teamMemberId ?? '',
      });
      setTeamMember(getTeamMemberName(data.teamMemberId ?? ''));
      await getCustomerDetails();
      setIsLoading(false);
    }
  };

  const getCustomerDetails = async () => {
    setIsLoading(true);
    let requestObject: any = {
      workspaceId: workspaceId,
      inviteId: route.params['inviteId'],
    };
    await getCustomerList(requestObject);
  };

  useEffect(() => {
    if (
      customerResponse &&
      customerResponse.isSuccess &&
      customerResponse.data
    ) {
      let data = customerResponse.data.customers[0];
      let recordDetailsCopy = _.cloneDeep(recordDetails);
      recordDetailsCopy.customerName = data.companyName;
      recordDetailsCopy.teamMemberId = data.teamMemberId ?? '';
      setCustomerName(data.companyName);
      // setRecordDetails(recordDetailsCopy);
      setIsLoading(false);
    }
  }, [customerResponse]);

  const renderRecordConfirmationModal = () => {
    return (
      <Modal
        animationType="fade"
        transparent
        visible={showRecordConfrimationModal}
        onRequestClose={() => {
          setShowRecordConfrimationModal(false);
        }}
      >
        <BlurView />
        <View style={styles.modalRecordConfirmation}>
          <View style={styles.recordModalTitle}>
            {/* <View style={styles.recordPaymentHeader}> */}
            <Text style={styles.modalTitleText}>
              You have not selected any invoices
            </Text>
            <Text style={styles.modalTitleText}>
              to settle for this payment.
            </Text>
            <Text style={styles.modalTitleTextSecondary}>
              Do you want to settle invoices for this payment?
            </Text>
          </View>
          <View style={[styles.recordModalButton]}>
            <TouchableOpacity
              style={[styles.buttonWidthHeight, styles.marginBottomTwo]}
              onPress={() => {
                setShowRecordConfrimationModal(false);
              }}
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
              onPress={() => onSubmit(true)}
            >
              <LinearGradient
                colors={['#49CCA0', '#00AA70']}
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }}
                style={styles.modalButton}
              >
                <Text style={styles.buttonText}>No, settle automatically</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  };

  console.log(recordDetails, 'recordDetails');

  return paymentById.isFetching && customerResponse.isFetching ? (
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
      <View style={{ backgroundColor: theme.linearGradient.primary }}>
        <PaymentRecordsHeader
          onSubmit={() => onSubmit()}
          customerName={customerName}
          paymentId={recordDetails.paymentId}
          id={recordDetails.id}
          inviteId={route.params['inviteId']}
          canSubmit={canSubmit}
          downloadPdf={handleDownload}
          isSelectedIds={
            (selectedIds && selectedIds.length > 0) ||
            recordDetails.invoicesWithDetail?.some((i) => i.isSelected)
          }
          setShowRecordConfrimationModal={setShowRecordConfrimationModal}
        />
      </View>
      <View
        style={[
          styles.details,
          {
            backgroundColor: theme.primary,
          },
        ]}
      >
        {/* {!recordDetails.id ? ( */}
        <PaymentRecordsDetails
          recordDetails={recordDetails}
          setRecordDetails={setRecordDetails}
          teamMembers={teamMembers}
          teamInvitesList={teamInvitesList.data ?? []}
          getTeamMemberName={getTeamMemberName}
        />
        {/* ) : (
          <PaymentRecordsDetailsView
            customerName={customerName}
            recordDetails={recordDetails}
            teamMember={teamMember}
          />
        )} */}
      </View>
      <View
        style={[
          styles.table,
          {
            backgroundColor: theme.primary,
          },
        ]}
      >
        <PaymentsInvoicesTable
          workspaceId={workspaceId}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          setSelectedInvoices={setSelectedInvoices}
          amountPaid={recordDetails.amountPaid}
          id={recordDetails.id}
          invoicesWithDetail={recordDetails.invoicesWithDetail}
          isChequeMode={isChequeMode}
        />
      </View>
      {showRecordConfrimationModal && renderRecordConfirmationModal()}
    </>
  );
};

const styles = EStyleSheet.create({
  details: {
    zIndex: 1,
  },
  table: {
    height: '88%',
  },
  tableView: {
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
    margin: 'auto',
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
  recordPaymentHeader: { width: '67%', alignItems: 'flex-end' },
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

export default PaymentsRecordsScreen;
