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
  getReceivedPaymentsDetails,
} from '@zonofi/seller-store';
import { Colors } from '../colors';
import RecordReceivingPaymentsHeader from './RecordReceivingPaymentsHeader';
import _ from 'lodash';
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

const RecordReceivingPaymentsScreen: React.FC<Props> = ({
  workspaceId,
  submitReceivedPayments,
  getPaymentsList,
  getPaymentsListSummary,
}) => {
  const navigation = useNavigation();
  const route = useRoute();
  const paymentReceivedId = route?.params?.['receivedId'] ?? null;
  const [canSubmit, setCanSubmit] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const receivePaymentsData = useAppSelector(getReceivePaymentsState);
  const data = receivePaymentsData?.receivedPaymentsDetails?.payments;
  const userData =
    receivePaymentsData?.receivePaymentsDetails
      ?.selectedTeamMemberForReceivePayments;
  const summaryData = receivePaymentsData?.receivedPaymentsDetails?.summary;
  const [amountReceived, setAmountReceived] = useState(0);
  const [paymentNarration, setPaymentNarration] = useState([]);
  const [editDetails, setEditDetails] = useState({
    amountByCash: 0,
    amountByCheque: 0,
    amountByUPI: 0,
    comment: '',
    isCashEdit: false,
    isChequeEdit: false,
    isUPIEdit: false,
  });

  useEffect(() => {
    setAmountReceived(summaryData?.totalAmountReceived);
    setEditDetails({
      amountByCash: summaryData?.totalAmountByCash,
      amountByCheque: summaryData?.totalAmountByCheque,
      amountByUPI: summaryData?.totalAmountByUPI,
      comment: summaryData?.narration,
      isCashEdit: false,
      isChequeEdit: false,
      isUPIEdit: false,
    });
  }, [summaryData]);
  const [selectState, setSelectState] = useState<SelectState[]>([]);
  const [selectAllCheckBoxState, SetSelectAllCheckBoxState] = useState(true);
  const [allSelected, setAllSelected] = useState(true);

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
        startDate: `${userData?.selectedReceiveDate} 00:00:00`,
        endRecord: `${userData?.selectedReceiveDate} 23:59:59`,
      };
      const response = await getPaymentsList(payloadObj);
    }
    async function getSummary() {
      const payloadObj = {
        sellerWorkspaceId: workspaceId,
        teamMemberId: userData?.teamMemberId,
        paymentType: 'OFLN',
        paymentProvider: 'CFAUTOCOLLECT',
        startDate: `${userData?.selectedReceiveDate} 00:00:00`,
        endRecord: `${userData?.selectedReceiveDate} 23:59:59`,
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
    }
    if (paymentReceivedId !== null) {
      getData();
    }
  }, []);

  const onSubmit = async () => {
    let payloadObj = {
      sellerWorkspaceId: workspaceId,
      paymentTransactionsNarrations: paymentNarration,
      totalAmountReceived: amountReceived,
      totalAmountByCash: editDetails?.amountByCash,
      totalAmountByCheque: editDetails?.amountByCheque,
      totalAmountByUPI: editDetails?.amountByUPI,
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

  useEffect(() => {
    getAllIds(true);
  }, []);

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

  const handleCheckBoxSelection = (selectedId) => {
    setSelectState((state) => {
      return state?.map((item) => {
        return item.value === selectedId
          ? { ...item, selected: !item.selected }
          : item;
      });
    });
  };

  const updatePaymentsNarration = (paymentId, narration) => {
    const data = paymentNarration;
    data.push({ paymentTransactionId: paymentId, narration: narration });
    setPaymentNarration(data);
  };

  const updateEditedValue = (key, value) => {
    setCanSubmit(true);
    switch (key) {
      case 'cash':
        setAmountReceived(
          editDetails.amountByCheque + editDetails.amountByUPI + parseInt(value)
        );
        setEditDetails({
          ...editDetails,
          amountByCash:
            summaryData?.totalAmountByCash >= parseInt(value)
              ? parseInt(value)
              : editDetails.amountByCash,
          isCashEdit: true,
        });
        break;
      case 'cheque':
        setAmountReceived(
          editDetails.amountByCash + editDetails.amountByUPI + parseInt(value)
        );
        setEditDetails({
          ...editDetails,
          amountByCheque:
            summaryData?.totalAmountByCheque >= parseInt(value)
              ? parseInt(value)
              : editDetails.amountByCheque,
          isChequeEdit: true,
        });
        break;
      case 'upi':
        setAmountReceived(
          editDetails.amountByCash +
            editDetails.amountByCheque +
            parseInt(value)
        );
        setEditDetails({
          ...editDetails,
          amountByUPI:
            summaryData?.totalAmountByUPI >= parseInt(value)
              ? parseInt(value)
              : editDetails.amountByUPI,
          isUPIEdit: true,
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
            style={[
              styles.inputValueStyle,
              { width: isComment ? '100%' : '70%' },
            ]}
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
          'Amount by UPI',
          editDetails.amountByUPI,
          summaryData?.totalAmountByUPI - editDetails.amountByUPI,
          'upi',
          editDetails.isUPIEdit,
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
          getAllIds={getAllIds}
          selected={allSelected}
          setSelected={setAllSelected}
          handleCheckBoxSelection={handleCheckBoxSelection}
          updatePaymentsNarration={updatePaymentsNarration}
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
  return {
    workspaceId,
  };
};

const mapDispatchToProps = {
  submitReceivedPayments: receivePaymentsOperations.submitReceivedPayments,
  getPaymentsList: receivePaymentsOperations.getPaymentsList,
  getPaymentsListSummary: receivePaymentsOperations.getPaymentsListSummary,
};
const ReduxConnector = connect(mapStateToProps, mapDispatchToProps);

type PropsFromRedux = ConnectedProps<typeof ReduxConnector>;

export default ReduxConnector(RecordReceivingPaymentsScreen);
