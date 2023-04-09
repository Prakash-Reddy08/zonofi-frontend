import React, { useState, useEffect, useContext } from 'react';
import { View, Text, ScrollView } from 'react-native';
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
import { Button } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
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

  const currentTheme = useContext(ThemeContext);

  const { theme, toggleTheme } = currentTheme;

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
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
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
        <View style={styles.linearGradient}>
          <Button
            uppercase={false}
            style={[{ backgroundColor: 'grey' }]}
            onPress={() => toggleTheme()}
          >
            <Text style={[{ color: 'white', letterSpacing: 0 }]}>
              Swap Theme
            </Text>
          </Button>
        </View>

        <View style={styles.scrollContainer}>
          <ScrollView
            style={[
              styles.flexColumn,
              {
                backgroundColor: theme.background.secondary,
                width: wp(60),
              },
            ]}
            contentContainerStyle={{ width: '100%' }}
            showsVerticalScrollIndicator={false}
          >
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
            {selectedLinkedWorkSpace?.principalWorkspaceId &&
              !_.isEmpty(linkedWorkSpaces) && (
                <>
                  <View style={styles.textView}>
                    <Text
                      style={[
                        styles.text,
                        {
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.bold.fontFamily,
                        },
                      ]}
                    >
                      Principal Ledger
                    </Text>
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
                    <Text
                      style={[
                        styles.zonoMoneyText,
                        { color: theme.text.primary },
                      ]}
                    >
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
          </ScrollView>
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
        </View>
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
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  textView: {
    display: 'flex',
    marginTop: '2%',
  },
  text: {
    fontSize: 14,
  },
  ledger: {
    display: 'flex',
    width: '100%',
    height: '9%',
    flexDirection: 'row',
    minHeight: '200rem',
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
    height: hp(35),
    width: '100%',
    marginTop: '1%',
  },
  download: {
    display: 'flex',
    height: '30%',
    width: '100%',
    marginTop: '1.5%',
  },
  timeline: { paddingLeft: wp(0.3), width: '36%', height: hp(87.5) },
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
  },
  zonoView: {
    marginTop: '3.5%',
    marginBottom: '0.5%',
  },
  graphViewOne: {
    display: 'flex',
    flexDirection: 'row',
    height: hp(35),
    width: '100%',
  },
  graphViewTwo: {
    display: 'flex',
    flexDirection: 'row',
    height: hp(35),
    width: '100%',
    marginTop: '1%',
  },
  linearGradientStyle: {
    width: '100%',
    overflow: 'hidden',
    height: '100%',
  },
  scrollContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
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
