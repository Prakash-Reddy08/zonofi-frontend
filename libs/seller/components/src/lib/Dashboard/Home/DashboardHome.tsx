import React, { useEffect, useState } from 'react';
import {
  Text,
  Modal,
  TouchableOpacity,
  View,
  Platform,
  ScrollView,
} from 'react-native';
import { DashboardColors } from '../colors';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import ZonoMoneyHeader from '../../ZonoMoney/ZonoMoneyHeader';
import Header from './Header';
import SummaryCardGroup from './SummaryCardGroup/SummaryCardGroup';
import {
  SummaryStatus,
  SummaryCardGroupType,
  DateFilterOption,
  DashboardInvoiceAgingCode,
  AsyncStateStatus,
} from '../enum';
import InvoicesChart from './ChartContainer/InvoicesChart';
import PaymentsChart from './ChartContainer/PaymentsChart';
import PaymentModeChart from './ChartContainer/PaymentModeChart';
import InvoiceAgingChart from './ChartContainer/InvoiceAgingChart';
import Popup from 'reactjs-popup';
import DateRangePicker from '../DateRangePicker';
import DateFilterPickerModal from '../DateFilterPickerModal';
import DateRangePickerModal from './DateRangePickerModal/DateRangePickerModal';
import { connect } from 'react-redux';
import moment from 'moment-timezone';
import _ from 'lodash';
import useDashboardPage from './custom-hooks/getDashboardScreen';

// removed seller store

// import {
//   paymentsOperations,
//   userOperations,
//   paymentInvoiceOperations,
//   workspacesOperations,
// } from '@zonofi/seller-store';
import { getMapOfPaymentsModeCode, getMapOfInvoiceAgingCode } from '../helpers';
import { ClockIcon } from '../../Icons';
import { useRoute } from '@react-navigation/native';

const invoiceAgingOrder = [
  DashboardInvoiceAgingCode.NO_DUE,
  DashboardInvoiceAgingCode.ZERO_TO_FIFTEEN,
  DashboardInvoiceAgingCode.FIFTEEN_TO_THIRTY,
  DashboardInvoiceAgingCode.GREATER_THAN_THIRTY,
];

