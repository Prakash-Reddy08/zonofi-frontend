import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { TimeLine } from './TimeLine/TimeLine';
import DropdownHeader from './DropdownHeader';
import LedgerSummaryCard from './LedgerSummaryCard';
import ZonoMoneyDownLoad from './ZonoMoneyDownLoad';
import InvoicesGraph from './InvoicesGraph';
import PaymentsGraph from './PaymentsGraph';
import PaymentsModeGraph from './PaymentsModeGraph';
import { userOperations } from '../../State/Ducks/User';
import { connect } from 'react-redux';
import { workspacesOperations } from '../../State/Ducks/Workspaces';
import { InvoiceAging } from './InvoiceAging';
import { linkedWorkspacesOperations } from '../../State/Ducks/LinkedWorkspaces';
import { ledgerOperations } from '../../State/Ducks/Ledger';
import { paymentsOperations } from '../../State/Ducks/Payments';
import { paymentInvoiceOperations } from '../../State/Ducks/Invoices';
import { Orders } from './OrdersClaims/Orders';
import { Claims } from './OrdersClaims/Claims';
import { claimsOperations } from '../../State/Ducks/Claims';
import { linkedWorkspacesModel } from '../../State/Ducks/LinkedWorkspaces/model';
import moment from 'moment-timezone';
import useHomePage from './DateFilter/custom-hooks/getHomeScreen';
import DateRangePickerModal from './DateFilter/DateRangePickerModal/index';
import _ from 'lodash';
import Header from './HomeHeader';
import { ordersOperations } from '../../State/Ducks/Orders';
import { eventsOperations } from '../../State/Ducks/Events';
import {
  getHomePageLastRefreshedDateTime,
  getUserPreferencesState,
  updateFilterInfo,
  updateHomePageLastRefreshedDateTime,
} from '../../State/Ducks/UserPreferences/Operations';
import { useAppSelector } from '../../Hooks/useReduxHook';
import { UserPreferenceEnum } from '../../State/Ducks/UserPreferences/userPreferencesModel';
import { dispatch } from '../../App';
import { dayBookOperations } from '../../State/Ducks/DayBook';

