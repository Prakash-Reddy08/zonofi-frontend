import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Modal } from 'react-native-paper';
import ReceivingPaymentsHeader from './ReceivingPaymentsHeader';
import ReceivingPaymentsSummary from './ReceivingPaymentsSummary';
import ReactTable from '../../ReactTable';
import { SVGS } from '../../Assets';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment-timezone';
import { Colors } from '../colors';
import ZonoMoneyHeader from '../../ZonoMoney/ZonoMoneyHeader';
import ReceivingPaymentsFloatingNav from './ReceivingPaymentsFloatingNav';
import { Columns } from './data';
import DropDown from '../DropDown';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import '../style.css';
import { DateRangePickerModal } from '../../Payments/PaymentTransactionsList/DateFilter';
import useReceivePaymentsPage from '../custom-hooks/getReceivePaymentsScreen';
import _ from 'lodash';
import { EmptyStateView } from '../../ZonoMoneyCustomers/EmptyStateView';
import {
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetReceivedPaymentsQuery,
  getWorkspaceId,
  getUserData,
  useAppSelector,
  getDateFilters,
  SelectedDateFilterType,
  dispatch,
  getReceivedPayments,
  updateDateFilter,
  updateSelectedTeamMemberForReceivePayments,
  FilterInputs,
  getAppliedFilters,
  ListInputItemOptions,
  ArithmeticOperatorInputOptions,
} from '@zonofi/seller-rtk-store';
import { AppliedSmartFilterView } from '@zonofi/seller-utilities';