const DashboardHome = (props) => {
// const {
//   getPaymentsChartData,
//   getPaymentModeChartData,
//   getInvoicesChartData,
//   getInvoiceAgingChartData,
//   getPaymentAggregationResults,
//   workspaceId,
//   getWorkspaceFY,
//   getLastRefreshToken,
// } = props
  const [selectedId, setSelectedId] = useState('This Week');
  const [paymentsData, setPaymentsData] = useState([]);
  const [paymentModeData, setPaymentModeData] = useState([]);
  const [invoicesData, setInvoicesData] = useState([]);
  const [invoiceAgingData, setInvoiceAgingData] = useState([]);
  const [date, setDate] = useState({
    endDate: moment().endOf('week').format('DD/MM/YYYY'),
    startDate: moment().startOf('week').format('DD/MM/YYYY'),
  });
  const [yearData, setYearData] = useState([]);
  const [financialYear, setFinancialYear] = useState('');
  const [currentFiscalYear, setCurrentFiscalYear] = useState('');
  const [thisYear, setThisYear] = useState({});
  const [openDateRangePickerModal, setOpenDateRangePickerModal] =
    useState(false);
  const [loadingStatus, setLoadingStatus] = useState({
    loading: false,
    error: '',
  });
  const [summaryCardGroupData, setSummaryCardGroupData] =
    useState<SummaryCardGroupType>();
  const { getSelectedDate } = useDashboardPage(date);

  const [selectedStatusId, setSelectedStatusId] = useState('');
  const [lastRefresh, setLastRefresh] = useState('');

  const route = useRoute();
  const isMainHomePage = route.name === 'home';

  const getDateRangeString = () => {
    if (!_.isUndefined(date)) {
      return `${date.startDate} - ${date.endDate}`;
    } else {
      return '';
    }
  };
  //@ts-ignore
  const getChart = (value: any) => {
    switch (value) {
      case 'Invoices':
        return (
          <View style={styles.chartViewInvoices}>
            <InvoicesChart data={invoicesData} />
          </View>
        );
      case 'Payments':
        return (
          <View style={styles.chartViewPayments}>
            <PaymentsChart data={paymentsData} />
          </View>
        );
      case 'Invoice ageing':
        return (
          <View style={styles.chartViewAging}>
            <InvoiceAgingChart data={invoiceAgingData} />
          </View>
        );
      case 'Mode of payment':
        return (
          <View style={styles.chartViewMode}>
            <PaymentModeChart data={paymentModeData} />
          </View>
        );
      default:
        break;
    }
  };

  useEffect(() => {
    let thisFiscalStart = '';
    let thisFiscalEnd = '';
    if (moment().quarter() >= 2) {
      thisFiscalStart = moment().month('April').startOf('month').format('YYYY');
      thisFiscalEnd = moment()
        .add(1, 'year')
        .month('March')
        .endOf('month')
        .format('YYYY');
    } else {
      thisFiscalStart = moment()
        .subtract(1, 'year')
        .month('April')
        .startOf('month')
        .format('YYYY');
      thisFiscalEnd = moment().month('March').endOf('month').format('YYYY');
    }
    setThisYear({
      startYear: thisFiscalStart,
      endYear: thisFiscalEnd,
    });
    setCurrentFiscalYear(`${thisFiscalStart} - ${thisFiscalEnd}`);
    setFinancialYear(`${thisFiscalStart} - ${thisFiscalEnd}`);
  }, []);

  // useEffect(() => {
  //   getWorkspaceFYData();
  //   getPaymentsData();
  //   getPaymentModeData();
  //   getInvoicesData();
  //   getInvoiceAgingData();
  //   setLoadingStatus({
  //     error: '',
  //     loading: true,
  //   });
  //   getPaymentAggregationResultsFromServer();
  //   getLastRefreshTime();
  // }, [date]);

  // const getPaymentsData = async () => {
  //   let payloadObj = {
  //     endDate: `${moment(date.endDate, 'DD/MM/YYYY').format('DD-MM-YYYY')}`,
  //     startDate: `${moment(date.startDate, 'DD/MM/YYYY').format('DD-MM-YYYY')}`,
  //     workspaceId: workspaceId,
  //   };
  //   const response = await getPaymentsChartData(payloadObj);
  //   if (response?.status === 200) {
  //     let items = response?.data?.map((item) => {
  //       return {
  //         duration: item?.xAxis ?? '',
  //         Payments: item?.valueTransactions ?? 0,
  //         count: item?.countTransactions ?? 0,
  //         labelData: `₹${item?.valueTransactions}(${
  //           item?.countTransactions ?? 0
  //         })`,
  //       };
  //     });
  //     setPaymentsData(items);
  //   }
  // };

  // const getPaymentModeData = async () => {
  //   let payloadObj = {
  //     endDate: `${moment(date.endDate, 'DD/MM/YYYY').format('DD-MM-YYYY')}`,
  //     startDate: `${moment(date.startDate, 'DD/MM/YYYY').format('DD-MM-YYYY')}`,
  //     workspaceId: workspaceId,
  //   };
  //   const response = await getPaymentModeChartData(payloadObj);
  //   if (response?.status === 200) {
  //     let items = response?.data?.map((item) => {
  //       return {
  //         name: getMapOfPaymentsModeCode(item?.paymentMode) ?? '',
  //         value: item?.valueTransactions ?? 0,
  //       };
  //     });
  //     setPaymentModeData(items);
  //   }
  // };

  // const getLastRefreshTime = async () => {
  //   const response = await getLastRefreshToken();
  //   if (response?.status === 200) {
  //     let input = response?.data?.maxRefreshTime;
  //     let format = 'YYYY-MM-DD HH:mm:ss';
  //     let date = moment(input).format(format);
  //     setLastRefresh(moment(date).format('Do MMM, YYYY HH:mm:ss'));
  //   }
  // };

  // const getInvoicesData = async () => {
  //   let payloadObj = {
  //     endDate: `${moment(date.endDate, 'DD/MM/YYYY').format('DD-MM-YYYY')}`,
  //     startDate: `${moment(date.startDate, 'DD/MM/YYYY').format('DD-MM-YYYY')}`,
  //     workspaceId: workspaceId,
  //   };
  //   const response = await getInvoicesChartData(payloadObj);
  //   if (response?.status === 200) {
  //     let items = response?.data?.map((item) => {
  //       return {
  //         duration: item?.xAxis ?? '',
  //         Invoices: item?.valueInvoices ?? 0,
  //         count: item?.countInvoices ?? 0,
  //         labelData: `₹${item?.valueInvoices}(${item?.countInvoices ?? 0})`,
  //       };
  //     });
  //     setInvoicesData(items);
  //   }
  // };

  // const getInvoiceAgingData = async () => {
  //   let payloadObj = {
  //     endDate: `${moment(date.endDate, 'DD/MM/YYYY').format('DD-MM-YYYY')}`,
  //     startDate: `${moment(date.startDate, 'DD/MM/YYYY').format('DD-MM-YYYY')}`,
  //     workspaceId: workspaceId,
  //   };
  //   const response = await getInvoiceAgingChartData(payloadObj);
  //   if (response?.status === 200) {
  //     let invoiceAgingItems = arrangeInvoiceAging(response?.data);
  //     let items = invoiceAgingItems.map((item, index) => {
  //       return {
  //         duration: getMapOfInvoiceAgingCode(invoiceAgingOrder[index]) ?? '',
  //         Invoices: item?.valueInvoices ?? 0,
  //         labelData: `₹${item?.valueInvoices ?? 0}`,
  //       };
  //     });
  //     setInvoiceAgingData(items);
  //   }
  // };

  // const getWorkspaceFYData = async () => {
  //   const response = await getWorkspaceFY();
  //   if (response?.status === 200) {
  //     let items = response?.data?.map((item) => {
  //       return {
  //         year: item?.year ?? '',
  //         yearStart: item?.fiscalYearStart ?? '',
  //         yearEnd: item?.fiscalYearEnd ?? '',
  //       };
  //     });
  //     setYearData(items);
  //   }
  // };

  // const arrangeInvoiceAging = (items) => {
  //   const order = invoiceAgingOrder;
  //   const finalOrder = order.map((value) => {
  //     let output = items.filter((item) => {
  //       if (item.durationType === value) {
  //         return item;
  //       }
  //     });
  //     return output[0];
  //   });
  //   return finalOrder;
  // };

  // const getPaymentAggregationResultsFromServer = async () => {
  //   const response = await getPaymentAggregationResults({
  //     endDate: `${moment(date.endDate, 'DD/MM/YYYY').format(
  //       'YYYY-MM-DD'
  //     )} 23:59:59`,
  //     startDate: `${moment(date.startDate, 'DD/MM/YYYY').format(
  //       'YYYY-MM-DD'
  //     )} 00:00:00`,
  //     workspaceId: workspaceId,
  //   });
  //   if (response) {
  //     if (response.status === AsyncStateStatus.SUCCESS) {
  //       if (response.data) {
  //         setSummaryCardGroupData({
  //           summaryCard: [
  //             {
  //               id: SummaryStatus.All_Payments,
  //               amount: response.data.total?.toString(),
  //             },
  //             {
  //               id: SummaryStatus.Paid,
  //               amount: response.data.paid.toString(),
  //             },
  //             {
  //               id: SummaryStatus.UnPaid,
  //               amount: response.data.unpaid.toString(),
  //             },
  //             {
  //               id: SummaryStatus.OverDue,
  //               amount: response.data.overdue.toString(),
  //             },
  //           ],
  //         });
  //         setLoadingStatus({
  //           error: '',
  //           loading: false,
  //         });
  //       }
  //     } else {
  //       setLoadingStatus({
  //         error: 'We are facing some problem to fetch some data',
  //         loading: false,
  //       });
  //     }
  //   } else {
  //     setLoadingStatus({
  //       loading: false,
  //       error: 'There seems to  be some problem',
  //     });
  //   }
  // };

  // const chartContainer = (title: any) => {
  //   return (
  //     <View style={styles.container}>
  //       <Text style={styles.title}>{title}</Text>
  //       {getChart(title)}
  //     </View>
  //   );
  // };

  return (
    <LinearGradient
      colors={[DashboardColors.zonoPrimaryDark, DashboardColors.zonoBlack]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      {!isMainHomePage && (
        <View style={styles.header}>
          <ZonoMoneyHeader />
          <Header
            financialYear={financialYear}
            setFinancialYear={setFinancialYear}
            yearData={yearData}
            setDate={setDate}
            currentFiscalYear={currentFiscalYear}
            getDateSelectedId={(dateSelectedId) => {
              getSelectedDate(
                dateSelectedId,
                setOpenDateRangePickerModal,
                setDate,
                openDateRangePickerModal,
                thisYear
              );
              setSelectedId(dateSelectedId);
            }}
          />
        </View>
      )}

      <View style={styles.summaryCard}>
        <SummaryCardGroup
          LoadingStatus={loadingStatus}
          SummaryCards={summaryCardGroupData}
          selectedStatusId={selectedStatusId}
        />
        <View style={styles.dateContainer}>
          {currentFiscalYear === financialYear ? (
            <Popup
              trigger={
                <View
                  style={{
                    height: '100%',
                    width:
                      selectedId === DateFilterOption.Date_Range
                        ? '100%'
                        : '65%',
                  }}
                >
                  {selectedId === DateFilterOption.Date_Range ? (
                    <DateRangePicker
                      placeholder={getDateRangeString()}
                      selectedId={DateFilterOption.Date_Range}
                      getDateSelectedId={(dateSelectedId) => {
                        getSelectedDate(
                          dateSelectedId,
                          setOpenDateRangePickerModal,
                          setDate,
                          openDateRangePickerModal,
                          thisYear
                        );
                        setSelectedId(dateSelectedId);
                      }}
                    />
                  ) : (
                    <DateRangePicker
                      placeholder={selectedId}
                      selectedId={selectedId}
                      getDateSelectedId={(dateSelectedId) => {}}
                    />
                  )}
                </View>
              }
            >
              <DateFilterPickerModal
                getDateSelectedId={(dateSelectedId) => {
                  getSelectedDate(
                    dateSelectedId,
                    setOpenDateRangePickerModal,
                    setDate,
                    openDateRangePickerModal,
                    thisYear
                  );
                  setSelectedId(dateSelectedId);
                }}
                selectedId={selectedId}
              />
            </Popup>
          ) : (
            <View
              style={{
                height: '100%',
                width: '100%',
              }}
            >
              <DateRangePicker
                placeholder={getDateRangeString()}
                selectedId={DateFilterOption.Date_Range}
                getDateSelectedId={(dateSelectedId) => {
                  getSelectedDate(
                    dateSelectedId,
                    setOpenDateRangePickerModal,
                    setDate,
                    openDateRangePickerModal,
                    thisYear
                  );
                  setSelectedId(dateSelectedId);
                }}
              />
            </View>
          )}
        </View>
      </View>
      <View style={styles.graphsContainer}>
        {/* <View style={styles.chartContainer}>
          {chartContainer('Invoices')}
          {chartContainer('Payments')}
        </View>
        <View style={styles.chartContainer}>
          {chartContainer('Invoice ageing')}
          {chartContainer('Mode of payment')}
        </View> */}
      </View>
      <View style={styles.refreshTimeContainer}>
        <ClockIcon />
        <Text style={styles.refreshTimeText}>
          Last Refresh Time : {lastRefresh}
        </Text>
      </View>
      {openDateRangePickerModal && (
        <DateRangePickerModal
          openDialog={openDateRangePickerModal}
          closeDialog={() => setOpenDateRangePickerModal(false)}
          getRangeDates={(fromDate, toDate) => {
            console.log(fromDate, toDate, 'date');
            setDate({
              startDate: fromDate,
              endDate: toDate,
            });
          }}
          isCurrentFY={currentFiscalYear === financialYear}
          date={date}
        />
      )}
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  header: {
    height: '7.75%',
    flexDirection: 'row',
    zIndex: 9999,
    width: '98.5%',
    marginTop: 10,
    marginLeft: 10,
    borderRadius:'4px',
  },
  title: {
    fontSize: '16rem',
    lineHeight: '21rem',
    width: '100%',
    alignSelf: 'left',
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  summaryCard: {
    maxHeight: '14.25%',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'relative',
  },
  dateContainer: {
    height: '28%',
    minHeight: 33,
    width: '20%',
    display: 'flex',
    alignItems: 'flex-end',
    position: 'absolute',
    right: 20,
    bottom: 20,
  },
  chartContainer: {
    display: 'flex',
    paddingLeft: 20,
    paddingBottom: 20,
    paddingRight: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    height: '50%',
  },
  container: {
    display: 'flex',
    backgroundColor: DashboardColors.zonoPrimaryDark,
    alignItems: 'center',
    width: '49.5%',
    height: '100%',
    borderRadius: 6,
    padding: 20,
  },
  chartViewInvoices: {
    display: 'flex',
    alignItems: 'flex-end',
    width: '95%',
    height: '90%',
    marginTop: 20,
  },
  chartViewPayments: {
    display: 'flex',
    alignItems: 'flex-end',
    width: '95%',
    height: '90%',
    marginTop: 20,
  },
  chartViewAging: {
    display: 'flex',
    alignItems: 'flex-end',
    width: '70%',
    height: '90%',
    marginTop: 20,
  },
  chartViewMode: {
    display: 'flex',
    width: '90%',
    height: '95%',
  },
  graphsContainer: {
    display: 'flex',
    width: '100%',
    height: '74%',
  },
  refreshTimeContainer: {
    width: '100%',
    height: '4%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingBottom: 10,
    paddingRight: 20,
  },
  refreshTimeText: {
    color: DashboardColors.zonoWhite,
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: 'Fira Sans',
    marginLeft: 5,
  },
});

const mapStateToProps = (props) => {
  // const user = userOperations.getUser();
  // const workspaceId = user?.workspaceId ?? '';
  // return {
  //   workspaceId: workspaceId,
  // };
};

const mapDispatchToProps = {
  // getPaymentsChartData: paymentsOperations.getPaymentsChartData,
  // getPaymentModeChartData: paymentsOperations.getPaymentModeChartData,
  // getInvoicesChartData: paymentInvoiceOperations.getInvoicesChartData,
  // getInvoiceAgingChartData: paymentInvoiceOperations.getInvoiceAgingChartData,
  // getPaymentAggregationResults:
  //   paymentInvoiceOperations.getPaymentInvoiceAggregationResults,
  // getWorkspaceFY: workspacesOperations.getWorkspaceFY,
  // getLastRefreshToken: paymentInvoiceOperations.getLastRefreshToken,
};
export default connect(mapStateToProps, mapDispatchToProps)(DashboardHome);
