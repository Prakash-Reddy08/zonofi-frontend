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
  receivePaymentsOperations,
  userOperations,
  useAppSelector,
  getReceivePaymentsState,
  updateSelectedTeamMemberForReceivePayments,
  dispatch,
} from '@zonofi/seller-store';
import { Colors } from '../colors';
import RecordReceivingPaymentsHeader from './RecordReceivingPaymentsHeader';
import _, { update } from 'lodash';
import _isUndefined from 'lodash/isUndefined';
import { SVGS } from '../../Assets';
import { EmptyStateView } from '../../ZonoMoneyCustomers/EmptyStateView';
// import { BlurView } from 'expo-blur';
import { RFPercentage } from 'react-native-responsive-fontsize';
import RecordReceivingSummaryDetails from './RecordReceivingSummaryDetails';
import RecordReceivingTable from './RecordReceivingTable';
import { useRoute, useNavigation } from '@react-navigation/native';
import { AlertMessage } from '../../AlertMessage';

interface Props extends PropsFromRedux {}
interface SelectState {
  value: string;
  selected: boolean;
}
interface PaymentNarration {
  paymentTransactionId: string;
  narration: string;
}

const RecordReceivingPaymentsScreen: React.FC<Props> = ({
  workspaceId,
  submitReceivedPayments,
  getPaymentsList,
  getPaymentsListSummary,
  getReceivedPaymentsDetails,
}) => {
  const navigation = useNavigation();
  const route = useRoute();
  const paymentReceivedId = route?.params?.['receivedId'] ?? null;
  const [canSubmit, setCanSubmit] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const receivePaymentsData = useAppSelector(getReceivePaymentsState);
  const paymentsData = receivePaymentsData?.receivedPaymentsDetails?.payments;
  const userData =
    receivePaymentsData?.receivePaymentsDetails
      ?.selectedTeamMemberForReceivePayments;
  const summaryData = receivePaymentsData?.receivedPaymentsDetails?.summary;
  const [amountReceived, setAmountReceived] = useState(0);
  const [editDetails, setEditDetails] = useState({
    amountByCash: 0,
    amountByCheque: 0,
    amountByOthers: 0,
    comment: '',
    isCashEdit: false,
    isChequeEdit: false,
    isOthersEdit: false,
  });

  useEffect(() => {
    updateSelectedState(paymentsData);
    filterPaymentModes(paymentsData);
    setCanSubmit(paymentsData?.length > 0);
  }, [paymentsData]);

  useEffect(() => {
    setAmountReceived(summaryData?.totalAmountReceived);
    setEditDetails({
      amountByCash: summaryData?.totalAmountByCash,
      amountByCheque: summaryData?.totalAmountByCheque,
      amountByOthers: summaryData?.totalAmountByOthers,
      comment: summaryData?.narration,
      isCashEdit: false,
      isChequeEdit: false,
      isOthersEdit: false,
    });
  }, [summaryData]);
  const [paymentNarration, setPaymentNarration] = useState<PaymentNarration[]>(
    []
  );
  const [selectAllCheckBoxState, setSelectAllCheckBoxState] = useState(true);

  const navigateToReceivedPayments = () => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'receivingPayments' }],
    });
    //@ts-ignore
    navigation.navigate('payments', {
      screen: 'receivingPayments',
    });
  };

  useEffect(() => {
    async function getData() {
      setIsLoading(true);
      const payloadObj = {
        sellerWorkspaceId: workspaceId,
        teamMemberId: userData?.teamMemberId,
        subStatus: 'P',
        status: 'P',
        startDate: `${userData?.selectedReceiveDate} 00:00:00`,
        endDate: `${userData?.selectedReceiveDate} 23:59:59`,
        paymentType: 'OFLN',
      };
      const response = await getPaymentsList(payloadObj);
      setIsLoading(false);
    }
    async function getSummary() {
      const payloadObj = {
        sellerWorkspaceId: workspaceId,
        teamMemberId: userData?.teamMemberId,
        subStatus: 'P',
        status: 'P',
        paymentType: 'OFLN',
        paymentProvider: 'CFAUTOCOLLECT',
        startDate: `${userData?.selectedReceiveDate} 00:00:00`,
        endDate: `${userData?.selectedReceiveDate} 23:59:59`,
      };
      const response = await getPaymentsListSummary(payloadObj);
    }
    if (workspaceId && paymentReceivedId === null) {
      getData();
      getSummary();
    }
  }, [workspaceId, userData]);

  useEffect(() => {
    async function getData() {
      setIsLoading(true);
      const payloadObj = {
        paymentReceivedId: paymentReceivedId,
      };
      const response = await getReceivedPaymentsDetails(payloadObj);
      updateSelectedTeamMember(response);
      setIsLoading(false);
    }
    if (paymentReceivedId !== null) {
      getData();
    }
  }, [paymentReceivedId]);

  const updateSelectedTeamMember = (summary) => {
    dispatch(
      updateSelectedTeamMemberForReceivePayments({
        teamMemberId: summary?.collectionAgentTeamMemberId,
        teamMemberName: summary?.collectionAgentTeamMemberName,
        selectedReceiveDate: moment(summary?.receivedDate).format('YYYY-MM-DD'),
        cashierId: summary?.cashierTeamMemberId,
        cashierName: summary?.cashierTeamMemberName,
      })
    );
  };

  const filterPaymentModes = (paymentsData) => {
    const cashList = paymentsData?.filter((x) => {
      if (x?.isSelected === false && x?.paymentMode === 'CASH') return x;
    });
    const chequesList = paymentsData?.filter((x) => {
      if (x?.isSelected === false && x?.paymentMode === 'CHQ') return x;
    });
    const othersList = paymentsData?.filter((x) => {
      if (x?.isSelected === false && !['CASH', 'CHQ'].includes(x?.paymentMode))
        return x;
    });
    if (_.isEmpty(paymentsData)) {
      setAmountReceived(
        summaryData?.totalAmountByCheque +
          summaryData?.totalAmountByOthers +
          summaryData?.totalAmountByCash
      );
      setEditDetails({
        ...editDetails,
        amountByCash: summaryData?.totalAmountByCash,
        amountByCheque: summaryData?.totalAmountByCheque,
        amountByOthers: summaryData?.totalAmountByOthers,
        isCashEdit: false,
        isChequeEdit: false,
        isOthersEdit: false,
      });
    }

    const cashSum = cashList?.map((x) => x.amount).reduce((a, b) => a + b, 0);
    const chequesSum = chequesList
      ?.map((x) => x.amount)
      .reduce((a, b) => a + b, 0);

    const othersSum = othersList
      ?.map((x) => x.amount)
      .reduce((a, b) => a + b, 0);

    setEditDetails({
      ...editDetails,
      amountByCash: summaryData?.totalAmountByCash - cashSum,
      amountByCheque: summaryData?.totalAmountByCheque - chequesSum,
      amountByOthers: summaryData?.totalAmountByOthers - othersSum,
      isOthersEdit: othersSum > 0,
      isChequeEdit: chequesSum > 0,
      isCashEdit: cashSum > 0,
    });
    setAmountReceived(
      summaryData?.totalAmountReceived - (cashSum + chequesSum + othersSum)
    );
  };

  const updateSelectedState = (paymentsData) => {
    const isSelectAll = _.isEmpty(paymentsData)
      ? false
      : paymentsData
          .map((x) => {
            return x?.isSelected;
          })
          .every((x) => x);
    setSelectAllCheckBoxState(isSelectAll);

    const updatedNarrationData = _.isEmpty(paymentsData)
      ? []
      : paymentsData
          ?.filter((x) => {
            if (x?.isSelected === true) return x;
          })
          ?.map((x) => {
            return {
              paymentTransactionId: x?.id,
              narration: x?.narration ?? '',
            };
          });
    setPaymentNarration(updatedNarrationData);
  };

  const resetEditedAmount = (key: string) => {
    switch (key.toLowerCase().replace(/ /g, '')) {
      case 'receivingbycash':
        setEditDetails({
          ...editDetails,
          amountByCash: summaryData?.totalAmountByCash,
          isCashEdit: false,
        });
        setAmountReceived(
          editDetails.amountByCheque +
            editDetails.amountByOthers +
            summaryData?.totalAmountByCash
        );
        break;
      case 'receivingbycheque':
        setEditDetails({
          ...editDetails,
          amountByCheque: summaryData?.totalAmountByCheque,
          isChequeEdit: false,
        });
        setAmountReceived(
          editDetails.amountByCash +
            editDetails.amountByOthers +
            summaryData?.totalAmountByCheque
        );
        break;
      case 'receivingbyothers':
        setEditDetails({
          ...editDetails,
          amountByOthers: summaryData?.totalAmountByOthers,
          isOthersEdit: false,
        });
        setAmountReceived(
          editDetails.amountByCheque +
            editDetails.amountByCash +
            summaryData?.totalAmountByOthers
        );
        break;
      default:
        break;
    }
  };

  const onSubmit = async () => {
    let payloadObj = {
      sellerWorkspaceId: workspaceId,
      paymentTransactionsNarrations: paymentNarration,
      totalAmountReceived: amountReceived,
      totalAmountByCash: editDetails?.amountByCash,
      totalAmountByCheque: editDetails?.amountByCheque,
      totalAmountByOthers: editDetails?.amountByOthers,
      cashierTeamMemberId: userData?.cashierId,
      collectionAgentTeamMemberId: userData?.teamMemberId,
      narration: editDetails?.comment,
    };
    if (paymentReceivedId !== null) {
      payloadObj['paymentReceivedId'] = paymentReceivedId;
    }
    const response = await submitReceivedPayments(payloadObj);
    if (response?.status === 200) {
      navigateToReceivedPayments();
    } else {
      AlertMessage('Error', response?.data?.message);
    }
  };

  const updateEditedValue = (key, value) => {
    switch (key) {
      case 'cash':
        const editedCash =
          summaryData?.totalAmountByCash >=
          parseInt(value.length == 0 ? 0 : value)
            ? parseInt(value.length == 0 ? 0 : value)
            : editDetails.amountByCash;
        setAmountReceived(
          editDetails.amountByCheque + editDetails.amountByOthers + editedCash
        );
        setEditDetails({
          ...editDetails,
          amountByCash: editedCash,
          isCashEdit: true,
        });
        break;
      case 'cheque':
        const editedCheque =
          summaryData?.totalAmountByCheque >=
          parseInt(value.length == 0 ? 0 : value)
            ? parseInt(value.length == 0 ? 0 : value)
            : editDetails.amountByCheque;
        setAmountReceived(
          editDetails.amountByCash + editDetails.amountByOthers + editedCheque
        );
        setEditDetails({
          ...editDetails,
          amountByCheque: editedCheque,
          isChequeEdit: true,
        });
        break;
      case 'others':
        const editedOthers =
          summaryData?.totalAmountByOthers >=
          parseInt(value.length == 0 ? 0 : value)
            ? parseInt(value.length == 0 ? 0 : value)
            : editDetails.amountByOthers;
        setAmountReceived(
          editDetails.amountByCash + editDetails.amountByCheque + editedOthers
        );
        setEditDetails({
          ...editDetails,
          amountByOthers: editedOthers,
          isOthersEdit: true,
        });
        break;
      case 'comment':
        setEditDetails({
          ...editDetails,
          comment: value,
        });
        break;
      default:
        break;
    }
  };

  const inputContainer = (
    title,
    value,
    pendingValue,
    inputBox,
    isEditStarted = false,
    isEditable = true,
    isComment = false
  ) => {
    return (
      <View style={styles.inputContainerStyle}>
        <Text style={styles.inputTitle}>{title}</Text>
        <View style={styles.editableView}>
          <TextInput
            value={value}
            style={styles.inputValueStyle}
            underlineColorAndroid="transparent"
            onChangeText={(val) => {
              updateEditedValue(inputBox, val);
            }}
            editable={isEditable}
          />
          {!isComment &&
            (isEditStarted ? (
              <Text style={styles.inputRightValueStyle}>
                ₹{pendingValue ?? 0}
              </Text>
            ) : (
              <img src={SVGS.CheckBoxGreenSVG} />
            ))}
        </View>
      </View>
    );
  };

  return (
    <>
      <View style={styles.header}>
        <RecordReceivingPaymentsHeader
          title={userData?.teamMemberName ?? ''}
          onSubmit={onSubmit}
          canSubmit={canSubmit}
        />
      </View>
      <View style={styles.summaryDetails}>
        <RecordReceivingSummaryDetails
          summaryData={summaryData}
          receivedDate={userData?.selectedReceiveDate}
          cashierName={userData?.cashierName}
          resetEditedAmount={resetEditedAmount}
        />
      </View>
      <View style={styles.summaryInputContainer}>
        {inputContainer(
          'Total Receiving Amounts',
          amountReceived,
          '',
          'amount',
          false,
          false
        )}
        {inputContainer(
          'Amount by Cash',
          editDetails.amountByCash,
          summaryData?.totalAmountByCash - editDetails.amountByCash,
          'cash',
          editDetails.isCashEdit,
          true
        )}
        {inputContainer(
          'Amount by Cheque',
          editDetails.amountByCheque,
          summaryData?.totalAmountByCheque - editDetails.amountByCheque,
          'cheque',
          editDetails.isChequeEdit,
          true
        )}
        {inputContainer(
          'Amount by Others',
          editDetails.amountByOthers,
          summaryData?.totalAmountByOthers - editDetails.amountByOthers,
          'others',
          editDetails.isOthersEdit,
          true
        )}
        {inputContainer(
          'Comment',
          editDetails.comment,
          '',
          'comment',
          false,
          true,
          true
        )}
      </View>
      <View style={styles.tableHeaderStyle}>
        {isLoading ? (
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
        ) : !_.isNull(paymentsData) && !_.isEmpty(paymentsData) ? (
          <RecordReceivingTable
            data={paymentsData ?? []}
            selectAllCheckBoxState={selectAllCheckBoxState}
          />
        ) : (
          <View style={styles.emptyState}>
            <EmptyStateView
              link={SVGS.WarningSymbol}
              title={'At this moment, there is no data.'}
            />
          </View>
        )}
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
    justifyContent: 'space-between',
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
    width: '100%',
  },
  inputRightValueStyle: {
    fontSize: '14rem',
    color: '#E85B49',
    lineHeight: '17rem',
    fontFamily: 'Fira Sans',
    textAlign: 'right',
    zIndex: 9999,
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
  emptyState: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
  },
});

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  return {
    workspaceId,
  };
};

const mapDispatchToProps = {
  submitReceivedPayments: receivePaymentsOperations.submitReceivedPayments,
  getPaymentsList: receivePaymentsOperations.getPaymentsList,
  getPaymentsListSummary: receivePaymentsOperations.getPaymentsListSummary,
  getReceivedPaymentsDetails:
    receivePaymentsOperations.getReceivedPaymentsDetails,
};
const ReduxConnector = connect(mapStateToProps, mapDispatchToProps);

type PropsFromRedux = ConnectedProps<typeof ReduxConnector>;

export default ReduxConnector(RecordReceivingPaymentsScreen);
