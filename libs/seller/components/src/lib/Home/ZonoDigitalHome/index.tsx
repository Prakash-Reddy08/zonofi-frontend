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
  colors,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  ScrollView,
  FlatList,
} from 'react-native';
import moment from 'moment';
import { DisplayCard } from './DisplayCard';
import { TopHeader } from '../DistributorHome/TopHeader';
import { CustomerInfoCard } from './CustomerInfoCard';
import { PrincipalCard } from './PrincipalCard';
import './style.css';
import { AcceptInviteModal } from '../AcceptInviteModal';
import MFAEnabledModal from '../MFAEnabledModal';
import PendingInvite from '../../PendingInvite/PendingInvite';
import { KeyboardShortcutInfo } from '../../KeyboardShortcutInfo';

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
        backgroundColor: colors.zonoWhite.color,
        leftBarColor: colors.zonoDigitalGreen.color,
        heading: 'Cumulative Orders',
        dateRange: orderTimeRange,
        setDateRange: setOrderTimeRange,
        details: [
          {
            key: '0',
            heading: 'Total Orders',
            value: ` ${cumulativeOrdersResponse.data?.totalOrders ?? 0} Orders`,
            textColor: colors.zonoDigitalGreen.color,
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
        backgroundColor: colors.zonoWhite.color,
        leftBarColor: colors.electricViolet.color,
        heading: 'Cumulative Claims',
        dateRange: returnTimeRange,
        setDateRange: setReturnTimeRange,
        details: [
          {
            key: '0',
            heading: 'Total Returns',
            value: `${
              cumulativeReturnsResponse.data?.totalReturns ?? 0
            } Claims`,
            textColor: colors.electricViolet.color,
          },
          {
            key: '1',
            heading: 'Total Returns Amount',
            value: getCalculatedAmount(
              cumulativeReturnsResponse?.data?.totalReturnAmount ?? '0'
            ),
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
    <div
      style={{
        flex: 1,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        paddingInline: 15,
        paddingBlock: 8,
        backgroundImage: `radial-gradient(circle 250px at  left 200px top 200px, rgba(52, 73, 232, 0.3), rgba(119, 138, 240, 0.3), transparent 70%),
           radial-gradient(circle 250px at bottom 200px right 200px, rgba(52, 167, 232, 0.3), rgba(119, 196, 240, 0.3),transparent 70%)`,
      }}
    >
      <TopHeader
        scrollPosition={scrollPosition}
        toggleKeyboardShortcutsModal={() => setShowKeyboardShortcuts(true)}
      />
      <ScrollView>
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
                      checkMfa(pendingInvites.find((x) => x.id === id));
                    }}
                  />
                </View>
              );
            }}
          />
        ) : null}{' '}
        <View>
          <View
            style={{
              flexDirection: 'row',
              marginBottom: 10,
              alignItems: 'center',
            }}
          >
            <Text
              style={[
                {
                  ...theme.fontConfig.semiBold,
                  fontSize: 20,
                  paddingLeft: 20,
                  paddingRight: 10,
                  letterSpacing: 0.4,
                },
              ]}
            >
              Connected Principals
            </Text>
            <View style={styles.principalCountTag}>
              <Text style={{ ...theme.fontConfig.semiBold, fontSize: 12 }}>
                {linkedWorkspaces?.length ?? 0}
              </Text>
            </View>
          </View>
          <div className={'principalCardContainer'}>
            {linkedWorkspaces?.map((item) => (
              <PrincipalCard principal={item} />
            ))}
          </div>
        </View>
      </ScrollView>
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
    </div>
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
  principalCountTag: {
    backgroundColor: colors.zonoWhite.color,
    shadowColor: '#B5C1D829',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 20,
    borderRadius: 50,
    width: 24,
    height: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
