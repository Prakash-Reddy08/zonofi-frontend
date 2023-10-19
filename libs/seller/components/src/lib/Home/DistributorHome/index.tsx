import {
  PrincipalInvite,
  dispatch,
  getLinkedWorkspaces,
  getSelectedPrincipal,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  updatePrincipalWorkspaceDetails,
  updateSelectedPrincipal,
  useAppSelector,
  useGetCumulativeOrdersMutation,
  useGetCumulativeReturnsMutation,
  useLazyGetCustomerSummaryQuery,
  useLazyGetPrincipalInviteQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, getFormattedAmount } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { View, Text, StyleSheet, Animated, FlatList } from 'react-native';
import moment from 'moment';
import { DisplayCard } from './DisplayCard';
import { TopHeader } from './TopHeader';
import { CustomerInfoCard } from './CustomerInfoCard';
import { PrincipalCard } from './PrincipalCard';
import ReactPlayer from 'react-player';
import DistributorDashboard from '../DistributorDashboard/DistributorDashboard';
import './style.css';
import PendingInvite from '../../PendingInvite/PendingInvite';
import { AcceptInviteModal } from '../AcceptInviteModal';

const defaultDateRange = {
  startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
  endDate: new Date(moment().format('YYYY-MM-DD')),
};

export const DistributorHome: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const scrollPosition = useRef(new Animated.Value(0)).current;
  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedLinkedWorkSpace = useAppSelector(getSelectedPrincipalAccount);
  const isCfa = useAppSelector(getUserData).inviteUserType === 'CFA';
  const [orderTimeRange, setOrderTimeRange] = useState(defaultDateRange);
  const [returnTimeRange, setReturnTimeRange] = useState(defaultDateRange);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [pendingInvites, setPendingInvites] = useState<PrincipalInvite[]>([]);
  const [selectedInvite, setSelectedInvite] = useState<PrincipalInvite>(null);
  const [modalActive, setModalActive] = useState(false);
  const slideAnim = useRef(new Animated.Value(0)).current;


  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 70, // Slide to the right by 70 units
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  const [fetchCumulativeOrders, cumulativeOrdersResponse] =
    useGetCumulativeOrdersMutation();
  const [fetCumulativeReturns, cumulativeReturnsResponse] =
    useGetCumulativeReturnsMutation();
  const [fetchCustomerSummary, customerSummaryResponse] =
    useLazyGetCustomerSummaryQuery();
  const [fetchPrincipalInvites, fetchPrincipalInvitesResponse] =
    useLazyGetPrincipalInviteQuery();

  useEffect(() => {
    fetchPrincipalInvites();
    fetchCustomerSummary({
      customerWorkspaceId: workspaceId,
      principalWorkspaceId: selectedPrincipal?.principalWorkspaceId ?? '',
    });
  }, []);

  useEffect(() => {
    const formattedStartDate = moment(orderTimeRange.startDate).format(
      'YYYY-MM-DD'
    );
    const formattedEndDate = moment(orderTimeRange.endDate).format(
      'YYYY-MM-DD'
    );

    fetchCumulativeOrders({
      customerWorkspaceId: workspaceId,
      principalWorkspaceId: linkedWorkspaces?.[0]?.principalWorkspaceId ?? '',
      body: {
        startDate: formattedStartDate,
        endDate: formattedEndDate,
      },
    });
  }, [orderTimeRange]);

  useEffect(() => {
    const formattedStartDate = moment(returnTimeRange.startDate).format(
      'YYYY-MM-DD'
    );
    const formattedEndDate = moment(returnTimeRange.endDate).format(
      'YYYY-MM-DD'
    );

    fetCumulativeReturns({
      customerWorkspaceId: workspaceId,
      principalWorkspaceId: linkedWorkspaces?.[0]?.principalWorkspaceId ?? '',
      body: {
        startDate: formattedStartDate,
        endDate: formattedEndDate,
      },
    });
  }, [returnTimeRange]);

  const calculateAmount = (amount) => {
    let value;
    let sign;
    if (amount < 1000) {
      value = amount;
      sign = '';
    } else if (amount <= 1000000) {
      value = amount / 1000;
      sign = 'K';
    } else if (amount <= 1000000000) {
      value = amount / 1000000;
      sign = 'M';
    } else if (amount <= 1000000000000) {
      value = amount / 1000000000;
      sign = 'B';
    } else {
      value = amount / 1000000000000;
      sign = 'T';
    }
    return !_.isUndefined(value) ? value?.toFixed(2) + sign : '0';
  };

  const summary = useMemo(
    () => [
      {
        backgroundColor: '#E1F9DC',
        heading: 'Cumulative Orders',
        dateRange: orderTimeRange,
        setDateRange: setOrderTimeRange,
        details: [
          {
            key: '0',
            heading: 'Total Orders',
            value: cumulativeOrdersResponse.data?.totalOrders ?? 0,
          },
          {
            key: '1',
            heading: 'Total Orders Amount',
            value:
              calculateAmount(
                parseFloat(cumulativeOrdersResponse.data?.totalOrderedAmount)
              ) ?? '0',
            fullAmount: getFormattedAmount(
              Number(cumulativeOrdersResponse.data?.totalOrderedAmount) ?? 0
            ),
          },
        ],
      },
      {
        backgroundColor: '#D4DEF6',
        heading: 'Cumulative Claims',
        dateRange: returnTimeRange,
        setDateRange: setReturnTimeRange,
        details: [
          {
            key: '0',
            heading: 'Total Returns',
            value: cumulativeReturnsResponse.data?.totalReturns ?? 0,
          },
          {
            key: '1',
            heading: 'Total Returns Amount',
            value:
              calculateAmount(
                parseFloat(cumulativeReturnsResponse.data?.totalReturnAmount)
              ) ?? '0',
            fullAmount: getFormattedAmount(
              Number(cumulativeReturnsResponse.data?.totalReturnAmount) ?? 0
            ),
          },
        ],
      },
    ],
    [
      cumulativeOrdersResponse,
      cumulativeReturnsResponse,
      orderTimeRange,
      returnTimeRange,
    ]
  );

  useEffect(() => {
    if (!_.isEmpty(linkedWorkspaces) && !selectedLinkedWorkSpace.id) {
      dispatch(
        updateSelectedPrincipal({
          customerName: linkedWorkspaces[0].spaceName,
          id: linkedWorkspaces[0].id,
          inviteId: linkedWorkspaces[0].inviteId,
          principalWorkspaceId: linkedWorkspaces[0].principalWorkspaceId,
          spaceName: linkedWorkspaces[0].spaceName,
          workspaceId: linkedWorkspaces[0].clientWorkspaceId,
          referenceNumber: 0,
        })
      );
      dispatch(
        updatePrincipalWorkspaceDetails({
          sellerId: linkedWorkspaces[0].principalWorkspaceId,
          customerId: linkedWorkspaces[0].clientWorkspaceId,
          type: '',
          inviteId: linkedWorkspaces[0].inviteId,
          id: linkedWorkspaces[0].id,
          isCfa: isCfa,
          spaceName: linkedWorkspaces[0].spaceName,
        })
      );
    }
  }, []);

  useEffect(() => {
    if (
      fetchPrincipalInvitesResponse?.isSuccess &&
      fetchPrincipalInvitesResponse?.data
    ) {
      const principalInvite = fetchPrincipalInvitesResponse?.data?.filter((i) =>
        ['P', 'N', 'pending'].includes(i.status)
      );
      setPendingInvites(principalInvite);
    }
  }, [fetchPrincipalInvitesResponse]);

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: -70, // Slide to the left by 70 units
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View
      style={{
        transform: [{ translateX: slideAnim }],
      }}
    >
      <LinearGradient
        colors={Object.values(theme.linearGradient)}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          flex: 1,
          paddingHorizontal: 15,
          paddingVertical: 8,
          width: '105%'
        }}
      >
        <TopHeader scrollPosition={scrollPosition} />
        <Animated.ScrollView
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollPosition } } }],
            { useNativeDriver: false }
          )}
          contentInsetAdjustmentBehavior="automatic"
        >
          <View
            style={{
              paddingBottom: 12,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <CustomerInfoCard />
            {summary.map((details, index) => {
              return <DisplayCard cardInfo={details} key={index} />;
            })}
          </View>
          {pendingInvites.length ? (
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={pendingInvites}
              style={{ minHeight: 80, maxHeight: 90 }}
              renderItem={({ item, index }) => {
                return (
                  <View key={index} style={{ paddingRight: 10 }}>
                    <PendingInvite
                      principalName={item?.senderWorkspace?.spaceName}
                      setInviteVisible={(id) => {
                        setPendingInvites(
                          pendingInvites.filter((x) => x.id !== id)
                        );
                      }}
                      selectedId={item.id}
                      onAcceptInvite={(id) => {
                        setSelectedInvite(
                          pendingInvites.find((x) => x.id === id)
                        );
                        setModalActive(true);
                      }}
                    />
                  </View>
                );
              }}
            />
          ) : null}{' '}
          {Number(cumulativeOrdersResponse?.data?.totalOrders) === 0 ? (
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}
            >
              <View style={{ width: '66%' }}>
                <DistributorDashboard />
              </View>
              <View style={{ width: '32%' }}>
                <PrincipalCard
                  principal={linkedWorkspaces.find(
                    (x) => x.id === selectedLinkedWorkSpace.id
                  )}
                  customerSummary={customerSummaryResponse?.data?.find(
                    (x) =>
                      x?.workspaceId ===
                      selectedLinkedWorkSpace?.principalWorkspaceId
                  )}
                />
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
                  <Text
                    style={[{ color: theme.text.primary }, styles.videoText]}
                  >
                    Product Demo Video
                  </Text>
                </View>
              </View>
            </View>
          ) : (
            <View>
              <Text
                style={[
                  {
                    ...theme.fontConfig.semiBold,
                    fontSize: 20,
                    paddingHorizontal: 20,
                    paddingBottom: 10,
                  },
                ]}
              >
                Connected Principals ({linkedWorkspaces?.length ?? 0}){' '}
              </Text>
              <div className={'principalCardContainer'}>
                {linkedWorkspaces?.map((item) => (
                  <PrincipalCard
                    principal={item}
                    customerSummary={customerSummaryResponse?.data?.find(
                      (x) => x?.workspaceId === item?.principalWorkspaceId
                    )}
                  />
                ))}
              </div>
            </View>
          )}
        </Animated.ScrollView>
        {modalActive && selectedInvite && (
          <AcceptInviteModal
            setModalActive={setModalActive}
            selectedInvite={selectedInvite}
            fetchPrincipalInvites={fetchPrincipalInvites}
          />
        )}
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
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
