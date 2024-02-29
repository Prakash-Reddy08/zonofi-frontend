import {
  ConfigModule,
  PrincipalInvite,
  dispatch,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  updatePrincipalWorkspaceDetails,
  updateSelectedPrincipal,
  useAppSelector,
  useGetCumulativeOrdersMutation,
  useGetCumulativeReturnsMutation,
  useLazyGetConfigDetailsQuery,
  useLazyGetPrincipalInviteQuery,
} from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  getFormattedAmount,
  getCalculatedAmount,
  getConfigValue,
} from '@zonofi/shared';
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
import MFAEnabledModal from '../MFAEnabledModal';
import { KeyboardShortcutInfo } from '../../KeyboardShortcutInfo';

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
  const [pendingInvites, setPendingInvites] = useState<PrincipalInvite[]>([]);
  const [selectedInvite, setSelectedInvite] = useState<PrincipalInvite>(null);
  const isProdEnv = getConfigValue('APP_ENV') === 'PROD';

  const [showAcceptInviteModal, setShowAcceptInviteModal] = useState(false);
  const [showMFAModal, setShowMFAModal] = useState(false);
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);

  const [fetchMFADetails, fetchMFADetailsResponse] =
    useLazyGetConfigDetailsQuery();
  const [fetchCumulativeOrders, cumulativeOrdersResponse] =
    useGetCumulativeOrdersMutation();
  const [fetCumulativeReturns, cumulativeReturnsResponse] =
    useGetCumulativeReturnsMutation();
  const [fetchPrincipalInvites, fetchPrincipalInvitesResponse] =
    useLazyGetPrincipalInviteQuery();

  const checkMfa = (selectedInviteObj: PrincipalInvite) => {
    if (selectedInviteObj?.mfaStatus) {
      fetchMFADetails({
        workspaceId: workspaceId,
        module: ConfigModule.MFA,
        rollback: false,
      });
    } else {
      setShowAcceptInviteModal(true);
    }
  };

  const onEnableMFASuccess = () => {
    setShowMFAModal(false);
    setShowAcceptInviteModal(true);
  };

  useEffect(() => {
    fetchPrincipalInvites();
  }, []);

  useEffect(() => {
    const formattedStartDate = moment(orderTimeRange.startDate).format(
      'YYYY-MM-DD'
    );
    const formattedEndDate = moment(orderTimeRange.endDate).format(
      'YYYY-MM-DD'
    );

    fetchCumulativeOrders({
      principalWorkspaceId: linkedWorkspaces?.[0]?.principalWorkspaceId ?? '',
      params: {
        customerWorkspaceId: workspaceId,
      },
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
      principalWorkspaceId: linkedWorkspaces?.[0]?.principalWorkspaceId ?? '',
      params: {
        customerWorkspaceId: workspaceId,
        sellerWorkspaceId: linkedWorkspaces?.[0]?.principalWorkspaceId ?? '',
      },
      body: {
        startDate: formattedStartDate,
        endDate: formattedEndDate,
      },
    });
  }, [returnTimeRange]);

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
            value: getCalculatedAmount(
              cumulativeOrdersResponse.data?.totalOrderedAmount ?? '0'
            ),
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
            value: isProdEnv
              ? 0
              : cumulativeReturnsResponse.data?.totalReturns ?? 0,
          },
          {
            key: '1',
            heading: 'Total Returns Amount',
            value: isProdEnv
              ? getCalculatedAmount('0')
              : getCalculatedAmount(
                  cumulativeReturnsResponse?.data?.totalReturnAmount ?? '0'
                ),
            fullAmount: isProdEnv
              ? getFormattedAmount(0)
              : getFormattedAmount(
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
    if (
      !_.isEmpty(linkedWorkspaces) &&
      (!selectedLinkedWorkSpace.id ||
        selectedLinkedWorkSpace.workspaceId !== workspaceId)
    ) {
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
  }, [linkedWorkspaces]);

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
    if (
      fetchMFADetailsResponse?.isSuccess &&
      !showMFAModal &&
      !showAcceptInviteModal
    ) {
      if (
        selectedInvite?.mfaStatus &&
        fetchMFADetailsResponse?.data?.config?.MFA_workspace
      ) {
        setShowAcceptInviteModal(true);
      } else {
        setShowMFAModal(true);
      }
    }
  }, [fetchMFADetailsResponse]);

  return (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
        maxHeight: '100vh',
        maxWidth: '110vw',
        paddingHorizontal: 15,
        paddingVertical: 8,
      }}
    >
      <TopHeader
        scrollPosition={scrollPosition}
        toggleKeyboardShortcutsModal={() => setShowKeyboardShortcuts(true)}
      />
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
            justifyContent: 'flex-start',
            flexWrap: 'wrap',
            // @ts-ignore
            gap: 20,
          }}
        >
          <CustomerInfoCard />
          {summary.map((details, index) => {
            return (
              <DisplayCard
                cardInfo={details}
                key={index}
                selected={index}
                isProdEnv={isProdEnv}
              />
            );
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
                      checkMfa(pendingInvites.find((x) => x.id === id));
                    }}
                  />
                </View>
              );
            }}
          />
        ) : null}{' '}
        {Number(cumulativeOrdersResponse?.data?.totalOrders) === 0 &&
        linkedWorkspaces?.length <= 1 ? (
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
                <Text style={[{ color: theme.text.primary }, styles.videoText]}>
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
            <View
              style={{ flexDirection: 'row', flexWrap: 'wrap', width: '100%' }}
            >
              {linkedWorkspaces?.map((item, index) => (
                <PrincipalCard principal={item} selected={index} />
              ))}
            </View>
          </View>
        )}
      </Animated.ScrollView>
      <AcceptInviteModal
        showAcceptInviteModal={showAcceptInviteModal}
        onClose={() => {
          setShowAcceptInviteModal(false);
          setShowMFAModal(false);
        }}
        selectedInvite={selectedInvite}
        fetchPrincipalInvites={fetchPrincipalInvites}
      />
      <MFAEnabledModal
        showMFAModal={showMFAModal}
        onClose={() => {
          setShowMFAModal(false);
          setShowAcceptInviteModal(false);
        }}
        onEnableMFASuccess={onEnableMFASuccess}
        selectedInviteeName={selectedInvite?.senderWorkspace?.spaceName}
      />
      <KeyboardShortcutInfo
        showKeyboardShortcuts={showKeyboardShortcuts}
        onClickClose={() => setShowKeyboardShortcuts(false)}
      />
    </LinearGradient>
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
