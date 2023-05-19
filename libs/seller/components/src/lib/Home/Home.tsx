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
import { HomeInvoiceAging } from './InvoiceAging';
import { Orders } from './OrdersClaims/Orders';
import { Claims } from './OrdersClaims/Claims';
import moment from 'moment-timezone';
import useHomePage from './DateFilter/custom-hooks/getHomeScreen';
import DateRangePickerModal from './DateFilter/DateRangePickerModal';
import _ from 'lodash';
import Header from './HomeHeader';
import {
  getSelectedPrincipalAccount,
  updateSelectedPrincipal,
  getHomePageLastRefreshedDateTime,
  updateHomePageLastRefreshedDateTime,
  updateDateFilter,
  SelectedDateFilterType,
  getUserPreferencesState,
  dispatch,
  getLinkedWorkspaces,
  useAppSelector,
  getWorkspace,
  useLazyGetWorkspaceQuery,
  useLazyGetTeamInviteQuery,
  getEvents,
  useLazyGetLatestOrderQuery,
  useLazyGetActiveOrderQuery,
  TeamInvite,
  useLazyGetPrincipalInviteQuery,
  PrincipalInvite,
} from '@zonofi/seller-rtk-store';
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
import DistributorDashboard from './DistributorDashboard/DistributorDashboard';
import ReactPlayer from 'react-player';
import { Colors } from './colors';

