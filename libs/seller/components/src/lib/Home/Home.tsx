import React, { useState, useEffect, useContext, useRef } from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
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
  TeamInvite,
  useLazyGetPrincipalInviteQuery,
  PrincipalInvite,
  updatePrincipalWorkspaceDetails,
  getUserData,
  getSelectedPrincipal,
  getPrincipalWorkspaceDetails,
  useLazyGetLatestOrdersDetailsQuery,
  useLazyGetUserPermissionsQuery,
} from '@zonofi/seller-rtk-store';
import InviteModal from './InviteModal';
import PendingInvite from './PendingInvite';
import { getFiscalDates } from './helpers';
import {
  Environment,
  Strings,
  ThemeContext,
  colors,
  getConfigValue,
} from '@zonofi/shared';
import DistributorDashboard from './DistributorDashboard/DistributorDashboard';
import ReactPlayer from 'react-player';
import Joyride, { Step } from 'react-joyride';
import { Z_PNGS } from '@zonofi/seller-design-system';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import { AppHeader } from '../AppHeader/AppHeader';

const Home = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [fetchWorkspace] = useLazyGetWorkspaceQuery();
  const [getUserPermissions] = useLazyGetUserPermissionsQuery();
  const [fetchTeamInvites, teamInvitesResponse] = useLazyGetTeamInviteQuery();
  const [fetchPrincipalInvites, fetchPrincipalInvitesResponse] =
    useLazyGetPrincipalInviteQuery();
  const connectedPOD = useGetConnectedPOD();

  const events = useAppSelector(getEvents);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const selectedLinkedWorkSpace = useAppSelector(getSelectedPrincipalAccount);
  const workspace = useAppSelector(getWorkspace);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const [fetch, response] = useLazyGetLatestOrderQuery();
  const [fetchLatestOrder, latestOrderResponse] =
    useLazyGetLatestOrdersDetailsQuery();
  const [pendingInvites, setPendingInvites] = useState<
    TeamInvite[] | PrincipalInvite[]
  >([]);
  const isCfa = useAppSelector(getUserData).inviteUserType === 'CFA';

  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const [activeStep, setActiveStep] = useState(0);

  const handleJoyrideCallback = (data) => {
    const { status, index } = data;

    if (status === 'finished' || status === 'skipped') {
      // Tour is finished or skipped, reset active step
      setActiveStep(0);
    } else {
      // Update the active step
      setActiveStep(index);
    }
  };

  const renderTooltipContent = (title: string, description: string) => {
    return (
      <View style={{ flexDirection: 'column' }}>
        <Text
          style={{
            fontFamily: theme.fontConfig.medium.fontFamily,
            fontSize: 18,
            paddingBottom: 15,
            textAlign: 'left',
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            fontFamily: theme.fontConfig.regular.fontFamily,
            textAlign: 'left',
          }}
        >
          {description}
        </Text>
      </View>
    );
  };

  const tour1 = useRef(null);
  const tour2 = useRef(null);
  const tour3 = useRef(null);
  const tour4 = useRef(null);
  const tour5 = useRef(null);

  const [tourSteps, setTourSteps] = useState<Step[]>();

  useEffect(() => {
    setTourSteps([
      {
        target: 'body',
        content: (
          <View>
            <Image
              source={{ uri: Z_PNGS.TourIntro }}
              style={{ width: 337, height: 171 }}
            />
            <Text
              style={{
                fontFamily: theme.fontConfig.medium.fontFamily,
                fontSize: 18,
                paddingTop: 15,
                textAlign: 'left',
              }}
            >
              Welcome, {workspace?.spaceName}
            </Text>
            <Text
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                paddingTop: 15,
                textAlign: 'left',
              }}
            >
              {isPharmConnect
                ? Strings.TOUR_INTRO_TITLE
                : Strings.TOUR_INTRO_ZONO_DIGITAL_TITLE}
            </Text>
          </View>
        ),
        locale: {
          skip: <strong aria-label="skip">Skip</strong>,
          next: (
            <Text
              style={{
                fontFamily: theme.fontConfig.medium.fontFamily,
                color: colors.acidGreen.color,
                backgroundColor: '#33A7E8',
              }}
            >
              Let's Go!
            </Text>
          ),
        },
        placement: 'center',
        disableBeacon: true,
      },
      {
        target: tour1.current,
        content: renderTooltipContent(
          'Principal Selection',
          Strings.TOUR_INTRO_STEP_1
        ),
        placement: 'bottom-start',
        locale: {
          back: 'Previous',
        },
      },
      {
        target: tour2.current,
        content: renderTooltipContent('Ledger', Strings.TOUR_INTRO_STEP_2),
        locale: {
          back: 'Previous',
        },
      },
      {
        target: tour3.current,
        content: renderTooltipContent('Feeds', Strings.TOUR_INTRO_STEP_3),
        locale: {
          back: 'Previous',
        },
        floaterProps: {
          placement: 'left-start',
        },
      },
      {
        target: tour4.current,
        content: renderTooltipContent(
          'Product discovery and Place order',
          Strings.TOUR_INTRO_STEP_4
        ),
        locale: {
          back: 'Previous',
        },
      },
      {
        target: tour5.current,
        content: renderTooltipContent(
          'Add products to Cart',
          Strings.TOUR_INTRO_STEP_5
        ),
        locale: {
          last: (
            <Text
              style={{
                fontFamily: theme.fontConfig.medium.fontFamily,
                color: colors.white.color,
              }}
            >
              Done
            </Text>
          ),
          back: 'Previous',
        },
        floaterProps: {
          placement: 'left-start',
        },
      },
    ]);

    // setRunTour(true);
  }, [response?.isLoading]);

  function isPrincipalInvite(
    value: TeamInvite | PrincipalInvite
  ): value is PrincipalInvite {
    return (value as PrincipalInvite).status !== undefined;
  }

  const loadOrders = () => {
    const payload = {
      workspaceId: selectedPrincipal?.principalWorkspaceId,
      sellerWorkspaceId: selectedLinkedWorkSpace?.principalWorkspaceId,
      customerId: selectedLinkedWorkSpace?.inviteId,
      requestedTotalItems: 1,
    };
    connectedPOD.pod === 'pharmConnect'
      ? fetch(payload)
      : fetchLatestOrder(payload);
  };
  useEffect(() => {
    if (teamInvitesResponse?.isSuccess && teamInvitesResponse?.data) {
      const teamInvite = teamInvitesResponse?.data?.filter((i) =>
        ['P', 'N', 'pending'].includes(i.inviteStatus)
      );
      setPendingInvites(teamInvite);
    }
  }, [teamInvitesResponse]);

  useEffect(() => {
    if (
      fetchPrincipalInvitesResponse?.isSuccess &&
      fetchPrincipalInvitesResponse?.data
    ) {
      const teamInvite = fetchPrincipalInvitesResponse?.data?.filter((i) =>
        ['P', 'N', 'pending'].includes(i.status)
      );
      setPendingInvites(teamInvite);
    }
  }, [fetchPrincipalInvitesResponse]);

  const workspaceObject = {};
  linkedWorkSpaces?.map((el) => {
    workspaceObject[el?.id] = el.spaceName;
    workspaceObject[el?.principalWorkspaceId] = el.spaceName;
    workspaceObject[el?.clientWorkspaceId] = el.spaceName;
  });

  React.useEffect(() => {
    fetchWorkspace();
    getUserPermissions();
    fetchTeamInvites();
    if (selectedLinkedWorkSpace?.principalWorkspaceId) {
      loadOrders();
    }
    fetchPrincipalInvites();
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
      dispatch(
        updatePrincipalWorkspaceDetails({
          sellerId: linkedWorkSpaces[0].principalWorkspaceId,
          customerId: linkedWorkSpaces[0].clientWorkspaceId,
          type: '',
          inviteId: linkedWorkSpaces[0].inviteId,
          id: linkedWorkSpaces[0].id,
          isCfa: isCfa,
          spaceName: linkedWorkSpaces[0].spaceName,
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
  const [selectedInviteType, setSelectedInviteType] = useState<
    'PrincipalInvite' | 'TeamInvite'
  >('PrincipalInvite');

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

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={styles.linearGradientStyle}
    >
      {!principalWorkspaceDetails?.isCfa ? (
        <Joyride
          run={false}
          steps={tourSteps}
          continuous
          disableScrolling
          debug
          showProgress
          styles={{
            options: {
              zIndex: 50000,
              primaryColor: '#22415A',
            },
            buttonNext: {
              backgroundColor: theme.secondary,
            },
            spotlight:
              activeStep === 1
                ? {
                    padding: '12px 0 12px 0',
                    marginTop: -12,
                  }
                : {},
          }}
          callback={handleJoyrideCallback}
        />
      ) : null}
      <View style={styles.container}>
        {/* <AppHeader selectedSidebarKey={'sales'} /> */}
        <DropdownHeader
          linkedWorkSpaces={linkedWorkSpaces}
          selectedLinkedWorkSpace={selectedLinkedWorkSpace}
          disableDropDown={_.isEmpty(linkedWorkSpaces)}
          customerName={workspace?.spaceName}
          tourRefPrincipal={tour1}
          tourRefCart={tour5}
        />
        <View style={styles.scrollContainer}>
          <ScrollView
            style={[
              styles.flexColumn,
              {
                backgroundColor: !response?.data?.id
                  ? theme.principalCard.background
                  : theme.feed.background,
                width: '60vw',
                height: '99%',
              },
            ]}
            contentContainerStyle={{
              width: '100%',
              alignItems: 'flex-start',
            }}
            showsVerticalScrollIndicator={false}
          >
            <View
              style={[
                styles.flexColumn,
                {
                  width: '58.5vw',
                },
              ]}
            >
              <View style={{ width: '100%' }}>
                {!_.isEmpty(pendingInvites) &&
                  pendingInvites?.map((x, index) => {
                    return (
                      <React.Fragment key={index}>
                        <PendingInvite
                          principalName={x?.senderWorkspace?.spaceName}
                          setModalVisible={(visible) => {
                            setSelectedInviteId(x.id);
                            setModalVisible(visible);
                            setModalVisible(visible);
                            setSelectedInviteType(
                              isPrincipalInvite(x)
                                ? 'PrincipalInvite'
                                : 'TeamInvite'
                            );
                          }}
                        />
                      </React.Fragment>
                    );
                  })}
              </View>
              <View ref={tour2}>
                <View style={styles.textView}>
                  <Text
                    style={{
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.semiBold.fontFamily,
                    }}
                  >
                    Principal Ledger
                  </Text>
                </View>
                <View style={styles.ledger}>
                  <LedgerSummaryCard
                    linkedWorkspaceID={selectedLinkedWorkSpace?.id}
                    workSpaceId={workspace?.id}
                    isLandingPage={!response?.data?.id}
                  />
                </View>
              </View>

              {!_.isEmpty(linkedWorkSpaces) &&
              !response?.isLoading &&
              !response?.data?.id &&
              !response?.isError &&
              connectedPOD.pod === 'pharmConnect' ? (
                <View>
                  <DistributorDashboard tourRef={tour4} />
                </View>
              ) : (
                <View style={styles.OrdersClaims}>
                  <Orders
                    latestOrderResponse={
                      // connectedPOD.pod === 'pharmConnect'
                      //   ? response
                      //   :
                      latestOrderResponse
                    }
                    workspaceId={workspace.id}
                    selectedPrincipal={selectedLinkedWorkSpace}
                  />
                  <Claims
                    selectedPrincipal={selectedLinkedWorkSpace}
                    workspaceId={workspace?.id}
                  />
                </View>
              )}

              {workspace?.isInZonoMoney ? (
                <>
                  <View style={styles.DateSelector}>
                    <View style={styles.zonoView}>
                      <Text
                        style={[
                          styles.zonoMoneyText,
                          {
                            color: theme.text.primary,
                            fontFamily: theme.fontConfig.semiBold.fontFamily,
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
                      { backgroundColor: theme.principalCard.background },
                    ]}
                  >
                    <View style={styles.graphViewOne}>
                      <InvoicesGraph workspaceID={workspace?.id} date={date} />
                      <PaymentsGraph workspaceID={workspace?.id} date={date} />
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
              ) : (
                <View style={styles.download}>
                  <ZonoMoneyDownLoad />
                </View>
              )}
            </View>

            {/* </OnHoverScrollContainer> */}
          </ScrollView>
          <View style={styles.timeline}>
            {connectedPOD.pod === 'pharmConnect' && (
              <View
                style={[
                  styles.videoContainer,
                  { backgroundColor: theme.dropDown.background },
                ]}
              >
                <ReactPlayer
                  url="https://www.youtube.com/watch?v=vFf99cUZT_U"
                  height={'22vh'}
                  width={'28vw'}
                  style={{
                    paddingTop: '15px',
                    alignSelf: 'center',
                  }}
                />
                <Text style={[{ color: theme.text.primary }, styles.videoText]}>
                  Product Demo Video
                </Text>
              </View>
            )}

            <TimeLine
              tourRef={tour3}
              workSpaceId={workspace?.id}
              events={events}
              lastRefreshedDateTime={lastRefreshedDateTime}
              selectedPrincipal={selectedLinkedWorkSpace?.spaceName}
              workspaceObject={workspaceObject}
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
    flex: 1,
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
    // height: '100%',
    // width: '60%',
    // marginLeft: '1.5%',
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  text: {
    fontSize: 14,
    // fontFamily: 'Fira Sans, SemiBold',
    // color: '#FFFFFF',
    fontWeight: 'bold',
  },
  ledger: {
    display: 'flex',
    marginVertical: 10,
    width: '100%',
    // height: '9vh',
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
    justifyContent: 'space-between',
    width: '100%',
    marginTop: '4.5%',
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
    marginHorizontal: 10,
    marginBottom: 10,
  },
  textView: {
    display: 'flex',
    marginTop: '2%',
  },
  highLight: {
    height: 'auto',
    // backgroundColor: '#292933',
    width: '100%',
    marginBottom: '10px',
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
    flex: 1,
    marginLeft: 10,
    zIndex: -1,
    marginTop: 8,
  },
  videoContainer: {
    display: 'flex',
    minHeight: '25vh',
    width: '100%',
    marginBottom: 10,
    borderRadius: 10,
  },
  video: {
    alignItems: 'center',
  },
  videoText: {
    fontSize: 14,
    fontFamily: 'Fira Sans, SemiBold',
    fontWeight: 'bold',
    padding: 15,
  },
});

export default Home;