const Home = (props) => {
  const {
    workspace,
    linkedWorkSpaces,
    ledgerBalance,
    paymentModeData,
    InvoiceData,
    claimsData,
    getOrders,
    getEvents,
    InvoiceAgingData,
    paymentData,
    events,
  } = props;

  const data = [
    {
      name: 'Week 1',
      uv: 4000,
      pv: 2400,
      amt: 2400,
    },
    {
      name: 'Week 2',
      uv: 3000,
      pv: 1398,
      amt: 2210,
    },
    {
      name: 'Week 3',
      uv: 2000,
      pv: 9800,
      amt: 2290,
    },
    {
      name: 'Week 4',
      uv: 2780,
      pv: 3908,
      amt: 2000,
    },
    {
      name: 'Week 5',
      uv: 1890,
      pv: 4800,
      amt: 2181,
    },
    {
      name: 'Week 6',
      uv: 2390,
      pv: 3800,
      amt: 2500,
    },
    {
      name: 'Week 7',
      uv: 3490,
      pv: 4300,
      amt: 2100,
    },
  ];

  const [selectedLinkedWorkSpace, setSelectedLinkedWorkSpace] =
    useState<linkedWorkspacesModel>(linkedWorkSpaces[0]);
  const [currentFY, setCurrentFY] = useState({});

  React.useEffect(() => {
    if (linkedWorkSpaces) {
      setSelectedLinkedWorkSpace(linkedWorkSpaces[0]);
    }
  }, [workspace]);

  const [openDatePickerModal, setOpenDatePickerModal] = useState(false);
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date = userPreferencesData?.data[UserPreferenceEnum.HOME];
  const updateHomeFilterInfo = (startDate, endDate, selectedId) => {
    dispatch(
      updateFilterInfo({
        id: UserPreferenceEnum.HOME,
        startDate: startDate,
        endDate: endDate,
        type: selectedId,
      })
    );
  };
  const { getSelectedDate } = useHomePage(date);
  const getDateRangeString = () => {
    if (!_.isUndefined(date)) {
      return `${date.startDate} - ${date.endDate}`;
    } else {
      return '';
    }
  };
  const lastRefreshedDateTime = useAppSelector(
    getHomePageLastRefreshedDateTime
  );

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
    setCurrentFY({
      startYear: thisFiscalStart,
      endYear: thisFiscalEnd,
    });
    dispatch(updateHomePageLastRefreshedDateTime(moment().valueOf()));
  }, []);

  return (
    <LinearGradient
      colors={['#21222B', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={styles.linearGradientStyle}
    >
      <View style={styles.container}>
        {!_.isEmpty(linkedWorkSpaces) ? (
          <DropdownHeader
            linkedWorkSpaces={linkedWorkSpaces}
            setSelectedLinkedWorkSpace={setSelectedLinkedWorkSpace}
            selectedLinkedWorkSpace={selectedLinkedWorkSpace}
          />
        ) : null}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            width: '100%',
            height: '90%',
            zIndex: 0,
            overflowY: 'scroll',
          }}
        >
          <View style={styles.flexColumn}>
            {selectedLinkedWorkSpace?.principalWorkspaceId && (
              <>
                <View style={styles.textView}>
                  <Text style={styles.text}>Principal Ledger</Text>
                </View>
                <View style={styles.ledger}>
                  <LedgerSummaryCard
                    linkedWorkspaceID={
                      selectedLinkedWorkSpace?.principalWorkspaceId
                    }
                    ledgerBalance={ledgerBalance}
                    workSpaceId={workspace?.id}
                  />
                </View>
                <View style={styles.OrdersClaims}>
                  <Orders
                    sellerWorkspaceId={
                      selectedLinkedWorkSpace?.principalWorkspaceId ?? ''
                    }
                    customerId={selectedLinkedWorkSpace?.inviteId}
                    getOrders={getOrders}
                  />
                  <Claims
                    principalWorkspaceID={
                      selectedLinkedWorkSpace?.principalWorkspaceId
                    }
                    inviteId={selectedLinkedWorkSpace?.inviteId ?? ''}
                    claimsData={claimsData}
                  />
                </View>
              </>
            )}
            {!workspace?.isInZonoMoney && (
              <View style={styles.download}>
                <ZonoMoneyDownLoad />
              </View>
            )}
            {workspace?.isInZonoMoney && (
              <>
                <View style={styles.DateSelector}>
                  <View style={styles.zonoView}>
                    <Text style={styles.zonoMoneyText}>
                      Zono.money Dashboard
                    </Text>
                  </View>
                  <Header
                    getDateSelectedId={(dateSelectedId) => {
                      getSelectedDate(
                        dateSelectedId,
                        setOpenDatePickerModal,
                        updateHomeFilterInfo,
                        openDatePickerModal,
                        currentFY
                      );
                    }}
                    selectedId={date?.type}
                    selectedDay={getDateRangeString()}
                  />
                </View>
                <View style={styles.highLight} />
                <View style={styles.graphViewOne}>
                  <InvoicesGraph
                    workspaceID={workspace?.id}
                    InvoiceData={InvoiceData}
                  />
                  <PaymentsGraph
                    paymentData={paymentData}
                    workspaceID={workspace?.id}
                  />
                </View>
                <View style={styles.graphViewTwo}>
                  <InvoiceAging
                    workspaceID={workspace?.id}
                    invoiceAgingData={InvoiceAgingData}
                  />
                  <PaymentsModeGraph
                    workspaceID={workspace?.id}
                    paymentModeData={paymentModeData}
                  />
                </View>
              </>
            )}
          </View>
          <View style={styles.timeline}>
            <TimeLine
              getEvents={getEvents}
              workSpaceId={workspace?.id}
              events={events}
              lastRefreshedDateTime={lastRefreshedDateTime}
            />
          </View>
        </div>
        {openDatePickerModal && (
          <DateRangePickerModal
            openDialog={openDatePickerModal}
            closeDialog={() => setOpenDatePickerModal(false)}
            getRangeDates={(fromDate, toDate) => {
              updateHomeFilterInfo(fromDate, toDate, 'Date Range');
            }}
          />
        )}
      </View>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  container: {
    display: 'flex',
    width: '100%',
    height: '100%',
  },
  flexRow: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    height: '60%',
    zIndex: 0,
  },
  flexColumn: {
    flexDirection: 'column',
    display: 'flex',
    height: '100%',
    width: '60%',
    marginLeft: '1.5%',
  },
  textView: {
    display: 'flex',
    marginTop: '2%',
  },
  text: {
    fontSize: 14,
    fontFamily: 'Fira Sans, SemiBold',
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  ledger: {
    display: 'flex',
    marginVertical: '1.2%',
    width: '100%',
    height: '9%',
    minHeight: '80rem',
  },
  divStyle: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    height: '90%',
    zIndex: 0,
    overflowY: 'scroll',
  },
  OrdersClaims: {
    display: 'flex',
    flexDirection: 'row',
    height: '35%',
    width: '100%',
    marginTop: '1%',
    minHeight: '230rem',
  },
  download: {
    display: 'flex',
    height: '30%',
    width: '100%',
    marginTop: '1.5%',
  },
  timeline: {
    display: 'flex',
    width: '36%',
    height: '100%',
    marginHorizontal: '1%',
  },
  highLight: {
    height: 2,
    backgroundColor: '#292933',
    width: '100%',
    marginBottom: '1%',
  },
  DateSelector: {
    flexDirection: 'row',
  },
  zonoMoneyText: {
    fontFamily: 'Fira Sans, SemiBold',
    fontSize: 14,
    lineHeight: 30,
    color: '#FFFFFF',
  },
  zonoView: {
    marginTop: '3.5%',
    marginBottom: '0.5%',
  },
  graphViewOne: {
    display: 'flex',
    flexDirection: 'row',
    height: '35%',
    width: '100%',
    minHeight: '230rem',
  },
  graphViewTwo: {
    display: 'flex',
    flexDirection: 'row',
    height: '35%',
    width: '100%',
    marginTop: '1%',
    minHeight: '230rem',
  },
  linearGradientStyle: {
    width: '100%',
    overflow: 'hidden',
    height: '100%',
  },
});

const mapDispatchToProps = {
  ledgerBalance: ledgerOperations.getLedgerBalance,
  paymentModeData: paymentsOperations.getPaymentModeChartData,
  InvoiceData: paymentInvoiceOperations.getInvoicesChartData,
  claimsData: claimsOperations.getClaims,
  getOrders: ordersOperations.ordersData,
  getEvents: eventsOperations.getEventsFromServer,
  InvoiceAgingData: dayBookOperations.getDueByCustomerSegemnts,
  paymentData: paymentsOperations.getPaymentsChartData,
};

const mapStateToProps = () => {
  const user = userOperations.getUser();

  const workspace = workspacesOperations.getWorkspaceById(user?.workspaceId);
  //@ts-ignore
  let linkedWorkSpaces = linkedWorkspacesOperations
    ?.getAllLinkedWorkspaces()
    ?.filter((item) => {
      if (item?.clientWorkspaceId === workspace?.id) {
        return item;
      }
    });
  const workspaceId = user?.workspaceId ?? '';
  //@ts-ignore
  const events = eventsOperations.getAllEventsInWorkspace({ workspaceId });
  return {
    workspace: workspace,
    linkedWorkSpaces: linkedWorkSpaces,
    events: events,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Home);
