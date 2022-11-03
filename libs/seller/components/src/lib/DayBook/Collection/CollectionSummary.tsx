import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import Header from '../ViewAll/Header';
import {
  PaymentsTransactionsEntity,
  workspacesOperations,
  userOperations,
  dayBookOperations,
  getUserPreferencesState,
  useAppSelector,
  SelectedDateFilterType,
  getDayBookState,
  dispatch,
  updateInviteId,
  getCustomerSearchList,
  getCustomerState,
  getCustomerPartyAccount,
} from '@zonofi/seller-store';
import { STRINGS } from '../../Payments/strings';
import moment from 'moment-timezone';
import { useNavigation, useRoute } from '@react-navigation/native';
import { connect } from 'react-redux';
import Card from '../ViewAll/Card';
import { getFiscalDates, updateDateFilters } from '../helpers/helpers';
import useDaybookPage from '../DateFilter/custom-hooks/getDaybookScreen';
import DateRangePickerModal from '../DateFilter/DateRangePickerModal/DateRangePickerModal';
import { DocumentDownloader as DocumentDownloaderWeb } from '@zonofi/seller-helpers';
import ReactTable from '../../ReactTable';
import { getMapOfPaymentsModeCode, PaymentModeObj } from '../../Payments';

const borderColors = [
  Colors.zonoMellowYellow,
  Colors.zonoBrightRed,
  Colors.zonoChristmasGreen,
  Colors.zonoMellowYellow,
  Colors.zonoBrightRed,
  Colors.zonoChristmasGreen,
  Colors.zonoMellowYellow,
  Colors.zonoBrightRed,
  Colors.zonoChristmasGreen,
];

