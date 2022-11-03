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
// import { BlurView } from 'expo-blur';
import { RFPercentage } from 'react-native-responsive-fontsize';
import RecordReceivingSummaryDetails from './RecordReceivingSummaryDetails';
import RecordReceivingTable from './RecordReceivingTable';
import { useRoute, useNavigation } from '@react-navigation/native';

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
  const [data, setData] = useState([]);
  const [deSelectedList, setDeSelectedList] = useState([]);

  useEffect(() => {
    setData(paymentsData);
    updateSelectedState(paymentsData);
    updatePaymentsNarration(paymentsData);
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
  const [selectState, setSelectState] = useState<SelectState[]>([]);
  const [selectAllCheckBoxState, SetSelectAllCheckBoxState] = useState(false);

  const navigateToReceivedPayments = () => {
    //@ts-ignore
    navigation.navigate('payments', {
      screen: 'receivingPayments',
    });
  };

  useEffect(() => {
    async function getData() {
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
      const payloadObj = {
        paymentReceivedId: paymentReceivedId,
      };
      const response = await getReceivedPaymentsDetails(payloadObj);
      updateSelectedTeamMember(response);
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

  useEffect(() => {
    const newTableData = [...data];
    selectState.map((x) => {
      const updatedRow = {
        ...newTableData.find((y) => y.id === x.value),
        isSelected: null,
      };
      if (!_isUndefined(updatedRow)) {
        updatedRow.isSelected = x?.selected;
        newTableData[newTableData.findIndex((y) => y.id === x.value)] =
          updatedRow;
      }
    });

    setDeSelectedList(
      newTableData.filter((x) => {
        return x?.isSelected === false && x;
      })
    );

    SetSelectAllCheckBoxState(
      _.isEmpty(newTableData)
        ? false
        : newTableData
            .map((x) => {
              const filteredValue = selectState.find((y) => y.value === x.id);
              if (filteredValue && filteredValue.selected) {
                return true;
              } else {
                return false;
              }
            })
            .every((x) => x)
    );
    setData(newTableData);
  }, [selectState]);

  useEffect(() => {
    const newTableData = [...data];
    paymentNarration.map((x) => {
      const updatedRow = {
        ...newTableData.find((y) => y.id === x.paymentTransactionId),
      };
      if (!_isUndefined(updatedRow)) {
        updatedRow.narration = x?.narration;
        newTableData[
          newTableData.findIndex((y) => y.id === x.paymentTransactionId)
        ] = updatedRow;
      }
    });
    setData(newTableData);
  }, [paymentNarration]);

  useEffect(() => {
    const cashList = deSelectedList?.filter((x) => x?.paymentMode === 'CASH');
    const chequesList = deSelectedList?.filter((x) => x?.paymentMode === 'CHQ');
    const othersList = deSelectedList?.filter(
      (x) => !['CASH', 'CHQ'].includes(x?.paymentMode)
    );
    if (_.isEmpty(deSelectedList)) {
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
    if (!_.isEmpty(cashList)) {
      const cashSum = cashList?.map((x) => x.amount).reduce((a, b) => a + b, 0);
      setAmountReceived(
        editDetails.amountByCheque +
          editDetails.amountByOthers +
          summaryData?.totalAmountByCash -
          cashSum
      );
      setEditDetails({
        ...editDetails,
        amountByCash: summaryData?.totalAmountByCash - cashSum,
        isCashEdit: true,
      });
    }
    if (!_.isEmpty(chequesList)) {
      const chequesSum = chequesList
        ?.map((x) => x.amount)
        .reduce((a, b) => a + b, 0);
      setAmountReceived(
        editDetails.amountByCash +
          editDetails.amountByOthers +
          summaryData?.totalAmountByCheque -
          chequesSum
      );
      setEditDetails({
        ...editDetails,
        amountByCheque: summaryData?.totalAmountByCheque - chequesSum,
        isChequeEdit: true,
      });
    }
    if (!_.isEmpty(othersList)) {
      const othersSum = othersList
        ?.map((x) => x.amount)
        .reduce((a, b) => a + b, 0);
      setAmountReceived(
        editDetails.amountByCheque +
          editDetails.amountByCash +
          summaryData?.totalAmountByOthers -
          othersSum
      );
      setEditDetails({
        ...editDetails,
        amountByOthers: summaryData?.totalAmountByOthers - othersSum,
        isOthersEdit: true,
      });
    }
  }, [deSelectedList]);

  const updateSelectedState = (paymentsData) => {
    if (!_isUndefined(paymentsData)) {
      if (!_.isEmpty(paymentsData)) {
        const paymentsRecords = paymentsData.map((item) => {
          const filteredItem = selectState.find((x) => x.value === item.id);
          return {
            value: item.id,
            selected: !_isUndefined(filteredItem)
              ? filteredItem?.selected
              : true,
          };
        });
        setSelectState(_.unionBy(paymentsRecords, selectState, 'value'));
      } else {
        setSelectState([]);
      }
    }
  };

  const updatePaymentsNarration = (paymentsData) => {
    if (!_isUndefined(paymentsData)) {
      if (!_.isEmpty(paymentsData)) {
        const paymentsRecords = paymentsData.map((item) => {
          const filteredItem = paymentNarration.find(
            (x) => x.paymentTransactionId === item.id
          );
          return {
            paymentTransactionId: item.id,
            narration: !_isUndefined(filteredItem)
              ? filteredItem?.narration
              : item.narration,
          };
        });
        setPaymentNarration(
          _.unionBy(paymentsRecords, paymentNarration, 'paymentTransactionId')
        );
      } else {
        setPaymentNarration([]);
      }
    }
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
      payloadObj['paymentReceivedid'] = paymentReceivedId;
    }
    const response = await submitReceivedPayments(payloadObj);
    if (response?.status === 200) {
      navigateToReceivedPayments();
    }
  };

  const getAllIds = (selected) => {
    if (data?.length > 0) {
      setSelectState(
        data?.map((item) => ({
          value: item?.id,
          selected: selected,
        }))
      );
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
        <RecordReceivingTable
          data={data ?? []}
          selectAllCheckBoxState={selectAllCheckBoxState}
          setSelectState={setSelectState}
          setPaymentNarration={setPaymentNarration}
          getAllIds={getAllIds}
        />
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