const ReceivingPaymentsScreen: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const mobile = useAppSelector(getUserData)?.mobile;
  const [getReceivePaymentsList] = useLazyGetReceivedPaymentsQuery();
  const [getTeamInvite, teamInvitesList] =
    useLazyGetChannelMembersSentInviteQuery();
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation();
  const [openDateRangePickerModal, setOpenDateRangePickerModal] =
    useState(false);
  const [showTeamMembersModal, setShowTeamMembersModal] = useState(false);
  const [showDropDown, setShowDropDown] = useState(false);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);
  const [pageNo, setPageNo] = useState(1);
  const [teamMembers, setTeamMembers] = useState([]);
  const [selectedTeamMember, setSelectedTeamMember] = useState('');
  const [selectedReceivingDate, setSelectedReceivingDate] = useState(
    new Date()
  );
  const [selectedTeamMemberId, setSelectedTeamMemberId] = useState('');
  const [cashierId, setCashierId] = useState('');
  const [cashierName, setCashierName] = useState('');
  const receivePaymentsData = useAppSelector(getReceivedPayments);
  const [sortDirection, setSortDirection] = useState(true);
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date = selectedDateFilters[SelectedDateFilterType.RECEIVE_PAYMENTS];
  const [teamMemberIds, setTeamMemberIds] = useState([]);
  const [receivedAmount, setReceivedAmount] = useState('');
  const [receivedAmountOperation, setReceivedAmountOperation] = useState('');
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [isFilter, setIsFilter] = useState(false);

  const updateReceivePaymentsFilterInfo = (startDate, endDate, selectedId) => {
    dispatch(
      updateDateFilter({
        segment: SelectedDateFilterType.RECEIVE_PAYMENTS,
        startDate: startDate,
        endDate: endDate,
        type: selectedId,
      })
    );
  };

  const updateSelectedTeamMember = () => {
    dispatch(
      updateSelectedTeamMemberForReceivePayments({
        teamMemberId: selectedTeamMemberId,
        teamMemberName: selectedTeamMember,
        selectedReceiveDate: moment(
          selectedReceivingDate,
          'MMMM d, yyyy'
        ).format('YYYY-MM-DD'),
        cashierId: cashierId,
        cashierName: cashierName,
      })
    );
  };

  const { getSelectedDate } = useReceivePaymentsPage();

  const navigateToRecordReceivePayments = () => {
    setShowTeamMembersModal(false);
    //@ts-ignore
    navigation.navigate('payments', {
      screen: 'recordReceivingPayments',
    });
  };
  const navigateToDetails = (id) => {
    //@ts-ignore
    navigation.navigate('payments', {
      screen: 'receivingPaymentsDetails',
      params: {
        receivedId: id,
      },
    });
  };

  useEffect(() => {
    getTeamInvite({ workspaceId: workspaceId });
  }, []);

  useEffect(() => {
    setTeamMembers(getTeamList());
  }, [teamInvitesList]);

  const getTeamList = () => {
    const teamList = teamInvitesList.data?.filter(
      (member) => member?.inviteStatus === 'A'
    );
    const cashierData = teamList?.filter((member) => member?.mobile === mobile);
    setCashierId(cashierData ? cashierData[0]?.id : '');
    setCashierName(cashierData ? cashierData[0]?.name : '');
    return teamList;
  };

  useEffect(() => {
    async function getData() {
      setIsLoading(true);
      let payloadObj: any = {
        sellerWorkspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: 20,
        startDate: moment(date?.startDate, 'DD/MM/YYYY').format('YYYY-MM-DD'),
        endDate: moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD'),
        sortBy: 'receivedDate',
        sortDirection: sortDirection ? 'DESC' : 'ASC',
      };
      if (teamMemberIds?.length > 0) {
        payloadObj = {
          collectionAgentTeamMemberIds: teamMemberIds,
          ...payloadObj,
        };
      }
      if (receivedAmount?.length > 0) {
        payloadObj = { totalAmountReceived: receivedAmount, ...payloadObj };
      }
      if (receivedAmountOperation?.length > 0) {
        payloadObj = {
          totalAmountReceivedOperation: receivedAmountOperation,
          ...payloadObj,
        };
      }
      try {
        const response = await getReceivePaymentsList(payloadObj).unwrap();
        setStartRecord(response?.startRecord);
        setEndRecord(response?.endRecord);
        setTotalRecords(response?.total);
        setIsLoading(false);
      } catch (error) {
        console.error(error);
      }
    }
    if (workspaceId) {
      getData();
    }
  }, [
    workspaceId,
    pageNo,
    date,
    sortDirection,
    teamMemberIds,
    receivedAmount,
    receivedAmountOperation,
  ]);

  const getDateRangeString = () => {
    if (date) {
      return `${date.startDate} - ${date.endDate}`;
    } else {
      return '';
    }
  };

  const onNextPage = () => {
    setPageNo(pageNo + 1);
  };

  const onPreviousPage = () => {
    setPageNo(pageNo - 1);
  };

  const filterReceivedPayments = (filters: FilterInputs) => {
    const teamMemberIds =
      filters?.listInputItem &&
      filters?.listInputItem[ListInputItemOptions.teamMembers]
        ?.filter((x) => x.selected)
        .map((x) => x.id);
    const receivedAmount =
      appliedFilters?.arithmeticOperatorInputItem &&
        appliedFilters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.receivedAmount
        ]?.value === 0 &&
        appliedFilters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.receivedAmount
        ]?.operator === 'lt'
        ? ''
        : appliedFilters?.arithmeticOperatorInputItem
          ? appliedFilters?.arithmeticOperatorInputItem[
            ArithmeticOperatorInputOptions.receivedAmount
          ]?.value.toString()
          : '';
    const receivedAmountOperation =
      appliedFilters?.arithmeticOperatorInputItem &&
        appliedFilters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.receivedAmount
        ]?.value === 0 &&
        appliedFilters?.arithmeticOperatorInputItem[
          ArithmeticOperatorInputOptions.receivedAmount
        ]?.operator === 'lt'
        ? ''
        : appliedFilters?.arithmeticOperatorInputItem
          ? appliedFilters?.arithmeticOperatorInputItem[
            ArithmeticOperatorInputOptions.receivedAmount
          ]?.operator
          : '';
    setPageNo(1);
    setTeamMemberIds(teamMemberIds);
    setReceivedAmount(receivedAmount);
    setReceivedAmountOperation(receivedAmountOperation);
    let temp = false;
    [teamMemberIds, receivedAmount, receivedAmountOperation].map(
      (x) => temp || !_.isEmpty(x)
    );
    setIsFilter(temp);
  };

  // const appliedFilterState = (filters: FilterInputs) => {
  //   const state =
  //     !_.isNil(filters) &&
  //     (filters.teamMembers.length > 0 ||
  //       parseFloat(filters.pendingAmount.value) > 0);
  //   return state;
  // };

  useEffect(() => {
    if (appliedFilters) {
      filterReceivedPayments(appliedFilters);
    }
  }, [appliedFilters]);

  const renderTeamMembersModal = () => {
    return (
      <Modal
        visible={showTeamMembersModal}
        onDismiss={() => {
          setShowTeamMembersModal(false);
        }}
      >
        <View style={styles.customerModalBackground}>
          <View style={styles.customerModalUploadHistory}>
            <View style={styles.customerModalTitle}>
              <View style={styles.recordPaymentHeader}>
                <Text style={styles.modalTitleText}>Receive Payment</Text>
              </View>
              <View style={styles.closeIconView}>
                <img
                  src={SVGS.CloseIconSVG}
                  style={{ position: 'absolute', marginRight: '2rem' }}
                  onClick={() => {
                    setShowTeamMembersModal(false);
                  }}
                />
              </View>
            </View>
            <View style={{ alignItems: 'center', marginTop: 40, zIndex: 9999 }}>
              <DropDown
                data={teamMembers}
                title="Select Team Member"
                showDropdown={showDropDown}
                setShowDropdown={setShowDropDown}
                selectedValue={selectedTeamMember}
                selectedId={selectedTeamMemberId}
                changeSelected={setSelectedTeamMember}
                setSelectedTeamMemberId={setSelectedTeamMemberId}
              />
            </View>
            <View style={styles.datePickerContainer}>
              <Text style={styles.dropDownTextInputStyle}>
                Select Receiving Date
              </Text>
              <DatePicker
                className="date-picker-container"
                selected={selectedReceivingDate}
                onChange={setSelectedReceivingDate}
                dateFormat="MMMM d, yyyy"
              />
            </View>
            <View style={styles.modalButtonContainer}>
              <LinearGradient
                colors={['#50C9FF', '#007AB2']}
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }}
                style={styles.buttonContainer}
              >
                <TouchableOpacity
                  onPress={() => {
                    updateSelectedTeamMember();
                    navigateToRecordReceivePayments();
                  }}
                  style={styles.modalButton}
                  disabled={selectedTeamMember?.length <= 0}
                >
                  <Text style={styles.recordPaymentButtonLabel}>Add</Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <>
      <View style={styles.transactionHeader}>
        <ZonoMoneyHeader />
        <ReceivingPaymentsHeader
          getDateSelectedId={(dateSelectedId) => {
            setPageNo(1);
            getSelectedDate(
              dateSelectedId,
              setOpenDateRangePickerModal,
              updateReceivePaymentsFilterInfo,
              openDateRangePickerModal
            );
          }}
          dateRange={getDateRangeString()}
          selectedId={date.type}
        />
      </View>
      <View style={styles.subHeaderView}>
        <ReceivingPaymentsSummary summaryData={receivePaymentsData?.summary} />
        <View style={styles.paginationView}>
          <Text style={styles.paginationText}>
            {startRecord} - {endRecord} of {totalRecords}
          </Text>
          <TouchableOpacity
            disabled={pageNo <= 1}
            style={styles.marginRightOneHalf}
            onPress={onPreviousPage}
          >
            <img
              src={
                pageNo > 1
                  ? SVGS.LeftArrowCircleIconActive
                  : SVGS.LeftArrowCircleIcon
              }
              style={{ marginRight: '0.3rem', width: '90%' }}
            />
          </TouchableOpacity>
          <TouchableOpacity
            disabled={totalRecords <= endRecord}
            onPress={onNextPage}
          >
            <img
              src={
                totalRecords > endRecord
                  ? SVGS.RightArrowCircleIconActive
                  : SVGS.RightArrowCircleIcon
              }
              style={{ marginRight: '0.3rem', width: '90%' }}
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.filterView}>
        <AppliedSmartFilterView />
      </View>
      <View
        style={[
          styles.tranasactionTableView,
          { height: isFilter ? '76%' : '81%' },
        ]}
      >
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
        ) : !_.isNull(receivePaymentsData) &&
          !_.isEmpty(receivePaymentsData?.records) ? (
          <ReactTable
            columns={Columns(sortDirection, setSortDirection)}
            data={receivePaymentsData?.records ?? []}
            isCustomer={false}
            navigation={navigateToDetails}
            padding={3}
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
      {openDateRangePickerModal && (
        <DateRangePickerModal
          openDialog={openDateRangePickerModal}
          closeDialog={() => setOpenDateRangePickerModal(false)}
          getRangeDates={(fromDate, toDate) => {
            updateReceivePaymentsFilterInfo(fromDate, toDate, 'Date Range');
          }}
        />
      )}
      <ReceivingPaymentsFloatingNav
        handleRecordPayment={() => {
          setShowTeamMembersModal(true);
        }}
      />
      {showTeamMembersModal && renderTeamMembersModal()}
    </>
  );
};