const CollectionSummary = ({
  getCollectionReport,
  workspace,
  getCollectionSummaryReport,
  downloadTeamMemberCollection,
  user,
}) => {
  const route = useRoute();
  const navigation = useNavigation();
  const customerState = useAppSelector(getCustomerState);

  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date =
    userPreferencesData?.selectedDateFilters[
      SelectedDateFilterType.TEAM_MEMBER_COLLECTION_SUMMARY
    ];
  const dayBookData = useAppSelector(getDayBookState);

  useEffect(() => {
    getData();
    getSummary();
  }, [date, workspace?.id]);

  const getData = async () => {
    const payload = {
      sellerWorkspaceId: workspace?.id,
      startDate:
        date?.type === 'Select Date'
          ? `${moment(date?.startDate, 'DD/MM/YYYY').format(
              'YYYY-MM-DD'
            )} 00:00:00`
          : `${getFiscalDates().thisFiscalStart} 00:00:00`,
      endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      teamMemberId: route.params['teamMemeberId'],
    };
    const res = await getCollectionReport(payload);
  };

  const getSummary = async () => {
    const payload = {
      sellerWorkspaceId: workspace?.id,
      startDate:
        date?.type === 'Select Date'
          ? `${moment(date?.startDate, 'DD/MM/YYYY').format(
              'YYYY-MM-DD'
            )} 00:00:00`
          : `${getFiscalDates().thisFiscalStart} 00:00:00`,
      endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      teamMemberId: route.params['teamMemeberId'],
    };
    const res = await getCollectionSummaryReport(payload);
  };

  const navigateDetailPage = (id, inviteId) => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    //@ts-ignore
    navigation.navigate('payments', {
      screen: 'details',
      params: {
        id: id,
        inviteId: inviteId,
      },
    });
  };

  const [isDownload, setIsDownload] = useState(true);

  const handleDownload = async (type) => {
    setIsDownload(false);
    let fromDate;
    let toDate;
    fromDate = moment(date?.startDate, 'DD/MM/YYYY').format('YYYY-MM-DD');
    toDate = moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD');

    const response = await downloadTeamMemberCollection({
      sellerWorkspaceId: workspace?.id,
      startDate: fromDate,
      endDate: toDate,
      teamMemberId: route.params['teamMemeberId'],
      format: type,
    });
    if (response?.status === 200) {
      if (response?.data) {
        DocumentDownloaderWeb.downloadText(
          response.data,
          `${route.params['teamMemeberId']}.${type === 'CSV' ? 'csv' : 'pdf'}`
        );
        setIsDownload(true);
      }
    }
  };

  const handlePDF = async () => {
    await handleDownload('PDF');
  };

  const handleCSV = async () => {
    await handleDownload('CSV');
  };

  const columns = [
    {
      id: 'transactionDate',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              textAlign: 'left',
              marginLeft: 10,
              width: 100,
              color: Colors.zonoDarkGrey,
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            {STRINGS.Date}
          </div>
        );
      },
      accessor: (data: PaymentsTransactionsEntity) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '100%',
              display: 'flex',
              flexDirection: 'row',
              marginLeft: 10,
              fontSize: 14,
              fontFamily: 'Fira Sans',
            }}
          >
            {moment(data.paymentDate).format('Do MMM, YYYY, hh:mm A')}
          </div>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'id',
      Header: () => {
        return (
          <div
            style={{
              textAlign: 'left',
              marginLeft: 10,
              width: 80,
              color: Colors.zonoDarkGrey,
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            {STRINGS.Payment_Id}
          </div>
        );
      },
      accessor: (data: PaymentsTransactionsEntity) => {
        return (
          <div
            onClick={() => {
              navigation.reset({
                //@ts-ignore
                routes: [{ name: 'payments' }],
              });
              //@ts-ignore
              navigation.navigate('payments', {
                screen: 'details',
                params: {
                  id: data.id,
                  inviteId: data.inviteId,
                },
              });
            }}
            style={{
              alignItems: 'center',
              width: '100%',
              display: 'flex',
              flexDirection: 'row',
              marginLeft: 10,
              fontSize: 14,
              fontFamily: 'Fira Sans',
            }}
          >
            <span style={{ borderBottom: '1px solid white' }}>
              {data.paymentRefCode}
            </span>
          </div>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'customer',
      Header: () => {
        return (
          <div
            style={{
              textAlign: 'left',
              width: '60%',
              color: Colors.zonoDarkGrey,
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            {STRINGS.CUSTOMER_NAME}
          </div>
        );
      },
      accessor: (data: PaymentsTransactionsEntity) => {
        const handleClickCustomer = (inviteId, customerName) => {
          dispatch(updateInviteId(inviteId));
          dispatch(
            getCustomerSearchList({
              workspaceId: user.workspaceId,
              searchKey: customerName,
            })
          );
          let ledgerDate = {
            startDate: customerState?.ledgerSearchFilterInputs.startDate,
            endDate: customerState?.ledgerSearchFilterInputs?.endDate,
          };
          const payloadObj = {
            workspaceId: user.workspaceId,
            inviteId: inviteId,
            dates: ledgerDate,
          };

          dispatch(getCustomerPartyAccount(payloadObj));

          navigation.reset({
            //@ts-ignore
            routes: [{ name: 'payments' }],
          });
          //@ts-ignore
          navigation.navigate('customers', {
            screen: 'profile',
          });
        };

        return (
          <div  
           style={{
            display: 'flex',
            alignItems: 'center',
            width: '80%',
            marginLeft: '6.2%',
            justifyContent: 'left',
          }}>
          <div
            onClick={() => {
              handleClickCustomer(data.inviteId, data.customerName);
            }}
            style={{
              fontFamily: 'Fira Sans',
              fontSize: 14,
              fontWeight: 500,
              color: Colors.zonoWhite,
              textAlign: 'left',
            }}
          >
            <span style={{ borderBottom: '1px solid white' }}>
              {_.trim(data?.customerName) ?? '-'}
            </span>
          </div>
        </div>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'paymentType',
      Header: () => {
        return (
          <div
            style={{
              width: '60%',
              textAlign: 'left',
              marginLeft: 10,
              color: Colors.zonoDarkGrey,
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            {STRINGS.Type_Of_Payment}
          </div>
        );
      },
      accessor: (data: PaymentsTransactionsEntity) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '60%',
              display: 'flex',
              flexDirection: 'row',
              marginLeft: '12%',
              fontSize: 14,
              fontFamily: 'Fira Sans',
            }}
          >
            {PaymentModeObj.find((p) => p.key === data.paymentType)?.value}
          </div>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'amountPaid',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              textAlign: 'left',
              marginLeft: 10,
              width: 100,
              color: Colors.zonoDarkGrey,
              font: 'normal normal normal 12px/15px Fira Sans',
            }}
          >
            {STRINGS.Amount}
          </div>
        );
      },
      accessor: (data: PaymentsTransactionsEntity) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '100px',
              display: 'flex',
              justifyContent: 'flex-end',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: 'Fira Sans',
              marginLeft: '14%',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: Colors.zonoWhite,
                textAlign: 'center',
              }}
            >
              <sup>₹</sup>
              {data?.amountPaid
                ? (+data?.amountPaid)
                    .toFixed(2)
                    .toString()
                    .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
                : '0.00'}
            </div>
          </div>
        );
      },
      alignment: 'flex-end',
    },
  ];
  const [openDatePickerModal, setOpenDatePickerModal] = useState(false);
  const { getDateFilter } = useDaybookPage(date);
  const updateDaybookFilterInfo = (startDate, endDate, selectedId) => {
    updateDateFilters(
      SelectedDateFilterType.TEAM_MEMBER_COLLECTION_SUMMARY,
      startDate,
      endDate,
      selectedId
    );
  };
  const getSelectedDay = () => {
    if (!_.isUndefined(date)) {
      return `${date.startDate} - ${date.endDate}`;
    } else {
      return '';
    }
  };

  return (
    <LinearGradient
      colors={[Colors.zonoPrimaryDark, Colors.zonoBlack]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      <View style={styles.header}>
        <Header
          title={'Team Member Collection Summary'}
          getDateSelectedId={(dateSelectedId) => {
            getDateFilter(
              dateSelectedId,
              setOpenDatePickerModal,
              updateDaybookFilterInfo,
              openDatePickerModal
            );
          }}
          selectedId={date.type}
          selectedDay={getSelectedDay()}
          isTeamRoute={true}
          handlePDF={handlePDF}
          handleCSV={handleCSV}
          isDownload={isDownload}
          disableDownload={dayBookData?.collectionReport?.length > 0}
        />
      </View>
      <View style={styles.summaryCard}>
        {dayBookData?.collectionSummaryLoadingState ? (
          <>
            <Card
              title={'Total Amount'}
              amount={dayBookData?.collectionSummaryReport?.totalAmount ?? 0}
              color={Colors.zonoNeonGreen}
            />
            {dayBookData?.collectionSummaryReport?.payments?.map(
              (payment, index) => {
                return (
                  <Card
                    title={getMapOfPaymentsModeCode(payment.paymentMode)}
                    amount={payment.amount}
                    color={borderColors[index]}
                    // key={index}
                  />
                );
              }
            )}{' '}
          </>
        ) : (
          <ActivityIndicator
            color="#9295A5"
            size={'large'}
            style={{
              height: '9.25vh',
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          />
        )}
      </View>
      <View style={styles.detailsContainer}>
        {dayBookData?.teamMemberCollectionLoadingState ? (
          <ReactTable
            columns={columns}
            data={dayBookData?.collectionReport ?? []}
            isSummary={true}
            navigation={() => {}}
            padding={20}
          />
        ) : (
          <ActivityIndicator
            color="#9295A5"
            size={'large'}
            style={{
              height: '9.25vh',
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          />
        )}
      </View>
      {openDatePickerModal && (
        <DateRangePickerModal
          openDialog={openDatePickerModal}
          closeDialog={() => setOpenDatePickerModal(false)}
          getRangeDates={(fromDate, toDate) => {
            updateDaybookFilterInfo(fromDate, toDate, 'Select Date');
          }}
        />
      )}
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  header: {
    height: '8.75%',
    flexDirection: 'row',
    zIndex: 9999,
  },
  summaryCard: {
    height: '15%',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailsContainer: {
    display: 'flex',
    width: '100%',
    // height: '87%',

    height: '72%',
    paddingBottom: 10,
  },
  // summaryCard: {
  //   height: '100%',
  //   width: '85%',
  //   padding: 20,
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  // },
});

const mapDispatchToProps = {
  getCollectionReport: dayBookOperations.getCollectionReport,
  getCollectionSummaryReport: dayBookOperations.getCollectionReportSummary,
  downloadTeamMemberCollection: dayBookOperations.downloadTeamMemberCollection,
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  //@ts-ignore
  const workspace = workspacesOperations.getWorkspaceById(user?.workspaceId);
  return {
    workspace: workspace,
    user,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(CollectionSummary);
