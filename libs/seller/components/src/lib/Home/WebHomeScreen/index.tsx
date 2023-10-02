import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { TopHeader } from './TopHeader';
import { CustomerInfoHeader } from './CustomerInfoHeader';
import { PrincipalCard } from './PrincipalCard';
import {
  PrincipalInvite,
  getLinkedWorkspaces,
  getSelectedPrincipal,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerSummaryQuery,
  useLazyGetPrincipalInviteQuery,
  getSelectedPrincipalAccount,
  updateSelectedPrincipal,
  updatePrincipalWorkspaceDetails,
  getWorkspace,
  dispatch,
  getUserData,
  useLazyGetLatestOrderQuery,
  useLazyGetLatestOrdersDetailsQuery,
} from '@zonofi/seller-rtk-store';
import './style.css';
import PendingInvite from '../../PendingInvite/PendingInvite';
import { AcceptInviteModal } from '../AcceptInviteModal';
import _ from 'lodash';
import ReactPlayer from 'react-player';
import DistributorDashboard from '../DistributorDashboard/DistributorDashboard';
import { Claims, Orders } from '../OrdersClaims';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';

export const WebHomeScreen = () => {
  const { theme } = useContext(ThemeContext);
  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  const workspace = useAppSelector(getWorkspace);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchCustomerSummary, customerSummaryResponse] =
    useLazyGetCustomerSummaryQuery();
  const [fetchPrincipalInvites, fetchPrincipalInvitesResponse] =
    useLazyGetPrincipalInviteQuery();
  const [pendingInvites, setPendingInvites] = useState<PrincipalInvite[]>([]);
  const [selectedInvite, setSelectedInvite] = useState<PrincipalInvite>(null);
  const [modalActive, setModalActive] = useState(false);
  const connectedPOD = useGetConnectedPOD();
  const [fetch, response] = useLazyGetLatestOrderQuery();
  const [fetchLatestOrder, latestOrderResponse] =
    useLazyGetLatestOrdersDetailsQuery();

  const selectedLinkedWorkSpace = useAppSelector(getSelectedPrincipalAccount);

  const isCfa = useAppSelector(getUserData).inviteUserType === 'CFA';

  // const inviteSuccess = (id: string) => {
  //   const newList = pendingInvites.filter((x) => x.id !== id);
  //   setPendingInvites(newList);
  // };

  useEffect(() => {
    fetchPrincipalInvites();

    fetchCustomerSummary({
      customerWorkspaceId: workspaceId,
      principalWorkspaceId: selectedPrincipal?.principalWorkspaceId ?? '',
    });
  }, []);

  React.useEffect(() => {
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
  }, [workspace?.id]);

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

  React.useEffect(() => {
    if (selectedLinkedWorkSpace?.principalWorkspaceId) {
      loadOrders();
    }
    fetchPrincipalInvites();
  }, []);

  return (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
        paddingHorizontal: 20,
      }}
    >
      <View style={[{ flex: 1, marginTop: 30 }]}>
        <TopHeader />
        <CustomerInfoHeader />
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flex: 2 }}>
            {/* {!_.isEmpty(linkedWorkspaces) &&
            !response?.isLoading &&
            !response?.data?.id &&
            !response?.isError &&
            connectedPOD.pod === 'pharmConnect' ? (
              <View> */}
            <DistributorDashboard />
            {/* </View>
            ) : (
              <View style={styles.OrdersClaims}>
                <Orders
                  latestOrderResponse={
                    connectedPOD.pod === 'pharmConnect'
                      ? response
                      : latestOrderResponse
                  }
                  workspaceId={workspace.id}
                  selectedPrincipal={selectedLinkedWorkSpace}
                />
                <Claims
                  selectedPrincipal={selectedLinkedWorkSpace}
                  workspaceId={workspace?.id}
                />
              </View>
            )} */}
          </View>
          <View style={{ flex: 1 }}>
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
              <Text style={[{ color: theme.text.primary }, styles.videoText]}>
                Product Demo Video
              </Text>
            </View>
          </View>
        </View>
      </View>
      {modalActive && selectedInvite && (
        <AcceptInviteModal
          setModalActive={setModalActive}
          selectedInvite={selectedInvite}
          fetchPrincipalInvites={fetchPrincipalInvites}
        />
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  flexRow: {
    flexDirection: 'row',
    width: '100%',
  },
  gap20: {
    // @ts-ignore
    gap: 20,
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
  OrdersClaims: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: '4.5%',
  },
});