const styles = EStyleSheet.create({
  header: {
    backgroundColor: Colors.zonoPrimaryDark,
  },
  details: {
    backgroundColor: Colors.zonoBlackishShade,
  },
  table: {
    marginTop: '1%',
  },
  customerModalUploadHistory: {
    width: '560rem',
    height: '422rem',
    borderRadius: 22,
    backgroundColor: '#21222b',
  },
  customerModalTitle: {
    flexDirection: 'row',
    marginTop: '25rem',
  },
  modalTitleText: {
    fontSize: 26,
    fontFamily: 'Fira Sans',
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  searchInputContainer: {
    alignItems: 'center',
    marginTop: '30rem',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  searchInput: {
    height: '56rem',
    width: '370rem',
    backgroundColor: '#21222B',
  },
  customerListContainer: {
    position: 'relative',
    zIndex: 9999,
  },
  customerList: {
    alignSelf: 'center',
    position: 'absolute',
    width: '66%',
    marginLeft: '3%',
    backgroundColor: '#21222b',
    maxHeight: '300rem',
    borderRadius: 6,
    borderColor: '#34353E',
    borderWidth: '1rem',
  },
  customerListItem: {
    fontSize: '16rem',
    fontFamily: 'Fira Sans',
    color: '#FFFFFF',
    opacity: 1,
    marginTop: '4rem',
    marginBottom: '4rem',
    marginLeft: '4rem',
  },
  modalButtonContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: '50rem',
  },
  buttonContainer: {
    borderRadius: 6,
    width: '66%',
  },
  modalButton: {
    width: '100%',
    borderRadius: 6,
    justifyContent: 'center',
    height: '56rem',
    alignItems: 'center',
  },
  customerModalBackground: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flexOne: {
    flex: 1,
  },
  screenView: {
    width: '100%',
    overflow: 'hidden',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  subHeaderView: {
    display: 'flex',
    flexDirection: 'row',
    marginHorizontal: 15,
    marginVertical: 10,
    height: '8%',
    width: '100%',
  },
  paginationView: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    marginLeft: '-1.5%',
    width: '16%',
  },
  paginationText: {
    fontFamily: 'Fira Sans',
    fontSize: 14,
    color: Colors.zonoWhite,
    marginRight: 10,
    marginBottom: 2,
  },
  marginRightOneHalf: {
    marginRight: '1.5%',
  },
  tranasactionTableView: {
    backgroundColor: Colors.zonoBlackishShade,
  },
  recordPaymentHeader: { width: '67%', alignItems: 'flex-end' },
  closeIconView: { width: '33%', alignItems: 'flex-end' },
  recordPaymentButtonLabel: {
    fontSize: 16,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  modalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#24252ee3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalUploadHistory: {
    width: '80%',
    height: '90%',
    borderRadius: 12,
    backgroundColor: '#21222b',
  },
  transactionHeader: {
    height: '8.75%',
    flexDirection: 'row',
    width: '100%',
  },
  datePickerContainer: {
    marginTop: 30,
    zIndex: 999,
    width: '66%',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    alignSelf: 'center',
    borderRadius: '6rem',
    height: '65rem',
    borderWidth: 1,
    borderColor: '#34353e',
  },
  dropDownTextInputStyle: {
    fontSize: `18rem`,
    color: '#9295a5',
    paddingLeft: '15rem',
    fontFamily: 'Fira Sans',
    fontWeight: 500,
  },
  emptyState: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
  },
});

export default ReceivingPaymentsScreen;
