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
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { View, Text, StyleSheet, Animated } from 'react-native';
import moment from 'moment';
import { DisplayCard } from './DisplayCard';
import { TopHeader } from '../DistributorHome/TopHeader';
import { CustomerInfoCard } from './CustomerInfoCard';
import { PrincipalCard } from './PrincipalCard';
import './style.css';

const defaultDateRange = {
  startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
  endDate: new Date(moment().format('YYYY-MM-DD')),
};

export const ZonoDigitalHome: React.FC = () => {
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
  console.log('how are you?');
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
            value:
              // cumulativeReturnsResponse.data?.totalReturns ??
              0,
          },
          {
            key: '1',
            heading: 'Total Returns Amount',
            value: getCalculatedAmount(
              // cumulativeReturnsResponse?.data?.totalReturnAmount ??
              '0'
            ),
            fullAmount: getFormattedAmount(
              // Number(cumulativeReturnsResponse.data?.totalReturnAmount) ??
              0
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
            justifyContent: 'space-between',
          }}
        >
          <CustomerInfoCard />
          {summary.map((details, index) => {
            return <DisplayCard cardInfo={details} key={index} />;
          })}
        </View>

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
              <PrincipalCard principal={item} />
            ))}
          </div>
        </View>
      </Animated.ScrollView>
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
