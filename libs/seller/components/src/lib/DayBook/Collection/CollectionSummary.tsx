import React, { useContext, useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import Header from '../ViewAll/Header';
import {
  getDateFilters,
  SelectedDateFilterType,
  useAppSelector,
  getWorkspaceId,
  useLazyGetCollectionReportQuery,
  useLazyGetCollectionReportSummaryQuery,
  useLazyDownloadTeamMemberCollectionQuery,
  PaymentsTransactionsEntity,
  dispatch,
  updateInviteId,
  getCustomerState,
  useLazyGetCustomerPartyAccountQuery,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import { STRINGS } from '../../Payments/strings';
import moment from 'moment-timezone';
import { useNavigation, useRoute } from '@react-navigation/native';
import Card from '../ViewAll/Card';
import { updateDateFilters } from '../helpers/helpers';
import useDaybookPage from '../DateFilter/custom-hooks/getDaybookScreen';
import DateRangePickerModal from '../DateFilter/DateRangePickerModal/DateRangePickerModal';
import ReactTable from '../../ReactTable';
import { getMapOfPaymentsModeCode, PaymentModeObj } from '../../Payments';
import { ThemeContext, downloadText } from '@zonofi/shared';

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

const CollectionSummary = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const route = useRoute();
  const navigation = useNavigation();
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date =
    selectedDateFilters[SelectedDateFilterType.TEAM_MEMBER_COLLECTION_SUMMARY];
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchCollectionReport, response] = useLazyGetCollectionReportQuery();
  const [fetchSummary, summaryResponse] =
    useLazyGetCollectionReportSummaryQuery();
  const [downloadFile, downloadResponse] =
    useLazyDownloadTeamMemberCollectionQuery();
  const [downloadType, setDownloadType] = useState('');

  useEffect(() => {
    getData();
    getSummary();
  }, [date, workspaceId]);

  const getData = async () => {
    const payload = {
      sellerWorkspaceId: workspaceId,
      startDate: `${moment(date?.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      teamMemberId: route.params['teamMemeberId'],
    };
    fetchCollectionReport(payload);
  };

  const getSummary = async () => {
    const payload = {
      sellerWorkspaceId: workspaceId,
      startDate: `${moment(date?.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      teamMemberId: route.params['teamMemeberId'],
    };
    fetchSummary(payload);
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

  const [getCustomerPartyAccount] = useLazyGetCustomerPartyAccountQuery();
  const [getCustomerList] = useLazyGetCustomerListQuery();
  const customerState = useAppSelector(getCustomerState);

  const handleClickCustomer = async (inviteId) => {
    dispatch(updateInviteId(inviteId));
    await getCustomerList({
      workspaceId: workspaceId,
    });
    let ledgerDate = {
      startDate: customerState?.ledgerSearchFilterInputs.startDate,
      endDate: customerState?.ledgerSearchFilterInputs?.endDate,
    };
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      inviteId: inviteId,
      startDate: ledgerDate.startDate,
      endDate: ledgerDate.endDate,
    };
    await getCustomerPartyAccount(payloadObj);

    // @ts-ignore
    navigation.navigate('customers', {
      screen: 'profile',
    });
  };

  const [isDownload, setIsDownload] = useState(true);

  const handleDownload = async (type) => {
    setDownloadType(type);
    setIsDownload(false);
    let fromDate;
    let toDate;
    fromDate = moment(date?.startDate, 'DD/MM/YYYY').format('YYYY-MM-DD');
    toDate = moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD');
    downloadFile({
      sellerWorkspaceId: workspaceId,
      startDate: fromDate,
      endDate: toDate,
      teamMemberId: route.params['teamMemeberId'],
      format: type,
    });
  };

  useEffect(() => {
    if (downloadResponse?.isSuccess && !downloadResponse?.isFetching) {
      downloadText(
        downloadResponse?.data,
        `${route.params['teamMemeberId']}.${
          downloadType === 'CSV' ? 'csv' : 'pdf'
        }`
      );
      setIsDownload(true);
    }
  }, [downloadResponse]);

  const handlePDF = () => {
    handleDownload('PDF');
  };

  const handleCSV = () => {
    handleDownload('CSV');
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
              color: theme.text.primary,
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
            onClick={() => navigateDetailPage(data.id, data.inviteId)}
            style={{
              alignItems: 'center',
              width: '100%',
              display: 'flex',
              flexDirection: 'row',
              marginLeft: 10,
              fontSize: 14,
              fontFamily: 'Fira Sans',
              color: theme.text.primary,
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
        return (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              width: '80%',
              marginLeft: '6.2%',
              justifyContent: 'left',
            }}
          >
            <div
              onClick={() => {
                handleClickCustomer(data.inviteId);
              }}
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
                textAlign: 'left',
              }}
            >
              <span
                style={{
                  borderBottom: '1px solid',
                  borderColor: theme.text.primary,
                }}
              >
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
              color: theme.text.primary,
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
                textAlign: 'center',
                color: theme.text.primary,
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
      colors={Object.values(theme.linearGradient)}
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
              openDatePickerModal,
              true
            );
          }}
          selectedId={date.type}
          selectedDay={getSelectedDay()}
          isTeamRoute={true}
          handlePDF={handlePDF}
          handleCSV={handleCSV}
          isDownload={isDownload}
          disableDownload={response?.data?.totalPaymentsCount > 0}
        />
      </View>
      <View style={styles.summaryCard}>
        {summaryResponse?.isSuccess ? (
          <>
            <Card
              title={'Total Amount'}
              amount={summaryResponse?.data?.totalAmount ?? 0}
              color={Colors.zonoNeonGreen}
            />
            {summaryResponse?.data?.payments?.map((payment, index) => {
              return (
                <Card
                  title={getMapOfPaymentsModeCode(payment.paymentMode)}
                  amount={payment.amount}
                  color={borderColors[index]}
                  // key={index}
                />
              );
            })}{' '}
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
        {response?.isSuccess ? (
          <ReactTable
            columns={columns}
            data={response?.data?.payments ?? []}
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

export default CollectionSummary;