const Home = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme, toggleTheme } = currentTheme;
  const [fetchWorkspace] = useLazyGetWorkspaceQuery();
  const [fetchTeamInvites, teamInvitesResponse] = useLazyGetTeamInviteQuery();
  const [fetchPrincipalInvites, fetchPrincipalInvitesResponse] = useLazyGetPrincipalInviteQuery();

  const events = useAppSelector(getEvents);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const selectedLinkedWorkSpace = useAppSelector(getSelectedPrincipalAccount);
  const workspace = useAppSelector(getWorkspace);
  const [fetch, response] = useLazyGetLatestOrderQuery();
  const [fetchActiveOrder] = useLazyGetActiveOrderQuery();
  const [pendingInvites, setPendingInvites] = useState<TeamInvite[] | PrincipalInvite[]>([]);

  function isPrincipalInvite(
    value: TeamInvite | PrincipalInvite
  ): value is PrincipalInvite {
    return (value as PrincipalInvite).status !== undefined;
  }

  const loadOrders = () => {
    const payload = {
      sellerWorkspaceId: selectedLinkedWorkSpace?.principalWorkspaceId,
      customerId: selectedLinkedWorkSpace?.inviteId,
      requestedTotalItems: 1,
    };
    fetch(payload);
  };
  useEffect(() => {
    if (teamInvitesResponse?.isSuccess && teamInvitesResponse?.data) {
      const teamInvite = teamInvitesResponse?.data?.filter((i) =>
        ['P', 'N', 'pending'].includes(i.inviteStatus)
      );
      setPendingInvites(teamInvite);
    }
  }, [teamInvitesResponse])



  useEffect(() => {
    if (fetchPrincipalInvitesResponse?.isSuccess && fetchPrincipalInvitesResponse?.data) {
      const teamInvite = fetchPrincipalInvitesResponse?.data?.filter((i) =>
        ['P', 'N', 'pending'].includes(i.status)
      );
      setPendingInvites(teamInvite);
    }
  }, [fetchPrincipalInvitesResponse])

  const workspaceObject = {};
  linkedWorkSpaces?.map((el) => {
    workspaceObject[el?.id] = el.spaceName;
    workspaceObject[el?.principalWorkspaceId] = el.spaceName;
    workspaceObject[el?.clientWorkspaceId] = el.spaceName;
  });

  React.useEffect(() => {
    fetchWorkspace();
    fetchTeamInvites();
    if (selectedLinkedWorkSpace?.principalWorkspaceId) {
      loadOrders();
    }
    fetchPrincipalInvites()
  }, []);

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
          referenceNumber: 0,
        })
      );
    }
  }, [workspace?.id]);
  useEffect(() => {
    if (selectedLinkedWorkSpace?.principalWorkspaceId) {
      loadOrders();
    }
  }, [selectedLinkedWorkSpace?.principalWorkspaceId, workspace]);

  const [height, setHeight] = useState(0);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedInviteId, setSelectedInviteId] = useState('');
  const [selectedInviteType, setSelectedInviteType] = useState<'PrincipalInvite' | 'TeamInvite'>('PrincipalInvite');

  useEffect(() => {
    const height = window.innerHeight;
    setHeight(height);
  }, [window.innerHeight]);

  const [openDatePickerModal, setOpenDatePickerModal] = useState(false);
  const userPreferencesData = useAppSelector(getUserPreferencesState);

  const date = userPreferencesData?.selectedDateFilters
    ? userPreferencesData?.selectedDateFilters[SelectedDateFilterType.HOME]
    : {
      endDate: moment().format('DD/MM/YYYY'),
      startDate: moment().format('DD/MM/YYYY'),
      type: 'Today',
    };

  const updateHomeFilterInfo = (startDate, endDate, selectedId) => {
    dispatch(
      updateDateFilter({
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
  useEffect(() => {
    if (!_.isEmpty(linkedWorkSpaces) && !selectedLinkedWorkSpace.id) {
      fetchActiveOrder({
        sellerWorkspaceId: selectedLinkedWorkSpace?.principalWorkspaceId,
        customerInviteId: linkedWorkSpaces[0].inviteId,
      });
    }
  }, [selectedLinkedWorkSpace, workspace]);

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
        {/* <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            width: '100%',
            height: !_.isEmpty(linkedWorkSpaces) ? '93%' : '100%',
            position: 'relative',
          }}
        > */}
        <View style={styles.scrollContainer}>
          {/* <OnHoverScrollContainer
            className={undefined}
            style={{ rightPosition: '5px', height: '100%' }}
          > */}
          <ScrollView
            style={[
              styles.flexColumn,
              {
                backgroundColor: theme.feed.background,
                width: wp(60),
              },
            ]}
            contentContainerStyle={{
              width: '100%',
              alignItems: 'center',
            }}
            showsVerticalScrollIndicator={false}
          >
            <View style={[styles.flexColumn, { width: wp(58.5) }]}>
              <View style={{ width: '100%' }}>
                {!_.isEmpty(pendingInvites) &&
                  pendingInvites?.map((x) => {
                    return (
                      <PendingInvite
                        principalName={x?.senderWorkspace?.spaceName}
                        setModalVisible={(visible) => {
                          setSelectedInviteId(x.id);
                          setModalVisible(visible);
                          setModalVisible(visible);
                          setSelectedInviteType(isPrincipalInvite(x) ? 'PrincipalInvite' : 'TeamInvite')

                        }}

                      />
                    );
                  })}
              </View>
              {!response?.data && !_.isUndefined(response?.data) ? (
                !_.isEmpty(linkedWorkSpaces) && (
                  <>
                    <View style={styles.ledger}>
                      <LedgerSummaryCard
                        linkedWorkspaceID={selectedLinkedWorkSpace?.id}
                        workSpaceId={workspace?.id}
                      />
                    </View>
                    <DistributorDashboard />{' '}
                  </>
                )
              ) : (
                <>
                  {selectedLinkedWorkSpace?.principalWorkspaceId &&
                    !_.isEmpty(linkedWorkSpaces) && (
                      <>
                        <View style={styles.ledger}>
                          <LedgerSummaryCard
                            linkedWorkspaceID={selectedLinkedWorkSpace?.id}
                            workSpaceId={workspace?.id}
                          />
                        </View>
                        <View style={styles.OrdersClaims}>
                          <Orders
                            latestOrderResponse={response}
                            workspaceId={workspace.id}
                            selectedPrincipal={selectedLinkedWorkSpace}
                          />
                          <Claims
                            selectedPrincipal={selectedLinkedWorkSpace}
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
                              {
                                color: theme.text.primary,
                                fontFamily:
                                  theme.fontConfig.semiBold.fontFamily,
                              },
                            ]}
                          >
                            Dashboard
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
                          selectedDay={getDateRangeString()}
                        />
                      </View>
                      <View
                        style={[
                          styles.highLight,
                          { backgroundColor: theme.highlight.primary },
                        ]}
                      >
                        <View style={styles.graphViewOne}>
                          <InvoicesGraph
                            workspaceID={workspace?.id}
                            date={date}
                          />
                          <PaymentsGraph
                            workspaceID={workspace?.id}
                            date={date}
                          />
                        </View>
                        <View style={styles.graphViewTwo}>
                          <HomeInvoiceAging
                            workspaceID={workspace?.id}
                            date={date}
                          />
                          <PaymentsModeGraph
                            workspaceID={workspace?.id}
                            date={date}
                          />
                        </View>
                      </View>
                    </>
                  )}
                </>
              )}
            </View>
            {/* </OnHoverScrollContainer> */}
          </ScrollView>
          <View style={styles.timeline}>
            {!response?.data && !_.isUndefined(response?.data) && (
              <View
                style={[
                  styles.videoContainer,
                  { backgroundColor: theme.principalCard.background },
                ]}
              >
                <View style={styles.video}>
                  <ReactPlayer
                    url="https://www.youtube.com/watch?v=vFf99cUZT_U"
                    height="193px"
                    width="346px"
                    style={{ paddingTop: '5%' }}
                  />
                </View>
                <Text
                  style={{
                    paddingLeft: '5%',
                    paddingTop: '5%',
                    fontSize: 14,
                    fontFamily: 'Fira Sans, SemiBold',
                    color: theme.text.primary,
                    fontWeight: 'bold',
                  }}
                >
                  Introduction Video
                </Text>
              </View>
            )}
            <TimeLine
              workSpaceId={workspace?.id}
              events={events}
              lastRefreshedDateTime={lastRefreshedDateTime}
              selectedPrincipal={selectedLinkedWorkSpace?.spaceName}
              workspaceObject={workspaceObject}
              height={'86.5vh'}
            />
          </View>
        </View>
        {/* </div> */}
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
          inviteId={selectedInviteId}
          type={selectedInviteType}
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
    // width: '60%',
    // marginLeft: '1.5%',
    paddingHorizontal: 10,
    borderRadius: 10,
    // width: wp(60),
  },
  text: {
    fontSize: 14,
    // fontFamily: 'Fira Sans, SemiBold',
    // color: '#FFFFFF',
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
    height: hp(35),
    width: '100%',
    marginTop: '4.5%',
    minHeight: '230rem',
  },
  download: {
    display: 'flex',
    height: '30%',
    width: '100%',
    marginTop: '1.5%',
  },
  timeline: {
    // display: 'flex',
    width: '36%',
    // height: '100%',
    // marginHorizontal: '1%',
    // position: 'absolute',
    // right: '0.5%',
    // zIndex: 9999,
    paddingLeft: wp(0.3),
    height: hp(88),
  },
  highLight: {
    height: hp(100),
    // backgroundColor: '#292933',
    width: '100%',
    marginBottom: '1%',
  },
  DateSelector: {
    flexDirection: 'row',
    zIndex: 9999,
  },
  zonoMoneyText: {
    // fontFamily: 'Fira Sans, SemiBold',
    fontSize: 14,
    lineHeight: 30,
    // color: '#FFFFFF',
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
  scrollContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    marginLeft: 10,
  },
  videoContainer: {
    display: 'flex',
    height: '34%',
    width: '100%',
    backgroundColor: Colors.darkGunMetal,
    marginTop: '2%',
    marginLeft: '1%',
    borderRadius: 10,
  },
  video: {
    alignItems: 'center',
  },
});

export default Home;
