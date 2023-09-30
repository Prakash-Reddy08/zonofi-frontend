import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { TopHeader } from './TopHeader';
import { CustomerInfoHeader } from './CustomerInfoHeader';
import { AcceptInviteModal, PendingInvite } from '@zonofi/seller-components';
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
  dispatch,
  updateSelectedPrincipal,
  updatePrincipalWorkspaceDetails,
  getUserData,
  getWorkspace,
  useLazyGetLatestOrderQuery,
} from '@zonofi/seller-rtk-store';
import './style.css';
import _ from 'lodash';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';

export const WebHomeScreen = () => {
  const { theme } = useContext(ThemeContext);
  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  const selectedLinkedWorkSpace = useAppSelector(getSelectedPrincipalAccount);
  const isCfa = useAppSelector(getUserData).inviteUserType === 'CFA';
  const workspace = useAppSelector(getWorkspace);
  const connectedPOD = useAppSelector(useGetConnectedPOD).pod;

  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetch, response] = useLazyGetLatestOrderQuery();
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);

  const [fetchCustomerSummary, customerSummaryResponse] =
    useLazyGetCustomerSummaryQuery();
  const [fetchPrincipalInvites, fetchPrincipalInvitesResponse] =
    useLazyGetPrincipalInviteQuery();
  const [pendingInvites, setPendingInvites] = useState<PrincipalInvite[]>([]);
  const [selectedInvite, setSelectedInvite] = useState<PrincipalInvite>(null);
  const [modalActive, setModalActive] = useState(false);

  const loadOrders = () => {
    const payload = {
      workspaceId: selectedPrincipal?.principalWorkspaceId,
      sellerWorkspaceId: selectedLinkedWorkSpace?.principalWorkspaceId,
      customerId: selectedLinkedWorkSpace?.inviteId,
      requestedTotalItems: 1,
    };

    // fetch(payload);
  };
  // const inviteSuccess = (id: string) => {
  //   const newList = pendingInvites.filter((x) => x.id !== id);
  //   setPendingInvites(newList);
  // };

  useEffect(() => {
    fetchPrincipalInvites();
    loadOrders();

    // fetchCustomerSummary({
    //   customerWorkspaceId: workspaceId,
    //   principalWorkspaceId: selectedPrincipal?.principalWorkspaceId ?? '',
    // });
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
  const isNewUserView = false;
  // !_.isEmpty(linkedWorkSpaces) &&
  // !response?.isLoading &&
  // !response?.data?.id &&
  // !response?.isError;

  const newUserHomeBody = () => (
    <View>
      {/* <hr style={{ border: '0.5px solid grey', width: '100%' }}></hr> */}
    </View>
  );

  const homeBody = () => (
    <>
      <Text
        style={[
          {
            ...theme.fontConfig.semiBold,
            fontSize: 20,
            paddingHorizontal: 20,
          },
        ]}
      >
        {' '}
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
    </>
  );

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
      <View style={[styles.gap20, { flex: 1, marginTop: 30 }]}>
        <TopHeader />
        <CustomerInfoHeader />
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
        ) : null}
        {/* {isNewUserView ? newUserHomeBody() : homeBody()} */}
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
});
