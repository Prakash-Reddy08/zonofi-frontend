import moment from 'moment-timezone';
import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
  ActivityIndicator,
  TextInput,
  Modal,
  TouchableOpacity,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { connect, ConnectedProps } from 'react-redux';
import {
  PaymentsInvoicesEntity,
  PaymentsTransactionDetailPayloadProps,
  RecordDetails,
  invitesOperations,
  paymentInvoiceOperations,
  userOperations,
  paymentsOperations,
} from '@zonofi/seller-store';
import { Colors } from '../colors';
import RecordReceivingPaymentsHeader from './RecordReceivingPaymentsHeader';
import _ from 'lodash';
// import { BlurView } from 'expo-blur';
import { RFPercentage } from 'react-native-responsive-fontsize';
import LinearGradient from 'react-native-linear-gradient';
import { AlertMessage } from '../../AlertMessage';
import RecordReceivingSummaryDetails from './RecordReceivingSummaryDetails';
import { useTheme } from 'react-native-paper';
import RecordReceivingTable from './RecordReceivingTable';

interface Props extends PropsFromRedux {}

const RecordReceivingPaymentsScreen: React.FC<Props> = ({
  getPaymentInvoices,
  recordPayment,
  workspaceId,
  getPaymentsTransactionsDataRecords,
  getPaymentsTransactionsDataRecordById,
  getCustomersList,
  teamInvitesList,
  getTeamInvite,
  downloadPaymentDetailsPdf,
  updatePayment,
}) => {
  const theme = useTheme() as any;
  // const route = useRoute();
  // const [recordDetails, setRecordDetails] = useState<RecordDetails>({
  //   id: route.params['id'] ?? '',
  //   customerName: '',
  //   sellerWorkspaceId: workspaceId,
  //   inviteId: route.params['inviteId'] ?? '',
  //   date: moment().format('YYYY-MM-DD HH:mm:ss'),
  //   paymentDate: moment().format('YYYY-MM-DD HH:mm:ss'),
  //   paymentMode: getMapOfPaymentsMode('Cash'),
  //   amountPaid: 0,
  //   currencyCode: 'INR',
  //   narration: '',
  //   invoice: [],
  // });

  // const navigation = useNavigation();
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

  const getTeamList = () => {
    const teamList = teamInvitesList.filter(
      (member) => member?.inviteStatus === 'A'
    );
    const list = teamList?.map((member) => member.name ?? 'Unknown');
    return list;
  };

  const getTeamMemberName = (id: string) => {
    const list = teamInvitesList.filter((member) => member.id === id);
    return list[0]?.name;
  };

  const inputContainer = (title, value, isComment = false) => {
    return (
      <View style={styles.inputContainerStyle}>
        <Text style={styles.inputTitle}>{title}</Text>
        <View style={styles.editableView}>
          <TextInput
            disabled={false}
            //@ts-ignore
            value={0}
            style={[
              styles.inputValueStyle,
              { width: isComment ? '100%' : '70%' },
            ]}
            underlineColorAndroid="transparent"
            onChangeText={() => {}}
            //@ts-ignore
            editable={true}
          />
          {!isComment && (
            <Text style={styles.inputRightValueStyle}>{value}</Text>
          )}
        </View>
      </View>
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
        <RecordReceivingPaymentsHeader />
      </View>
      <View style={styles.summaryDetails}>
        <RecordReceivingSummaryDetails />
      </View>
      <View style={styles.summaryInputContainer}>
        {inputContainer('Total Receiving Amounts', '₹ 12,000')}
        {inputContainer('Amount by Cash', '₹ 12,000')}
        {inputContainer('Amount by Cheque', '₹ 12,000')}
        {inputContainer('Amount by UPI', '₹ 12,000')}
        {inputContainer('Comment', '', true)}
      </View>
      <View style={styles.tableHeaderStyle}>
        <RecordReceivingTable />
      </View>
    </>
  );
};

const styles = EStyleSheet.create({
  header: {
    backgroundColor: Colors.zonoPrimaryDark,
  },
  summaryDetails: {
    height: '16%',
    width: '100%',
    padding: '14px',
  },
  summaryInputContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingLeft: '14px',
    paddingRight: '14px',
    height: '6%',
    minHeight: 60,
    marginBottom: 14,
  },
  inputContainerStyle: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: '100%',
    borderRadius: '6rem',
    width: '19.5%',
    padding: 8,
  },
  editableView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  inputTitle: {
    fontSize: '12rem',
    color: '#9295A5',
    lineHeight: '25rem',
    fontFamily: 'Fira Sans',
  },
  inputValueStyle: {
    fontSize: '14rem',
    color: '#FFFFFF',
    lineHeight: '17rem',
    fontFamily: 'Fira Sans',
  },
  inputRightValueStyle: {
    fontSize: '14rem',
    color: '#E85B49',
    lineHeight: '17rem',
    fontFamily: 'Fira Sans',
    width: '30%',
    textAlign: 'right',
  },
  tableHeaderStyle: {
    width: '100%',
    height: '60%',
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
  getPaymentInvoices: paymentInvoiceOperations.getPaymentInvoiceRecords,
  recordPayment: paymentsOperations.recordPaymentOffline,
  getPaymentsTransactionsDataRecords:
    paymentsOperations.getPaymentsTransactionsDataRecords,
  getPaymentsTransactionsDataRecordById:
    paymentsOperations.getPaymentsTransactionsDataRecordById,
  getCustomersList: invitesOperations.searchCustomerReports,
  getTeamInvite: invitesOperations.getSentTeamInvitesFromServer,
  downloadPaymentDetailsPdf: paymentsOperations.downloadPaymentDetailsPdf,
  updatePayment: paymentsOperations.updatePayment,
  cancelPayment: paymentsOperations.cancelPayment,
};
const ReduxConnector = connect(mapStateToProps, mapDispatchToProps);

type PropsFromRedux = ConnectedProps<typeof ReduxConnector>;

export default ReduxConnector(RecordReceivingPaymentsScreen);
