import React, { useState, useEffect, useContext } from 'react';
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
import { connect } from 'react-redux';
import { HomeInvoiceAging } from './InvoiceAging';
import { Orders } from './OrdersClaims/Orders';
import { Claims } from './OrdersClaims/Claims';
import moment from 'moment-timezone';
import useHomePage from './DateFilter/custom-hooks/getHomeScreen';
import DateRangePickerModal from './DateFilter/DateRangePickerModal/index';
import _ from 'lodash';
import Header from './HomeHeader';
import {
  userOperations,
  workspacesOperations,
  linkedWorkspacesOperations,
  ledgerOperations,
  paymentsOperations,
  paymentInvoiceOperations,
  claimsOperations,
  linkedWorkspacesModel,
  ordersOperations,
  eventsOperations,
  getHomePageLastRefreshedDateTime,
  getUserPreferencesState,
  updateFilterInfo,
  updateHomePageLastRefreshedDateTime,
  useAppSelector,
  SelectedDateFilterType,
  dispatch,
  dayBookOperations,
  invitesOperations,
  getSelectedPrincipal,
  updateSelectedPrincipal,
} from '@zonofi/seller-store';
import InviteModal from './InviteModal';
import PendingInvite from './PendingInvite';
import { getFiscalDates } from './helpers';
import OnHoverScrollContainer from '../CustomScrollDiv';
import { ThemeContext } from '@zonofi/shared';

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
    HomeInvoiceAgingData,
    paymentData,
    events,
    teamInvites,
    getReceivedTeamInvites,
    workspaceObject,
  } = props;

  const selectedLinkedWorkSpace = useAppSelector(getSelectedPrincipal);

  const currentTheme = useContext(ThemeContext).theme;

  // const [currentFY, setCurrentFY] = useState({});

  React.useEffect(() => {
    if (!_.isEmpty(linkedWorkSpaces) && !selectedLinkedWorkSpace.id) {
      dispatch(
        updateSelectedPrincipal({
          customerName: linkedWorkSpaces[0].spaceName,
          id: linkedWorkSpaces[0].id,
          inviteId: linkedWorkSpaces[0].inviteId,
          principalWorkspaceId: linkedWorkSpaces[0].principalWorkspaceId,
          spaceName: linkedWorkSpaces[0].spaceName,
          workspaceId: linkedWorkSpaces[0].clientWorkspaceId,
        })
      );
    }
  }, [workspace?.id]);
  const [height, setHeight] = useState(0);
  const pendingTeamInvites = teamInvites?.filter((invite) => {
    return invite.inviteStatus === 'P';
  });
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedInviteId, setSelectedInviteId] = useState('');

  useEffect(() => {
    let height = window.innerHeight;
    setHeight(height);
  }, [window.innerHeight]);
  const [openDatePickerModal, setOpenDatePickerModal] = useState(false);
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  useEffect(() => {
    console.log(userPreferencesData, 'userPreferencesData');
  }, [userPreferencesData]);

  const date = userPreferencesData?.selectedDateFilters
    ? userPreferencesData?.selectedDateFilters[SelectedDateFilterType.HOME]
    : {
        endDate: moment().format('DD/MM/YYYY'),
        startDate: moment().format('DD/MM/YYYY'),
        type: 'Today',
      };
  const updateHomeFilterInfo = (startDate, endDate, selectedId) => {
    dispatch(
      updateFilterInfo({
        segment: SelectedDateFilterType.HOME,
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
        <DropdownHeader
          linkedWorkSpaces={linkedWorkSpaces}
          selectedLinkedWorkSpace={selectedLinkedWorkSpace}
          disableDropDown={_.isEmpty(linkedWorkSpaces)}
          customerName={workspace?.spaceName}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            width: '100%',
            height: !_.isEmpty(linkedWorkSpaces) ? '93%' : '100%',
            position: 'relative',
          }}
        >
          <OnHoverScrollContainer
            className={undefined}
            style={{ rightPosition: '5px', height: '100%' }}
          >
            <View style={styles.flexColumn}>
              <View style={{ width: '100%' }}>
                {!_.isEmpty(pendingTeamInvites) &&
                  pendingTeamInvites?.map((x) => {
                    return (
                      <PendingInvite
                        principalName={x?.senderWorkspace?.spaceName}
                        setModalVisible={(visible) => {
                          setSelectedInviteId(x.id);
                          setModalVisible(visible);
                        }}
                      />
                    );
                  })}
              </View>
              {selectedLinkedWorkSpace?.principalWorkspaceId &&
                !_.isEmpty(linkedWorkSpaces) && (
                  <>
                    <View style={styles.textView}>
                      <Text style={styles.text}>Principal Ledger</Text>
                    </View>
                    <View style={styles.ledger}>
                      <LedgerSummaryCard
                        linkedWorkspaceID={selectedLinkedWorkSpace?.id}
                        ledgerBalance={ledgerBalance}
                        workSpaceId={workspace?.id}
                      />
                    </View>
                    <View style={styles.OrdersClaims}>
                      <Orders
                        selectedPrincipal={selectedLinkedWorkSpace}
                        // sellerWorkspaceId={
                        //   selectedLinkedWorkSpace?.principalWorkspaceId ?? ''
                        // }
                        customerId={selectedLinkedWorkSpace?.inviteId}
                        getOrders={getOrders}
                        workspaceId={workspace?.id}
                      />
                      <Claims
                        // principalWorkspaceID={
                        //   selectedLinkedWorkSpace?.principalWorkspaceId
                        // }
                        // inviteId={selectedLinkedWorkSpace?.inviteId ?? ''}
                        selectedPrincipal={selectedLinkedWorkSpace}
                        claimsData={claimsData}
                        workspaceId={workspace?.id}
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
                        zono.money Dashboard
                      </Text>
                    </View>
                    <Header
                      getDateSelectedId={(dateSelectedId) => {
                        getSelectedDate(
                          dateSelectedId,
                          setOpenDatePickerModal,
                          updateHomeFilterInfo,
                          openDatePickerModal,
                          getFiscalDates
                        );
                      }}
                      selectedId={date?.type}
                      // selectedId={''}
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
                    <HomeInvoiceAging
                      workspaceID={workspace?.id}
                      invoiceAgingData={HomeInvoiceAgingData}
                    />
                    <PaymentsModeGraph
                      workspaceID={workspace?.id}
                      paymentModeData={paymentModeData}
                    />
                  </View>
                </>
              )}
            </View>
          </OnHoverScrollContainer>

          <View style={styles.timeline}>
            <TimeLine
              getEvents={getEvents}
              workSpaceId={workspace?.id}
              events={events}
              lastRefreshedDateTime={lastRefreshedDateTime}
              selectedPrincipal={selectedLinkedWorkSpace?.spaceName}
              workspaceObject={workspaceObject}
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
      {modalVisible && (
        <InviteModal
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
          getReceivedTeamInvites={getReceivedTeamInvites}
          inviteId={selectedInviteId}
        />
      )}
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  container: {
    display: 'flex',
    width: '100%',
    height:
      window.innerHeight <= 700
        ? '96.5%'
        : window.innerHeight <= 900
        ? '98%'
        : '99.5%',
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
    position: 'absolute',
    right: '0.5%',
    zIndex: 9999,
  },
  highLight: {
    height: 2,
    backgroundColor: '#292933',
    width: '100%',
    marginBottom: '1%',
  },
  DateSelector: {
    flexDirection: 'row',
    zIndex: 9999,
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
  HomeInvoiceAgingData: paymentInvoiceOperations.getInvoiceAgingChartData,
  paymentData: paymentsOperations.getPaymentsChartData,
  getReceivedTeamInvites: invitesOperations.getRecievedTeamInvites,
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  //@ts-ignore
  const workspace = workspacesOperations.getWorkspaceById(user?.workspaceId);
  let linkedWorkSpaces = linkedWorkspacesOperations
    //@ts-ignore
    ?.getAllLinkedWorkspaces()
    //@ts-ignore
    ?.filter((item) => {
      if (item?.clientWorkspaceId === workspace?.id) {
        return item;
      }
    });
  const workspaceId = user?.workspaceId ?? '';
  const events = eventsOperations.getAllEventsInWorkspace({ workspaceId });
  const pendingTeamInvites = invitesOperations.getPendingTeamInvites();
  let workspaceObject = {};
  linkedWorkSpaces.map((el) => {
    workspaceObject[el?.id] = el.spaceName;
    workspaceObject[el?.principalWorkspaceId] = el.spaceName;
    workspaceObject[el?.clientWorkspaceId] = el.spaceName;
  });
  return {
    workspace: workspace,
    linkedWorkSpaces: linkedWorkSpaces,
    events: events,
    teamInvites: pendingTeamInvites,
    workspaceObject: workspaceObject,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Home);
